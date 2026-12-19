import{A as e,C as t,D as n,E as r,F as i,G as a,I as o,K as s,L as c,M as l,N as u,O as d,P as f,R as p,T as m,U as h,V as g,W as _,X as v,Z as y,_ as b,a as x,b as S,c as C,d as w,f as T,h as E,i as D,j as O,k,l as A,m as j,o as M,p as N,rt as P,s as ee,u as F,v as I,w as te,y as ne}from"./index-CpqoC1eF.js";var re=P(),ie=1e3,ae=1001,oe=1002,L=1003,se=1004,ce=1005,R=1006,le=1007,ue=1008,de=1009,fe=1010,pe=1011,me=1012,he=1013,ge=1014,_e=1015,ve=1016,ye=1017,be=1018,xe=1020,Se=35902,Ce=35899,we=1021,Te=1022,Ee=1023,De=1026,z=1027,Oe=1028,ke=1029,Ae=1030,je=1031,Me=1033,Ne=33776,B=33777,Pe=33778,V=33779,Fe=35840,Ie=35841,Le=35842,Re=35843,ze=36196,Be=37492,Ve=37496,He=37488,Ue=37489,We=37490,Ge=37491,Ke=37808,qe=37809,Je=37810,Ye=37811,Xe=37812,Ze=37813,Qe=37814,$e=37815,et=37816,tt=37817,nt=37818,rt=37819,it=37820,at=37821,ot=36492,st=36494,ct=36495,lt=36283,ut=36284,dt=36285,ft=36286,pt=2300,mt=2301,ht=2302,gt=2303,_t=2400,vt=2401,yt=2402,bt=3200,xt=`srgb`,St=`srgb-linear`,Ct=`linear`,wt=`srgb`,Tt=7680,Et=35044,Dt=35048,Ot=2e3;function kt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function At(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function jt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Mt(){let e=jt(`canvas`);return e.style.display=`block`,e}var Nt={};function Pt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ft(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=Ft(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=Ft(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function It(...e){let t=e.join(` `);t in Nt||(Nt[t]=!0,H(...e))}function Lt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Rt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},zt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Bt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Vt=Math.PI/180,Ht=180/Math.PI;function Ut(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Bt[e&255]+Bt[e>>8&255]+Bt[e>>16&255]+Bt[e>>24&255]+`-`+Bt[t&255]+Bt[t>>8&255]+`-`+Bt[t>>16&15|64]+Bt[t>>24&255]+`-`+Bt[n&63|128]+Bt[n>>8&255]+`-`+Bt[n>>16&255]+Bt[n>>24&255]+Bt[r&255]+Bt[r>>8&255]+Bt[r>>16&255]+Bt[r>>24&255]).toLowerCase()}function Wt(e,t,n){return Math.max(t,Math.min(n,e))}function Gt(e,t){return(e%t+t)%t}function Kt(e,t,n){return(1-n)*e+n*t}function qt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Jt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yt(e,t){if(t.constructor===Float32Array)return e;let n=Jt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Xt(e,t){if(t.constructor===Float32Array)return e;let n=Jt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Wt(this.x,e.x,t.x),this.y=Wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Wt(this.x,e,t),this.y=Wt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Wt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($t.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($t.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Wt(this.x,e.x,t.x),this.y=Wt(this.y,e.y,t.y),this.z=Wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Wt(this.x,e,t),this.y=Wt(this.y,e,t),this.z=Wt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qt.copy(this).projectOnVector(e),this.sub(Qt)}reflect(e){return this.sub(Qt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qt=new G,$t=new Zt,K=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return It(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(en.makeScale(e,t)),this}rotate(e){return It(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(en.makeRotation(-e)),this}translate(e,t){return It(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(en.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},en=new K,tn=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nn=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rn(){let e={enabled:!0,workingColorSpace:St,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=on(e.r),e.g=on(e.g),e.b=on(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=sn(e.r),e.g=sn(e.g),e.b=sn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ct:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[St]:{primaries:t,whitePoint:r,transfer:Ct,toXYZ:tn,fromXYZ:nn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:t,whitePoint:r,transfer:wt,toXYZ:tn,fromXYZ:nn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}}),e}var an=rn();function on(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function sn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var cn,ln=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{cn===void 0&&(cn=jt(`canvas`)),cn.width=e.width,cn.height=e.height;let t=cn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=cn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=jt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=on(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(on(t[e]/255)*255):t[e]=on(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},un=0,dn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:un++}),this.uuid=Ut(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(fn(r[t].image)):e.push(fn(r[t]))}else e=fn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function fn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ln.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var pn=0,mn=new G,hn=class e extends zt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ae,i=ae,a=R,o=ue,s=Ee,c=de,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pn++}),this.uuid=Ut(),this.name=``,this.source=new dn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mn).x}get height(){return this.source.getSize(mn).y}get depth(){return this.source.getSize(mn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ie:e.x-=Math.floor(e.x);break;case ae:e.x=e.x<0?0:1;break;case oe:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ie:e.y-=Math.floor(e.y);break;case ae:e.y=e.y<0?0:1;break;case oe:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null,hn.DEFAULT_MAPPING=300,hn.DEFAULT_ANISOTROPY=1;var gn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Wt(this.x,e.x,t.x),this.y=Wt(this.y,e.y,t.y),this.z=Wt(this.z,e.z,t.z),this.w=Wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Wt(this.x,e,t),this.y=Wt(this.y,e,t),this.z=Wt(this.z,e,t),this.w=Wt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_n=class extends zt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:R,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gn(0,0,e,t),this.scissorTest=!1,this.viewport=new gn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new hn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:R,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new dn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},vn=class extends _n{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yn=class extends hn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=L,this.minFilter=L,this.wrapR=ae,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},bn=class extends hn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=L,this.minFilter=L,this.wrapR=ae,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},xn=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Sn.setFromMatrixColumn(e,0).length(),i=1/Sn.setFromMatrixColumn(e,1).length(),a=1/Sn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wn,e,Tn)}lookAt(e,t,n){let r=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),En.crossVectors(n,On),En.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),En.crossVectors(n,On)),En.normalize(),Dn.crossVectors(On,En),r[0]=En.x,r[4]=Dn.x,r[8]=On.x,r[1]=En.y,r[5]=Dn.y,r[9]=On.y,r[2]=En.z,r[6]=Dn.z,r[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Sn.set(r[0],r[1],r[2]).length(),o=Sn.set(r[4],r[5],r[6]).length(),s=Sn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Cn.copy(this);let c=1/a,l=1/o,u=1/s;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=l,Cn.elements[5]*=l,Cn.elements[6]*=l,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,t.setFromRotationMatrix(Cn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ot,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ot,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Sn=new G,Cn=new xn,wn=new G(0,0,0),Tn=new G(1,1,1),En=new G,Dn=new G,On=new G,kn=new xn,An=new Zt,jn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Wt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Wt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return An.setFromEuler(this),this.setFromQuaternion(An,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER=`XYZ`;var Mn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Nn=0,Pn=new G,Fn=new Zt,In=new xn,Ln=new G,Rn=new G,zn=new G,Bn=new Zt,Vn=new G(1,0,0),Hn=new G(0,1,0),Un=new G(0,0,1),Wn={type:`added`},Gn={type:`removed`},Kn={type:`childadded`,child:null},qn={type:`childremoved`,child:null},Jn=class e extends zt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nn++}),this.uuid=Ut(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new jn,r=new Zt,i=new G(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new xn},normalMatrix:{value:new K}}),this.matrix=new xn,this.matrixWorld=new xn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fn.setFromAxisAngle(e,t),this.quaternion.multiply(Fn),this}rotateOnWorldAxis(e,t){return Fn.setFromAxisAngle(e,t),this.quaternion.premultiply(Fn),this}rotateX(e){return this.rotateOnAxis(Vn,e)}rotateY(e){return this.rotateOnAxis(Hn,e)}rotateZ(e){return this.rotateOnAxis(Un,e)}translateOnAxis(e,t){return Pn.copy(e).applyQuaternion(this.quaternion),this.position.add(Pn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vn,e)}translateY(e){return this.translateOnAxis(Hn,e)}translateZ(e){return this.translateOnAxis(Un,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ln.copy(e):Ln.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Rn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(Rn,Ln,this.up):In.lookAt(Ln,Rn,this.up),this.quaternion.setFromRotationMatrix(In),r&&(In.extractRotation(r.matrixWorld),Fn.setFromRotationMatrix(In),this.quaternion.premultiply(Fn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(U(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wn),Kn.child=e,this.dispatchEvent(Kn),Kn.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gn),qn.child=e,this.dispatchEvent(qn),qn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),In.multiply(e.parent.matrixWorld)),e.applyMatrix4(In),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wn),Kn.child=e,this.dispatchEvent(Kn),Kn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rn,e,zn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rn,Bn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Jn.DEFAULT_UP=new G(0,1,0),Jn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=class extends Jn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Xn={type:`move`},Zn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Yn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Qn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},$n={h:0,s:0,l:0},er={h:0,s:0,l:0};function tr(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,an.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=an.workingColorSpace){return this.r=e,this.g=t,this.b=n,an.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=an.workingColorSpace){if(e=Gt(e,1),t=Wt(t,0,1),n=Wt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=tr(i,r,e+1/3),this.g=tr(i,r,e),this.b=tr(i,r,e-1/3)}return an.colorSpaceToWorking(this,r),this}setStyle(e,t=xt){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let n=Qn[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=on(e.r),this.g=on(e.g),this.b=on(e.b),this}copyLinearToSRGB(e){return this.r=sn(e.r),this.g=sn(e.g),this.b=sn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return an.workingToColorSpace(nr.copy(this),e),Math.round(Wt(nr.r*255,0,255))*65536+Math.round(Wt(nr.g*255,0,255))*256+Math.round(Wt(nr.b*255,0,255))}getHexString(e=xt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=an.workingColorSpace){an.workingToColorSpace(nr.copy(this),t);let n=nr.r,r=nr.g,i=nr.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=an.workingColorSpace){return an.workingToColorSpace(nr.copy(this),t),e.r=nr.r,e.g=nr.g,e.b=nr.b,e}getStyle(e=xt){an.workingToColorSpace(nr.copy(this),e);let t=nr.r,n=nr.g,r=nr.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(er);let n=Kt($n.h,er.h,t),r=Kt($n.s,er.s,t),i=Kt($n.l,er.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nr=new q;q.NAMES=Qn;var rr=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new q(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},ir=class extends Jn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ar=new G,or=new G,sr=new G,cr=new G,lr=new G,ur=new G,dr=new G,fr=new G,pr=new G,mr=new G,hr=new gn,gr=new gn,_r=new gn,vr=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ar.subVectors(e,t),r.cross(ar);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ar.subVectors(r,t),or.subVectors(n,t),sr.subVectors(e,t);let a=ar.dot(ar),o=ar.dot(or),s=ar.dot(sr),c=or.dot(or),l=or.dot(sr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,cr)!==null&&cr.x>=0&&cr.y>=0&&cr.x+cr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,cr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,cr.x),s.addScaledVector(a,cr.y),s.addScaledVector(o,cr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return hr.setScalar(0),gr.setScalar(0),_r.setScalar(0),hr.fromBufferAttribute(e,t),gr.fromBufferAttribute(e,n),_r.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(hr,i.x),a.addScaledVector(gr,i.y),a.addScaledVector(_r,i.z),a}static isFrontFacing(e,t,n,r){return ar.subVectors(n,t),or.subVectors(e,t),ar.cross(or).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ar.subVectors(this.c,this.b),or.subVectors(this.a,this.b),ar.cross(or).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;lr.subVectors(r,n),ur.subVectors(i,n),fr.subVectors(e,n);let s=lr.dot(fr),c=ur.dot(fr);if(s<=0&&c<=0)return t.copy(n);pr.subVectors(e,r);let l=lr.dot(pr),u=ur.dot(pr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(lr,a);mr.subVectors(e,i);let f=lr.dot(mr),p=ur.dot(mr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ur,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return dr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(dr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(lr,a).addScaledVector(ur,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yr=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,xr):xr.fromBufferAttribute(r,t),xr.applyMatrix4(e.matrixWorld),this.expandByPoint(xr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Sr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Sr.copy(e.boundingBox)),Sr.applyMatrix4(e.matrixWorld),this.union(Sr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xr),xr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(kr),Ar.subVectors(this.max,kr),Cr.subVectors(e.a,kr),wr.subVectors(e.b,kr),Tr.subVectors(e.c,kr),Er.subVectors(wr,Cr),Dr.subVectors(Tr,wr),Or.subVectors(Cr,Tr);let t=[0,-Er.z,Er.y,0,-Dr.z,Dr.y,0,-Or.z,Or.y,Er.z,0,-Er.x,Dr.z,0,-Dr.x,Or.z,0,-Or.x,-Er.y,Er.x,0,-Dr.y,Dr.x,0,-Or.y,Or.x,0];return!Nr(t,Cr,wr,Tr,Ar)||(t=[1,0,0,0,1,0,0,0,1],!Nr(t,Cr,wr,Tr,Ar))?!1:(jr.crossVectors(Er,Dr),t=[jr.x,jr.y,jr.z],Nr(t,Cr,wr,Tr,Ar))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(br[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),br[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),br[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),br[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),br[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),br[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),br[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),br[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(br)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},br=[new G,new G,new G,new G,new G,new G,new G,new G],xr=new G,Sr=new yr,Cr=new G,wr=new G,Tr=new G,Er=new G,Dr=new G,Or=new G,kr=new G,Ar=new G,jr=new G,Mr=new G;function Nr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Mr.fromArray(e,a);let o=i.x*Math.abs(Mr.x)+i.y*Math.abs(Mr.y)+i.z*Math.abs(Mr.z),s=t.dot(Mr),c=n.dot(Mr),l=r.dot(Mr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Pr=new G,Fr=new W,Ir=0,J=class extends zt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ir++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Et,this.updateRanges=[],this.gpuType=_e,this.version=0,this._normalizationScale=e===void 0?void 0:Jt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fr.fromBufferAttribute(this,t),Fr.applyMatrix3(e),this.setXY(t,Fr.x,Fr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pr.fromBufferAttribute(this,t),Pr.applyMatrix3(e),this.setXYZ(t,Pr.x,Pr.y,Pr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pr.fromBufferAttribute(this,t),Pr.applyMatrix4(e),this.setXYZ(t,Pr.x,Pr.y,Pr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pr.fromBufferAttribute(this,t),Pr.applyNormalMatrix(e),this.setXYZ(t,Pr.x,Pr.y,Pr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pr.fromBufferAttribute(this,t),Pr.transformDirection(e),this.setXYZ(t,Pr.x,Pr.y,Pr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Yt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Xt(e,this.array):Math.round(e*t)}},Lr=class extends J{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Rr=class extends J{constructor(e,t,n){super(new Uint32Array(e),t,n)}},zr=class extends J{constructor(e,t,n){super(new Float32Array(e),t,n)}},Br=new yr,Vr=new G,Hr=new G,Ur=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Br.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vr.subVectors(e,this.center);let t=Vr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Vr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vr.copy(e.center).add(Hr)),this.expandByPoint(Vr.copy(e.center).sub(Hr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wr=0,Gr=new xn,Kr=new Jn,qr=new G,Jr=new yr,Yr=new yr,Xr=new G,Zr=class e extends zt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wr++}),this.uuid=Ut(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(kt(e)?Rr:Lr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Gr.makeRotationFromQuaternion(e),this.applyMatrix4(Gr),this}rotateX(e){return Gr.makeRotationX(e),this.applyMatrix4(Gr),this}rotateY(e){return Gr.makeRotationY(e),this.applyMatrix4(Gr),this}rotateZ(e){return Gr.makeRotationZ(e),this.applyMatrix4(Gr),this}translate(e,t,n){return Gr.makeTranslation(e,t,n),this.applyMatrix4(Gr),this}scale(e,t,n){return Gr.makeScale(e,t,n),this.applyMatrix4(Gr),this}lookAt(e){return Kr.lookAt(e),Kr.updateMatrix(),this.applyMatrix4(Kr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new zr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Jr.setFromBufferAttribute(n),this.morphTargetsRelative?(Xr.addVectors(this.boundingBox.min,Jr.min),this.boundingBox.expandByPoint(Xr),Xr.addVectors(this.boundingBox.max,Jr.max),this.boundingBox.expandByPoint(Xr)):(this.boundingBox.expandByPoint(Jr.min),this.boundingBox.expandByPoint(Jr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ur);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(Jr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Yr.setFromBufferAttribute(n),this.morphTargetsRelative?(Xr.addVectors(Jr.min,Yr.min),Jr.expandByPoint(Xr),Xr.addVectors(Jr.max,Yr.max),Jr.expandByPoint(Xr)):(Jr.expandByPoint(Yr.min),Jr.expandByPoint(Yr.max))}Jr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Xr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Xr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Xr.fromBufferAttribute(a,t),o&&(qr.fromBufferAttribute(e,t),Xr.add(qr)),r=Math.max(r,n.distanceToSquared(Xr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new J(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new J(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xr.fromBufferAttribute(e,t),Xr.normalize(),e.setXYZ(t,Xr.x,Xr.y,Xr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new J(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Qr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Et,this.updateRanges=[],this.version=0,this.uuid=Ut()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=$r(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=$r(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function $r(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Ut()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ei=new G,ti=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Jt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix4(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.applyNormalMatrix(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.transformDirection(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Pt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new J(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Pt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Yt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Xt(e,this.data.array):Math.round(e*t)}},ni=new G,ri=new G,ii=new K,ai=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ni.subVectors(n,t).cross(ri.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ni),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ii.getNormalMatrix(e),r=this.coplanarPoint(ni).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},oi=0,si=class extends zt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:oi++}),this.uuid=Ut(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tt,this.stencilZFail=Tt,this.stencilZPass=Tt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ai().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ci=class extends si{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},li,ui=new G,di=new G,fi=new G,pi=new W,mi=new W,hi=new xn,gi=new G,_i=new G,vi=new G,yi=new W,bi=new W,xi=new W,Si=class extends Jn{constructor(e=new ci){if(super(),this.isSprite=!0,this.type=`Sprite`,li===void 0){li=new Zr;let e=new Qr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);li.setIndex([0,1,2,0,2,3]),li.setAttribute(`position`,new ti(e,3,0,!1)),li.setAttribute(`uv`,new ti(e,2,3,!1))}this.geometry=li,this.material=e,this.center=new W(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&U(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),di.setFromMatrixScale(this.matrixWorld),hi.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&di.multiplyScalar(-fi.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Ci(gi.set(-.5,-.5,0),fi,a,di,r,i),Ci(_i.set(.5,-.5,0),fi,a,di,r,i),Ci(vi.set(.5,.5,0),fi,a,di,r,i),yi.set(0,0),bi.set(1,0),xi.set(1,1);let o=e.ray.intersectTriangle(gi,_i,vi,!1,ui);if(o===null&&(Ci(_i.set(-.5,.5,0),fi,a,di,r,i),bi.set(0,1),o=e.ray.intersectTriangle(gi,vi,_i,!1,ui),o===null))return;let s=e.ray.origin.distanceTo(ui);s<e.near||s>e.far||t.push({distance:s,point:ui.clone(),uv:vr.getInterpolation(ui,gi,_i,vi,yi,bi,xi,new W),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Ci(e,t,n,r,i,a){pi.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?mi.copy(pi):(mi.x=a*pi.x-i*pi.y,mi.y=i*pi.x+a*pi.y),e.copy(t),e.x+=mi.x,e.y+=mi.y,e.applyMatrix4(hi)}var wi=new G,Ti=new G,Ei=new G,Di=new G,Oi=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ti.copy(e).add(t).multiplyScalar(.5),Ei.copy(t).sub(e).normalize(),Di.copy(this.origin).sub(Ti);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Ei),o=Di.dot(this.direction),s=-Di.dot(Ei),c=Di.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ti).addScaledVector(Ei,d),f}intersectSphere(e,t){if(e.radius<0)return null;wi.subVectors(e.center,this.origin);let n=wi.dot(this.direction),r=wi.dot(wi)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,F=1/w,I=T-P*D,te=E-ee*D,ne=O-P*A,re=k-ee*A,ie=j-P*N,ae=M-ee*N,oe=ie*re-ae*ne,L=I*ae-te*ie,se=ne*te-re*I;if(r){if(oe<0||L<0||se<0)return null}else if((oe<0||L<0||se<0)&&(oe>0||L>0||se>0))return null;let ce=oe+L+se;if(ce===0)return null;let R=F*(oe*D+L*A+se*N);return(ce>0?R<0:R>0)?null:this.at(R/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ki=class extends si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ai=new xn,ji=new Oi,Mi=new Ur,Ni=new G,Pi=new G,Fi=new G,Ii=new G,Li=new G,Ri=new G,zi=new G,Bi=new G,Vi=class extends Jn{constructor(e=new Zr,t=new ki){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Ri.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Li.fromBufferAttribute(s,e),a?Ri.addScaledVector(Li,r):Ri.addScaledVector(Li.sub(t),r))}t.add(Ri)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mi.copy(n.boundingSphere),Mi.applyMatrix4(i),ji.copy(e.ray).recast(e.near),Mi.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Mi,Ni)===null||ji.origin.distanceToSquared(Ni)>(e.far-e.near)**2)||(Ai.copy(i).invert(),ji.copy(e.ray).applyMatrix4(Ai),(n.boundingBox===null||ji.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ji)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Ui(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Ui(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Ui(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Ui(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Hi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Bi.copy(s),Bi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Bi);return l<n.near||l>n.far?null:{distance:l,point:Bi.clone(),object:e}}function Ui(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Pi),e.getVertexPosition(c,Fi),e.getVertexPosition(l,Ii);let u=Hi(e,t,n,r,Pi,Fi,Ii,zi);if(u){let e=new G;vr.getBarycoord(zi,Pi,Fi,Ii,e),i&&(u.uv=vr.getInterpolatedAttribute(i,s,c,l,e,new W)),a&&(u.uv1=vr.getInterpolatedAttribute(a,s,c,l,e,new W)),o&&(u.normal=vr.getInterpolatedAttribute(o,s,c,l,e,new G),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new G,materialIndex:0};vr.getNormal(Pi,Fi,Ii,t.normal),u.face=t,u.barycoord=e}return u}var Wi=class extends hn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=L,l=L,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gi=class extends J{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ki=new xn,qi=new xn,Ji=[],Yi=new yr,Xi=new xn,Zi=new Vi,Qi=new Ur,$i=class extends Vi{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Xi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ki),Yi.copy(e.boundingBox).applyMatrix4(Ki),this.boundingBox.union(Yi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ur),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ki),Qi.copy(e.boundingSphere).applyMatrix4(Ki),this.boundingSphere.union(Qi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Zi.geometry=this.geometry,Zi.material=this.material,Zi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qi.copy(this.boundingSphere),Qi.applyMatrix4(n),e.ray.intersectsSphere(Qi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ki),qi.multiplyMatrices(n,Ki),Zi.matrixWorld=qi,Zi.raycast(e,Ji);for(let e=0,n=Ji.length;e<n;e++){let n=Ji[e];n.instanceId=i,n.object=this,t.push(n)}Ji.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wi(new Float32Array(r*this.count),r,this.count,Oe,_e));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ea=new Ur,ta=new W(.5,.5),na=new G,ra=class{constructor(e=new ai,t=new ai,n=new ai,r=new ai,i=new ai,a=new ai){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ot,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ea.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ea.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ea)}intersectsSprite(e){return ea.center.set(0,0,0),ea.radius=.7071067811865476+ta.distanceTo(e.center),ea.applyMatrix4(e.matrixWorld),this.intersectsSphere(ea)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(na.x=r.normal.x>0?e.max.x:e.min.x,na.y=r.normal.y>0?e.max.y:e.min.y,na.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ia=new xn,aa=class e{constructor(){this.coordinateSystem=Ot,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ia.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ra),n[e].setFromProjectionMatrix(ia,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ra),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},oa=class extends si{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},sa=new G,ca=new G,la=new xn,ua=new Oi,da=new Ur,fa=new G,pa=new G,ma=class extends Jn{constructor(e=new Zr,t=new oa){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)sa.fromBufferAttribute(t,e-1),ca.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=sa.distanceTo(ca);e.setAttribute(`lineDistance`,new zr(n,1))}else H(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(r),da.radius+=i,e.ray.intersectsSphere(da)===!1)return;la.copy(r).invert(),ua.copy(e.ray).applyMatrix4(la);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ha(this,e,ua,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ha(this,e,ua,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ha(this,e,ua,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ha(this,e,ua,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ha(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(sa.fromBufferAttribute(s,i),ca.fromBufferAttribute(s,a),n.distanceSqToSegment(sa,ca,fa,pa)>r)return;fa.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(fa);if(!(c<t.near||c>t.far))return{distance:c,point:pa.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ga=class extends si{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_a=new xn,va=new Oi,ya=new Ur,ba=new G,xa=class extends Jn{constructor(e=new Zr,t=new ga){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(r),ya.radius+=i,e.ray.intersectsSphere(ya)===!1)return;_a.copy(r).invert(),va.copy(e.ray).applyMatrix4(_a);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ba.fromBufferAttribute(l,n),Sa(ba,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ba.fromBufferAttribute(l,a),Sa(ba,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Sa(e,t,n,r,i,a,o){let s=va.distanceSqToPoint(e);if(s<n){let n=new G;va.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ca=class extends hn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wa=class extends hn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ta=class extends hn{constructor(e,t,n=ge,r,i,a,o=L,s=L,c,l=De,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ea=class extends Ta{constructor(e,t=ge,n=301,r,i,a=L,o=L,s,c=De){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Da=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Oa=class e extends Zr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new zr(c,3)),this.setAttribute(`normal`,new zr(l,3)),this.setAttribute(`uv`,new zr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ka=class e extends Zr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new G,l=new W;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new zr(a,3)),this.setAttribute(`normal`,new zr(o,3)),this.setAttribute(`uv`,new zr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Aa=class e extends Zr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new zr(u,3)),this.setAttribute(`normal`,new zr(d,3)),this.setAttribute(`uv`,new zr(f,2));function _(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new W,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ja=class e extends Aa{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ma=class e extends Zr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new zr(i,3)),this.setAttribute(`normal`,new zr(i.slice(),3)),this.setAttribute(`uv`,new zr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new G,r=new G,i=new G;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new G;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new G;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new G,t=new G,n=new G,r=new G,o=new W,s=new W,c=new W;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}};function Na(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Pa(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Va(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Ia(a,o,n,s,c,l,0),o}function Pa(e,t,n,r,i){let a;if(i===fo(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=co(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=co(i/r|0,e[i],e[i+1],a);return a&&eo(a,a.next)&&(lo(a),a=a.next),a}function Fa(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(eo(n,n.next)||$a(n.prev,n,n.next)===0)){if(lo(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Ia(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Ka(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Ra(e,r,i,a):La(e))t.push(c.i,e.i,l.i),lo(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=za(Fa(e),t),Ia(e,t,n,r,i,a,2)):o===2&&Ba(e,t,n,r,i,a):Ia(Fa(e),t,n,r,i,a,1);break}}}function La(e){let t=e.prev,n=e,r=e.next;if($a(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Za(i,s,a,c,o,l,m.x,m.y)&&$a(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ra(e,t,n,r){let i=e.prev,a=e,o=e.next;if($a(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Ja(p,m,t,n,r),v=Ja(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Za(s,u,c,d,l,f,y.x,y.y)&&$a(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Za(s,u,c,d,l,f,b.x,b.y)&&$a(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Za(s,u,c,d,l,f,y.x,y.y)&&$a(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Za(s,u,c,d,l,f,b.x,b.y)&&$a(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function za(e,t){let n=e;do{let r=n.prev,i=n.next.next;!eo(r,i)&&to(r,n,n.next,i)&&ao(r,i)&&ao(i,r)&&(t.push(r.i,n.i,i.i),lo(n),lo(n.next),n=e=i),n=n.next}while(n!==e);return Fa(n)}function Ba(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Qa(o,e)){let s=so(o,e);o=Fa(o,o.next),s=Fa(s,s.next),Ia(o,t,n,r,i,a,0),Ia(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Va(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Pa(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Ya(o))}i.sort(Ha);for(let e=0;e<i.length;e++)n=Ua(i[e],n);return n}function Ha(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Ua(e,t){let n=Wa(e,t);if(!n)return t;let r=so(n,e);return Fa(r,r.next),Fa(n,n.next)}function Wa(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(eo(e,n))return n;do{if(eo(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Xa(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);ao(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Ga(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Ga(e,t){return $a(e.prev,e,t.prev)<0&&$a(t.next,e,e.next)<0}function Ka(e,t,n,r){let i=e;do i.z===0&&(i.z=Ja(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,qa(i)}function qa(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Ja(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Ya(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Xa(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Za(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Xa(e,t,n,r,i,a,o,s)}function Qa(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!io(e,t)&&(ao(e,t)&&ao(t,e)&&oo(e,t)&&($a(e.prev,e,t.prev)||$a(e,t.prev,t))||eo(e,t)&&$a(e.prev,e,e.next)>0&&$a(t.prev,t,t.next)>0)}function $a(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function eo(e,t){return e.x===t.x&&e.y===t.y}function to(e,t,n,r){let i=ro($a(e,t,n)),a=ro($a(e,t,r)),o=ro($a(n,r,e)),s=ro($a(n,r,t));return!!(i!==a&&o!==s||i===0&&no(e,n,t)||a===0&&no(e,r,t)||o===0&&no(n,e,r)||s===0&&no(n,t,r))}function no(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ro(e){return e>0?1:e<0?-1:0}function io(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&to(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function ao(e,t){return $a(e.prev,e,e.next)<0?$a(e,t,e.next)>=0&&$a(e,e.prev,t)>=0:$a(e,t,e.prev)<0||$a(e,e.next,t)<0}function oo(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function so(e,t){let n=uo(e.i,e.x,e.y),r=uo(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function co(e,t,n,r){let i=uo(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function lo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function uo(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fo(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var po=class{static triangulate(e,t,n=2){return Na(e,t,n)}},mo=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ho(e),go(n,e);let a=e.length;t.forEach(ho);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,go(n,t[e]);let o=po.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ho(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function go(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var _o=class e extends Ma{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},vo=class e extends Zr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new zr(p,3)),this.setAttribute(`normal`,new zr(m,3)),this.setAttribute(`uv`,new zr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},yo=class e extends Zr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new G,p=new W;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new zr(s,3)),this.setAttribute(`normal`,new zr(c,3)),this.setAttribute(`uv`,new zr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},bo=class e extends Zr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new zr(p,3)),this.setAttribute(`normal`,new zr(m,3)),this.setAttribute(`uv`,new zr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function xo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Co(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Co(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function So(e){let t={};for(let n=0;n<e.length;n++){let r=xo(e[n]);for(let e in r)t[e]=r[e]}return t}function Co(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function wo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function To(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:an.workingColorSpace}var Eo={clone:xo,merge:So},Do=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Oo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ko=class extends si{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Do,this.fragmentShader=Oo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xo(e.uniforms),this.uniformsGroups=wo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new gn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new xn().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ao=class extends ko{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},jo=class extends si{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new q(0xffffff),this.specular=new q(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mo=class extends si{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},No=class extends si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=bt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Po=class extends si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Io(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Lo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ro=class extends Lo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_t,endingEnd:_t}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case vt:i=e,o=2*t-n;break;case yt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case vt:a=e,s=2*n-t;break;case yt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},zo=class extends Lo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Bo=class extends Lo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Vo=class extends Lo{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Wo(n,t,g,y,r);i[p]=Ho(x,o,_,b,m)}return i}};function Ho(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Uo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Wo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ho(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Uo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Go=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Fo(t,this.TimeBufferType),this.values=Fo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fo(e.times,Array),values:Fo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Io(e.settings)&&(n.settings={inTangents:Fo(e.settings.inTangents,Array),outTangents:Fo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Vo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case pt:t=this.InterpolantFactoryMethodDiscrete;break;case mt:t=this.InterpolantFactoryMethodLinear;break;case ht:t=this.InterpolantFactoryMethodSmooth;break;case gt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pt;case this.InterpolantFactoryMethodLinear:return mt;case this.InterpolantFactoryMethodSmooth:return ht;case this.InterpolantFactoryMethodBezier:return gt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Io(this.settings)&&(Ko(this.settings.inTangents,e),Ko(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Io(this.settings)&&(qo(this.settings.inTangents,e),qo(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&At(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ht,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Io(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ko(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function qo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Go.prototype.ValueTypeName=``,Go.prototype.TimeBufferType=Float32Array,Go.prototype.ValueBufferType=Float32Array,Go.prototype.DefaultInterpolation=mt;var Jo=class extends Go{constructor(e,t,n){super(e,t,n)}};Jo.prototype.ValueTypeName=`bool`,Jo.prototype.ValueBufferType=Array,Jo.prototype.DefaultInterpolation=pt,Jo.prototype.InterpolantFactoryMethodLinear=void 0,Jo.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends Go{constructor(e,t,n,r){super(e,t,n,r)}};Yo.prototype.ValueTypeName=`color`;var Xo=class extends Go{constructor(e,t,n,r){super(e,t,n,r)}};Xo.prototype.ValueTypeName=`number`;var Zo=class extends Lo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Zt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Qo=class extends Go{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Zo(this.times,this.values,this.getValueSize(),e)}};Qo.prototype.ValueTypeName=`quaternion`,Qo.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends Go{constructor(e,t,n){super(e,t,n)}};$o.prototype.ValueTypeName=`string`,$o.prototype.ValueBufferType=Array,$o.prototype.DefaultInterpolation=pt,$o.prototype.InterpolantFactoryMethodLinear=void 0,$o.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Go{constructor(e,t,n,r){super(e,t,n,r)}};es.prototype.ValueTypeName=`vector`;var ts=class extends Jn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ns=class extends ts{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Jn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},rs=new xn,is=new G,as=new G,os=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=de,this.map=null,this.mapPass=null,this.matrix=new xn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ra,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new gn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;is.setFromMatrixPosition(e.matrixWorld),t.position.copy(is),as.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(as),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){rs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(rs,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(rs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ss=new G,cs=new Zt,ls=new G,us=class extends Jn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new xn,this.projectionMatrix=new xn,this.projectionMatrixInverse=new xn,this.coordinateSystem=Ot,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ss,cs,ls),ls.x===1&&ls.y===1&&ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ss,cs,ls.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ss,cs,ls),ls.x===1&&ls.y===1&&ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ss,cs,ls.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ds=new G,fs=new W,ps=new W,ms=class extends us{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ht*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ht*2*Math.atan(Math.tan(Vt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,t){return this.getViewBounds(e,fs,ps),t.subVectors(ps,fs)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hs=class extends us{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gs=class extends os{constructor(){super(new hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_s=class extends ts{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Jn.DEFAULT_UP),this.updateMatrix(),this.target=new Jn,this.shadow=new gs}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},vs=class extends Zr{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ys=-90,bs=1,xs=class extends Jn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ms(ys,bs,e,t);r.layers=this.layers,this.add(r);let i=new ms(ys,bs,e,t);i.layers=this.layers,this.add(i);let a=new ms(ys,bs,e,t);a.layers=this.layers,this.add(a);let o=new ms(ys,bs,e,t);o.layers=this.layers,this.add(o);let s=new ms(ys,bs,e,t);s.layers=this.layers,this.add(s);let c=new ms(ys,bs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ss=class extends ms{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Cs=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=ws.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function ws(){this._document.hidden===!1&&this.reset()}var Ts=`\\[\\]\\.:\\/`,Es=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ds=`[^\\[\\]\\.:\\/]`,Os=`[^`+Ts.replace(`\\.`,``)+`]`,ks=`((?:WC+[\\/:])*)`.replace(`WC`,Ds),As=`(WCOD+)?`.replace(`WCOD`,Os),js=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ds),Ms=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ds),Ns=RegExp(`^`+ks+As+js+Ms+`$`),Ps=[`material`,`materials`,`bones`,`map`],Fs=class{constructor(e,t,n){let r=n||Is.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Is=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Es,``)}static parseTrackName(e){let t=Ns.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Ps.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){U(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Is.Composite=Fs,Is.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Is.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Is.prototype.GetterByBindingType=[Is.prototype._getValue_direct,Is.prototype._getValue_array,Is.prototype._getValue_arrayElement,Is.prototype._getValue_toArray],Is.prototype.SetterByBindingTypeAndVersioning=[[Is.prototype._setValue_direct,Is.prototype._setValue_direct_setNeedsUpdate,Is.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Is.prototype._setValue_array,Is.prototype._setValue_array_setNeedsUpdate,Is.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Is.prototype._setValue_arrayElement,Is.prototype._setValue_arrayElement_setNeedsUpdate,Is.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Is.prototype._setValue_fromArray,Is.prototype._setValue_fromArray_setNeedsUpdate,Is.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Ls(e,t,n,r){let i=Rs(r);switch(n){case we:return e*t;case Oe:case ke:return e*t/i.components*i.byteLength;case Ae:case je:return e*t*2/i.components*i.byteLength;case Te:return e*t*3/i.components*i.byteLength;case Ee:case Me:return e*t*4/i.components*i.byteLength;case Ne:case B:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Pe:case V:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ie:case Re:return Math.max(e,16)*Math.max(t,8)/4;case Fe:case Le:return Math.max(e,8)*Math.max(t,8)/2;case ze:case Be:case He:case Ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ve:case We:case Ge:case Ke:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case qe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Je:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Ye:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Xe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ze:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Qe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case $e:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case nt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case rt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case it:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case at:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ot:case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*16;case lt:case ut:return Math.ceil(e/4)*Math.ceil(t/4)*8;case dt:case ft:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Rs(e){switch(e){case de:case fe:return{byteLength:1,components:1};case me:case pe:case ve:return{byteLength:2,components:1};case ye:case be:return{byteLength:2,components:4};case ge:case he:case _e:return{byteLength:4,components:1};case Se:case Ce:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function zs(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Bs(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},X={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},Vs={basic:{uniforms:So([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:So([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:So([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:So([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:So([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new q(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:So([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:So([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:So([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:So([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:So([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:So([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:So([X.common,X.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:So([X.lights,X.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};Vs.physical={uniforms:So([Vs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var Hs={r:0,b:0,g:0},Us=new xn,Ws=new K;Ws.set(-1,0,0,0,1,0,0,0,1);function Gs(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Vi(new Oa(1,1,1),new ko({name:`BackgroundCubeMaterial`,uniforms:xo(Vs.backgroundCube.uniforms),vertexShader:Vs.backgroundCube.vertexShader,fragmentShader:Vs.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Us.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ws),l.material.toneMapped=an.getTransfer(i.colorSpace)!==wt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Vi(new vo(2,2),new ko({name:`BackgroundMaterial`,uniforms:xo(Vs.background.uniforms),vertexShader:Vs.background.vertexShader,fragmentShader:Vs.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=an.getTransfer(i.colorSpace)!==wt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Hs,To(e)),n.buffers.color.setClear(Hs.r,Hs.g,Hs.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Ks(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function qs(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Js(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(H(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Ys(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ai,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Xs=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ca(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Oa(5,5,5),i=new ko({name:`CubemapFromEquirect`,uniforms:xo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Vi(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=R),new xs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Zs=256,Qs=3,$s=20,ec=256,tc=16,nc=3,rc=new G,ic=new q,ac=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xs(1,10,null),this._boxMesh=new Vi(new Oa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=rc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ic));let h=new xs(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Zs,qt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Zs:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=oc(e,!1,!1),n=Math.log2(e)-Qs;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=oc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=fc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=cc(),this._integrationMaterial=lc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/tc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-nc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ec*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=uc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function oc(e,t,n){return new Xs(e,{minFilter:ue,generateMipmaps:t,type:ve,colorSpace:St,depthBuffer:n})}function sc(e,t,n){return new ko({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function cc(){return sc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ec}u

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
	`)}function lc(){return sc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tc}},`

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
	`)}function uc(){return sc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$s}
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
	`)}function dc(){return sc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function fc(){return sc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function pc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Xs(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new ac(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new ac(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function mc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&It(`WebGLRenderer: `+e+` extension not supported.`),t}}}function hc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Rr:Lr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function gc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function _c(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function vc(e,t,n){let r=new WeakMap,i=new gn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new yn(h,p,m,u);g.type=_e,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new W(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function yc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var bc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function xc(e,t,n,r,i,a){let o=new vn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Zr;u.setAttribute(`position`,new zr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new zr([0,2,0,0,2,0],2));let d=new Ao({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Vi(u,d),p=new hs(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new vn(t,n,{type:ve,depthBuffer:!1,stencilBuffer:!1}),c=new vn(t,n,{type:ve,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Ta(t,n),a===!0&&(l.format=z,l.type=xe)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},an.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=bc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Sc=new hn,Cc=new Ta(1,1),wc=new Ea(1),Tc=new yn,Ec=new bn,Dc=new Ca,Oc=[],kc=[],Ac=new Float32Array(16),jc=new Float32Array(9),Mc=new Float32Array(4);function Nc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Oc[i];if(a===void 0&&(a=new Float32Array(i),Oc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Pc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Fc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Ic(e,t){let n=kc[t];n===void 0&&(n=new Int32Array(t),kc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Lc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Rc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Pc(n,t))return;e.uniform2fv(this.addr,t),Fc(n,t)}}function zc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Pc(n,t))return;e.uniform3fv(this.addr,t),Fc(n,t)}}function Bc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Pc(n,t))return;e.uniform4fv(this.addr,t),Fc(n,t)}}function Vc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Pc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Fc(n,t)}else{if(Pc(n,r))return;Mc.set(r),e.uniformMatrix2fv(this.addr,!1,Mc),Fc(n,r)}}function Hc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Pc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Fc(n,t)}else{if(Pc(n,r))return;jc.set(r),e.uniformMatrix3fv(this.addr,!1,jc),Fc(n,r)}}function Uc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Pc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Fc(n,t)}else{if(Pc(n,r))return;Ac.set(r),e.uniformMatrix4fv(this.addr,!1,Ac),Fc(n,r)}}function Wc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Gc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Pc(n,t))return;e.uniform2iv(this.addr,t),Fc(n,t)}}function Kc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Pc(n,t))return;e.uniform3iv(this.addr,t),Fc(n,t)}}function qc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Pc(n,t))return;e.uniform4iv(this.addr,t),Fc(n,t)}}function Jc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Yc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Pc(n,t))return;e.uniform2uiv(this.addr,t),Fc(n,t)}}function Xc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Pc(n,t))return;e.uniform3uiv(this.addr,t),Fc(n,t)}}function Zc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Pc(n,t))return;e.uniform4uiv(this.addr,t),Fc(n,t)}}function Qc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function $c(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Qc(Cc):Sc,n.setTexture2D(t||a,i)}function el(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Ec,i)}function tl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Qc(wc):Dc,n.setTextureCube(t||a,i)}function nl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Tc,i)}function rl(e){switch(e){case 5126:return Lc;case 35664:return Rc;case 35665:return zc;case 35666:return Bc;case 35674:return Vc;case 35675:return Hc;case 35676:return Uc;case 5124:case 35670:return Wc;case 35667:case 35671:return Gc;case 35668:case 35672:return Kc;case 35669:case 35673:return qc;case 5125:return Jc;case 36294:return Yc;case 36295:return Xc;case 36296:return Zc;case 35678:case 36198:case 36298:case 36306:case 35682:return $c;case 35679:case 36299:case 36307:return el;case 35680:case 36300:case 36308:case 36293:return tl;case 36289:case 36303:case 36311:case 36292:return nl}}function il(e,t){e.uniform1fv(this.addr,t)}function al(e,t){let n=Nc(t,this.size,2);e.uniform2fv(this.addr,n)}function ol(e,t){let n=Nc(t,this.size,3);e.uniform3fv(this.addr,n)}function sl(e,t){let n=Nc(t,this.size,4);e.uniform4fv(this.addr,n)}function cl(e,t){let n=Nc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ll(e,t){let n=Nc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ul(e,t){let n=Nc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function dl(e,t){e.uniform1iv(this.addr,t)}function fl(e,t){e.uniform2iv(this.addr,t)}function pl(e,t){e.uniform3iv(this.addr,t)}function ml(e,t){e.uniform4iv(this.addr,t)}function hl(e,t){e.uniform1uiv(this.addr,t)}function gl(e,t){e.uniform2uiv(this.addr,t)}function _l(e,t){e.uniform3uiv(this.addr,t)}function vl(e,t){e.uniform4uiv(this.addr,t)}function yl(e,t,n){let r=this.cache,i=t.length,a=Ic(n,i);Pc(r,a)||(e.uniform1iv(this.addr,a),Fc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Qc(Cc):Sc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function bl(e,t,n){let r=this.cache,i=t.length,a=Ic(n,i);Pc(r,a)||(e.uniform1iv(this.addr,a),Fc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Ec,a[e])}function xl(e,t,n){let r=this.cache,i=t.length,a=Ic(n,i);Pc(r,a)||(e.uniform1iv(this.addr,a),Fc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Qc(wc):Dc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Sl(e,t,n){let r=this.cache,i=t.length,a=Ic(n,i);Pc(r,a)||(e.uniform1iv(this.addr,a),Fc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Tc,a[e])}function Cl(e){switch(e){case 5126:return il;case 35664:return al;case 35665:return ol;case 35666:return sl;case 35674:return cl;case 35675:return ll;case 35676:return ul;case 5124:case 35670:return dl;case 35667:case 35671:return fl;case 35668:case 35672:return pl;case 35669:case 35673:return ml;case 5125:return hl;case 36294:return gl;case 36295:return _l;case 36296:return vl;case 35678:case 36198:case 36298:case 36306:case 35682:return yl;case 35679:case 36299:case 36307:return bl;case 35680:case 36300:case 36308:case 36293:return xl;case 36289:case 36303:case 36311:case 36292:return Sl}}var wl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rl(t.type)}},Tl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cl(t.type)}},El=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Dl=/(\w+)(\])?(\[|\.)?/g;function Ol(e,t){e.seq.push(t),e.map[t.id]=t}function kl(e,t,n){let r=e.name,i=r.length;for(Dl.lastIndex=0;;){let a=Dl.exec(r),o=Dl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ol(n,l===void 0?new wl(s,e,t):new Tl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new El(s),Ol(n,e)),n=e}}}var Al=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);kl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function jl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Ml=37297,Nl=0;function Pl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Fl=new K;function Il(e){an._getMatrix(Fl,an.workingColorSpace,e);let t=`mat3( ${Fl.elements.map(e=>e.toFixed(4))} )`;switch(an.getTransfer(e)){case Ct:return[t,`LinearTransferOETF`];case wt:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Ll(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Pl(e.getShaderSource(t),r)}return i}function Rl(e,t){let n=Il(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var zl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Bl(e,t){let n=zl[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Vl=new G;function Hl(){return an.getLuminanceCoefficients(Vl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Vl.x.toFixed(4)}, ${Vl.y.toFixed(4)}, ${Vl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Ul(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Kl).join(`
`)}function Wl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Gl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Kl(e){return e!==``}function ql(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yl=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xl(e){return e.replace(Yl,Zl)}function Zl(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Xl(n)}var Ql=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $l(e){return e.replace(Ql,eu)}function eu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function tu(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var nu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function ru(e){return nu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var iu={302:`ENVMAP_MODE_REFRACTION`};function au(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:iu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var ou={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function su(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:ou[e.combine]||`ENVMAP_BLENDING_NONE`}function cu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=ru(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=au(n),d=su(n),f=Ul(n),p=Wl(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Kl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Kl).join(`
`),g.length>0&&(g+=`
`)):(h=[tu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Kl).join(`
`),g=[tu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:Bl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,Rl(`linearToOutputTexel`,n.outputColorSpace),Hl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Kl).join(`
`)),o=Xl(o),o=ql(o,n),o=Jl(o,n),s=Xl(s),s=ql(s,n),s=Jl(s,n),o=$l(o),s=$l(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=jl(i,i.VERTEX_SHADER,v),x=jl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Ll(i,b,`vertex`),n=Ll(i,x,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Al(i,m),w=Gl(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Ml)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Nl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var lu=0,uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new du(e),t.set(e,n)),n}},du=class{constructor(e){this.id=lu++,this.code=e,this.usedTimes=0}};function fu(e){return e===1030||e===37490||e===36285}function pu(e,t,n,r,i,a){let o=new Mn,s=new uu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Vs[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,ee=!!i.matcap,F=!!b,I=F&&b.isPMREMTexture===!0,te=!!i.aoMap,ne=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,L=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,R=i.clearcoat>0,le=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=ce&&!!i.anisotropyMap,ge=R&&!!i.clearcoatMap,_e=R&&!!i.clearcoatNormalMap,ve=R&&!!i.clearcoatRoughnessMap,ye=le&&!!i.diffuseRoughnessMap,be=fe&&!!i.iridescenceMap,xe=fe&&!!i.iridescenceThicknessMap,Se=pe&&!!i.sheenColorMap,Ce=pe&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,Ee=!!i.specularIntensityMap,De=me&&!!i.transmissionMap,z=me&&!!i.thicknessMap,Oe=!!i.gradientMap,ke=!!i.alphaMap,Ae=i.alphaTest>0,je=!!i.alphaHash,Me=!!i.extensions,Ne=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ne=e.toneMapping);let B=I?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Pe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:an.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:ee,envMap:F,envMapMode:F&&b.mapping,envMapPMREM:I,envMapMaxLod:I?B.length-1:null,envMapSize:I?B[0].width:null,aoMap:te,lightMap:ne,bumpMap:re,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&fu(i.normalMap.format),metalnessMap:L,roughnessMap:se,anisotropy:ce,anisotropyMap:he,clearcoat:R,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:le,diffuseRoughnessMap:ye,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:pe,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:me,transmissionMap:De,thicknessMap:z,gradientMap:Oe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ke,alphaTest:Ae,alphaHash:je,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:te&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:L&&p(i.metalnessMap.channel),roughnessMapUv:se&&p(i.roughnessMap.channel),anisotropyMapUv:he&&p(i.anisotropyMap.channel),clearcoatMapUv:ge&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:be&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:Te&&p(i.specularColorMap.channel),specularIntensityMapUv:Ee&&p(i.specularIntensityMap.channel),transmissionMapUv:De&&p(i.transmissionMap.channel),thicknessMapUv:z&&p(i.thicknessMap.channel),alphaMapUv:ke&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ie||ce),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||ke),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&an.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&an.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Me&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Me&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Vs[t];n=Eo.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new cu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function mu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function hu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function gu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _u(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||hu),r.length>1&&r.sort(t||gu),i.length>1&&i.sort(t||gu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function vu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new _u,e.set(t,[i])):n>=r.length?(i=new _u,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function yu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new q};break;case`SpotLight`:n={position:new G,direction:new G,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function bu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var xu=0;function Su(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Cu(e){let t=new yu,n=bu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new G);let i=new G,a=new xn,o=new xn;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Su);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=xu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function wu(e){let t=new Cu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Tu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new wu(e),t.set(n,[a])):r>=i.length?(a=new wu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Eu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Du=`uniform sampler2D shadow_pass;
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
}`,Ou=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],ku=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Au=new xn,ju=new G,Mu=new G;function Nu(e,t,n){let r=new ra,i=new W,a=new W,o=new gn,s=new No,c=new Po,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new ko({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:Eu,fragmentShader:Du}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Zr;m.setAttribute(`position`,new J(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Vi(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){H(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new vn(i.x,i.y,{format:Ae,type:ve,minFilter:R,magFilter:R,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Ta(i.x,i.y,_e),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=De,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=L,d.map.depthTexture.magFilter=L}else l.isPointLight?(d.map=new Xs(i.x),d.map.depthTexture=new Ea(i.x,ge)):(d.map=new vn(i.x,i.y),d.map.depthTexture=new Ta(i.x,i.y,ge)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=De,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=R,d.map.depthTexture.magFilter=R):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=L,d.map.depthTexture.magFilter=L);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ju.setFromMatrixPosition(l.matrixWorld),e.position.copy(ju),Mu.copy(e.position),Mu.add(Ou[t]),e.up.copy(ku[t]),e.lookAt(Mu),e.updateMatrixWorld(),n.makeTranslation(-ju.x,-ju.y,-ju.z),Au.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Au,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new vn(i.x,i.y,{format:Ae,type:ve}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Pu(e,t){function n(){let t=!1,n=new gn,r=null,i=new gn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Rt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(ee)[1]),N=P>=1);let F=null,I={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new gn().fromArray(te),ie=new gn().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),L(e.DEPTH_TEST),o.setFunc(3),me(!1),he(1),L(e.CULL_FACE),fe(0);function L(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function se(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ce(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function R(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function le(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(se(e.BLEND),g=!1);else if(g===!1&&(L(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ue[n],ue[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function pe(t,n){t.side===2?se(e.CULL_FACE):L(e.CULL_FACE);let r=t.side===1;n&&(r=!r),me(r),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)}function me(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function he(t){t===0?se(e.CULL_FACE):(L(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ge(t){t!==k&&(N&&e.lineWidth(t),k=t)}function _e(t,n,r){t?(L(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):se(e.POLYGON_OFFSET_FILL)}function ve(t){t?L(e.SCISSOR_TEST):se(e.SCISSOR_TEST)}function ye(t){t===void 0&&(t=e.TEXTURE0+M-1),F!==t&&(e.activeTexture(t),F=t)}function be(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+M-1:F);let i=I[r];i===void 0&&(i={type:void 0,texture:void 0},I[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)}function xe(){let t=I[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Se(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Ce(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function we(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Te(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function z(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Oe(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function ke(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}}function Ae(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}}function je(t){return d[t]===void 0?e.getParameter(t):d[t]}function Me(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ne(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))}function B(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))}function Pe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function V(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Fe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},F=null,I={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:L,disable:se,bindFramebuffer:ce,drawBuffers:R,useProgram:le,setBlending:fe,setMaterial:pe,setFlipSided:me,setCullFace:he,setLineWidth:ge,setPolygonOffset:_e,setScissorTest:ve,activeTexture:ye,bindTexture:be,unbindTexture:xe,compressedTexImage2D:Se,compressedTexImage3D:Ce,texImage2D:ke,texImage3D:Ae,pixelStorei:Me,getParameter:je,updateUBOMapping:Pe,uniformBlockBinding:V,texStorage2D:z,texStorage3D:Oe,texSubImage2D:we,texSubImage3D:Te,compressedTexSubImage2D:Ee,compressedTexSubImage3D:De,scissor:Ne,viewport:B,reset:Fe}}function Fu(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new W,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):jt(`canvas`)}function v(e,t,n){let r=1,i=Ee(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ct:an.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function ee(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function F(t,i){let a=r.get(t);if(t.isVideoTexture&&we(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function I(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let te={[ie]:e.REPEAT,[ae]:e.CLAMP_TO_EDGE,[oe]:e.MIRRORED_REPEAT},ne={[L]:e.NEAREST,[se]:e.NEAREST_MIPMAP_NEAREST,[ce]:e.NEAREST_MIPMAP_LINEAR,[R]:e.LINEAR,[le]:e.LINEAR_MIPMAP_NEAREST,[ue]:e.LINEAR_MIPMAP_LINEAR},re={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&H(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ne[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ne[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,re[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ee(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function he(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=fe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=an.getPrimaries(an.workingColorSpace),r=o.colorSpace===``?null:an.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=Te(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);de(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===z,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&me(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=Ls(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=Ls(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=Ee(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=Ee(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ge(t,o,s){if(o.image.length!==6)return;let c=fe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=an.getPrimaries(an.workingColorSpace),r=o.colorSpace===``?null:an.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Te(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);de(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===z,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Ee(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function _e(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Se(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?I(i.depthTexture,0):F(i.depthTexture,0);let u=c.__webglTexture,d=Se(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ye(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ye(i.__webglFramebuffer[0],t,0):ye(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ve(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ve(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let xe=[];function Se(e){return Math.min(i.maxSamples,e.samples)}function Ce(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function we(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function Te(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(an.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ee(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=F,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=I,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&_e(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&be(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ce(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)_e(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else _e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),de(c,a),_e(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)_e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else _e(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&be(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ce(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(xe.length=0,xe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&xe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,xe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ce,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function Iu(e,t){function n(n,r=``){let i,a=an.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Lu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ru=`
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

}`,zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Da(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ko({vertexShader:Lu,fragmentShader:Ru,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Vi(new vo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bu=class extends zt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new zu,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new W,C=null,w=null,T=new ms;T.viewport=new gn;let E=new ms;E.viewport=new gn;let D=[T,E],O=new Ss,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Zn,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Zn,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Zn,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?z:De,a=_.stencil?xe:ge);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new vn(d.textureWidth,d.textureHeight,{format:Ee,type:de,depthTexture:new Ta(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new vn(f.framebufferWidth,f.framebufferHeight,{format:Ee,type:de,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ee(e,O,i)};function ee(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Ht*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let F=null;function I(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new ms,o.layers.enable(n),o.viewport=new gn,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Da,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}F&&F(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let te=new zs;te.setAnimationLoop(I),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}},Vu=new xn,Hu=new K;Hu.set(-1,0,0,0,1,0,0,0,1);function Uu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,To(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Vu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Hu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Wu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Gu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ku=null;function qu(){return Ku===null&&(Ku=new Wi(Gu,16,16,Ae,ve),Ku.name=`DFG_LUT`,Ku.minFilter=R,Ku.magFilter=R,Ku.wrapS=ae,Ku.wrapT=ae,Ku.generateMipmaps=!1,Ku.needsUpdate=!0),Ku}var Ju=class{constructor(e={}){let{canvas:t=Mt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=de}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Me,je,ke]),g=new Set([de,ge,me,xe,ye,be]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=xt;let j=0,M=0,N=null,P=-1,ee=null,F=new gn,I=new gn,te=null,ne=new q(0),re=0,ie=t.width,ae=t.height,oe=1,L=null,se=null,ce=new gn(0,0,ie,ae),R=new gn(0,0,ie,ae),le=!1,fe=new ra,pe=new aa,he=!1,_e=!1,Se=new xn,Ce=new G,we=new gn,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function De(){return N===null?oe:1}let z=n;function Oe(e,n){return t.getContext(e,n)}let Ae,Ne,B,Pe,V,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,tt,!1),t.addEventListener(`webglcontextrestored`,nt,!1),t.addEventListener(`webglcontextcreationerror`,rt,!1),z===null){let t=`webgl2`;if(z=Oe(t,e),z===null)throw Oe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}$e()}catch(e){throw t.removeEventListener(`webglcontextlost`,tt,!1),t.removeEventListener(`webglcontextrestored`,nt,!1),t.removeEventListener(`webglcontextcreationerror`,rt,!1),U(`WebGLRenderer: `+e.message),e}function $e(){Ae=new mc(z),Ae.init(),Xe=new Iu(z,Ae),Ne=new Js(z,Ae,e,Xe),B=new Pu(z,Ae),Ne.reversedDepthBuffer&&d&&B.buffers.depth.setReversed(!0),O=z.createFramebuffer(),k=z.createFramebuffer(),A=z.createFramebuffer(),Pe=new _c(z),V=new mu,Fe=new Fu(z,Ae,B,V,Ne,Xe,Pe),Ie=new pc(T),Le=new Bs(z),Ze=new Ks(z,Le),Re=new hc(z,Le,Pe,Ze),ze=new yc(z,Re,Le,Ze,Pe),qe=new vc(z,Ne,Fe),We=new Ys(V),Be=new pu(T,Ie,Ae,Ne,Ze,We),Ve=new Uu(T,V),He=new vu,Ue=new Tu(Ae),Ke=new Gs(T,Ie,B,ze,p,s),Ge=new Nu(T,ze,Ne),Qe=new Wu(z,Pe,Ne,B),Je=new qs(z,Ae,Pe),Ye=new gc(z,Ae,Pe),Pe.programs=Be.programs,T.capabilities=Ne,T.extensions=Ae,T.properties=V,T.renderLists=He,T.shadowMap=Ge,T.state=B,T.info=Pe}m!==1009&&(w=new xc(m,t.width,t.height,o,r,i));let et=new Bu(T,z);this.xr=et,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=Ae.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ae.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(e){e!==void 0&&(oe=e,this.setSize(ie,ae,!1))},this.getSize=function(e){return e.set(ie,ae)},this.setSize=function(e,n,r=!0){et.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(ie=e,ae=n,t.width=Math.floor(e*oe),t.height=Math.floor(n*oe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ie*oe,ae*oe).floor()},this.setDrawingBufferSize=function(e,n,r){ie=e,ae=n,oe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(F)},this.getViewport=function(e){return e.copy(ce)},this.setViewport=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),B.viewport(F.copy(ce).multiplyScalar(De()).round())},this.getScissor=function(e){return e.copy(R)},this.setScissor=function(e,t,n,r){e.isVector4?R.set(e.x,e.y,e.z,e.w):R.set(e,t,n,r),B.scissor(I.copy(R).multiplyScalar(De()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(e){B.setScissorTest(le=e)},this.setOpaqueSort=function(e){L=e},this.setTransparentSort=function(e){se=e},this.getClearColor=function(e){return e.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor(...arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Ke.getClearColor(),r=Ke.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,z.clearBufferuiv(z.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,z.clearBufferiv(z.COLOR,0,v))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,tt,!1),t.removeEventListener(`webglcontextrestored`,nt,!1),t.removeEventListener(`webglcontextcreationerror`,rt,!1),Ke.dispose(),He.dispose(),Ue.dispose(),Fe.dispose(),V.dispose(),Ie.dispose(),ze.dispose(),Re.dispose(),Ze.dispose(),Qe.dispose(),Be.dispose(),et.dispose(),et.removeEventListener(`sessionstart`,ut),et.removeEventListener(`sessionend`,dt),ft.stop()};function tt(e){e.preventDefault(),Pt(`WebGLRenderer: Context Lost.`),E=!0}function nt(){Pt(`WebGLRenderer: Context Restored.`),E=!1;let e=Pe.autoReset,t=Ge.enabled,n=Ge.autoUpdate,r=Ge.needsUpdate,i=Ge.type;$e(),Pe.autoReset=e,Ge.enabled=t,Ge.autoUpdate=n,Ge.needsUpdate=r,Ge.type=i}function rt(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function it(e){let t=e.target;t.removeEventListener(`dispose`,it),at(t)}function at(e){ot(e),V.remove(e)}function ot(e){let t=V.get(e).programs;t!==void 0&&(t.forEach(function(e){Be.releaseProgram(e)}),e.isShaderMaterial&&Be.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Te);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=wt(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Re.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ze.setup(i,r,s,n,c);let h,g=Je;if(c!==null&&(h=Le.get(c),g=Ye,g.setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*De()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*De()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(Ae.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Le.get(c).bytesPerElement:1,o=V.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function st(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),he===!0&&We.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,yt(e,t,r),e.side=0,e.needsUpdate=!0,yt(e,t,r),e.side=2):yt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Ue.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),_e=this.localClippingEnabled,he=We.init(this.clippingPlanes,_e),he===!0&&We.setGlobalState(this.clippingPlanes,t),D!==null&&Ge.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];st(o,n,t,e),r.add(o)}else st(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=V.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ae.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ct=null;function lt(e){ct&&ct(e)}function ut(){ft.stop()}function dt(){ft.start()}let ft=new zs;ft.setAnimationLoop(lt),typeof self<`u`&&ft.setContext(self),this.setAnimationLoop=function(e){ct=e,et.setAnimationLoop(e),e===null?ft.stop():ft.start()},et.addEventListener(`sessionstart`,ut),et.addEventListener(`sessionend`,dt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=et.enabled===!0&&et.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(t),t=et.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=Ue.get(e,C.length),x.init(t),x.state.textureUnits=Fe.getTextureUnits(),C.push(x),Se.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?pe.setFromArrayCamera(t):fe.setFromProjectionMatrix(Se,Ot,t.reversedDepth),_e=this.localClippingEnabled,he=We.init(this.clippingPlanes,_e),b=He.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&pt(e,t,-1/0,T.sortObjects)}pt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(L,se),Ee=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Ee&&Ke.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),he===!0&&We.beginShadows();let i=x.state.shadowsArray;if(Ge.render(i,e,t),he===!0&&We.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ht(n,r,e,i[t]);Ee&&Ke.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];mt(b,e,n,n.viewport)}}else r.length>0&&ht(n,r,e,t),Ee&&Ke.render(e),mt(b,e,t)}N!==null&&M===0&&(Fe.updateMultisampleRenderTarget(N),Fe.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Ze.resetDefaultState(),P=-1,ee=null,C.pop(),C.length>0?(x=C[C.length-1],Fe.setTextureUnits(x.state.textureUnits),he===!0&&We.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function pt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&we.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Se);let i=ze.update(e),a=e.material;a.visible&&b.push(e,i,a,n,we.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ze.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),we.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),we.copy(e.boundingSphere.center)),we.applyMatrix4(e.matrixWorld).applyMatrix4(Se)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,we.z,s,t)}}else a.visible&&b.push(e,i,a,n,we.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)pt(i[e],t,n,r)}function mt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),he===!0&&We.setGlobalState(T.clippingPlanes,n),r&&B.viewport(F.copy(r)),i.length>0&&gt(i,t,n),a.length>0&&gt(a,t,n),o.length>0&&gt(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function ht(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ae.has(`EXT_color_buffer_half_float`)||Ae.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new vn(1,1,{generateMipmaps:!0,type:e?ve:de,minFilter:ue,samples:Math.max(4,Ne.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:an.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||F;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ne),re=T.getClearAlpha(),re<1&&T.setClearColor(0xffffff,.5),T.clear(),Ee&&Ke.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),he===!0&&We.setGlobalState(T.clippingPlanes,r),gt(e,n,r),Fe.updateMultisampleRenderTarget(a),Fe.updateRenderTargetMipmap(a),Ae.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,_t(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Fe.updateMultisampleRenderTarget(a),Fe.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ne,re),d!==void 0&&(r.viewport=d),T.toneMapping=u}function gt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&_t(o,t,n,s,l,c)}}function _t(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function vt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function yt(e,t,n){t.isScene!==!0&&(t=Te);let r=V.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Be.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Be.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ie.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,it),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ct(e,s),d}else s.uniforms=Be.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Be.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=We.uniform),Ct(e,s),r.needsLights=Et(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=vt(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function bt(e,t,n,r,i){let a=V.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=yt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function St(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Al.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ct(e,t){let n=V.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function wt(e,t,n,r,i){t.isScene!==!0&&(t=Te),Fe.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:an.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ie.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=V.get(r),b=x.state.lights;if(he===!0&&(_e===!0||e!==ee)){let t=e===ee&&r.id===P;We.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==We.numPlanes||v.numIntersection!==We.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===vt(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?bt(r,t,i,s,h):yt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(B.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==P&&(P=r.id,O=!0),E||ee!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(z,`projectionMatrix`,e.projectionMatrix),A.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(z,Ce.setFromMatrixPosition(e.matrixWorld)),Ne.logarithmicDepthBuffer&&A.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),ee!==e&&(ee=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(z,`sunShadowMap`,b.state.sunShadowMap,Fe),b.state.directionalShadowMap.length>0&&A.setValue(z,`directionalShadowMap`,b.state.directionalShadowMap,Fe),b.state.spotShadowMap.length>0&&A.setValue(z,`spotShadowMap`,b.state.spotShadowMap,Fe),b.state.pointShadowMap.length>0&&A.setValue(z,`pointShadowMap`,b.state.pointShadowMap,Fe)),i.isSkinnedMesh){A.setOptional(z,i,`bindMatrix`),A.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(z,`boneTexture`,e.boneTexture,Fe))}i.isBatchedMesh&&(A.setOptional(z,i,`batchingTexture`),A.setValue(z,`batchingTexture`,i._matricesTexture,Fe),A.setOptional(z,i,`batchingIdTexture`),A.setValue(z,`batchingIdTexture`,i._indirectTexture,Fe),A.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(z,`batchingColorTexture`,i._colorsTexture,Fe));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&qe.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=qu()),O){if(A.setValue(z,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&Tt(j,k),a&&r.fog===!0&&Ve.refreshFogUniforms(j,a),Ve.refreshMaterialUniforms(j,r,oe,ae,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}Al.upload(z,St(v),j,Fe)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Al.upload(z,St(v),j,Fe),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(z,`center`,i.center),A.setValue(z,`modelViewMatrix`,i.modelViewMatrix),A.setValue(z,`normalMatrix`,i.normalMatrix),A.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Qe.update(n,w),Qe.bind(n,w)}}return w}function Tt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Et(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=V.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),V.get(e.texture).__webglTexture=t,V.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=V.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=V.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),F.copy(e.viewport),I.copy(e.scissor),te=e.scissorTest,B.viewport(F),B.scissor(I),B.setScissorTest(te),P=-1;return}if(o.__webglFramebuffer===void 0)Fe.setupRenderTarget(e);else if(o.__hasExternalTextures)Fe.rebindTextures(e,V.get(e.texture).__webglTexture,V.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&V.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Fe.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=V.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Fe.useMultisampledRTT(e)===!1?V.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,F.copy(e.viewport),I.copy(e.scissor),te=e.scissorTest}else F.copy(ce).multiplyScalar(oe).floor(),I.copy(R).multiplyScalar(oe).floor(),te=le;if(n!==0&&(r=O),B.bindFramebuffer(z.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(F),B.scissor(I),B.setScissorTest(te),i){let r=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=V.get(e.textures[t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}P=-1};function Dt(e){let t=V.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ne.textureFormatReadable(e.format),t.__typeReadable=Ne.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){B.bindFramebuffer(z.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=Dt(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,Xe.convert(c),Xe.convert(l),a)}finally{let e=N===null?null:V.get(N).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){B.bindFramebuffer(z.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let d=Dt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,Xe.convert(l),Xe.convert(u),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let p=N===null?null:V.get(N).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,p);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Lt(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(f),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Fe.setTexture2D(e,0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Xe.convert(t.format),_=Xe.convert(t.type),v;t.isData3DTexture?(Fe.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Fe.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(Fe.setTexture2D(t,0),v=z.TEXTURE_2D),B.activeTexture(z.TEXTURE0),B.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(z.UNPACK_ROW_LENGTH),b=B.getParameter(z.UNPACK_IMAGE_HEIGHT),x=B.getParameter(z.UNPACK_SKIP_PIXELS),S=B.getParameter(z.UNPACK_SKIP_ROWS),C=B.getParameter(z.UNPACK_SKIP_IMAGES);B.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(z.UNPACK_SKIP_PIXELS,l),B.pixelStorei(z.UNPACK_SKIP_ROWS,u),B.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=V.get(e),r=V.get(t),h=V.get(n.__renderTarget),g=V.get(r.__renderTarget);B.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.DEPTH_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||V.has(e)){let n=V.get(e),r=V.get(t);B.bindFramebuffer(z.READ_FRAMEBUFFER,k),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.COLOR_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(z.UNPACK_ROW_LENGTH,y),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(z.UNPACK_SKIP_PIXELS,x),B.pixelStorei(z.UNPACK_SKIP_ROWS,S),B.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&z.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){V.get(e).__webglFramebuffer===void 0&&Fe.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Fe.setTextureCube(e,0):e.isData3DTexture?Fe.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Fe.setTexture2DArray(e,0):Fe.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,B.reset(),Ze.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ot}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=an._getDrawingBufferColorSpace(e),t.unpackColorSpace=an._getUnpackColorSpace()}},Yu=4;function Xu(e,t){let n=(t-e)%360;return n>180&&(n-=360),n<=-180&&(n+=360),n}function Zu(e,t,n){return((e+Xu(e,t)*n)%360+360)%360}var Qu=class{t=new Float64Array(Yu);x=new Float64Array(Yu);y=new Float64Array(Yu);h=new Float64Array(Yu);hdg=new Float64Array(Yu);ref=new Float64Array(Yu);slip=new Float64Array(Yu);n=0;seen=0;push(e){if(this.n>0&&e.t<=this.t[this.n-1]){let t=this.n-1;if(e.t<this.t[t]-1e-6)this.n=0;else{this.set(t,e);return}}if(this.n===Yu){for(let e=1;e<Yu;e++)this.t[e-1]=this.t[e],this.x[e-1]=this.x[e],this.y[e-1]=this.y[e],this.h[e-1]=this.h[e],this.hdg[e-1]=this.hdg[e],this.ref[e-1]=this.ref[e],this.slip[e-1]=this.slip[e];this.n--}this.set(this.n,e),this.n++}set(e,t){this.t[e]=t.t,this.x[e]=t.x,this.y[e]=t.y,this.h[e]=t.h,this.hdg[e]=t.hdg,this.ref[e]=t.ref??1,this.slip[e]=t.slip??0}sample(e,t,n=.5){let r=this.n;if(r===0)return!1;if(r===1||e<=this.t[0])return t.x=this.x[0],t.y=this.y[0],t.h=this.h[0],t.hdg=this.hdg[0],t.ref=this.ref[0],t.slip=this.slip[0],r===1?(t.fpa=0,t.turn=0,t.speed=0,t.course=this.hdg[0]):this.rates(0,1,t),!0;let i=r-2;for(let t=0;t<r-1;t++)if(e<=this.t[t+1]){i=t;break}let a=i+1,o=this.t[a]-this.t[i],s=o>1e-9?(e-this.t[i])/o:1;return s>1&&(s=Math.min(s,1+n/Math.max(o,1e-9))),t.x=this.x[i]+(this.x[a]-this.x[i])*s,t.y=this.y[i]+(this.y[a]-this.y[i])*s,t.h=Math.max(0,this.h[i]+(this.h[a]-this.h[i])*s),t.hdg=Zu(this.hdg[i],this.hdg[a],s),t.ref=Math.max(0,Math.min(1,this.ref[i]+(this.ref[a]-this.ref[i])*s)),t.slip=this.slip[i]+(this.slip[a]-this.slip[i])*s,this.rates(i,a,t),!0}rates(e,t,n){let r=this.t[t]-this.t[e];if(r<=1e-9){n.fpa=0,n.turn=0,n.speed=0,n.course=this.hdg[t];return}let i=Math.hypot(this.x[t]-this.x[e],this.y[t]-this.y[e])*1852,a=this.h[t]-this.h[e];n.speed=i/r,n.course=i>.05?(Math.atan2(this.x[t]-this.x[e],this.y[t]-this.y[e])*180/Math.PI+360)%360:this.hdg[t],n.fpa=i>.5?Math.atan2(a,i)*180/Math.PI:0,n.turn=(Xu(this.hdg[e],this.hdg[t])-(this.slip[t]-this.slip[e]))/r}latest(){return this.n?this.t[this.n-1]:-1/0}},$u=class{lag;t=0;started=!1;constructor(e=.25){this.lag=e}advance(e,t,n){let r=n-this.lag;if(!this.started||Math.abs(r-this.t)>1.5)return this.t=r,this.started=!0,this.t;if(t>0){this.t+=e*t;let n=r-this.t;this.t+=n*Math.min(1,e*4)}else this.t+=(n-this.t)*Math.min(1,e*6);return this.t>n+.25&&(this.t=n+.25),this.t}},ed=1852,td=.3048,Z=Math.PI/180;function nd(e){return e*ed}function rd(e){return-e*ed}function id(e){return-e*Z}function ad(e,t){let n=Math.atan2(e,-t)/Z;return n<0?n+360:n}function od(e,t){return Math.max(0,(e-t)*td)}var sd=1.2,cd=.28,ld=(e,t,n)=>e<t?t:e>n?n:e;function ud(e){let t=ld(e,0,1);return t*t*t*(t*(t*6-15)+10)}function dd(e,t,n,r){return t+(e-t)*Math.exp(-n*r)}function fd(e,t,n,r){return Zu(e,t,1-Math.exp(-n*r))}function pd(e,t){let n=t.x-e.x,r=t.y-e.y,i=t.z-e.z,a=Math.hypot(n,i);return{yaw:a<1e-6?0:ad(n,i),pitch:Math.atan2(r,Math.max(a,1e-6))/Z}}function md(e,t,n=1){return ld(2*Math.atan(t/2/Math.max(e,1))/Z/cd*n,sd,50)}var hd=.3,gd=3e3;function _d(e,t,n,r){let i=pd(e,t),a=md(Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z),t.size,n),o=ud((t.y-4)/50),s=Math.atan2(Math.max(e.y,10),gd)/Z,c=Math.min(30,Math.max(0,i.pitch+s)/.8)*Math.sqrt(Math.min(1,n)),l=ld(Math.max(a,c*o),sd,75);return r.yaw=i.yaw,r.pitch=ld(i.pitch-hd*l*o,-85,60),r.fov=l,r}function vd(e,t,n,r,i){let a=Math.cos(n*Z);return i.x=e.x+Math.sin(t*Z)*a*r,i.y=Math.max(2,e.y+Math.sin(n*Z)*r),i.z=e.z-Math.cos(t*Z)*a*r,i}function yd(e,t,n,r,i=0){return r.x=e.x+(t.x-e.x)*n,r.y=e.y+(t.y-e.y)*n+Math.sin(Math.PI*n)*i,r.z=e.z+(t.z-e.z)*n,r.yaw=Zu(e.yaw,t.yaw,n),r.pitch=e.pitch+(t.pitch-e.pitch)*n,r.fov=Math.exp(Math.log(e.fov)+(Math.log(t.fov)-Math.log(e.fov))*n),r}function bd(e,t){let n=Math.abs(Xu(e.yaw,t.yaw))+Math.abs(t.pitch-e.pitch),r=Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z),i=Math.abs(Math.log(t.fov/e.fov));return ld(.55+n/150+r/2500+i*.3,.6,2.4)}function xd(e,t){let n=Math.hypot(t.x-e.x,t.z-e.z);return n<50?0:Math.min(350,n*.12)}var Sd=(e,t)=>(t.x=e.x,t.y=e.y,t.z=e.z,t.yaw=e.yaw,t.pitch=e.pitch,t.fov=e.fov,t),Cd=class{mode=`look`;eye={x:0,y:0,z:0};eyeId=`tower`;look={yaw:0,pitch:-5,fov:45};lookT={yaw:0,pitch:-5,fov:45};followZoom=1;followZoomT=1;orbitAz=0;orbitEl=8;orbitDist=1;orbitDistT=1;pose={x:0,y:0,z:0,yaw:0,pitch:-5,fov:45};trans=null;want={x:0,y:0,z:0,yaw:0,pitch:0,fov:45};tmp={x:0,y:0,z:0};reset(e,t,n,r,i){this.mode=`look`,this.setEyePoint(e,t),this.look.yaw=this.lookT.yaw=n,this.look.pitch=this.lookT.pitch=r,this.look.fov=this.lookT.fov=i,this.trans=null,this.pose.x=e.x,this.pose.y=e.y,this.pose.z=e.z,this.pose.yaw=n,this.pose.pitch=r,this.pose.fov=i}get moving(){return this.trans!==null}setEyePoint(e,t){this.eye.x=e.x,this.eye.y=e.y,this.eye.z=e.z,this.eyeId=t}begin(e,t=0){this.trans={from:Sd(this.pose,{...this.pose}),t0:e,dur:1,arc:t,measured:!1}}lookFrom(e,t,n,r,i,a){let o=xd(this.pose,e);this.mode=`look`,this.setEyePoint(e,t),this.look.yaw=this.lookT.yaw=n,this.look.pitch=this.lookT.pitch=r,this.look.fov=this.lookT.fov=ld(i,sd,75),this.begin(a,o)}follow(e){let t=this.mode===`orbit`?xd(this.pose,this.eye):0;this.mode=`follow`,this.followZoom=this.followZoomT=1,this.begin(e,t)}orbit(e){this.mode=`orbit`,this.orbitAz=0,this.orbitEl=8,this.orbitDist=this.orbitDistT=1,this.begin(e,0),this.trans&&(this.trans.arc=-1)}holdLook(){this.mode!==`look`&&this.mode!==`orbit`&&(this.mode=`look`,this.look.yaw=this.lookT.yaw=this.pose.yaw,this.look.pitch=this.lookT.pitch=this.pose.pitch,this.look.fov=this.lookT.fov=this.pose.fov,this.trans=null)}drag(e,t,n){if(this.mode===`orbit`){this.orbitAz=(this.orbitAz-e*.35+360)%360,this.orbitEl=ld(this.orbitEl+t*.25,2,80);return}this.holdLook();let r=this.look.fov/Math.max(n,1);this.lookT.yaw=(this.lookT.yaw-e*r+360)%360,this.lookT.pitch=ld(this.lookT.pitch+t*r,-85,60)}nudge(e,t){if(this.mode===`orbit`){this.drag(-e*6,t*6,1);return}this.holdLook();let n=this.look.fov/45;this.lookT.yaw=(this.lookT.yaw+e*n+360)%360,this.lookT.pitch=ld(this.lookT.pitch+t*n,-85,60)}zoom(e){this.mode===`orbit`?this.orbitDistT=ld(this.orbitDistT*e,.45,12):this.mode===`follow`?this.followZoomT=ld(this.followZoomT*e,.1,12):this.lookT.fov=ld(this.lookT.fov*e,sd,75)}desired(e,t){if(this.mode===`orbit`&&e){let n=(e.size*1.6+25)*this.orbitDist,r=vd(e,(e.course??e.hdg)+180+this.orbitAz,this.orbitEl,n,this.tmp),i=pd(r,{x:e.x,y:e.y+e.size*.08,z:e.z});return t.x=r.x,t.y=r.y,t.z=r.z,t.yaw=i.yaw,t.pitch=i.pitch,t.fov=50,t}return t.x=this.eye.x,t.y=this.eye.y,t.z=this.eye.z,this.mode===`follow`&&e?(_d(this.eye,e,this.followZoom,t),t):(t.yaw=this.look.yaw,t.pitch=this.look.pitch,t.fov=this.look.fov,t)}update(e,t,n){this.mode!==`look`&&!n&&(this.mode===`orbit`?(this.mode=`look`,this.look.yaw=this.lookT.yaw=this.pose.yaw,this.look.pitch=this.lookT.pitch=this.pose.pitch,this.look.fov=this.lookT.fov=45,this.begin(e,xd(this.pose,this.eye))):this.holdLook()),this.look.yaw=fd(this.look.yaw,this.lookT.yaw,16,t),this.look.pitch=dd(this.look.pitch,this.lookT.pitch,16,t),this.look.fov=dd(this.look.fov,this.lookT.fov,10,t),this.followZoom=dd(this.followZoom,this.followZoomT,10,t),this.orbitDist=dd(this.orbitDist,this.orbitDistT,8,t);let r=this.desired(n,this.want),i=this.trans;if(!i)return Sd(r,this.pose);i.measured||(i.measured=!0,i.dur=bd(i.from,r),i.arc<0&&(i.arc=xd(i.from,r)*.5));let a=ud((e-i.t0)/(i.dur*1e3));return yd(i.from,r,a,this.pose,i.arc),a>=1&&(this.trans=null),this.pose}},wd=new Set([`B744`,`B748`,`B742`,`B74S`]),Td=new Set([`A343`,`A346`,`A342`,`A345`]),Ed=new Set([`B772`,`B77W`,`B77L`,`B778`,`B779`,`B788`,`B789`,`B78X`]),Dd=new Set([`CRJ2`,`CRJ7`,`CRJ9`,`CRJX`,`E135`,`E145`,`GLF5`,`GLF6`,`MD11`,`MD82`,`MD83`,`MD88`,`B712`]);function Od(e){let{span:t}=a(e);return e.prop?t<16?`light`:`turboprop`:e.wake===`L`?`light`:wd.has(e.icao)?`b747`:Td.has(e.icao)?`quad`:e.icao===`A388`||e.wake===`J`?`jumbo`:Dd.has(e.icao)?`rearjet`:e.wake===`H`?Ed.has(e.icao)?`widerk`:`wide`:t<31?`regional`:`narrow`}var kd={light:{span:11,length:8.3},turboprop:{span:27.1,length:27.2},regional:{span:28.7,length:36.2},rearjet:{span:24.9,length:36.2},narrow:{span:35.8,length:37.6},wide:{span:60.3,length:63.7},widerk:{span:60.9,length:63.7},quad:{span:60.3,length:63.6},b747:{span:64.4,length:70.6},jumbo:{span:79.8,length:72.7}};function Ad(e,t){let n=a(e),r=kd[t],i=e=>Math.min(1.6,Math.max(.6,e)),o=i(n.span/r.span),s=i(n.length/r.length);return{sx:o,sy:s,sz:s}}function jd(e){let t=a(e);return Math.max(t.span,t.length)}var Md=(e,t,n=`in`)=>({legs:2,wheels:2,tyre:e,track:t,fold:n}),Nd=(e,t,n)=>({legs:2,wheels:e,tyre:t,track:n,fold:`in`}),Pd={cls:`narrow`,fuselage:3.95,height:11.8,belly:1.15,engines:2,engine:`fan`,nacelle:[2,4.4],nose:{wheels:2,tyre:.76}},Fd={...Pd,nacelle:[2.35,4.9]},Id={cls:`narrow`,fuselage:3.76,height:12.5,belly:.85,engines:2,engine:`fan`,nacelle:[1.85,4],nose:{wheels:2,tyre:.69},openWells:!0},Ld={A319:{...Pd,main:Md(1.17,7.59),wheelbase:11.04},A320:{...Pd,main:Md(1.17,7.59),wheelbase:12.64},A20N:{...Fd,main:Md(1.17,7.59),wheelbase:12.64},A321:{...Pd,main:Md(1.24,7.59),wheelbase:16.9},A21N:{...Fd,main:Md(1.24,7.59),wheelbase:16.9},B737:{...Id,main:Md(1.13,5.72),wheelbase:12.6},B738:{...Id,main:Md(1.13,5.72),wheelbase:15.6},B739:{...Id,main:Md(1.13,5.72),wheelbase:17.2},B38M:{...Id,height:12.3,nacelle:[2.1,4.4],main:Md(1.13,5.72),wheelbase:15.6},B752:{cls:`narrow`,fuselage:3.76,height:13.6,belly:1.25,engines:2,engine:`fan`,nacelle:[2.25,5.2],nose:{wheels:2,tyre:.79},main:Nd(4,1.02,7.32),wheelbase:18.3},E75L:{cls:`regional`,fuselage:3.01,height:9.7,engines:2,engine:`fan`,nacelle:[1.45,3.3],nose:{wheels:2,tyre:.6},main:Md(.97,5.94),wheelbase:12.4},E190:{cls:`regional`,fuselage:3.01,height:10.6,engines:2,engine:`fan`,nacelle:[1.6,3.6],nose:{wheels:2,tyre:.62},main:Md(1,5.94),wheelbase:14.3},CRJ9:{cls:`rearjet`,fuselage:2.69,height:7.5,engines:2,engine:`fan`,nacelle:[1.45,4],nose:{wheels:2,tyre:.56},main:Md(.97,4),wheelbase:17.3},AT76:{cls:`turboprop`,fuselage:2.77,height:7.65,engines:2,engine:`prop`,nacelle:[1.15,5.4],prop:[3.93,6],nose:{wheels:2,tyre:.45},main:Md(.81,4.1,`fwd`),wheelbase:10.77},DH8D:{cls:`turboprop`,fuselage:2.69,height:8.3,engines:2,engine:`prop`,nacelle:[1.25,7.2],prop:[4.11,6],nose:{wheels:2,tyre:.56},main:Md(.86,8.8,`aft`),wheelbase:13.9,wingAt:.42},A332:{cls:`wide`,fuselage:5.64,height:17.4,engines:2,engine:`fan`,nacelle:[2.9,6],nose:{wheels:2,tyre:1.02},main:Nd(4,1.37,10.68),wheelbase:22.2},A333:{cls:`wide`,fuselage:5.64,height:16.8,engines:2,engine:`fan`,nacelle:[2.9,6],nose:{wheels:2,tyre:1.02},main:Nd(4,1.37,10.68),wheelbase:25.4},A339:{cls:`wide`,fuselage:5.64,height:16.8,engines:2,engine:`fan`,nacelle:[3.35,6.4],nose:{wheels:2,tyre:1.02},main:Nd(4,1.37,10.68),wheelbase:25.4},A359:{cls:`wide`,fuselage:5.96,height:17.05,engines:2,engine:`fan`,nacelle:[3.45,6.6],nose:{wheels:2,tyre:1.05},main:Nd(4,1.27,10.6),wheelbase:28.7},A35K:{cls:`wide`,fuselage:5.96,height:17.1,engines:2,engine:`fan`,nacelle:[3.45,6.8],nose:{wheels:2,tyre:1.05},main:Nd(6,1.32,10.7),wheelbase:32.5},B763:{cls:`wide`,fuselage:5.03,height:15.9,engines:2,engine:`fan`,nacelle:[2.7,5.5],nose:{wheels:2,tyre:.94},main:Nd(4,1.17,9.3),wheelbase:22.8},B772:{cls:`widerk`,fuselage:6.19,height:18.5,engines:2,engine:`fan`,nacelle:[3.6,7],nose:{wheels:2,tyre:1.09},main:Nd(6,1.32,10.97),wheelbase:25.9},B77W:{cls:`widerk`,fuselage:6.19,height:18.5,engines:2,engine:`fan`,nacelle:[3.9,7.3],nose:{wheels:2,tyre:1.09},main:Nd(6,1.32,10.97),wheelbase:31.2},B788:{cls:`widerk`,fuselage:5.77,height:17,engines:2,engine:`fan`,nacelle:[3.25,6.5],nose:{wheels:2,tyre:1.02},main:Nd(4,1.27,9.8),wheelbase:22.8},B789:{cls:`widerk`,fuselage:5.77,height:17,engines:2,engine:`fan`,nacelle:[3.25,6.5],nose:{wheels:2,tyre:1.02},main:Nd(4,1.27,9.8),wheelbase:25.6},B744:{cls:`b747`,fuselage:6.5,height:19.4,engines:4,engine:`fan`,nacelle:[2.7,5.4],nose:{wheels:2,tyre:1.24},main:Nd(4,1.24,11),body:{...Nd(4,1.24,3.84),fold:`fwd`,aft:3.1},wheelbase:25.6},B748:{cls:`b747`,fuselage:6.5,height:19.4,engines:4,engine:`fan`,nacelle:[3.1,6],nose:{wheels:2,tyre:1.24},main:Nd(4,1.32,11),body:{...Nd(4,1.32,3.84),fold:`fwd`,aft:3.1},wheelbase:29.7},A388:{cls:`jumbo`,fuselage:7.14,height:24.1,engines:4,engine:`fan`,nacelle:[3.4,6.4],nose:{wheels:2,tyre:1.27},main:Nd(4,1.42,12.46),body:{...Nd(6,1.42,5.26),fold:`aft`,aft:4.6},wheelbase:30.4},C172:{cls:`light`,fuselage:1.1,height:2.7,engines:1,engine:`prop`,nacelle:[.9,1.2],prop:[1.9,2],nose:{wheels:1,tyre:.36},main:{legs:2,wheels:1,tyre:.4,track:2.3,fold:`in`},wheelbase:1.65,fixed:!0},PA28:{cls:`light`,fuselage:1.15,height:2.2,engines:1,engine:`prop`,nacelle:[.9,1.2],prop:[1.88,2],nose:{wheels:1,tyre:.36},main:{legs:2,wheels:1,tyre:.42,track:3.05,fold:`in`},wheelbase:2,fixed:!0,lowWing:!0},SR22:{cls:`light`,fuselage:1.25,height:2.7,engines:1,engine:`prop`,nacelle:[.95,1.3],prop:[1.98,3],nose:{wheels:1,tyre:.38},main:{legs:2,wheels:1,tyre:.4,track:3,fold:`in`},wheelbase:2.2,fixed:!0,lowWing:!0},DA40:{cls:`light`,fuselage:1.2,height:2,engines:1,engine:`prop`,nacelle:[.9,1.2],prop:[1.8,3],nose:{wheels:1,tyre:.36},main:{legs:2,wheels:1,tyre:.4,track:2.97,fold:`in`},wheelbase:1.68,fixed:!0,lowWing:!0,ttail:!0}},Rd={light:Ld.C172,turboprop:Ld.AT76,regional:Ld.E190,rearjet:Ld.CRJ9,narrow:Ld.A320,wide:Ld.A333,widerk:{...Ld.B772,main:Nd(4,1.32,10.97)},quad:{cls:`quad`,fuselage:5.64,height:16.9,engines:4,engine:`fan`,nacelle:[2.1,4.9],nose:{wheels:2,tyre:1.02},main:Nd(4,1.37,10.68),body:{legs:1,wheels:2,tyre:1.24,track:0,fold:`fwd`,aft:3.6},wheelbase:25.4},b747:Ld.B744,jumbo:Ld.A388},zd={none:0,gear:1,door:2,flap:3,spoiler:4,sleeve:5,fan:6,stowed:7,aileron:8,elevator:9,rudder:10,slat:11},Bd={none:0,main:1,nose:2,steer:4},Vd={paint:0,rubber:1,chrome:2,glass:3,cabin:4};function Hd(e,t){if(e){if(/^A35/.test(e))return`a350`;if(/^A3\d|^A[12]\dN$/.test(e))return`airbus`;if(/^B78/.test(e))return`b787`;if(/^B7\d|^B3\dM$|^B38M$/.test(e))return`boeing`}switch(t){case`light`:return`light`;case`turboprop`:return`turboprop`;case`regional`:case`rearjet`:return`regional`;case`wide`:case`widerk`:case`b747`:return`boeing`;default:return`airbus`}}var Ud={airbus:[[[.046,.04],[.052,.56],[.064,.58],[.059,.04]],[[.055,.64],[.068,.68],[.069,.98],[.057,1]],[[.071,.72],[.08,.76],[.079,.98],[.072,1]]],a350:[[[.046,.04],[.052,.56],[.064,.58],[.059,.04]],[[.055,.64],[.068,.68],[.069,.98],[.057,1]],[[.071,.72],[.08,.76],[.079,.98],[.072,1]]],boeing:[[[.045,.05],[.048,.5],[.06,.5],[.057,.05]],[[.051,.56],[.062,.56],[.064,.93],[.053,.93]],[[.062,.98],[.073,.98],[.073,1.16],[.064,1.16]]],b787:[[[.044,.04],[.051,.62],[.066,.6],[.062,.04]],[[.055,.68],[.072,.7],[.072,1.08],[.058,1.1]]],regional:[[[.047,.05],[.051,.55],[.064,.55],[.06,.05]],[[.054,.62],[.068,.62],[.069,.98],[.056,1]],[[.071,.7],[.079,.72],[.079,.98],[.072,.98]]],turboprop:[[[.05,.05],[.056,.6],[.068,.6],[.063,.05]],[[.058,.66],[.074,.66],[.075,1.02],[.06,1.04]],[[.077,.72],[.086,.74],[.086,1],[.078,1]]],light:[[[.19,0],[.205,.92],[.27,.92],[.255,0]]]},Wd=[[[.041,0],[.048,.61],[.069,.63],[.066,0]],[[.048,.61],[.053,1.08],[.085,1.05],[.069,.63]]],Gd={none:0,tail:1,skin:2,engine:3,winglet:4},Kd={light:{L:8.3,span:11,r:.62,cy:1.35,wingAt:.3,rootChord:1.6,tipChord:1.2,sweep:0,dihedral:2,wingY:.95,finH:1.5,finChord:1.2,hsSpan:1.7,hsChord:.8,engines:[],noseProp:!0,tip:`none`,mainWheels:1},turboprop:{L:27.2,span:27.1,r:1.35,cy:2.3,wingAt:.38,rootChord:2.6,tipChord:1.4,sweep:3,dihedral:2,wingY:.92,finH:5,finChord:3.6,hsSpan:3.8,hsChord:1.6,ttail:!0,engines:[{at:.3,r:.6,len:4.2}],props:!0,tip:`none`,mainWheels:2},regional:{L:36.2,span:28.7,r:1.5,cy:2.5,wingAt:.38,rootChord:5,tipChord:1.3,sweep:25,dihedral:5,wingY:-.6,finH:5.6,finChord:4.6,hsSpan:5.2,hsChord:2.2,engines:[{at:.33,r:.75,len:3.4}],tip:`winglet`,mainWheels:2},rearjet:{L:36.2,span:24.9,r:1.35,cy:2.2,wingAt:.42,rootChord:4.8,tipChord:1.2,sweep:26,dihedral:4,wingY:-.6,finH:5.2,finChord:4.4,hsSpan:4.6,hsChord:2,ttail:!0,engines:[{at:`rear`,r:.72,len:4}],tip:`winglet`,mainWheels:2},narrow:{L:37.6,span:35.8,r:1.98,cy:3.05,wingAt:.37,rootChord:6.3,tipChord:1.5,sweep:27,dihedral:5,wingY:-.55,finH:6.4,finChord:5.6,hsSpan:6.3,hsChord:2.9,engines:[{at:.33,r:1.05,len:4.3}],tip:`sharklet`,mainWheels:2},wide:{L:63.7,span:60.3,r:2.95,cy:4.6,wingAt:.37,rootChord:10.5,tipChord:2.4,sweep:30,dihedral:5,wingY:-.55,finH:9.8,finChord:9,hsSpan:10,hsChord:4.6,engines:[{at:.33,r:1.6,len:6}],tip:`winglet`,mainWheels:4},widerk:{L:63.7,span:60.9,r:3.1,cy:4.7,wingAt:.37,rootChord:11,tipChord:2.2,sweep:31,dihedral:6,wingY:-.55,finH:9.6,finChord:9.4,hsSpan:10.6,hsChord:4.8,engines:[{at:.32,r:1.85,len:7}],tip:`raked`,mainWheels:4},quad:{L:63.6,span:60.3,r:2.82,cy:4.5,wingAt:.37,rootChord:10.5,tipChord:2.3,sweep:30,dihedral:5,wingY:-.55,finH:9.6,finChord:9,hsSpan:10,hsChord:4.6,engines:[{at:.3,r:1.05,len:4.8},{at:.56,r:1,len:4.6}],tip:`winglet`,mainWheels:4,bodyGear:2},b747:{L:70.6,span:64.4,r:3.25,cy:5.3,hump:{end:.33,h:2.1},wingAt:.39,rootChord:13.5,tipChord:2.8,sweep:37,dihedral:6,wingY:-.6,finH:11.2,finChord:10,hsSpan:11,hsChord:5.2,engines:[{at:.34,r:1.4,len:5.6},{at:.62,r:1.35,len:5.4}],tip:`winglet`,mainWheels:4,bodyGear:4},jumbo:{L:72.7,span:79.8,r:3.4,cy:5.6,deck:1.28,wingAt:.4,rootChord:15,tipChord:3,sweep:33,dihedral:5,wingY:-.6,finH:11.5,finChord:11,hsSpan:12.5,hsChord:5.5,engines:[{at:.28,r:1.5,len:5.6},{at:.53,r:1.45,len:5.4}],tip:`fence`,mainWheels:4,bodyGear:6,decks:2}},qd=0xeef1f4,Jd=0xc3c9cf,Yd=0xaab1b8,Xd=1712166,Zd=1054236,Qd=9278619,$d=0xd2d6da,ef=1448220,tf=3158838,nf=0xaab0b6,rf=5001816,af=0xd5dade,of=9278619,sf=2830389,cf=new q,lf=class{pos=[];nor=[];col=[];hinge=[];axis=[];skin=[];skinFn=null;r=1;g=1;b=1;paint=0;kind=0;pv={x:0,y:0,z:0};ax={x:0,y:0,z:0};slide=0;extra=[];exY=0;exZ=0;exCode=0;fin=0;color(e,t=1){return cf.setHex(e),this.r=cf.r*t,this.g=cf.g*t,this.b=cf.b*t,this}painted(e,t=null){return this.paint=e,this.skinFn=t,this}part(e,t={x:0,y:0,z:0},n={x:0,y:0,z:0},r=0){return this.kind=e,this.pv=t,this.ax=n,this.slide=r,this}fixed(){return this.part(zd.none)}spin(e,t=0,n=0){return this.exCode=e,this.exY=t,this.exZ=n,this}finish(e){return this.fin=e,this}vert(e,t){if(this.pos.push(e.x,e.y,e.z),this.nor.push(t.x,t.y,t.z),this.col.push(this.r,this.g,this.b),this.hinge.push(this.pv.x,this.pv.y,this.pv.z,this.kind+16*this.paint),this.axis.push(this.ax.x,this.ax.y,this.ax.z,this.slide),this.extra.push(this.exY,this.exZ,this.exCode+16*this.fin,0),this.skinFn){let t=this.skinFn(e);this.skin.push(t[0],t[1],t[2],t[3])}else this.skin.push(0,0,0,0)}tri(e,t,n,r,i=!1){let a=t.x-e.x,o=t.y-e.y,s=t.z-e.z,c=n.x-e.x,l=n.y-e.y,u=n.z-e.z,d=o*u-s*l,f=s*c-a*u,p=a*l-o*c,m=Math.hypot(d,f,p);if(m<1e-12)return this;if(d/=m,f/=m,p/=m,r){let a=r.x,o=r.y,s=r.z;if(i&&(a=(e.x+t.x+n.x)/3-r.x,o=(e.y+t.y+n.y)/3-r.y,s=(e.z+t.z+n.z)/3-r.z),d*a+f*o+p*s<0){let e=t;t=n,n=e,d=-d,f=-f,p=-p}}let h={x:d,y:f,z:p};return this.vert(e,h),this.vert(t,h),this.vert(n,h),this}quad(e,t,n,r,i,a=!1){return this.tri(e,t,n,i,a),this.tri(e,n,r,i,a)}triS(e,t,n,r,i,a){let o=t.x-e.x,s=t.y-e.y,c=t.z-e.z,l=n.x-e.x,u=n.y-e.y,d=n.z-e.z,f=s*d-c*u,p=c*l-o*d,m=o*u-s*l;return Math.hypot(f,p,m)<1e-12||(f*(r.x+i.x+a.x)+p*(r.y+i.y+a.y)+m*(r.z+i.z+a.z)<0?(this.vert(e,r),this.vert(n,a),this.vert(t,i)):(this.vert(e,r),this.vert(t,i),this.vert(n,a))),this}geometry(e,t={x:0,y:0,z:0}){let n=e.index?e.toNonIndexed():e;n.getAttribute(`normal`)||n.computeVertexNormals();let r=n.getAttribute(`position`),i=n.getAttribute(`normal`);for(let e=0;e<r.count;e++)this.vert({x:r.getX(e)+t.x,y:r.getY(e)+t.y,z:r.getZ(e)+t.z},{x:i.getX(e),y:i.getY(e),z:i.getZ(e)});return n!==e&&n.dispose(),e.dispose(),this}get triangles(){return this.pos.length/9}build(){let e=new Zr;return e.setAttribute(`position`,new J(new Float32Array(this.pos),3)),e.setAttribute(`normal`,new J(new Float32Array(this.nor),3)),e.setAttribute(`color`,new J(new Float32Array(this.col),3)),e.setAttribute(`aHinge`,new J(new Float32Array(this.hinge),4)),e.setAttribute(`aAxis`,new J(new Float32Array(this.axis),4)),e.setAttribute(`aSkin`,new J(new Float32Array(this.skin),4)),e.setAttribute(`aExtra`,new J(new Float32Array(this.extra),4)),e.computeBoundingSphere(),e}},Q=(e,t,n)=>({x:e,y:t,z:n}),uf=(e,t)=>Q(e.x-t.x,e.y-t.y,e.z-t.z),df=e=>{let t=Math.hypot(e.x,e.y,e.z)||1;return Q(e.x/t,e.y/t,e.z/t)},ff=(e,t)=>Q(e.x*t,e.y*t,e.z*t),pf=(e,t,n)=>e+(t-e)*n,mf=[[0,.06],[.006,.34],[.016,.52],[.03,.68],[.05,.82],[.075,.91],[.1,.965],[.13,.99],[.16,1],[.66,1],[.72,.975],[.78,.9],[.84,.77],[.9,.58],[.95,.38],[.985,.2],[1,.12]];function hf(e){for(let t=1;t<mf.length;t++){let[n,r]=mf[t];if(e<=n){let[i,a]=mf[t-1];return pf(a,r,(e-i)/(n-i))}}return mf[mf.length-1][1]}function gf(e,t){if(!e.hump)return 0;let n=e.hump.end,r=Math.min(1,Math.max(0,(t-.005)/.09)),i=1-Math.min(1,Math.max(0,(t-(n-.1))/.1));return e.hump.h*r*r*(3-2*r)*i*i*(3-2*i)}function _f(e,t){let n=e.r*hf(t);return e.cy+(t>.62?(e.r-n)*.9:t<.16?-(e.r-n)*.38:0)}function vf(e){let t=e.deck??1;return n=>{let r=Math.min(1,Math.max(0,(n.z+e.L/2)/e.L)),i=e.r*hf(r)*t;return[0,0,Math.min(1,Math.max(-1,(n.y-_f(e,r))/Math.max(i,.05))),r]}}function yf(e,t,n,r=0){let i=e.r*hf(t),a=e.deck??1,o=_f(e,t)-e.cy,s=Math.cos(n),c=Math.sin(n),l=s>0?gf(e,t)*s**1.4:0,u=i+r;return Q(u*c,e.cy+o+u*s*a+l,-e.L/2+t*e.L)}function bf(e,t,n){let r=.001,i=yf(e,t,n),a=uf(yf(e,Math.min(1,t+r),n),yf(e,Math.max(0,t-r),n)),o=uf(yf(e,t,n+r),yf(e,t,n-r)),s=df(Q(a.y*o.z-a.z*o.y,a.z*o.x-a.x*o.z,a.x*o.y-a.y*o.x)),c=e.cy+(t>.62?(e.r-e.r*hf(t))*.9:0);return s.x*i.x+s.y*(i.y-c)<0&&t>.002&&t<.998&&(s=ff(s,-1)),s}function xf(e,t,n,r,i,a,o,s=1,c=1){for(let l=0;l<s;l++)for(let u=0;u<c;u++){let d=pf(n,r,l/s),f=pf(n,r,(l+1)/s),p=pf(i,a,u/c),m=pf(i,a,(u+1)/c),h=[yf(t,d,p,o),yf(t,f,p,o),yf(t,f,m,o),yf(t,d,m,o)],g=[bf(t,d,p),bf(t,f,p),bf(t,f,m),bf(t,d,m)];e.triS(h[0],h[1],h[2],g[0],g[1],g[2]),e.triS(h[0],h[2],h[3],g[0],g[2],g[3])}}function Sf(e,t,n,r,i,a){let o=(e,t)=>[pf(pf(n[0][0],n[1][0],e),pf(n[3][0],n[2][0],e),t),pf(pf(n[0][1],n[1][1],e),pf(n[3][1],n[2][1],e),t)];for(let n=0;n<i;n++)for(let s=0;s<a;s++){let c=[o(s/a,n/i),o((s+1)/a,n/i),o((s+1)/a,(n+1)/i),o(s/a,(n+1)/i)],l=c.map(([e,n])=>yf(t,e,n,r)),u=c.map(([e,n])=>bf(t,e,n));e.triS(l[0],l[1],l[2],u[0],u[1],u[2]),e.triS(l[0],l[2],l[3],u[0],u[2],u[3])}}function Cf(e,t,n){let r=e.reduce((e,t)=>e+t[0],0)/e.length,i=e.reduce((e,t)=>e+t[1],0)/e.length;return e.map(([e,a])=>[e+Math.sign(e-r)*t,a<.08?0:a+Math.sign(a-i)*n])}function wf(e,t){return t>0?e:e.map(([e,t])=>[e,Math.PI*2-t]).reverse()}var Tf=[0,.006,.016,.03,.05,.075,.1,.13,.16,.2,.25,.3,.35,.4,.48,.56,.66,.72,.78,.84,.9,.95,.985,1],Ef=[0,.016,.05,.1,.16,.3,.66,.78,.9,1];function Df(e,t,n){let r=n?24:10,i=n?Tf:Ef,a=[],o=[];for(let e of i){let n=[],i=[];for(let a=0;a<=r;a++){let o=a/r*Math.PI*2;n.push(yf(t,e,o)),i.push(bf(t,e,o))}a.push(n),o.push(i)}let s=vf(t);e.color(0xffffff).painted(Gd.skin,s);for(let t=0;t+1<i.length;t++)for(let n=0;n<r;n++){let r=a[t][n],i=a[t+1][n],s=a[t+1][n+1],c=a[t][n+1];e.triS(r,i,s,o[t][n],o[t+1][n],o[t+1][n+1]),e.triS(r,s,c,o[t][n],o[t+1][n+1],o[t][n+1])}let c=yf(t,0,0,-t.r*.06),l=yf(t,1,0,-t.r*.12);for(let t=0;t<r;t++)e.tri(c,a[0][t],a[0][t+1],Q(0,0,-1));e.painted(Gd.none).color(6975864);for(let t=0;t<r;t++)e.tri(l,a[i.length-1][t],a[i.length-1][t+1],Q(0,0,1));let u=t.deck??1,d=Math.acos(.3/u),f=.19/t.r,p=t.flightDeck??`airbus`,m=Ud[p],h=Math.max(.008,t.r*.005),g=h*2;for(let r of[1,-1]){let i=e=>r>0?e:Math.PI*2-e;if(n){if(e.finish(Vd.paint).color(1448220),p===`a350`)for(let n of Wd)Sf(e,t,wf(n,r),h*.6,3,6);for(let n of m)Sf(e,t,wf(Cf(n,.0016,.03),r),h,2,4);e.finish(Vd.glass).color(Zd);for(let n of m)Sf(e,t,wf(n,r),g,3,p===`light`?10:6);e.finish(Vd.cabin).color(Zd);let n=t.decks??1;for(let a=0;a<n;a++){let n=a===0?d:Math.acos(.72),o=t.noseProp?.24:a===0?.13:.12,s=t.noseProp?.46:a===0?.8:.74,c=t.noseProp?2:Math.round((s-o)*t.L/.55),l=t.noseProp?.2*(s-o):.24/t.L*.5;for(let a=0;a<c;a++){let u=o+(a+.5)/c*(s-o),d=r>0?[i(n-f),i(n+f)]:[i(n+f),i(n-f)];xf(e,t,u-l,u+l,d[0],d[1],.05)}}e.finish(Vd.paint)}else{e.finish(Vd.cabin).color(Zd);let n=r>0?[i(d-f*.8),i(d+f*.8)]:[i(d+f*.8),i(d-f*.8)];if(xf(e,t,t.noseProp?.24:.13,t.noseProp?.46:.8,n[0],n[1],.09,4,1),t.decks===2){let n=r>0?[i(Math.acos(.72)-f),i(Math.acos(.72)+f)]:[i(Math.acos(.72)+f),i(Math.acos(.72)-f)];xf(e,t,.12,.74,n[0],n[1],.09,4,1)}e.finish(Vd.glass);for(let n of m.slice(0,2))Sf(e,t,wf(n,r),.06,1,2);e.finish(Vd.paint)}}e.color(qd)}var Of=[[0,0,0],[.12,.42,.3],[.35,.55,.42],[.7,.3,.18],[1,.03,0]],kf=.7;function Af(e,t,n){let r=1;for(;r<Of.length-1&&t>Of[r][0];)r++;let[i,a,o]=Of[r-1],[s,c,l]=Of[r],u=(t-i)/(s-i),d=n?pf(a,c,u):-pf(o,l,u);return Q(e.le.x,e.le.y+d*e.t,e.le.z+t*e.chord)}function jf(e,t,n,r){let i=e.span/2,a=e.deck??1,o=e.r*.55,s=e.cy+e.wingY*e.r*a,c=-e.L/2+e.wingAt*e.L,l=Math.tan(e.dihedral*Math.PI/180)*(i-o),u=Math.tan(e.sweep*Math.PI/180)*(i-o),d=.33,f;if(r){let t=Math.max(e.tipChord*1.3,e.rootChord-d*u);f=n<d?pf(e.rootChord,t,n/d):pf(t,e.tipChord,(n-d)/.6699999999999999)}else f=pf(e.rootChord,e.tipChord,n);let p=pf(Math.max(.25,e.rootChord*.12),Math.max(.1,e.tipChord*.1),n);return{le:Q(t*pf(o,i,n),s+l*n,c+u*n),chord:f,t:p}}var Mf=.12;function Nf(e,t,n,r,i=!1){let a=r>=1?[0,Mf,.35,.7,1]:[0,Mf,.35,r],o=Q((t.le.x+n.le.x)/2,(t.le.y+n.le.y)/2,(t.le.z+t.chord*.35+n.le.z+n.chord*.35)/2);for(let r=+!!i;r+1<a.length;r++)for(let i of[!0,!1])e.quad(Af(t,a[r],i),Af(n,a[r],i),Af(n,a[r+1],i),Af(t,a[r+1],i),o,!0);i&&e.color(Yd).quad(Af(t,Mf,!0),Af(n,Mf,!0),Af(n,Mf,!1),Af(t,Mf,!1),Q(0,0,-1)).color(Jd),r<1&&e.quad(Af(t,r,!0),Af(n,r,!0),Af(n,r,!1),Af(t,r,!1),Q(0,0,1))}function Pf(e,t,n,r){if(r){let r=Af(t,Mf,!1),i=df(uf(Af(n,Mf,!1),r));i.x>0&&(i=ff(i,-1)),e.part(zd.slat,r,ff(i,.36),.1*(t.chord+n.chord)*.5)}let i=Q((t.le.x+n.le.x)/2,(t.le.y+n.le.y)/2,(t.le.z+t.chord*.06+n.le.z+n.chord*.06)/2);for(let r of[!0,!1])e.quad(Af(t,0,r),Af(n,0,r),Af(n,Mf,r),Af(t,Mf,r),i,!0);if(r){e.quad(Af(t,Mf,!0),Af(n,Mf,!0),Af(n,Mf,!1),Af(t,Mf,!1),Q(0,0,1));let r=Math.sign(n.le.x-t.le.x)||1;Ff(e,t,0,Mf,Q(-r,0,0)),Ff(e,n,0,Mf,Q(r,0,0)),e.fixed()}}function Ff(e,t,n,r,i){let a=[n,...Of.map(e=>e[0]).filter(e=>e>n&&e<r),r];for(let n=0;n+1<a.length;n++)e.quad(Af(t,a[n],!0),Af(t,a[n+1],!0),Af(t,a[n+1],!1),Af(t,a[n],!1),i)}function If(e,t,n,r){let i=r!==`fixed`;if(i){let i=Q(t.le.x,t.le.y,t.le.z+t.chord*kf),a=df(uf(Q(n.le.x,n.le.y,n.le.z+n.chord*kf),i));a.x<0&&(a=ff(a,-1)),r===`flap`?e.part(zd.flap,i,ff(a,.62),.1*(t.chord+n.chord)*.5):e.part(zd.aileron,i,ff(a,.35))}let a=Q((t.le.x+n.le.x)/2,(t.le.y+n.le.y)/2,(t.le.z+t.chord*.85+n.le.z+n.chord*.85)/2);for(let r of[!0,!1])e.quad(Af(t,kf,r),Af(n,kf,r),Af(n,1,r),Af(t,1,r),a,!0);e.quad(Af(t,kf,!0),Af(n,kf,!0),Af(n,kf,!1),Af(t,kf,!1),Q(0,0,-1)),i&&(Ff(e,t,kf,1,Q(-Math.sign(t.le.x),0,0)),Ff(e,n,kf,1,Q(Math.sign(t.le.x),0,0))),e.fixed()}function Lf(e,t,n){let r=.46,i=.6849999999999999,a=Af(t,r,!0),o=Af(n,r,!0),s=Af(n,i,!0),c=Af(t,i,!0);for(let e of[a,o,s,c])e.y+=.035;let l=df(uf(o,a));l.x>0&&(l=ff(l,-1)),e.part(zd.spoiler,a,ff(l,.85)),e.color(Yd).quad(a,o,s,c,Q(0,1,0)),e.quad(a,o,s,c,Q(0,-1,0)),e.fixed().color(Jd)}function Rf(e,t,n,r,i,a,o,s){let c=(e,t)=>s===`y`?Q(e.x,e.y+t,e.z):Q(e.x+t,e.y,e.z),l=t,u=Q(t.x,t.y,t.z+n),d=r,f=Q(r.x,r.y,r.z+i),p=Q(t.x,t.y,t.z+n*.3),m=Q(r.x,r.y,r.z+i*.3),h=c(p,a/2),g=c(p,-a/2),_=c(m,o/2),v=c(m,-o/2),y=Q((t.x+r.x)/2,(t.y+r.y)/2,(t.z+n/2+r.z+i/2)/2);e.quad(l,d,_,h,y,!0),e.quad(h,_,f,u,y,!0),e.quad(l,d,v,g,y,!0),e.quad(g,v,f,u,y,!0),e.tri(d,_,f,y,!0),e.tri(d,v,f,y,!0)}function zf(e,t,n,r,i,a,o,s,c,l,u){let d=(e,t)=>s===`y`?Q(e.x,e.y+t,e.z):Q(e.x+t,e.y,e.z),f=(e,t,n)=>Q(e.x,e.y,e.z+t*n),p=(e,t)=>t<=.3?e:e*(1-t)/.7,m=t,h=r,g=d(f(t,n,.3),a/2),_=d(f(t,n,.3),-a/2),v=d(f(r,i,.3),o/2),y=d(f(r,i,.3),-o/2),b=d(f(t,n,c.f),p(a,c.f)/2),x=d(f(t,n,c.f),-p(a,c.f)/2),S=d(f(r,i,c.f),p(o,c.f)/2),C=d(f(r,i,c.f),-p(o,c.f)/2),w=f(t,n,1),T=f(r,i,1),E=Q((t.x+r.x)/2,(t.y+r.y)/2,(t.z+n*.3+r.z+i*.3)/2);e.quad(m,h,v,g,E,!0),e.quad(m,h,y,_,E,!0),e.quad(g,v,S,b,E,!0),e.quad(_,y,C,x,E,!0);let D=Q(0,0,1);e.quad(b,S,C,x,D),u&&(e.tri(h,v,y,E,!0),e.quad(v,S,C,y,E,!0)),l&&(e.tri(m,g,_,E,!0),e.quad(g,b,x,_,E,!0)),e.part(c.kind,c.pivot,c.axis);let O=Q((w.x+T.x+b.x+S.x)/4,(w.y+T.y+b.y+S.y+x.y+C.y)/6,(w.z+T.z+b.z+S.z)/4),k=s===`y`?Q(O.x,(b.y+x.y+S.y+C.y)/4,O.z):Q((b.x+x.x+S.x+C.x)/4,O.y,O.z);e.quad(b,S,T,w,k,!0),e.quad(x,C,T,w,k,!0),e.quad(b,S,C,x,Q(0,0,-1)),u&&e.tri(S,C,T,k,!0),l&&e.tri(b,x,w,k,!0),e.fixed()}function Bf(e,t,n){let r=t.sweep>15,i=!t.props&&!t.noseProp,a=[];for(let o of[-1,1]){let s=e=>jf(t,o,e,r);if(e.color(Jd),!n)Nf(e,s(0),s(r?.33:.5),1),Nf(e,s(r?.33:.5),s(1),1);else{let n=r?[0,.33,.72,1]:[0,.5,.75,1],a=i&&r;for(let t=0;t+1<n.length;t++)Nf(e,s(n[t]),s(n[t+1]),kf,a),e.color(t<2?Jd:Yd),If(e,s(n[t]+(t===0?.02:.004)),s(n[t+1]-.004),t<2?`flap`:`aileron`),e.color(Jd);if(a){let n=t.span/2,r=t.r*.55,i=t.engines.filter(e=>e.at!==`rear`).map(e=>(e.at*n-r)/(n-r)),a=[0,.05,...i.flatMap(e=>[e-.03,e+.03]),1].sort((e,t)=>e-t);for(let t=0;t+1<a.length;t++){let n=a[t],r=a[t+1];if(t===0||i.some(e=>Math.abs((n+r)/2-e)<.031)){Pf(e,s(n),s(r),!1);continue}let o=Math.max(1,Math.ceil((r-n)/.2));for(let t=0;t<o;t++){let i=n+(r-n)*t/o,a=n+(r-n)*(t+1)/o;Pf(e,s(i+.003),s(a-.003),!0)}}}if(i){let t=r?[.07,.2,.33,.47,.6,.7]:[.1,.3,.5];for(let n=0;n+1<t.length;n++)Lf(e,s(t[n]+.006),s(t[n+1]-.006))}}Ff(e,s(1),0,1,Q(o,0,0)),a.push(s(1));let c=s(1),l=t.span/2;if(e.color(0xffffff).painted(Gd.winglet),t.tip===`sharklet`||t.tip===`winglet`){let n=t.span*(t.tip===`sharklet`?.068:.06),r=Q(c.le.x,c.le.y,c.le.z+c.chord*.05);Rf(e,r,c.chord*.9,Q(o*(l+n*.12),r.y+n,r.z+c.chord*.75+n*.35),c.chord*.38,.14,.06,`x`)}else if(t.tip===`fence`){let t=1.3,n=Q(c.le.x+o*.05,c.le.y,c.le.z-c.chord*.1);Rf(e,n,+c.chord,Q(n.x,n.y+t,n.z+c.chord*.45),c.chord*.45,.12,.06,`x`),Rf(e,n,c.chord*.9,Q(n.x,n.y-t*.6,n.z+c.chord*.4),c.chord*.4,.12,.06,`x`)}else if(t.tip===`raked`){e.color(Jd).painted(Gd.none);let n=t.span*.035;Rf(e,Q(c.le.x,c.le.y,c.le.z),c.chord,Q(o*(l+n),c.le.y+.3,c.le.z+c.chord*1.05),c.chord*.18,c.t*.8,.05,`y`)}e.painted(Gd.none)}return{tip:a}}function Vf(e,t,n,r,i=!1){for(let a=0;a+1<n.length;a++){let[o,s]=n[a],[c,l]=n[a+1],u=c-o,d=l-s,f=Math.hypot(u,d)||1,p=u/f*(i?-1:1),m=-d/f*(i?-1:1);for(let n=0;n<r;n++){let i=n/r*Math.PI*2,a=(n+1)/r*Math.PI*2,u=(e,n,r)=>Q(t.x+Math.sin(r)*e,t.y+Math.cos(r)*e,t.z+n),d=e=>Q(Math.sin(e)*p,Math.cos(e)*p,m);e.triS(u(s,o,i),u(l,c,i),u(l,c,a),d(i),d(i),d(a)),e.triS(u(s,o,i),u(l,c,a),u(s,o,a),d(i),d(a),d(a))}}}function Hf(e,t,n,r,i=!1){for(let a=0;a<r;a++){let o=a/r*Math.PI*2,s=(a+1)/r*Math.PI*2;e.tri(t,Q(t.x+Math.sin(o)*n,t.y+Math.cos(o)*n,t.z),Q(t.x+Math.sin(s)*n,t.y+Math.cos(s)*n,t.z),Q(0,0,i?1:-1))}}function Uf(e,t,n,r,i,a,o,s,c){e.part(zd.fan,t,Q(0,0,1)),e.color(o);for(let o=0;o<n;o++){let s=o/n*Math.PI*2,c=(e,n,r)=>Q(t.x+Math.sin(s+n)*e,t.y+Math.cos(s+n)*e,t.z+r),l=a/r,u=a*.8/i,d=[c(r,-l,-a*.25),c(i,-u+.06,-a*.1),c(i,u+.06,a*.1),c(r,l,a*.25)];e.quad(d[0],d[1],d[2],d[3],Q(0,0,-1)),e.quad(d[0],d[1],d[2],d[3],Q(0,0,1))}let l=Q(t.x,t.y,t.z-c);for(let n=0;n<8;n++){let r=n/8*Math.PI*2,i=(n+1)/8*Math.PI*2;e.color(n===0?0xf2f4f6:4014922);let a=Q(t.x+Math.sin(r)*s,t.y+Math.cos(r)*s,t.z),o=Q(t.x+Math.sin(i)*s,t.y+Math.cos(i)*s,t.z),u=df(Q(Math.sin(r),Math.cos(r),-s/c)),d=df(Q(Math.sin(i),Math.cos(i),-s/c));e.triS(l,a,o,Q(0,0,-1),u,d)}e.fixed()}function Wf(e,t,n,r,i){let a=i?16:8,o=e=>e*r;i?(e.color(2896440),Vf(e,t,[[o(0),n*.87],[o(.1),n*.8]],a,!0),e.color(af),Vf(e,t,[[o(0),n*.87],[o(.015),n*.955],[o(.055),n]],a),e.color(0xffffff).painted(Gd.engine),Vf(e,t,[[o(.055),n],[o(.28),+n],[o(.5),n*.965]],a),e.painted(Gd.none).color(2501424),Vf(e,t,[[o(.49),n*.935],[o(.63),n*.905]],a),e.part(zd.sleeve,t,Q(0,0,0),r*.16).color(0xffffff).painted(Gd.engine),Vf(e,t,[[o(.5),n*.965],[o(.66),n*.9],[o(.72),n*.83]],a),e.painted(Gd.none).color(2304045),Vf(e,t,[[o(.72),n*.83],[o(.72),n*.62]],a),e.fixed(),e.color(of),Vf(e,t,[[o(.72),n*.62],[o(.86),n*.55],[o(.94),n*.46]],a),e.color(2304045),Vf(e,t,[[o(.94),n*.46],[o(.94),n*.32]],a),e.color(7041400),Vf(e,t,[[o(.94),n*.32],[o(1.05),n*.07]],a),e.color(1909286),Hf(e,Q(t.x,t.y,t.z+o(.105)),n*.82,a),Uf(e,Q(t.x,t.y,t.z+o(.095)),18,n*.24,n*.8,n*.07,9344412,n*.26,o(.07))):(e.color(af),Vf(e,t,[[o(0),n*.9],[o(.06),n]],a),e.color(0xffffff).painted(Gd.engine),Vf(e,t,[[o(.06),n],[o(.45),n],[o(.72),n*.86]],a),e.painted(Gd.none).color(of),Vf(e,t,[[o(.72),n*.6],[o(.95),n*.4]],a),e.color(Xd),Hf(e,Q(t.x,t.y,t.z+o(.03)),n*.88,a))}function Gf(e,t,n,r,i,a,o){let s=i?12:8;if(e.color(0xffffff).painted(Gd.engine),Vf(e,t,[[0,n*.45],[r*.12,n*.8],[r*.4,n*.85],[r,n*.45]],s),e.painted(Gd.none),i)Uf(e,Q(t.x,t.y,t.z-.05),o,n*.3,a,.16,sf,n*.42,.7);else{e.part(zd.fan,Q(t.x,t.y,t.z),Q(0,0,1)).color(sf);for(let n=0;n<3;n++){let r=n/3*Math.PI,i=Math.sin(r)*a,o=Math.cos(r)*a,s=.16,c=[Q(t.x-i-Math.cos(r)*s,t.y-o+Math.sin(r)*s,t.z-.1),Q(t.x+i-Math.cos(r)*s,t.y+o+Math.sin(r)*s,t.z-.1),Q(t.x+i+Math.cos(r)*s,t.y+o-Math.sin(r)*s,t.z-.1),Q(t.x-i+Math.cos(r)*s,t.y-o-Math.sin(r)*s,t.z-.1)];e.quad(c[0],c[1],c[2],c[3],Q(0,0,-1)),e.quad(c[0],c[1],c[2],c[3],Q(0,0,1))}e.fixed()}}function Kf(e,t,n,r){let i=new Aa(t,e,n,r,1,!1);return i.rotateX(Math.PI/2),i}function qf(e,t,n,r,i,a){let o=new Aa(n,r,i,a,1,!0);o.rotateZ(Math.PI/2),e.geometry(o,t)}function Jf(e,t,n,r){let i=n*.74;if(e.finish(Vd.rubber),!r){let r=new Aa(n,n,i,6,1,!1);r.rotateZ(Math.PI/2),e.color(ef).geometry(r,t),e.finish(Vd.paint);return}e.color(tf),qf(e,t,n,n,i*.8,16),e.color(ef),qf(e,Q(t.x-i*.45,t.y,t.z),n*.92,n,i*.1,16),qf(e,Q(t.x+i*.45,t.y,t.z),n,n*.92,i*.1,16);let a=n*.6;for(let r of[-1,1]){let o=t.x+r*i*.5;for(let i=0;i<16;i++){let s=i/16*Math.PI*2,c=(i+1)/16*Math.PI*2,l=(e,n)=>Q(o,t.y+Math.cos(n)*e,t.z+Math.sin(n)*e);e.quad(l(a,s),l(n*.92,s),l(n*.92,c),l(a,c),Q(r,0,0))}}e.finish(Vd.paint).color(rf),qf(e,Q(t.x-i*.46,t.y,t.z),a,a,i*.08,12),qf(e,Q(t.x+i*.46,t.y,t.z),a,a,i*.08,12);for(let n of[-1,1]){let r=t.x+n*i*.42,o=Q(r+n*.01,t.y,t.z);for(let i=0;i<10;i++){let s=i/10*Math.PI*2,c=(i+1)/10*Math.PI*2;e.color(i%2?rf:nf).tri(o,Q(r,t.y+Math.cos(s)*a,t.z+Math.sin(s)*a),Q(r,t.y+Math.cos(c)*a,t.z+Math.sin(c)*a),Q(n,0,0))}}}function Yf(e,t,n,r,i,a){let o=new G(n.x-t.x,n.y-t.y,n.z-t.z),s=o.length();if(s<.001)return;let c=new Aa(i,r,s,a);c.applyQuaternion(new Zt().setFromUnitVectors(new G(0,1,0),o.normalize())),e.geometry(c,Q((t.x+n.x)/2,(t.y+n.y)/2,(t.z+n.z)/2))}function Xf(e,t){let n=Math.PI/2;return e===`fwd`?Q(n,0,0):e===`aft`?Q(-n,0,0):Q(0,0,t>0?-n:n)}function Zf(e,t){return e>=4?t*2.2*(e/2-1)+t*2:t*2}function Qf(e,t,n,r){let i=Q(t.x,t.top,t.z),a=t.top-t.wr,o=Math.max(.05,t.wr*.22);r||e.part(zd.gear,i,t.axis);let s=t.nose?Bd.nose|Bd.steer:Bd.main;if(t.nose&&e.spin(Bd.steer,0,t.z),e.color(Qd),t.rootX!==void 0)Yf(e,Q(t.rootX,t.top,t.z),Q(t.x,t.wr,t.z),o*.7,o*.7,n?6:4);else if(!n)e.geometry(new Aa(o,o*1.1,a,5),Q(t.x,t.wr+a/2,t.z));else{let n=t.wr+a*.38;e.geometry(new Aa(o*1.05,o*1.12,t.top-n,8),Q(t.x,(t.top+n)/2,t.z)),e.finish(Vd.chrome).color($d).geometry(new Aa(o*.72,o*.72,n-t.wr+.05,8),Q(t.x,(n+t.wr)/2,t.z)),e.finish(Vd.paint).color(Qd)}!r&&t.level&&e.part(zd.gear,i,t.axis,a);let c=t.wr*.85,l=0,u=r=>{e.spin(s,r.y,r.z),Jf(e,r,t.wr,n),e.spin(t.nose?Bd.steer:Bd.none,0,t.z)};if(t.wheels===1)u(Q(t.x,t.wr,t.z)),l=1;else if(t.wheels===2)u(Q(t.x-c,t.wr,t.z)),u(Q(t.x+c,t.wr,t.z)),l=2;else{let r=t.wheels/2,i=t.wr*2.2;e.color(Qd).geometry(Kf(o*.8,o*.8,i*(r-1)+t.wr,n?6:4),Q(t.x,t.wr,t.z));for(let e=0;e<r;e++){let n=t.z+(e-(r-1)/2)*i;u(Q(t.x-c,t.wr,n)),u(Q(t.x+c,t.wr,n)),l+=2}}if(e.spin(Bd.none),n&&t.legDoor){r||e.part(zd.gear,i,t.axis);let n=t.x+t.legDoor*(c+t.wr*.5),a=t.z-t.wr*1.1,o=t.z+t.wr*1.1;e.color(qd).quad(Q(n,t.top-.1,a),Q(n,t.top-.1,o),Q(n,t.wr*1.6,o),Q(n,t.wr*1.6,a),Q(t.legDoor,0,0)),e.quad(Q(n,t.top-.1,a),Q(n,t.top-.1,o),Q(n,t.wr*1.6,o),Q(n,t.wr*1.6,a),Q(-t.legDoor,0,0))}return e.fixed(),l}function $f(e,t,n,r,i,a){let o=Q(0,0,n>t?-1.45:1.45);e.part(zd.door,Q(t,r,i),o).color(ep);let s=[Q(t,r,i),Q(n,r,i),Q(n,r,a),Q(t,r,a)];e.quad(s[0],s[1],s[2],s[3],Q(0,-1,0)),e.quad(s[0],s[1],s[2],s[3],Q(0,1,0)),e.fixed()}var ep=0xc9d0d6;function tp(e,t,n,r,i,a){$f(e,t+n,t+.04,r,i,a),$f(e,t-n,t-.04,r,i,a)}function np(e,t,n,r){let i=Kd[e.cls],a=t/i.span,o=n/i.L,s=i.deck??1,c=e.fuselage/2,l=(e.belly??i.cy-i.r*s)+c*s,u=l+c*.75*s;return{...i,L:n,span:t,r:c,cy:l,hump:i.hump?{end:i.hump.end,h:i.hump.h*o}:void 0,wingY:e.lowWing?-.6:i.wingY,wingAt:e.wingAt??i.wingAt,rootChord:i.rootChord*a,tipChord:i.tipChord*a,finH:Math.max(i.finH*o*.5,e.height-u),finChord:i.finChord*Math.sqrt(a*o),hsSpan:i.hsSpan*a,hsChord:i.hsChord*Math.sqrt(a*o),ttail:e.ttail||i.ttail,engines:i.noseProp?[]:i.engines.map(t=>({at:t.at,r:e.nacelle[0]/2,len:e.nacelle[1]})),mainWheels:e.main.wheels,bodyGear:e.body?.wheels,af:e,propR:e.prop?e.prop[0]/2:void 0,blades:e.prop?.[1],flightDeck:r??Hd(null,e.cls)}}function rp(e,t,n,r,i,a){let o=.42;e.color(0xffffff).painted(Gd.tail,e=>{let a=(e.y-n)/t.finH,s=r+i*a,c=t.finChord*pf(1,o,Math.min(1,Math.max(0,a)));return[(e.z-s)/Math.max(c,.1),a,0,1]});let s=a?4:2,c=Math.max(.15,t.finChord*.09),l=Math.max(.08,t.finChord*.05),u=.7,d=Q(0,n,r+t.finChord*u),f=Q(0,n+t.finH,r+i+t.finChord*o*u),p={f:u,kind:zd.rudder,pivot:d,axis:ff(df(uf(f,d)),.5)};for(let u=0;u<s;u++){let d=u/s,f=(u+1)/s,m=Q(0,n+t.finH*d,r+i*d),h=Q(0,n+t.finH*f,r+i*f);a?zf(e,m,t.finChord*pf(1,o,d),h,t.finChord*pf(1,o,f),pf(c,l,d),pf(c,l,f),`x`,p,u===0,u===s-1):Rf(e,m,t.finChord*pf(1,o,d),h,t.finChord*pf(1,o,f),pf(c,l,d),pf(c,l,f),`x`)}!t.noseProp&&a&&Rf(e,Q(0,n-.1,r-t.finChord*.35),t.finChord*.5,Q(0,n+t.finH*.12,r+t.finH*.12*Math.tan(60*Math.PI/180)),t.finChord*.2,.12,.06,`x`),e.painted(Gd.none)}function ip(e,t){let n=e.getAttribute(`position`),r=e.getAttribute(`aExtra`),i=[t.strobeL,t.strobeR,t.strobeTail],a=[t.beaconTop,t.beaconBottom],o=(e,t,n,r,i)=>{let a=0;for(let o of r)a=Math.max(a,Math.exp(-Math.hypot(e-o.x,t-o.y,n-o.z)/i));return a};for(let e=0;e<n.count;e++){let t=n.getX(e),s=n.getY(e),c=n.getZ(e),l=Math.min(.99,o(t,s,c,i,2.2)),u=Math.floor(o(t,s,c,a,2.6)*63);r.setW(e,u+(l<.02?0:l))}}function ap(e){let t=e.af,n={near:null,far:null},r=e.deck??1,i=e.span/2,a=-e.L/2+e.wingAt*e.L,o=e.r*.55,s=e.sweep>15,c=!!t.fixed,l=!e.props&&!e.noseProp,u=e.cy-e.r*r,d=t.main.tyre/2,f=t.nose.tyre/2,p=t.main.track/2,m=a+jf(e,1,0,s).chord*(e.noseProp?.85:e.props?.55:.72),h=Math.max(-e.L/2+e.L*.035,m-t.wheelbase),g=t=>jf(e,1,Math.min(1,Math.max(0,(Math.abs(t)-o)/(i-o))),s),_=(t,n)=>{let i=e.r*hf(n);return _f(e,n)-Math.sqrt(Math.max(0,i*i-t*t))*r},v=!!e.props&&p>e.r*2,y=e.noseProp?e.wingY>0?u+.12:g(p).le.y:e.props?v?g(p).le.y-.35:u+e.r*.35:g(p).le.y+g(p).t*.2,b=y-d,x=t.main.fold,S=x===`in`?Math.max(d*1.1,p-b):p,C=Math.max(e.r*.86,S+d*.85),w=e.r*.42,T=u+e.r*.36,E=a+e.rootChord*.5,D=Math.max(e.rootChord*.72,Math.abs(m-E)+Zf(t.main.wheels,d)*.6+.5),O=e=>T-w*Math.sqrt(Math.max(0,1-(e/C)**2)),k=(h+e.L/2)/e.L,A=_(0,k)+e.r*.25,j=[],M=[],N={mainLegs:0,mainWheels:0,noseWheels:0,engines:0},P=0,ee=null;for(let F of[!0,!1]){let I=new lf;Df(I,e,F);let{tip:te}=Bf(I,e,F);if(l){let t=new bo(1,F?16:8,F?8:5);t.scale(C,w,D),I.color(0xffffff).painted(Gd.skin,vf(e)).geometry(t,Q(0,T,E)).painted(Gd.none)}let ne=0;for(let t of e.engines)for(let n of[-1,1]){if(ne++,t.at===`rear`){let r=e.L/2-e.L*.31,i=Q(n*(e.r+t.r*.95),e.cy+e.r*.35,r);Wf(I,i,t.r,t.len,F),I.color(Jd),Rf(I,Q(n*e.r*.6,i.y,r+t.len*.25),t.len*.5,Q(n*(e.r+t.r*.2),i.y,r+t.len*.3),t.len*.4,.3,.3,`y`),F&&j.push(i);continue}let r=n*t.at*i,a=jf(e,n,(Math.abs(r)-o)/(i-o),s);if(e.props){let n=Q(r,a.le.y+.1,a.le.z-t.len*.32);Gf(I,n,t.r,t.len,F,e.propR??t.r*3.2,e.blades??6),F&&j.push(n)}else{let n=t.r+(e.L>50?.8:.45),i=Math.max(a.le.y-t.r*1.2,n),o=i>a.le.y-t.r*1.1,s=Q(r,i,a.le.z-t.len*(o?.74:.6));Wf(I,s,t.r,t.len,F),I.color(Jd);let c=s.y+t.r*.86;Rf(I,Q(r,c,s.z+t.len*.22),t.len*.8,Q(r,Math.max(a.le.y+.05,c+.25),a.le.z-t.len*.05),t.len*.62,Math.max(.3,t.r*.28),Math.max(.25,t.r*.24),`x`),F&&j.push(s)}}if(e.noseProp){ne=1;let t=Q(0,e.cy-e.r*.05,-e.L/2-.05);I.color(0xd8dde2).geometry(new bo(e.r*.3,8,6),t),Uf(I,Q(t.x,t.y,t.z-.12),e.blades??2,e.r*.2,e.propR??e.r*2.6,.09,sf,e.r*.28,.25)}F&&(N.engines=ne);let re=e.L/2-e.finChord*1.12,ie=e.cy+e.r*.75*r;P=ie+e.finH;let ae=Math.tan((e.props?30:40)*Math.PI/180)*e.finH;rp(I,e,ie,re,ae,F);let oe=e.ttail?P-.2:e.cy+e.r*.25,L=e.ttail?re+ae-e.hsChord*.15:e.L/2-e.hsChord*2.1,se=Math.tan((e.props?8:30)*Math.PI/180)*e.hsSpan;I.color(Jd);for(let t of[-1,1]){let n=Q(t*(e.ttail?.1:e.r*.4),oe,L),r=Q(t*e.hsSpan,oe+(e.ttail?0:e.hsSpan*.08),L+se),i=Math.max(.12,e.hsChord*.1);if(!F){Rf(I,n,e.hsChord,r,e.hsChord*.45,i,.08,`y`);continue}let a=.7,o=Q(n.x,n.y,n.z+e.hsChord*a),s=df(uf(Q(r.x,r.y,r.z+e.hsChord*.45*a),o));s.x<0&&(s=ff(s,-1)),zf(I,n,e.hsChord,r,e.hsChord*.45,i,.08,`y`,{f:a,kind:zd.elevator,pivot:o,axis:ff(s,.44)},!0,!0)}let ce=Qf(I,{x:0,z:h,top:A,wr:f,wheels:t.nose.wheels,axis:Q(Math.PI/2,0,0),nose:!0},F,c);F&&(N.noseWheels=ce),F&&!c&&tp(I,0,t.nose.wheels>1?f*.85+f*.5+.1:f*.6+.1,_(0,k)-.03,h-(A-f)-f*1.2,h+f*1.2);for(let n of[-1,1]){let r=n*p,i=Qf(I,{x:r,z:m,top:y,wr:d,wheels:t.main.wheels,axis:Xf(x,n),legDoor:l&&x===`in`?n:void 0,rootX:c&&e.wingY>0?n*e.r*.7:void 0,level:x!==`in`&&t.main.wheels>=4},F,c);if(F&&(N.mainLegs++,N.mainWheels+=i,M.push(Q(r,.05,m))),e.props&&!c){let t=b+d*2.6,n=m+(x===`aft`?b/2:-b/2),i=new bo(1,F?12:6,F?6:4);i.scale(d*1.9,d*1.25,t/2+.4),v?I.color(0xffffff).painted(Gd.engine):I.color(0xffffff).painted(Gd.skin,vf(e)),I.geometry(i,Q(r,y,n)).painted(Gd.none),F&&tp(I,r,d*1.5,y-d*1.2,Math.min(m,m+(x===`aft`?1:-1)*b)-d*1.2,Math.max(m,m+(x===`aft`?1:-1)*b)+d*1.2)}else if(F&&l&&x===`in`){let r=Zf(t.main.wheels,d)/2+.25;if(t.openWells){let e=O(S)-.02,t=Q(n*S,e,m);I.part(zd.stowed,t);let r=new Aa(d,d,.06,16);I.finish(Vd.rubber).color(ef).geometry(r,t).finish(Vd.paint);let i=new Aa(d*.55,d*.55,.08,12);I.color(nf).geometry(i,t),I.fixed()}else $f(I,n*e.r*.1,n*(S+d*.9),O(S*.6)-.03,m-r,m+r)}}let R=t.body;if(R){let t=R.tyre/2,n=m+R.aft,i=(n+e.L/2)/e.L,a=_(0,i)+e.r*.55*r,o=R.legs===1?[0]:[-R.track/2,R.track/2],s=a-t,l=R.fold===`aft`?1:-1;for(let e of o){let r=Qf(I,{x:e,z:n,top:a,wr:t,wheels:R.wheels,axis:Xf(R.fold,1),level:R.wheels>=4},F,c);if(F){N.mainLegs++,N.mainWheels+=r,M.push(Q(e,.05,n));let a=Zf(R.wheels,t)/2+.2,o=Math.min(n-a,n+l*s-a),c=Math.max(n+a,n+l*s+a);tp(I,e,(R.wheels>1?t*.85:0)+t*.6+.1,_(Math.abs(e),i)-.03,o,c)}}}if(!ee){let t=te[1],n=e.r*1.25+.4,o=g(n),s=n+Math.max(.5,e.r*.35),c=g(s);ee={navL:Q(-i-.2,t.le.y,t.le.z+t.chord*.1),navR:Q(i+.2,t.le.y,t.le.z+t.chord*.1),tail:Q(0,e.cy+e.r*.6,e.L/2+.3),strobeL:Q(-i-.25,t.le.y+.05,t.le.z+t.chord*.45),strobeR:Q(i+.25,t.le.y+.05,t.le.z+t.chord*.45),strobeTail:Q(0,e.cy+e.r*.6+.15,e.L/2+.35),beaconTop:Q(0,e.cy+e.r*r+.15,a+e.rootChord*.3),beaconBottom:Q(0,u-(l?w*.2:0)-.15,a),landingL:Q(-n,o.le.y-o.t*.25-.05,o.le.z-.15),landingR:Q(n,o.le.y-o.t*.25-.05,o.le.z-.15),turnoffL:Q(-s,c.le.y-c.t*.25-.05,c.le.z-.15),turnoffR:Q(s,c.le.y-c.t*.25-.05,c.le.z-.15),taxi:Q(0,f*2+Math.max(.25,(A-f*2)*.3),h-f-.15)}}let le=I.build();ip(le,ee),F?n.near=le:n.far=le}return{near:n.near,far:n.far,lights:ee,height:P,noseGearZ:h,mainGearZ:m,noseZ:-e.L/2,mainWheels:M,engines:j,counts:N,tyre:t.main.tyre,noseTyre:t.nose.tyre,nacelle:e.noseProp?0:Math.max(0,...e.engines.map(e=>e.r*2)),fixedGear:c,belly:u}}function op(e,t){return Ld[e]?e:`cls:${t}`}function sp(e){return!e.startsWith(`cls:`)}var cp=new Map;function lp(e){let t=cp.get(e);if(!t){let n=Ld[e];if(n){let r=_[e];t=ap(np(n,r?.span??kd[n.cls].span,r?.length??kd[n.cls].length,Hd(e,n.cls)))}else{let n=e.slice(4);t=ap(np(Rd[n]??Rd.narrow,kd[n].span,kd[n].length))}cp.set(e,t)}return t}function up(){for(let e of cp.values())e.near.dispose(),e.far.dispose();cp.clear()}function dp(e=5.5){let t=new lf,n=(e,n,r,i,a,o,s)=>{t.color(s).geometry(new Oa(n-e,i-r,o-a),Q((e+n)/2,(r+i)/2,(a+o)/2))};n(-1.35,1.35,.35,1.25,-2.9,2.9,0xe0b430),n(-1.1,.2,1.25,2.25,1,2.6,3159612),n(-1,.1,1.3,2.15,.95,1.05,0x9fb7c9);for(let e of[-1.25,1.25])for(let n of[-2,2]){let r=new Aa(.45,.45,.4,8);r.rotateZ(Math.PI/2),t.color(ef).geometry(r,Q(e,.45,n))}return n(-.08,.08,.45,.6,-2.9-e,-2.9,2830389),t.build()}var fp={x:0,y:3.9,z:-3.2};function pp(){let e=new lf,t=(t,n,r,i,a,o,s)=>{e.color(s).geometry(new Oa(n-t,i-r,o-a),Q((t+n)/2,(r+i)/2,(a+o)/2))},n=0xc6d22e;t(-1.35,1.35,.75,1.15,-5.6,5.6,2369580),t(-1.45,1.45,1.15,3.35,-2.4,5.4,n),t(-1.47,1.47,2.35,2.62,-2.4,5.42,0xf2f2ee),t(-1.48,1.48,1.3,2.2,-1.9,4.9,0xa9b326),t(-1.45,1.45,1.15,2.4,-5.7,-2.4,n),t(-1.4,1.4,2.4,3.35,-5.2,-2.4,n),t(-1.42,1.42,2.5,3.2,-5.25,-2.6,2503228),t(-1.4,1.4,3.35,3.45,-5.2,-2.4,0xf2f2ee),t(-1.4,1.4,.7,1.05,-5.95,-5.6,3817284),t(-1.3,-.9,1.6,1.85,-5.72,-5.68,0xfff6d8),t(.9,1.3,1.6,1.85,-5.72,-5.68,0xfff6d8),t(-.9,.9,3.45,3.62,-4.9,-4.6,2842576);let r=new Aa(.32,.4,.5,10);e.color(0xd9dcde).geometry(r,Q(fp.x,3.65,fp.z+.8)),t(-.1,.1,3.75,3.95,fp.z,fp.z+.8,0xd9dcde),t(-1.2,-.8,3.35,3.5,-2,4.8,0x9aa1a6);for(let t of[-3.9,1.9,4.1])for(let n of[-1.3,1.3]){let r=new Aa(.62,.62,.55,12);r.rotateZ(Math.PI/2),e.color(ef).geometry(r,Q(n,.62,t))}return e.build()}function mp(){let e=new lf().color(0xffffff),t=[Q(-.5,0,-.42),Q(.1,.18,-.5),Q(.5,.05,-.3),Q(.42,.2,.25),Q(-.05,.5,.48),Q(-.5,.1,.3)],n=Q(0,.25,0);for(let r=0;r<t.length;r++){let i=t[r],a=t[(r+1)%t.length];e.tri(n,i,a,Q(0,1,0));let o=Q(i.x,i.y-.3,i.z),s=Q(a.x,a.y-.3,a.z);e.color(0x9a9a9a).quad(i,a,s,o,Q(i.x+a.x,0,i.z+a.z)).color(0xffffff)}return e.build()}for(let e of Object.keys(Kd))if(Math.abs(Kd[e].span-kd[e].span)>.01||Math.abs(Kd[e].L-kd[e].length)>.01)throw Error(`model template ${e}: size mismatch`);var hp=0xf3f5f7,gp=e=>({op:`fill`,color:e}),_p=(e,t)=>({op:`grad`,top:e,bottom:t}),vp=(e,t,n,r,i,a)=>({op:`band`,color:e,from:[t,n],to:[r,i],w:a}),yp=(e,...t)=>({op:`poly`,color:e,pts:t}),bp={UAL:{base:hp,belly:0x9aa3ad,bellyAt:-.42,stripes:[{color:731739,at:-.42,w:.035}],engine:1920913,winglet:1920913,fin:[_p(731739,1923752),vp(7317724,.06,-.05,.36,1.05,.05)]},AAL:{base:0xc5ccd3,belly:0xc5ccd3,bellyAt:-1,engine:0xc5ccd3,winglet:735858,fin:[gp(0xf3f5f7),...[0,1,2,3,4,5].map(e=>vp(0xb31b34,0,.08+e*.17,1,.08+e*.17,.085)),yp(735858,[0,.5],[.5,.5],[.5,1.02],[0,1.02])]},DAL:{base:hp,belly:729936,bellyAt:-.26,engine:729936,winglet:729936,fin:[gp(0xc8102e),yp(8197415,[0,-.02],[0,.18],[1.02,.6],[1.02,-.02])]},SWA:{base:3165362,belly:3165362,bellyAt:-1,sweep:{color:0xe31837,t0:.62,c0:-1,c1:.55,above:!1,edge:{color:0xf9b612,w:.13}},engine:3165362,winglet:0xc9ced4,fin:[gp(3165362),vp(0xccd2d8,0,.27,1,.71,.03),vp(0xf9b612,0,.16,1,.6,.1),vp(0xe31837,0,-.02,1,.42,.16)]},ASA:{base:hp,belly:hp,bellyAt:-1,sweep:{color:82538,t0:.74,c0:1,c1:.2,above:!0,edge:{color:4762053,w:.1}},engine:0xe9ecef,winglet:82538,fin:[gp(82538),vp(5485456,0,.06,1,.3,.07),vp(4762053,0,.17,1,.41,.05)]},JBU:{base:hp,belly:14454,bellyAt:-.5,sweep:{color:14454,t0:.66,c0:1,c1:-.5,above:!0},engine:14454,winglet:14454,fin:[gp(14454),...[0,1,2,3].map(e=>vp(2853592,.1+e*.22,-.05,.4+e*.22,1.05,.045))]},SKW:{base:hp,belly:hp,bellyAt:-1,stripes:[{color:2046568,at:-.04,w:.03},{color:6988757,at:-.13,w:.02}],engine:0xe9ecef,winglet:2046568,fin:[gp(2046568),vp(6988757,.3,-.05,.75,1.05,.04),vp(6988757,.45,-.05,.9,1.05,.04)]},FDX:{base:0xf5f6f8,belly:0xb9bec4,bellyAt:-.55,stripes:[{color:5051532,at:.62,w:.42}],stripeT:[0,.52],engine:0xe9ecef,winglet:5051532,fin:[gp(5051532),yp(0xff6200,[.62,-.02],[1.02,-.02],[1.02,.34])]},ACA:{base:hp,belly:1907999,bellyAt:-.38,engine:1907999,winglet:1907999,fin:[gp(1907999),{op:`disc`,color:0xd22630,at:[.55,.5],r:.2}]},BAW:{base:0xeff1f4,belly:728380,bellyAt:-.3,engine:0xbfc5cc,winglet:728380,fin:[gp(728380),vp(0xf3f5f7,0,.92,1,.12,.17),vp(0xf3f5f7,0,.16,1,.96,.17),vp(0xc8102e,0,.92,1,.12,.06),vp(0xc8102e,0,.16,1,.96,.06)]},VIR:{base:hp,belly:hp,bellyAt:-1,engine:0xda0530,winglet:0xda0530,fin:[_p(0xe0102f,0x9e0f3a),vp(5971817,0,.02,1,.02,.06)]},EZY:{base:hp,belly:hp,bellyAt:-1,engine:0xff6600,winglet:0xff6600,fin:[gp(0xff6600),vp(0xf3f5f7,0,.9,1,.9,.025)]},EIN:{base:hp,belly:25459,bellyAt:-.42,engine:25459,winglet:25459,fin:[gp(25459),vp(8176543,.08,-.05,.3,1.05,.12)]},DLH:{base:hp,belly:hp,bellyAt:-1,engine:0xeceef1,winglet:333389,fin:[gp(333389)]},AFR:{base:hp,belly:hp,bellyAt:-1,engine:0xeceef1,winglet:8535,fin:[gp(0xf3f5f7),vp(8535,.47,-.05,.62,1.05,.09),vp(8535,.66,-.05,.81,1.05,.055),vp(0xe4002b,.8,-.05,.95,1.05,.04)]},KLM:{base:41438,belly:0xf3f5f7,bellyAt:-.02,stripes:[{color:12418,at:-.02,w:.025}],engine:41438,winglet:41438,fin:[gp(41438)]},UAE:{base:hp,belly:0xe6e8eb,bellyAt:-.7,engine:0xeceef1,winglet:0xd71a21,fin:[gp(0xf3f5f7),{op:`flag`,hoist:0xd71a21,stripes:[33853,0xf3f5f7,1710618],hoistW:.24}]},QTR:{base:0xe6e7e9,belly:0xb7bbc0,bellyAt:-.52,sweep:{color:6030898,t0:.74,c0:1,c1:-.3,above:!0},engine:0xc9ccd0,winglet:6030898,fin:[gp(6030898),{op:`zigzag`,color:0xe6e7e9,x:0,w:.12,teeth:9}]},ETD:{base:0xd6cbb3,belly:0xd6cbb3,bellyAt:-1,engine:0xb9a888,winglet:9071164,fin:[{op:`facets`,colors:[9071164,0xb08d57,0xd8c39a,7032621,0xc9b48a,0x9c7a4b,0xe3d6bb],step:.2}]},SIA:{base:hp,belly:hp,bellyAt:-1,engine:1916024,winglet:1916024,fin:[gp(1916024),vp(0xf0b323,.05,.3,.95,.78,.11)]},CPA:{base:hp,belly:0xc8ccd0,bellyAt:-.6,engine:0xdfe2e5,winglet:25956,fin:[gp(25956),vp(0xf3f5f7,.1,.22,.95,.72,.07)]},ANA:{base:hp,belly:hp,bellyAt:-1,stripes:[{color:18047,at:-.2,w:.05},{color:0xf9fda,at:-.33,w:.035}],engine:0xeceef1,winglet:18047,fin:[gp(18047),vp(0xf9fda,0,.05,1,.05,.08)]},JAL:{base:hp,belly:hp,bellyAt:-1,engine:0xeceef1,winglet:0xf3f5f7,fin:[gp(0xf3f5f7),{op:`disc`,color:0xd7181f,at:[.5,.5],r:.27}]},KAL:{base:9418974,belly:0xe8ecef,bellyAt:-.28,stripes:[{color:0xb9c0c7,at:-.28,w:.03}],engine:9418974,winglet:9418974,fin:[_p(0x9cc2e4,7315407),vp(1456251,0,.04,1,.04,.09)]},AIC:{base:hp,belly:0xb8102e,bellyAt:-.38,stripes:[{color:0xd9a43b,at:-.38,w:.03}],engine:0xb8102e,winglet:0xd9a43b,fin:[gp(0xc8102e),{op:`lattice`,color:9308962,step:.09,alpha:.45},vp(5903430,.62,-.05,.74,1.05,.1),vp(0xd9a43b,.82,-.05,.94,1.05,.09)]},IGO:{base:hp,belly:1319308,bellyAt:-.38,sweep:{color:1319308,t0:.6,c0:-.38,c1:1,above:!1,edge:{color:6271986,w:.05}},engine:1319308,winglet:1319308,fin:[gp(1319308),{op:`dots`,color:9422581,step:.085,r:.022}]},AKJ:{base:hp,belly:hp,bellyAt:-1,engine:0xff6d38,winglet:0xff6d38,fin:[_p(0xff8a45,0xff5a2c),vp(5975692,0,.03,1,.03,.1)]},SEJ:{base:hp,belly:hp,bellyAt:-1,sweep:{color:0xd71f26,t0:.72,c0:1,c1:-.6,above:!0},engine:0xd71f26,winglet:0xd71f26,fin:[_p(0xe0262d,0xb4141b)]},AXB:{base:hp,belly:hp,bellyAt:-1,sweep:{color:0xf26522,t0:.74,c0:1,c1:-.2,above:!0,edge:{color:45737,w:.08}},engine:45737,winglet:0xf26522,fin:[gp(0xf26522),vp(45737,0,.05,1,.55,.08),vp(45737,0,.3,1,.8,.05)]},FDB:{base:hp,belly:hp,bellyAt:-1,sweep:{color:14960,t0:.56,c0:-1,c1:.75,above:!1,edge:{color:0xf26b21,w:.06}},engine:14960,winglet:0xf26b21,fin:[gp(0xf26b21),vp(14960,0,.03,1,.03,.1)]},THY:{base:hp,belly:0xdadde1,bellyAt:-.72,engine:0xeceef1,winglet:0xc8102e,fin:[gp(0xc8102e)]},SVA:{base:0xf3f0ea,belly:0xc9b48a,bellyAt:-.45,stripes:[{color:27701,at:-.12,w:.045},{color:1925030,at:-.25,w:.035}],engine:27701,winglet:27701,fin:[_p(686656,23084),vp(0xc9b48a,0,.04,1,.04,.08)]}},xp=2048,Sp=1024,Cp=Object.keys(bp),wp=64-Cp.length;if(wp<8)throw Error(`livery atlas: too few rows left for the generic schemes`);function Tp(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0}var Ep=new Map;function Dp(e){let t=Ep.get(e);if(t===void 0){let n=Cp.indexOf(e);t=n>=0?n:Cp.length+Tp(e||`-`)%wp,Ep.set(e,t)}return t}var Op=[2051705,9117247,1928023,5974662,0xb5541c,2899536,946063,8003359,3825419,0x9c6b1a,2308445,7155270,1331292,4869788,0xa23b2a,3108411],kp=[0xf2b134,7259880,0xe8e2d0,0xe25b45,0x9fd36b,0xf3f5f7,0xc9d3dd,0xf28c28];function Ap(e){let t=Tp(`generic-${e}`),n=Op[t%Op.length],r=kp[(t>>>5)%kp.length],i=(t>>>9)%7,a=(t>>>13)%4,o=0xf3f5f7,s=[{op:`fill`,color:n}];if(i===1)s.push({op:`band`,color:r,from:[0,.88],to:[1,.88],w:.09});else if(i===2)s.push({op:`band`,color:r,from:[0,.1],to:[1,.75],w:.12});else if(i===3)s.push({op:`poly`,color:r,pts:[[0,-.02],[0,.3],[1.02,.75],[1.02,-.02]]});else if(i===4)s.splice(0,1,{op:`grad`,top:n,bottom:r});else if(i===5)s.push({op:`band`,color:r,from:[.06,-.05],to:[.3,1.05],w:.1});else if(i===6)for(let e=0;e<3;e++)s.push({op:`band`,color:r,from:[0,.2+e*.14],to:[1,.45+e*.14],w:.04});return{base:o,belly:a===1?n:o,bellyAt:a===1?-.45:-1,stripes:a===2?[{color:n,at:-.05,w:.035}]:a===3?[{color:n,at:-.06,w:.03},{color:r===o?0xc9d3dd:r,at:-.15,w:.02}]:void 0,engine:(t>>>17)%2?n:0xeceef1,winglet:n,fin:s}}function jp(e){let t=Cp[e];return t?bp[t]:Ap(e)}function Mp(e){let t=new Float32Array(2560);for(let n=0;n<64;n++){let r=jp(n),i=(r,i,a,o)=>{let s=(n*10+r)*4,c=o??(i===null?[0,0,0]:e(i));t[s]=c[0],t[s+1]=c[1],t[s+2]=c[2],t[s+3]=a},a=r.stripes??[],[o,s]=r.stripeT??[.05,.93],c=r.sweep;i(0,r.base,r.bellyAt<=-1?-2:r.bellyAt),i(1,r.belly,o),i(2,a[0]?.color??r.base,a[0]?.at??5),i(3,a[1]?.color??r.base,a[1]?.at??5),i(4,null,c?c.above?1:-1:0,[a[0]?.w??0,a[1]?.w??0,s]),i(5,c?.color??r.base,c?.t0??2),i(6,null,0,[c?.c0??0,c?.c1??0,c?.edge?.w??0]),i(7,c?.edge?.color??r.base,0),i(8,r.engine,0),i(9,r.winglet,0)}return t}var Np=e=>`#${e.toString(16).padStart(6,`0`)}`;function Pp(e,t,n,r,i,a){let o=e=>n+e*i,s=e=>r+(1-e)*a,c=i/a*1.6;e.save(),e.beginPath(),e.rect(n,r,i,a),e.clip();for(let l of t)switch(l.op){case`fill`:e.fillStyle=Np(l.color),e.fillRect(n,r,i,a);break;case`grad`:{let t=e.createLinearGradient(0,r,0,r+a);t.addColorStop(0,Np(l.top)),t.addColorStop(1,Np(l.bottom)),e.fillStyle=t,e.fillRect(n,r,i,a);break}case`band`:{let[t,n]=l.from,[r,c]=l.to,u=(r-t)*i,d=(c-n)*a,f=Math.hypot(u,d)||1,p=-d/f*l.w*a*.5,m=u/f*l.w*a*.5;e.fillStyle=Np(l.color),e.beginPath(),e.moveTo(o(t)+p,s(n)-m),e.lineTo(o(r)+p,s(c)-m),e.lineTo(o(r)-p,s(c)+m),e.lineTo(o(t)-p,s(n)+m),e.closePath(),e.fill();break}case`poly`:e.fillStyle=Np(l.color),e.beginPath(),l.pts.forEach(([t,n],r)=>r?e.lineTo(o(t),s(n)):e.moveTo(o(t),s(n))),e.closePath(),e.fill();break;case`disc`:e.fillStyle=Np(l.color),e.beginPath(),e.ellipse(o(l.at[0]),s(l.at[1]),l.r*a*c,l.r*a,0,0,Math.PI*2),e.fill();break;case`dots`:{e.fillStyle=Np(l.color);let t=l.step*a;for(let o=s(0)-t*.5;o>r;o-=t)for(let r=n+t*c*.5;r<n+i;r+=t*c){let t=(r-n)/i,s=l.r*a*Math.max(.15,Math.min(1,t*1.3));e.beginPath(),e.ellipse(r,o,s*c,s,0,0,Math.PI*2),e.fill()}break}case`lattice`:{e.strokeStyle=Np(l.color),e.globalAlpha=l.alpha,e.lineWidth=1.5;let t=l.step*a;e.beginPath();for(let o=-a*2;o<a*2+i;o+=t)e.moveTo(n+o,r),e.lineTo(n+o+a*c,r+a),e.moveTo(n+o,r+a),e.lineTo(n+o+a*c,r);e.stroke(),e.globalAlpha=1;break}case`facets`:{let t=l.step*a,o=0;for(let s=r+a;s>r-t;s-=t)for(let r=n-t*c;r<n+i+t*c;r+=t*c)for(let n=0;n<2;n++)e.fillStyle=Np(l.colors[(o*7+Math.floor(o/3))%l.colors.length]),o++,e.beginPath(),n===0?(e.moveTo(r,s),e.lineTo(r+t*c,s),e.lineTo(r+t*c*.3,s-t)):(e.moveTo(r+t*c,s),e.lineTo(r+t*c*1.3,s-t),e.lineTo(r+t*c*.3,s-t)),e.closePath(),e.fill();break}case`flag`:{let t=l.stripes.length;for(let n=0;n<t;n++){e.fillStyle=Np(l.stripes[n]),e.beginPath();let r=1-n/t,i=1-(n+1)/t,a=(e,t)=>s(t+.05*Math.sin(e*5.5+.6)*(t>.01&&t<.99));e.moveTo(o(0),a(0,r));for(let t=0;t<=1.001;t+=.05)e.lineTo(o(t),a(t,r));for(let t=1;t>=-.001;t-=.05)e.lineTo(o(t),a(t,i));e.closePath(),e.fill()}e.fillStyle=Np(l.hoist),e.beginPath(),e.moveTo(o(-.01),s(-.02)),e.lineTo(o(l.hoistW),s(-.02)),e.lineTo(o(l.hoistW*.85),s(1.02)),e.lineTo(o(-.01),s(1.02)),e.closePath(),e.fill();break}case`zigzag`:e.fillStyle=Np(l.color),e.beginPath(),e.moveTo(o(-.01),s(-.02));for(let t=0;t<=l.teeth*2;t++)e.lineTo(o(l.x+(t%2?l.w:l.w*.35)),s(-.02+t/(l.teeth*2)*1.04));e.lineTo(o(-.01),s(1.02)),e.closePath(),e.fill()}e.restore()}function Fp(e){e.width=xp,e.height=Sp;let t=e.getContext(`2d`);for(let e=0;e<64;e++){let n=e%16*128,r=Math.floor(e/16)*256;Pp(t,jp(e).fin,n,r,128,256)}}var Ip={flasher:{gain:3.5,size:2.4,spread:4,floor:.25,soft:0},approach:{gain:2.2,size:1.6,spread:6,floor:.25,soft:0},approachSide:{gain:1.7,size:1.4,spread:6,floor:.2,soft:0},threshold:{gain:2.2,size:1.5,spread:4,floor:.5,soft:0},runwayEdge:{gain:2,size:1.8,spread:3,floor:.85,soft:0},centreline:{gain:1.1,size:1,spread:8,floor:.2,soft:0},tdz:{gain:1.2,size:1,spread:6,floor:.2,soft:0},papi:{gain:3.2,size:1.6,spread:6,floor:0,soft:0},stopBar:{gain:1.8,size:.95,spread:4,floor:.2,soft:0},guard:{gain:2.1,size:1.2,spread:3,floor:.15,soft:0},leadOff:{gain:.5,size:.65,spread:2,floor:.5,soft:0},taxiCentre:{gain:.38,size:.6,spread:2,floor:.5,soft:0},taxiEdge:{gain:.18,size:.5,spread:0,floor:1,soft:0},stand:{gain:.3,size:.55,spread:0,floor:1,soft:0},flood:{gain:.85,size:3.6,spread:0,floor:1,soft:1},obstruction:{gain:1.4,size:1.5,spread:0,floor:1,soft:.3}},Lp={white:0xfff3e2,whiteCool:0xf3f4ff,yellow:0xffbf1f,red:0xff2a17,green:2359164,taxiGreen:3604362,blue:3495423,amber:0xffaa3c,sodium:0xffa850,led:0xfff0dc};function Rp(e){let t={x:nd(e.threshold.x),z:rd(e.threshold.y)},n={x:nd(e.end.x),z:rd(e.end.y)},r=Math.hypot(n.x-t.x,n.z-t.z),i=(n.x-t.x)/r,a=(n.z-t.z)/r,o=-a,s=i;return{t,f:n,len:r,ux:i,uz:a,rx:o,rz:s,at:(e,n)=>({x:t.x+i*e+o*n,z:t.z+a*e+s*n})}}function zp(e){return Math.min(600,e/3)}function Bp(e,t,n){return e<300||e<Math.min(900,t/2)&&n%2==0?Lp.red:Lp.whiteCool}var Vp=[3.5,3+10/60,2+50/60,2.5];function Hp(e){let t=[],n=0,r=new Map,i=[],a=e=>t.push(e),o=new Map(e.runways.map(e=>[e.id,e])),s=new Set;for(let t of e.runways){let i=Rp(t);if(!(i.len>50))continue;let c=e.widths.get(t.id)??45,l=o.get(t.opposite),u=n++;if(r.set(t.id,u),!s.has(t.index)){s.add(t.index);let e=t.ils,n=!!l?.ils,r=zp(i.len),o=Math.max(2,Math.ceil(i.len/60));for(let t=0;t<=o;t++){let s=i.len*t/o,l=e&&i.len-s<r?Lp.yellow:Lp.white,u=n&&s<r?Lp.yellow:Lp.white;for(let e of[-1,1]){let t=i.at(s,e*(c/2+1.5));a({x:t.x,y:.45,z:t.z,kind:`runwayEdge`,color:l,back:u,aimX:-i.ux,aimZ:-i.uz})}}if(i.len>=1500||e||n){let t=e||n?15:30,r=0;for(let e=7.5;e<i.len-7;e+=t,r++){let t=i.at(e,.6);a({x:t.x,y:.12,z:t.z,kind:`centreline`,color:Bp(i.len-e,i.len,r),back:Bp(e,i.len,r),aimX:-i.ux,aimZ:-i.uz})}}for(let[e,t]of[[-1.5,-1],[i.len+1.5,1]]){let n=Math.max(6,Math.round(c/3));for(let r=0;r<=n;r++){let o=i.at(e,-c/2+c*r/n);a({x:o.x,y:.2,z:o.z,kind:`threshold`,color:Lp.green,back:Lp.red,aimX:t*i.ux,aimZ:t*i.uz})}}}if(t.ils)for(let e of[-1,1])for(let t=0;t<5;t++){let n=i.at(-1.5,e*(c/2+4+t*3));a({x:n.x,y:.4,z:n.z,kind:`threshold`,color:Lp.green,back:null,aimX:-i.ux,aimZ:-i.uz,group:u})}if(t.ils&&i.len>1800)for(let e=60;e<=Math.min(900,i.len/2);e+=30)for(let t of[-1,1])for(let n of[9,10.5,12]){let r=i.at(e,t*n);a({x:r.x,y:.12,z:r.z,kind:`tdz`,color:Lp.whiteCool,back:null,aimX:-i.ux,aimZ:-i.uz,group:u})}if(i.len>1200){let e=Math.min(400,i.len*.2);Vp.forEach((t,n)=>{for(let r of[-.5,.5]){let o=i.at(e+r,-(c/2+15+n*9));a({x:o.x,y:.9,z:o.z,kind:`papi`,color:Lp.white,back:null,aimX:-i.ux,aimZ:-i.uz,papi:t,group:u})}})}t.ils&&Up(a,i,e.us,u,c)}let c=[...new Map(e.runways.map(e=>[e.index,e])).values()].map(t=>({fr:Rp(t),w:e.widths.get(t.id)??45})),l=(e,t,n,r)=>{let i=1/0,a=0,o=45;for(let s of c){let c=e-s.fr.t.x,l=t-s.fr.t.z,u=c*s.fr.ux+l*s.fr.uz;if(u<-60||u>s.fr.len+60)continue;let d=Math.abs(c*s.fr.rx+l*s.fr.rz);d<i&&(i=d,a=Math.abs(n*s.fr.ux+r*s.fr.uz),o=s.w)}return{across:i,cos:a,w:o}},u=e.taxiSegs,d=0,f=0,p=0;for(let e=0;e<u.length;e+=5){let t=u[e],n=u[e+1],r=u[e+2],i=u[e+3],o=u[e+4],s=Math.hypot(r-t,i-n);if(s<.001)continue;let c=(r-t)/s,m=(i-n)/s,h=-m,g=c,_=d;for(;_<s;){let e=t+c*_,r=n+m*_,i=l(e,r,c,m),o=i.across<90;(!(i.across<i.w/2+1)||i.cos>.5)&&a(o?{x:e,y:.1,z:r,kind:`leadOff`,color:p++%2==0?Lp.taxiGreen:Lp.yellow,back:void 0,aimX:c,aimZ:m}:{x:e,y:.1,z:r,kind:`taxiCentre`,color:Lp.taxiGreen,back:Lp.taxiGreen,aimX:c,aimZ:m}),_+=o?15:30}d=_-s;let v=f;for(;v<s;v+=50){let e=t+c*v,r=n+m*v;if(!(l(e,r,c,m).across<70))for(let t of[-1,1])a({x:e+h*t*(o/2+1),y:.35,z:r+g*t*(o/2+1),kind:`taxiEdge`,color:Lp.blue})}f=v-s}for(let e of t)e.kind===`leadOff`&&e.back===void 0&&(e.back=e.color);for(let t of e.holds){let r=null;for(let n of e.runways){let e=Rp(n),i=t.x-e.t.x,a=t.z-e.t.z,o=i*e.ux+a*e.uz;if(o<-150||o>e.len+150)continue;let s=i*e.rx+a*e.rz,c=s<0?-1:1;(!r||Math.abs(s)<r.across)&&(r={across:Math.abs(s),index:n.index,nx:e.rx*c,nz:e.rz*c})}if(!r||r.across>400)continue;let o=t.ux*r.nx+t.uz*r.nz>=0?1:-1,s=t.ux*o,c=t.uz*o,l=-c,u=s,d=n++;i.push({group:d,x:t.x,z:t.z,ax:s,az:c,runway:r.index});let f=Math.min(13,Math.max(7.5,t.w/2));for(let e=-f+1.5;e<=f-1.4;e+=3)a({x:t.x+l*e,y:.12,z:t.z+u*e,kind:`stopBar`,color:Lp.red,back:null,aimX:s,aimZ:c,group:d});for(let e of[-1,1]){let n=f+3;a({x:t.x+l*e*n+s*1.5,y:.8,z:t.z+u*e*n+c*1.5,kind:`guard`,color:Lp.yellow,back:null,aimX:s,aimZ:c,flash:[.8,e<0?0:.5,.5]})}}for(let t of e.stands)a({x:t.x,y:.3,z:t.z,kind:`stand`,color:Lp.amber});for(let t of e.masts){let e=(Math.round(t.x*7+t.z*13)%3+3)%3==0;for(let n of[-1.6,0,1.6])a({x:t.x+n,y:t.h-.6,z:t.z,kind:`flood`,color:e?Lp.sodium:Lp.led})}return{lights:t,groups:n,landing:r,bars:i}}function Up(e,t,n,r,i){let a=n?730:900,o={aimX:-t.ux,aimZ:-t.uz,back:null,group:r},s=e=>.6+e*.003,c=[];for(let r=30;r<=a;r+=30){let i=s(r);for(let n=-2;n<=2;n++){let a=t.at(-r,n*1.05);e({x:a.x,y:i,z:a.z,kind:`approach`,color:Lp.white,...o})}if(r>300&&c.push(r),r<=(n?300:270))for(let n of[-1,1])for(let a of[9,10.5,12]){let s=t.at(-r,n*a);e({x:s.x,y:i,z:s.z,kind:`approachSide`,color:Lp.red,...o})}}let l=n?[[300,30],[150,21]]:[[150,18],[300,30],[450,26],[600,22],[750,18]];for(let[n,r]of l)for(let i=3.6;i<=r/2+.01;i+=1.5)for(let r of[-1,1]){let a=t.at(-n,r*i);e({x:a.x,y:s(n),z:a.z,kind:`approach`,color:Lp.white,...o})}c.sort((e,t)=>t-e),c.forEach((n,r)=>{let i=t.at(-n,0);e({x:i.x,y:s(n)+.4,z:i.z,kind:`flasher`,color:Lp.whiteCool,...o,flash:[2,-r/c.length,1/c.length]})})}function Wp(e,t){return e.map(e=>{for(let n of t){if(!n.enter.includes(e.runway))continue;let t=n.x-e.x,r=n.z-e.z;if(!(t*t+r*r>22500)&&t*e.ax+r*e.az>-30)return!1}return!0})}var Gp=`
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
`,Kp=`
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
`;function qp(){return new ko({uniforms:{uScale:{value:500},uMinPx:{value:1.5},uMaxPx:{value:24},uIntensity:{value:1}},vertexShader:Gp,fragmentShader:Kp,blending:2,depthWrite:!1,depthTest:!0,transparent:!0})}function Jp(e,t,n,r,i,a){e.uniforms.uScale.value=t*r/(2*Math.tan(n*Math.PI/360)),e.uniforms.uMinPx.value=i*r,e.uniforms.uMaxPx.value=26*r,e.uniforms.uIntensity.value=a}var Yp=new q,Xp=class{pos=[];colors=[];sizes=[];material=qp();geometry=new Zr;points=new xa(this.geometry,this.material);add(e,t,n,r,i){Yp.setHex(r),this.pos.push(e,t,n),this.colors.push(Yp.r,Yp.g,Yp.b),this.sizes.push(i)}n=0;get count(){return this.n}finish(){this.geometry.setAttribute(`position`,new J(new Float32Array(this.pos),3)),this.geometry.setAttribute(`aColor`,new J(new Float32Array(this.colors),3)),this.geometry.setAttribute(`aSize`,new J(new Float32Array(this.sizes),1)),this.geometry.computeBoundingSphere(),this.points.renderOrder=5,this.n=this.sizes.length,this.pos=[],this.colors=[],this.sizes=[]}dispose(){this.geometry.dispose(),this.material.dispose()}},Zp={all:0,navLeft:1,navRight:2,tail:3,beam:4,wide:5},Qp=`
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
  float e0 = aGain * k * uIntensity;
  // Over 1 is glare (a white-hot centre and a halo round it), tapering off with distance so a bright light far off is
  // a bright point, never a flare across the view.
  float reach = 1400.0 * sqrt(max(aGain, 0.01));
  float e = e0 > 1.0 ? 1.0 + (e0 - 1.0) * sqrt(clamp(reach / dist, 0.0, 1.0)) : e0;
  vec4 mv = viewMatrix * wp;
  float d = max(-mv.z, 0.1);
  float px = aSize * uScale / d;
  float glare = uMinPx * clamp(0.45 + 0.45 * sqrt(e), 0.6, 2.2);
  vHalo = 1.0 + 1.6 * clamp(e - 1.0, 0.0, 1.5);
  float size = min(max(px, glare) * vHalo, uMaxPx * (1.0 + clamp(e - 1.0, 0.0, 2.0)));
  vE = e;
  vColor = aColor;
  gl_PointSize = (e <= 0.003 || aSize <= 0.0) ? 0.0 : size;
  gl_Position = projectionMatrix * mv;
}
`,$p=`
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
`;function em(){return new ko({uniforms:{uScale:{value:500},uMinPx:{value:1.5},uMaxPx:{value:24},uIntensity:{value:1}},vertexShader:Qp,fragmentShader:$p,blending:2,depthWrite:!1,depthTest:!0,transparent:!0})}var tm=class{capacity;material=em();geometry=new Zr;points;p;c;s;d;g;n=0;constructor(e){this.capacity=e,this.p=new Float32Array(e*3),this.c=new Float32Array(e*3),this.s=new Float32Array(e),this.d=new Float32Array(e*4),this.g=new Float32Array(e),this.geometry.setAttribute(`position`,new J(this.p,3).setUsage(Dt)),this.geometry.setAttribute(`aColor`,new J(this.c,3).setUsage(Dt)),this.geometry.setAttribute(`aSize`,new J(this.s,1).setUsage(Dt)),this.geometry.setAttribute(`aDir`,new J(this.d,4).setUsage(Dt)),this.geometry.setAttribute(`aGain`,new J(this.g,1).setUsage(Dt)),this.geometry.setDrawRange(0,0),this.points=new xa(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=6}begin(){this.n=0}add(e,t,n,r,i,a,o,s=1,c=0,l=0,u=0,d=-1){if(this.n>=this.capacity)return;let f=this.n++;this.p[f*3]=e,this.p[f*3+1]=t,this.p[f*3+2]=n,this.c[f*3]=r,this.c[f*3+1]=i,this.c[f*3+2]=a,this.s[f]=o,this.d[f*4]=l,this.d[f*4+1]=u,this.d[f*4+2]=d,this.d[f*4+3]=c,this.g[f]=s}get count(){return this.n}end(){this.geometry.setDrawRange(0,this.n);for(let e of[`position`,`aColor`,`aSize`,`aDir`,`aGain`]){let t=this.geometry.getAttribute(e);t.clearUpdateRanges(),t.addUpdateRange(0,this.n*t.itemSize),t.needsUpdate=!0}}dispose(){this.geometry.dispose(),this.material.dispose()}},nm=`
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
  float e0 = aMisc.x * beam * on * uIntensity;
  float reach = 1200.0 * sqrt(aMisc.x);
  float e = e0 > 1.0 ? 1.0 + (e0 - 1.0) * sqrt(clamp(reach / d, 0.0, 1.0)) : e0;
  float px = aMisc.y * uScale / d;
  // Its size: the lamp's own close up; far off a small disc, a little larger for the brighter ones but never much (so
  // neighbours stay apart: the pattern carries the runway, not the glow).
  float glare = uMinPx * clamp(0.45 + 0.45 * sqrt(e), 0.6, 1.6);
  // A bright light (its glare over 1) draws a soft halo round its core as well: a larger sprite, the core kept its size.
  vHalo = 1.0 + 1.4 * clamp(e - 1.0, 0.0, 1.0) * (1.0 - aMisc.z);
  float size = clamp(max(px, glare) * vHalo, 0.0, uMaxPx);
  vE = e;
  vSoft = aMisc.z;
  vColor = col;
  gl_PointSize = (e <= 0.002 || dot(col, col) < 1e-4) ? 0.0 : size;
  gl_Position = projectionMatrix * mv;
}
`,rm=`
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
`;function im(){return new ko({uniforms:{uScale:{value:500},uMinPx:{value:1.5},uMaxPx:{value:24},uIntensity:{value:1},uTime:{value:0}},vertexShader:nm,fragmentShader:rm,blending:5,blendEquation:104,depthWrite:!1,depthTest:!0,transparent:!0})}var am=class{material=im();geometry=new Zr;points=new xa(this.geometry,this.material);count;on;onAttr;members;state;constructor(e){let t=e.lights.length;this.count=t;let n=new Float32Array(t*3),r=new Float32Array(t*3),i=new Float32Array(t*3),a=new Float32Array(t*4),o=new Float32Array(t*4),s=new Float32Array(t*3);this.on=new Float32Array(t).fill(1),this.members=Array.from({length:e.groups},()=>[]),this.state=Array(e.groups).fill(!0),e.lights.forEach((e,t)=>{let c=Ip[e.kind];n.set([e.x,e.y,e.z],t*3),Yp.setHex(e.color),r.set([Yp.r,Yp.g,Yp.b],t*3),e.back!=null&&(Yp.setHex(e.back),i.set([Yp.r,Yp.g,Yp.b],t*3));let l=e.aimX!==void 0&&c.spread>0;a.set(l?[e.aimX,e.aimZ,c.spread,c.floor]:[0,0,0,1],t*4),o.set([e.flash?.[0]??0,e.flash?.[1]??0,e.flash?.[2]??1,e.papi??0],t*4),s.set([c.gain,c.size,c.soft],t*3),e.group!==void 0&&this.members[e.group].push(t)}),this.geometry.setAttribute(`position`,new J(n,3)),this.geometry.setAttribute(`aColor`,new J(r,3)),this.geometry.setAttribute(`aBack`,new J(i,3)),this.geometry.setAttribute(`aShape`,new J(a,4)),this.geometry.setAttribute(`aFx`,new J(o,4)),this.geometry.setAttribute(`aMisc`,new J(s,3)),this.onAttr=new J(this.on,1).setUsage(Dt),this.geometry.setAttribute(`aOn`,this.onAttr),this.geometry.computeBoundingSphere(),this.points.renderOrder=5}setGroup(e,t){if(this.state[e]!==t&&this.members[e]){this.state[e]=t;for(let n of this.members[e])this.on[n]=+!!t;this.onAttr.needsUpdate=!0}}isOn(e){return this.state[e]??!0}setTime(e){this.material.uniforms.uTime.value=e%600}dispose(){this.geometry.dispose(),this.material.dispose()}},om=1200;function sm(){return{beacon:!1,nav:!1,logo:!1,strobe:!1,landing:!1,taxi:!1,takeoff:!1,turnoff:!1}}var cm=class{on=sm();taxiOn=!1;slowSince=-1/0;wasRollout=!1;vacatedAt=-1/0;last=-1/0;update(e){let t=this.on;(e.rt<this.last||!Number.isFinite(this.last))&&(this.taxiOn=e.onGround&&e.speed>1&&!e.parked&&!e.pushing,this.slowSince=-1/0,this.vacatedAt=-1/0,this.wasRollout=e.phase===`rollout`),this.last=e.rt;let n=e.kind===`departure`,r=!e.onGround,i=e.phase===`lineup`||e.phase===`takeoff`||e.phase===`rollout`,a=e.phase===`takeoff`||e.phase===`lineup`&&e.takeoffClearance;this.wasRollout&&e.phase!==`rollout`&&e.onGround&&(this.vacatedAt=e.rt),this.wasRollout=e.phase===`rollout`;let o,s;e.parked?n?(o=!(e.pushIn>om),s=e.awaitingPush||e.pushIn<=60):(o=!(e.parkedFor>600),s=!(e.parkedFor>12)):(o=!0,s=!0),t.beacon=s,t.nav=o,t.logo=o&&e.night>.3&&(e.onGround||e.alt<1e4),!e.onGround||e.parked||e.pushing?(this.taxiOn=!1,this.slowSince=-1/0):e.speed>1?(this.taxiOn=!0,this.slowSince=-1/0):e.speed<.3&&(Number.isFinite(this.slowSince)||(this.slowSince=e.rt),e.rt-this.slowSince>=2&&(this.taxiOn=!1));let c=e.gear>.9,l=r&&!n&&c&&e.aglFt<2500;t.taxi=e.onGround?this.taxiOn||a||e.phase===`rollout`:l||n&&e.gear>.5,t.takeoff=e.onGround&&(a||e.phase===`rollout`)||r&&(l||n&&e.gear>.5),t.landing=a||e.phase===`rollout`||r&&e.alt<1e4,t.strobe=r||i||e.usRules&&e.crossing&&e.onGround;let u=e.phase===`rollout`&&e.ias<80||e.onGround&&!n&&e.rt-this.vacatedAt<25;return t.turnoff=a||r&&n&&e.gear>.5||u,t}},lm=`
attribute vec4 aP;
attribute vec2 aA;
varying vec2 vUv;
varying float vAlpha;
#include <fog_pars_vertex>
void main() {
  vUv = uv;
  vAlpha = aA.x;
  vec4 mvPosition = viewMatrix * vec4(aP.xyz, 1.0);
  float c = cos(aA.y);
  float s = sin(aA.y);
  vec2 q = vec2(position.x * c - position.y * s, position.x * s + position.y * c);
  mvPosition.xy += q * aP.w;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}
`,um=`
uniform vec3 uColor;
varying vec2 vUv;
varying float vAlpha;
#include <fog_pars_fragment>
void main() {
  vec2 d = vUv - 0.5;
  float r = length(d) * 2.0;
  // A soft, slightly lumpy blob.
  float lump = 0.85 + 0.15 * sin(atan(d.y, d.x) * 5.0 + r * 6.0);
  float a = (1.0 - smoothstep(0.25 * lump, 1.0, r)) * vAlpha;
  if (a < 0.004) discard;
  gl_FragColor = vec4(uColor, a);
  #include <fog_fragment>
}
`,dm=13,fm=class{cap;mesh;geo=new vs;mat;st;aP;aA;next=0;live=0;constructor(e=192){this.cap=e;let t=new vo(1,1);this.geo.index=t.index,this.geo.setAttribute(`position`,t.getAttribute(`position`)),this.geo.setAttribute(`uv`,t.getAttribute(`uv`)),this.st=new Float32Array(e*dm);for(let t=0;t<e;t++)this.st[t*dm+7]=-1;this.aP=new Gi(new Float32Array(e*4),4).setUsage(Dt),this.aA=new Gi(new Float32Array(e*2),2).setUsage(Dt),this.geo.setAttribute(`aP`,this.aP),this.geo.setAttribute(`aA`,this.aA),this.geo.instanceCount=0,this.mat=new ko({uniforms:Eo.merge([X.fog,{uColor:{value:new q(0xdedede)}}]),vertexShader:lm,fragmentShader:um,transparent:!0,depthWrite:!1,fog:!0}),this.mesh=new Vi(this.geo,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3}emit(e,t,n,r,i,a,o,s,c,l,u,d){let f=this.next;this.next=(this.next+1)%this.cap;let p=f*dm,m=this.st;m[p]=e,m[p+1]=t,m[p+2]=n,m[p+3]=r,m[p+4]=i,m[p+5]=a,m[p+6]=o,m[p+7]=s,m[p+8]=c,m[p+9]=l,m[p+10]=u,m[p+11]=f*2.399%6.283-3.14,m[p+12]=d}update(e){let t=this.st,n=this.aP.array,r=this.aA.array,i=0;for(let a=0;a<this.cap;a++){let o=a*dm,s=t[o+7];if(s<0)continue;let c=e-t[o+6];if(c>s||c<-5){t[o+7]=-1;continue}if(c<0)continue;let l=c/s,u=t[o+12],d=u>0?(1-Math.exp(-u*c))/u:c;n[i*4]=t[o]+t[o+3]*d,n[i*4+1]=t[o+1]+t[o+4]*d,n[i*4+2]=t[o+2]+t[o+5]*d,n[i*4+3]=t[o+8]+(t[o+9]-t[o+8])*Math.sqrt(l),r[i*2]=t[o+10]*Math.min(1,c*8)*(1-l)*Math.sqrt(1-l),r[i*2+1]=t[o+11]+c*.25,i++}this.live=i,this.geo.instanceCount=i,i&&(this.aP.clearUpdateRanges(),this.aP.addUpdateRange(0,i*4),this.aP.needsUpdate=!0,this.aA.clearUpdateRanges(),this.aA.addUpdateRange(0,i*2),this.aA.needsUpdate=!0),this.mesh.visible=i>0}get count(){return this.live}setLight(e){this.mat.uniforms.uColor.value.setRGB(.18+.68*e,.18+.68*e,.2+.68*e)}dispose(){this.geo.dispose(),this.mat.dispose()}},pm=.5,mm={uTime:{value:0},uNight:{value:0},uDay:{value:1},uSky:{value:new G(.45,.55,.65)},uZenith:{value:new G(.07,.19,.38)},uGroundRefl:{value:new G(.16,.16,.15)},uSunDir:{value:new G(0,1,0)},uSunCol:{value:new G(0,0,0)},uFadeS:{value:pm}},hm=`
varying vec3 vFacW;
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
`,gm=`
{
  vec4 fw = vec4(transformed, 1.0);
  mat3 fm = mat3(modelMatrix);
  #ifdef USE_INSTANCING
  fw = instanceMatrix * fw;
  fm = fm * mat3(instanceMatrix);
  #endif
  vFacW = (modelMatrix * fw).xyz;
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
`,_m=`
varying vec3 vFacW;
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
`,vm=`
if (vFadeA < 0.999) {
  // Interleaved gradient noise: a fine, even dither.
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  if (ign >= vFadeA) discard;
}
`,ym=`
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
      vec3 frameC = mix(vec3(0.3, 0.31, 0.32), panel, 0.3);
      vec3 glass = mix(glassOld * mix(1.0, 0.55, frame), mix(glassDay, frameC, frame), uDay);
      diffuseColor.rgb = mix(glass, panel, solid);
      float open = (1.0 - frame) * (1.0 - solid);
      facEmit += facGlass(fn, tintN, 0.1, (paneK - 0.5) * aa + (bayK - 0.5)) * uDay * open;
      // The interior through the glass: dim by day, brighter in some bays (shops, lit halls).
      facEmit += vec3(0.02, 0.019, 0.017) * mix(0.3, 1.4, bayK) * uDay * open * (1.0 - fres);
      // At night the halls inside glow, brighter in some bays than others.
      float bay = facHash(floor(vec2(along / 9.6, c.y)) + floor(vFacW.xz / 400.0));
      facEmit += vec3(1.0, 0.8, 0.52) * (0.3 + 0.55 * bay) * uNight * (1.0 - frame) * (1.0 - solid * 0.8);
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
`,bm=`
diffuseColor.rgb *= mix(0.6, 1.0, smoothstep(0.0, 3.2, vFacW.y));
`,xm=`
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
`;function Sm(e,t){let n={};t.faces===`attr`&&(n.FAC_ATTR=``),t.faces===`windows`&&(n.FAC_WINDOWS=``),t.fade===`instanced`&&(n.FAC_FADE_INST=``),t.fade===`uniform`&&(n.FAC_FADE_UNI=``),e.defines={...e.defines??{},...n};let r=t.fade===`uniform`?{uFade:{value:[0,0]}}:{};return e.userData.fade=r.uFade??null,e.onBeforeCompile=e=>{Object.assign(e.uniforms,mm,r),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${hm}`).replace(`#include <fog_vertex>`,`#include <fog_vertex>\n${gm}`);let n=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${_m}`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>\n${vm}`);t.faces!==`none`&&(n=n.replace(`#include <color_fragment>`,`#include <color_fragment>\n${ym}\n${xm}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += facEmit;`)),n=n.replace(`#include <color_fragment>`,`#include <color_fragment>\n${bm}`),e.fragmentShader=n},e.customProgramCacheKey=()=>`facade-${t.faces}-${t.fade}`,e}function Cm(e,t={}){return Sm(new Mo({vertexColors:!0,...t}),e)}function wm(e,t,n){let r=e.userData.fade;r&&(r.value[0]=t,r.value[1]=n)}var Tm=.06,Em=1.05,Dm=.22,Om={light:48,turboprop:48,regional:96,rearjet:64,narrow:192,wide:96,widerk:128,quad:32,b747:48,jumbo:48},km=32,Am=`
attribute vec4 aHinge;
attribute vec4 aAxis;
attribute vec4 aAnim;
attribute vec4 aLiv;
attribute vec4 aSkin;
attribute vec4 aExtra;
#ifdef AC_STILL
// (A wreck: no controls, no lights; and its cuts need the attribute slots.)
const vec4 aCtl = vec4(0.0);
const vec4 aLit = vec4(0.0);
#else
attribute vec4 aCtl;
attribute vec4 aLit;
#endif
varying vec4 vSkin;
flat varying float vPaint;
flat varying float vLivRow;
flat varying float vFinish;
flat varying vec4 vLit;
varying vec2 vZone;
vec3 acRot(vec3 v, vec3 k, float a) {
  float c = cos(a);
  float s = sin(a);
  return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c);
}
vec2 acTurn(vec2 v, float a) {
  float c = cos(a);
  float s = sin(a);
  return vec2(v.x * c - v.y * s, v.x * s + v.y * c);
}
`,jm=`
float acCode = aHinge.w + 0.5;
float acKind = floor(mod(acCode, 16.0));
float acPaint = floor(acCode / 16.0);
float acLen = length(aAxis.xyz);
vec3 acAx = acLen > 1e-5 ? aAxis.xyz / acLen : vec3(1.0, 0.0, 0.0);
float acAng = 0.0;
float acShrink = 1.0;
float acLevel = 0.0;
vec3 acSlide = vec3(0.0);
float acLeg = smoothstep(0.14, 0.86, aAnim.x);
if (acKind == 1.0) {
  // Gear: swung up into its bay as the leg's share of the travel goes to 0 (and folded away once there). A level
  // bogie (aAxis.w: the leg's length) rides round the arc without turning.
  acAng = (1.0 - acLeg) * acLen;
  acShrink = smoothstep(0.0, 0.05, acLeg);
  acLevel = aAxis.w;
} else if (acKind == 2.0) {
  // Gear doors: open while the gear moves, shut (and gone) at either end.
  float o = clamp(min(aAnim.x, 1.0 - aAnim.x) * 7.0, 0.0, 1.0);
  acAng = o * acLen;
  acShrink = step(0.02, o);
} else if (acKind == 3.0) {
  acAng = aAnim.y * acLen;
  acSlide = vec3(0.0, 0.0, aAnim.y * aAxis.w);
} else if (acKind == 4.0) {
  // Ground spoilers (aAnim.z), and in the air the roll spoilers on the wing whose aileron goes up.
  acAng = max(aAnim.z, clamp(sign(aHinge.x) * aCtl.x - 0.1, 0.0, 1.0) * 0.5) * acLen;
} else if (acKind == 8.0) {
  // Ailerons: + rolls right (the right one's trailing edge up, the left's down; a positive angle puts it down).
  acAng = -aCtl.x * sign(aHinge.x) * acLen;
} else if (acKind == 9.0) {
  // Elevators: + nose up, trailing edges up.
  acAng = -aCtl.y * acLen;
} else if (acKind == 10.0) {
  // Rudder: + nose right, trailing edge right.
  acAng = aCtl.z * acLen;
} else if (acKind == 11.0) {
  // Slats: out with the flaps' first stage, forward and drooping.
  float acSl = smoothstep(0.0, 0.25, aAnim.y);
  acAng = acSl * acLen;
  acSlide = vec3(0.0, -0.3, -1.0) * acSl * aAxis.w;
} else if (acKind == 5.0) {
  acSlide = vec3(0.0, 0.0, aAnim.w * aAxis.w);
} else if (acKind == 6.0) {
  acAng = aLiv.y;
  acAx = vec3(0.0, 0.0, 1.0);
} else if (acKind == 7.0) {
  // Seen only with the gear stowed (the 737's main wheels in the belly).
  acShrink = 1.0 - step(0.02, acLeg);
}
// A wheel turning on its axle (its spokes going round), the nose gear steered about its leg: before the leg folds.
float acCode2 = aExtra.z + 0.5;
float acSpinK = floor(mod(acCode2, 4.0));
float acSpin = acSpinK == 1.0 ? -aLiv.z : acSpinK == 2.0 ? -aLiv.w : 0.0;
float acSteer = floor(mod(acCode2, 8.0) / 4.0) > 0.5 ? -aCtl.w : 0.0;
vSkin = aSkin;
vPaint = acPaint;
vLivRow = aLiv.x;
vFinish = floor(acCode2 / 16.0);
vLit = aLit;
vZone = vec2(fract(aExtra.w), floor(aExtra.w + 0.001) / 63.0);
`;function Mm(e,t){let n=t?`0.0`:`1.0`;return`
if (acSpin != 0.0) ${e}.yz = aExtra.xy * ${n} + acTurn(${e}.yz - aExtra.xy * ${n}, acSpin);
if (acSteer != 0.0) ${e}.xz = vec2(0.0, aExtra.y) * ${n} + acTurn(${e}.xz - vec2(0.0, aExtra.y) * ${n}, acSteer);
`}var Nm=`
${Mm(`transformed`,!1)}
vec3 acRel = transformed - aHinge.xyz;
if (acLevel > 0.0) {
  vec3 acP = vec3(0.0, -acLevel, 0.0);
  acRel += acRot(acP, acAx, acAng) - acP;
} else acRel = acRot(acRel, acAx, acAng);
transformed = aHinge.xyz + acRel * acShrink + acSlide;`,Pm=`
uniform sampler2D uLivPal;
uniform sampler2D uLivAtlas;
varying vec4 vSkin;
flat varying float vPaint;
flat varying float vLivRow;
flat varying float vFinish;
flat varying vec4 vLit;
varying vec2 vZone;
vec4 acPal(int i) {
  return texelFetch(uLivPal, ivec2(i, int(vLivRow + 0.5)), 0);
}
`,Fm=`
{
  // The airline's fin tile (sampled for every fragment, so its derivatives are sound; the mip level capped so the
  // tiles never bleed into each other far off).
  float acRow = floor(vLivRow + 0.5);
  vec2 acTile = vec2(mod(acRow, 16.0), floor(acRow / 16.0));
  vec2 acF = clamp(vSkin.xy, 0.0, 1.0);
  vec2 acPx = vec2(acTile.x * 128.0 + 2.0 + acF.x * 124.0, acTile.y * 256.0 + 2.0 + (1.0 - acF.y) * 252.0);
  vec2 acDx = dFdx(acPx);
  vec2 acDy = dFdy(acPx);
  float acLod = clamp(0.5 * log2(max(dot(acDx, acDx), dot(acDy, acDy))), 0.0, 4.0);
  vec3 acFin = textureLod(uLivAtlas, vec2(acPx.x / ${xp}.0, 1.0 - acPx.y / ${Sp}.0), acLod).rgb;
  float acC = vSkin.z;
  float acT = vSkin.w;
  float acAa = max(fwidth(acC), 0.002) * 0.8;
  float acAt = max(fwidth(acT), 0.0005);
  if (vPaint > 0.5) {
    vec3 pc;
    if (vPaint < 1.5) pc = acFin;
    else if (vPaint < 2.5) {
      // The fuselage: base over belly, two cheatlines, the sweep onto the rear fuselage with its edge band.
      vec4 p0 = acPal(0);
      vec4 p1 = acPal(1);
      vec4 p2 = acPal(2);
      vec4 p3 = acPal(3);
      vec4 p4 = acPal(4);
      pc = mix(p1.rgb, p0.rgb, smoothstep(p0.a - acAa, p0.a + acAa, acC));
      float tin = smoothstep(p1.a - acAt, p1.a + acAt, acT) * (1.0 - smoothstep(p4.z - acAt, p4.z + acAt, acT));
      pc = mix(pc, p2.rgb, tin * (1.0 - smoothstep(p4.x - acAa, p4.x + acAa, abs(acC - p2.a))));
      pc = mix(pc, p3.rgb, tin * (1.0 - smoothstep(p4.y - acAa, p4.y + acAa, abs(acC - p3.a))));
      if (p4.a != 0.0) {
        vec4 p5 = acPal(5);
        vec4 p6 = acPal(6);
        vec4 p7 = acPal(7);
        float sb = mix(p6.x, p6.y, smoothstep(p5.a, 1.0, acT));
        float d = (acC - sb) * p4.a;
        float on = step(p5.a, acT);
        float inside = on * smoothstep(-acAa, acAa, d);
        float edge = on * step(0.0001, p6.z) * (1.0 - smoothstep(-acAa, acAa, d)) * smoothstep(-p6.z - acAa, -p6.z + acAa, d);
        pc = mix(pc, p7.rgb, edge);
        pc = mix(pc, p5.rgb, inside);
      }
      // Doors outlined in the skin (both sides): the front door behind the flight deck, the overwing exits, the
      // rear door, and the cargo doors low down; a thin dark seam, gone where it would be finer than a pixel.
      float seamK = 1.0 - smoothstep(0.0015, 0.004, acAt);
      if (seamK > 0.0) {
        float seam = 0.0;
        vec4 doors[5];
        doors[0] = vec4(0.095, 0.112, -0.02, 0.62);
        doors[1] = vec4(0.88, 0.897, -0.02, 0.62);
        doors[2] = vec4(0.47, 0.478, 0.08, 0.5);
        doors[3] = vec4(0.25, 0.285, -0.86, -0.42);
        doors[4] = vec4(0.68, 0.71, -0.86, -0.42);
        for (int k = 0; k < 5; k++) {
          vec4 dr = doors[k];
          float inT = step(dr.x - acAt, acT) * step(acT, dr.y + acAt);
          float inC = step(dr.z - acAa, acC) * step(acC, dr.w + acAa);
          float dT = min(abs(acT - dr.x), abs(acT - dr.y)) / acAt;
          float dC = min(abs(acC - dr.z), abs(acC - dr.w)) / acAa;
          seam = max(seam, inT * inC * (1.0 - smoothstep(0.6, 1.4, min(dT, dC))));
        }
        pc *= 1.0 - seam * 0.55 * seamK;
      }
      // The belly a little darker (in its own shade from the sky above, and grimier).
      pc *= mix(0.8, 1.0, smoothstep(-0.95, -0.25, acC));
    } else if (vPaint < 3.5) pc = acPal(8).rgb;
    else pc = acPal(9).rgb;
    diffuseColor.rgb *= pc;
  }
}
`;function Im(){let e=new q,t=new Wi(Mp(t=>(e.setHex(t),[e.r,e.g,e.b])),10,64,Ee,_e);return t.magFilter=L,t.minFilter=L,t.generateMipmaps=!1,t.needsUpdate=!0,t}function Lm(){let e=document.createElement(`canvas`);Fp(e);let t=new wa(e);return t.colorSpace=xt,t.minFilter=ue,t.magFilter=R,t.anisotropy=4,t}var Rm=`
attribute vec4 aCut0;
attribute vec4 aCut1;
attribute vec4 aWreck;
varying vec3 vMP;
flat varying vec4 vCut0;
flat varying vec4 vCut1;
flat varying vec4 vWreck;
`,zm=`
varying vec3 vMP;
flat varying vec4 vCut0;
flat varying vec4 vCut1;
flat varying vec4 vWreck;
float wkHash(vec3 p) {
  return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
}
float wkNoise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(wkHash(i), wkHash(i + vec3(1, 0, 0)), f.x), mix(wkHash(i + vec3(0, 1, 0)), wkHash(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(wkHash(i + vec3(0, 0, 1)), wkHash(i + vec3(1, 0, 1)), f.x), mix(wkHash(i + vec3(0, 1, 1)), wkHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
`,Bm=`
{
  float c0 = dot(vCut0.xyz, vMP) - vCut0.w;
  float c1 = dot(vCut1.xyz, vMP) - vCut1.w;
  if (c0 < 0.0 || c1 < 0.0) discard;
  if (wkHash(vec3(floor(gl_FragCoord.xy), vWreck.z)) < vWreck.y) discard;
}
`,Vm=`
{
  float wkN = wkNoise(vMP * 0.28 + vWreck.z) * 0.7 + wkNoise(vMP * 1.3) * 0.3;
  float wkSoot = clamp(vWreck.x * 2.4 * (wkN - 0.12), 0.0, 1.0);
  // Blackest along a break (the planes in use), and anywhere low down where the fire was.
  float e = 1e3;
  if (dot(vCut0.xyz, vCut0.xyz) > 0.5) e = min(e, dot(vCut0.xyz, vMP) - vCut0.w);
  if (dot(vCut1.xyz, vCut1.xyz) > 0.5) e = min(e, dot(vCut1.xyz, vMP) - vCut1.w);
  wkSoot = max(wkSoot, 1.0 - smoothstep(0.0, 2.5 + wkN * 2.0, e));
  wkSoot = max(wkSoot, vWreck.x * (1.0 - smoothstep(0.0, 2.2, vMP.y)) * wkN);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.045, 0.04, 0.036), wkSoot);
  if (!gl_FrontFacing) diffuseColor.rgb = vec3(0.03, 0.028, 0.026);
}
`;function Hm(e,t,n=!1){let r=new jo({vertexColors:!0,shininess:n?6:64,specular:n?789516:4870232,...n?{side:2}:{}});return n&&(r.defines={AC_STILL:``}),r.onBeforeCompile=r=>{r.uniforms.uLivPal={value:e},r.uniforms.uLivAtlas={value:t},r.uniforms.uAcSky=mm.uSky,r.uniforms.uAcDay=mm.uDay,r.uniforms.uAcZen=mm.uZenith,r.uniforms.uAcGround=mm.uGroundRefl,r.uniforms.uAcSunDir=mm.uSunDir,r.uniforms.uAcSunCol=mm.uSunCol,r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>\n${Am}`).replace(`#include <color_vertex>`,`#include <color_vertex>\n${jm}`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>\n${Mm(`objectNormal`,!0)}\nif (acLevel <= 0.0) objectNormal = acRot(objectNormal, acAx, acAng);`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\n${Nm}`),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>\n${Pm}\nuniform vec3 uAcSky;\nuniform float uAcDay;\nuniform vec3 uAcZen;\nuniform vec3 uAcGround;\nuniform vec3 uAcSunDir;\nuniform vec3 uAcSunCol;`).replace(`#include <color_fragment>`,`#include <color_fragment>\n${Fm}`).replace(`#include <lights_phong_fragment>`,`#include <lights_phong_fragment>
if (vFinish > 0.5 && vFinish < 1.5) {
  material.specularColor *= 0.1;
  material.specularShininess = 8.0;
} else if (vFinish > 1.5 && vFinish < 2.5) {
  material.specularColor = vec3(0.6);
  material.specularShininess = 90.0;
} else if (vFinish > 2.5) {
  // (Glass: its reflection and the sun's glint are drawn below, not the paint's highlight.)
  material.specularColor = vec3(0.0);
}`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
reflectedLight.indirectDiffuse *= mix(1.0, 0.52, smoothstep(0.15, -0.85, inverseTransformDirection(normal, viewMatrix).y));`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
{
  // After dusk the floodlit apron's glow (setNight) is light on the surface, so it takes its colour: the white paint
  // pale, the tyres still black; more on what faces up, under the floodlights.
  vec3 acN = inverseTransformDirection(normal, viewMatrix);
  totalEmissiveRadiance *= diffuseColor.rgb * mix(0.75, 1.3, acN.y * 0.5 + 0.5);
  float acF = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 4.0);
  totalEmissiveRadiance += uAcSky * acF * 0.22 * uAcDay * (vPaint > 0.5 ? 1.0 : vFinish > 0.5 && vFinish < 1.5 ? 0.04 : vFinish > 2.5 ? 0.0 : 0.4);
  if (vFinish > 2.5) {
    // Glass: the sky in it by its Fresnel term (dark face on, bright at a glancing angle), the horizon a line across
    // it with the lit ground below, the sun's glint; after dusk, a flight deck's panel lights faint and warm, the
    // cabin's windows lit while it is powered (vLit.w).
    vec3 acV = normalize(vViewPosition);
    vec3 acR = inverseTransformDirection(reflect(-acV, normal), viewMatrix);
    float acFr = 0.04 + 0.96 * pow(1.0 - clamp(dot(acV, normal), 0.0, 1.0), 5.0);
    vec3 acSkyC = mix(uAcSky, uAcZen, smoothstep(0.0, 0.55, acR.y));
    vec3 acEnv = mix(uAcGround, acSkyC, smoothstep(-0.03, 0.015, acR.y));
    float acCab = step(3.5, vFinish);
    totalEmissiveRadiance += acEnv * mix(0.07, 0.9, acFr) * (1.0 - 0.5 * acCab);
    totalEmissiveRadiance += uAcSunCol * pow(max(dot(acR, uAcSunDir), 0.0), 900.0) * 6.0;
    totalEmissiveRadiance += vLit.w * mix(vec3(0.05, 0.035, 0.02), vec3(0.85, 0.62, 0.36), acCab);
  }
  // The aircraft's own lights on its skin: the logo lights washing the fin from below, the beacons' red pulse and the
  // strobes' white flash round them.
  float acLogo = vLit.x * (vPaint > 0.5 && vPaint < 1.5 ? 1.0 : 0.0) * (1.0 - 0.6 * clamp(vSkin.y, 0.0, 1.0));
  totalEmissiveRadiance += diffuseColor.rgb * (vec3(1.0, 0.94, 0.82) * acLogo * 0.6 + vec3(1.0, 0.07, 0.03) * vLit.z * vZone.y * 1.2 + vec3(vLit.y * vZone.x * 2.0));
}`),n&&(r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>\n${Rm}`).replace(`#include <project_vertex>`,`vMP = transformed;
vCut0 = aCut0;
vCut1 = aCut1;
vWreck = aWreck;
#include <project_vertex>`),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>\n${zm}`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>\n${Bm}`).replace(`#include <color_fragment>\n${Fm}`,`#include <color_fragment>\n${Fm}\n${Vm}`))},r.customProgramCacheKey=()=>n?`aircraft-wreck`:`aircraft-livery`,r}function Um(){let e=new No;return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${Am}`).replace(`#include <begin_vertex>`,`${jm}\n#include <begin_vertex>\n${Nm}`)},e.customProgramCacheKey=()=>`aircraft-depth`,e}var Wm=12;function Gm(){return{model:`A320`,cls:`narrow`,x:0,y:0,z:0,hdg:0,pitch:0,roll:0,sx:1,sy:1,sz:1,onGround:!0,lit:sm(),doubleStrobe:!1,phase:0,selected:!1,span:30,length:30,lod:0,gear:1,flap:0,spoiler:0,reverse:0,fan:0,aileron:0,elevator:0,rudder:0,steer:0,wheelMain:0,wheelNose:0,livery:0,tug:!1,smoke:!1,spray:!1,rt:0,speed:0}}var Km=new q(0xff2a1a),qm=new q(2817882),Jm=new q(0xffffff),Ym=new q(0xeef4ff),Xm=new q(0xfff4dc);function Zm(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`);return t.filter=`blur(3px)`,t.fillStyle=`rgba(0,0,0,0.9)`,t.beginPath(),t.ellipse(64,64,8.32,58.88,0,0,Math.PI*2),t.fill(),t.beginPath(),t.moveTo(60.16,48.64),t.lineTo(5.12,79.36),t.lineTo(7.68,85.76),t.lineTo(60.16,71.68),t.lineTo(67.84,71.68),t.lineTo(120.32,85.76),t.lineTo(122.88,79.36),t.lineTo(67.84,48.64),t.closePath(),t.fill(),t.beginPath(),t.moveTo(61.44,106.24),t.lineTo(38.4,120.32),t.lineTo(89.6,120.32),t.lineTo(66.56,106.24),t.closePath(),t.fill(),t.filter=`blur(10px)`,t.fillStyle=`rgba(0,0,0,0.25)`,t.beginPath(),t.ellipse(64,64,38.4,51.2,0,0,Math.PI*2),t.fill(),new wa(e)}function Qm(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.4,`rgba(255,255,255,0.4)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64);let r=new wa(e);return r.colorSpace=xt,r}function $m(){let e=document.createElement(`canvas`);e.width=4,e.height=64;let t=e.getContext(`2d`),n=t.createLinearGradient(0,64,0,0);n.addColorStop(0,`rgba(255,255,255,0)`),n.addColorStop(.7,`rgba(255,255,255,0.35)`),n.addColorStop(1,`rgba(255,255,255,1)`),t.fillStyle=n,t.fillRect(0,0,4,64);let r=new wa(e);return r.colorSpace=xt,r}function eh(){let e=[],t=(t,n,r,i)=>{e.push(t,0,n,r,0,i,r,0,n,t,0,n,t,0,i,r,0,i)};for(let e of[-1,1])for(let n of[-1,1])t(+e,+n,e*.7,n*.965),t(+e,n*.965,e*.965,n*.7);let n=new Zr;return n.setAttribute(`position`,new J(new Float32Array(e),3)),n}var th=90,nh=14,rh=800,ih=480,ah=5223654,oh=class{lights;group=new Yn;models=new Map;palTex=Im();atlasTex=Lm();mat=Hm(this.palTex,this.atlasTex);wreckMat=Hm(this.palTex,this.atlasTex,!0);depthMat=Um();wrecks=new Map;shadowTex=Zm();shadowMat=new ki({color:0,map:this.shadowTex,transparent:!0,depthWrite:!1,opacity:1});shadowGeo=new vo(1,1).rotateX(-Math.PI/2);shadows;shadowFade;nShadow=0;sunOx=0;sunOz=0;sunK=.5;aoK=.5;reach=0;camAt=new G;night=0;markSelection=!0;lamps=2;glowTex=Qm();beamTex=$m();poolGeo=new vo(1,1).rotateX(-Math.PI/2);poolMat=new ki({map:this.glowTex,transparent:!0,blending:2,depthWrite:!1,side:2});pools;nPool=0;beamGeo=new ja(1,1,12,1,!0).translate(0,-.5,0).rotateX(Math.PI/2);beamMat=new ki({map:this.beamTex,transparent:!0,blending:2,depthWrite:!1,side:2});beams;nBeam=0;tugGeo=dp();tugMat=new Mo({vertexColors:!0});tugs;nTug=0;puffs=new fm(192);bracketGeo=eh();bracketMat=new ki({color:ah,transparent:!0,depthWrite:!1,side:2});brackets=new Vi(this.bracketGeo,this.bracketMat);haloMat=new ki({color:ah,map:this.glowTex,transparent:!0,blending:2,depthWrite:!1,side:2});halo=new Vi(this.poolGeo,this.haloMat);dropGeo=new Zr().setAttribute(`position`,new J(new Float32Array(6),3).setUsage(Dt));dropMat=new oa({color:ah,transparent:!0,opacity:.55,depthWrite:!1});drop=new ma(this.dropGeo,this.dropMat);dummy=new Jn;glowDummy=new Jn;v=new G;fwd=new G;col=new q;constructor(e){this.lights=e,this.dummy.rotation.order=`YXZ`,this.shadows=new $i(this.shadowGeo,this.shadowMat,rh),this.shadows.count=0,this.shadows.frustumCulled=!1,this.shadows.renderOrder=1,this.shadowFade=new Gi(new Float32Array(rh),1).setUsage(Dt),this.shadowGeo.setAttribute(`aShade`,this.shadowFade),this.shadowMat.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aShade;
varying float vShade;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vShade = aShade;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vShade;`).replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.a *= vShade;`)},this.group.add(this.shadows),this.pools=new $i(this.poolGeo,this.poolMat,ih),this.pools.instanceColor=new Gi(new Float32Array(ih*3),3).setUsage(Dt),this.pools.instanceMatrix.setUsage(Dt),this.pools.count=0,this.pools.frustumCulled=!1,this.pools.renderOrder=-7.5,this.group.add(this.pools),this.beams=new $i(this.beamGeo,this.beamMat,ih),this.beams.instanceColor=new Gi(new Float32Array(ih*3),3).setUsage(Dt),this.beams.instanceMatrix.setUsage(Dt),this.beams.count=0,this.beams.frustumCulled=!1,this.beams.renderOrder=4,this.group.add(this.beams),this.tugs=new $i(this.tugGeo,this.tugMat,km),this.tugs.instanceMatrix.setUsage(Dt),this.tugs.count=0,this.tugs.frustumCulled=!1,this.tugs.castShadow=!0,this.tugs.receiveShadow=!0,this.group.add(this.tugs),this.group.add(this.puffs.mesh);for(let e of[this.brackets,this.halo,this.drop])e.visible=!1,e.frustumCulled=!1,e.renderOrder=2,this.group.add(e)}meshesFor(e,t){let n=this.models.get(e);if(n)return n;let r=lp(e),i=Om[t],a=e=>{let t=new Zr;for(let n of Object.keys(e.attributes))t.setAttribute(n,e.getAttribute(n));t.boundingSphere=e.boundingSphere;let n=()=>new Gi(new Float32Array(i*4),4).setUsage(Dt),r=n(),a=n(),o=n(),s=n();t.setAttribute(`aAnim`,r),t.setAttribute(`aLiv`,a),t.setAttribute(`aCtl`,o),t.setAttribute(`aLit`,s);let c=new $i(t,this.mat,i);return c.instanceMatrix.setUsage(Dt),c.count=0,c.visible=!1,c.frustumCulled=!1,c.castShadow=!0,c.receiveShadow=!0,c.customDepthMaterial=this.depthMat,this.group.add(c),{mesh:c,anim:r,liv:a,ctl:o,lit:s,n:0}};return n={t:r,cap:i,lods:[a(r.far),a(r.near)]},this.models.set(e,n),n}prepare(e){let t=e.filter(e=>!this.models.has(e.model)),n=()=>{let e=t.shift();e&&!this.disposed&&(this.meshesFor(e.model,e.cls),setTimeout(n,40))};setTimeout(n,40)}disposed=!1;templateOf(e,t){return this.meshesFor(e,t).t}begin(){for(let e of this.models.values())e.lods[0].n=0,e.lods[1].n=0;for(let e of this.wrecks.values())e.n=0;this.nShadow=0,this.nPool=0,this.nBeam=0,this.nTug=0,this.brackets.visible=!1,this.halo.visible=!1,this.drop.visible=!1}place(e){let t=this.dummy;t.position.set(e.x,e.y,e.z),t.rotation.set(e.pitch*Z,id(e.hdg),-e.roll*Z,`YXZ`),t.scale.set(e.sx,e.sy,e.sz),t.updateMatrix()}add(e,t){let n=this.meshesFor(e.model,e.cls),r=n.lods[+!!e.lod];if(r.n>=n.cap)return-1;let i=r.n++,a=this.dummy;this.place(e),r.mesh.setMatrixAt(i,a.matrix);let o=r.anim.array;o[i*4]=e.gear,o[i*4+1]=e.flap,o[i*4+2]=e.spoiler,o[i*4+3]=e.reverse;let s=r.liv.array;s[i*4]=e.livery,s[i*4+1]=e.fan,s[i*4+2]=e.wheelMain,s[i*4+3]=e.wheelNose;let c=r.ctl.array;c[i*4]=e.aileron,c[i*4+1]=e.elevator,c[i*4+2]=e.rudder,c[i*4+3]=e.steer*Z;let l=n.t,u=Math.sin(e.hdg*Z),d=-Math.cos(e.hdg*Z);if(e.y<th&&this.addShadows(e),e.tug&&this.nTug<km){this.v.set(0,0,l.noseGearZ).applyMatrix4(a.matrix);let t=8.4;a.position.set(this.v.x+u*t,0,this.v.z+d*t),a.rotation.set(0,id(e.hdg+180),0,`YXZ`),a.scale.set(1,1,1),a.updateMatrix(),this.tugs.setMatrixAt(this.nTug++,a.matrix),this.place(e)}if(e.smoke){let t=Math.max(.6,e.span/40);for(let n=0;n<l.mainWheels.length;n++){let r=l.mainWheels[n];this.v.set(r.x,r.y,r.z).applyMatrix4(a.matrix);for(let r=0;r<3;r++){let i=(r*.37+n*.21)%1,a=r*.09;this.puffs.emit(this.v.x-u*e.speed*a,.6,this.v.z-d*e.speed*a,(i-.5)*1.6-u*2,.9+i*.5,(.5-i)*1.6-d*2,e.rt+a,3+i*1.2,1.8*t,(9+i*4)*t,.8,.8)}}}if(e.spray&&l.engines.length)for(let t=0;t<l.engines.length;t++){let n=l.engines[t];this.v.set(n.x,n.y,n.z).applyMatrix4(a.matrix);let r=Math.sign(n.x)*6;this.puffs.emit(this.v.x,Math.max(1,this.v.y-1),this.v.z,u*(e.speed+14)-d*r,.8,d*(e.speed+14)+u*r,e.rt+t%3*.04,1.2,2.5,10,.06,1.6)}e.selected&&this.markSelection&&this.mark(e,t);let f=l.lights,p=e.lit,m=this.put,h=this.night,g=Math.max(.8,e.span/36),_=this.fwd.set(0,0,-1).transformDirection(a.matrix),v=_.x,y=_.y,b=_.z,x=t/1e3+e.phase,S=0,C=0;if(p.nav){let t=.22+.68*h,n=8*Math.round(Math.abs(f.navR.x*e.sx)*4);m(f.navL,Km,+g,t,Zp.navLeft+n,v,y,b),m(f.navR,qm,+g,t,Zp.navRight+n,v,y,b),m(f.tail,Jm,.8*g,t*.9,Zp.tail,v,y,b)}if(p.beacon)for(let[e,t]of[[f.beaconTop,0],[f.beaconBottom,.5]]){let n=(x/Em+t)%1,r=n<Dm/Em?Math.sin(n/(Dm/Em)*Math.PI):0;r>.01&&m(e,Km,1.3*g,(.7+1.5*h)*r),C=Math.max(C,r)}if(p.strobe){let t=x%1;if(t<Tm||e.doubleStrobe&&t>.13&&t<.19){let e=3+1.2*h;m(f.strobeL,Ym,1.5*g,e),m(f.strobeR,Ym,1.5*g,e),m(f.strobeTail,Ym,1.3*g,e*.9),S=1}}if(p.landing){let e=2.6+1.6*h;m(f.landingL,Xm,1.6*g,e,Zp.beam,v,y-.03,b),m(f.landingR,Xm,1.6*g,e,Zp.beam,v,y-.03,b)}let w=(p.taxi||p.takeoff)&&e.gear>.97;if(w&&m(f.taxi,Xm,1.2*g,(p.takeoff?2:1.3)+h,Zp.wide,v,y-.05,b),p.turnoff)for(let e of[-1,1]){let t=e*.5,n=Math.cos(t),r=Math.sin(t);m(e<0?f.turnoffL:f.turnoffR,Xm,1.1*g,1.2+h,Zp.wide,v*n-b*r,y-.03,b*n+v*r)}if(h>.05&&e.y<40){let t=1-e.y/40;S>0&&(this.glowAt(f.strobeL,16*g,.5*h*t,1,1,1),this.glowAt(f.strobeR,16*g,.5*h*t,1,1,1)),C>.05&&this.glowAt(f.beaconBottom,12*g,.35*h*t*C,1,.12,.06)}let T=r.lit.array;if(T[i*4]=p.logo?h:0,T[i*4+1]=S*(.35+.65*h),T[i*4+2]=C*(.1+.9*h),T[i*4+3]=p.nav?h:0,h>.05){let t=this.lamps;p.landing&&(this.lamp(e,f.landingL,.6,.08,110,0,t>=1),this.lamp(e,f.landingR,.6,.08,110,0,t>=1)),t>=1&&(w&&this.lamp(e,f.taxi,p.takeoff?.6:.45,.3,60,0,t>=2),p.turnoff&&(this.lamp(e,f.turnoffL,.35,.3,45,-30,t>=2),this.lamp(e,f.turnoffR,.35,.3,45,30,t>=2)))}return l.height*e.sy}wreckMeshesFor(e,t){let n=this.wrecks.get(e);if(n)return n;let r=this.meshesFor(e,t).t,i=new Zr;for(let e of Object.keys(r.near.attributes))i.setAttribute(e,r.near.getAttribute(e));i.boundingSphere=r.near.boundingSphere;let a=()=>new Gi(new Float32Array(48),4).setUsage(Dt),o=a(),s=a(),c=a(),l=a(),u=a();i.setAttribute(`aAnim`,o),i.setAttribute(`aLiv`,s),i.setAttribute(`aCut0`,c),i.setAttribute(`aCut1`,l),i.setAttribute(`aWreck`,u);let d=new $i(i,this.wreckMat,Wm);return d.instanceMatrix.setUsage(Dt),d.count=0,d.visible=!1,d.frustumCulled=!1,this.group.add(d),n={mesh:d,anim:o,liv:s,cut0:c,cut1:l,wk:u,n:0},this.wrecks.set(e,n),n}addWreck(e,t,n,r,i){let a=this.wreckMeshesFor(e.model,e.cls);if(a.n>=Wm)return-1;let o=a.n++;this.place(e),a.mesh.setMatrixAt(o,this.dummy.matrix);let s=a.anim.array;s[o*4]=e.gear,s[o*4+1]=e.flap,s[o*4+2]=e.spoiler,s[o*4+3]=0;let c=a.liv.array;c[o*4]=e.livery,c[o*4+1]=e.fan;let l=a.cut0.array,u=a.cut1.array;for(let e=0;e<4;e++)l[o*4+e]=t[e],u[o*4+e]=t[4+e];let d=a.wk.array;return d[o*4]=n,d[o*4+1]=r,d[o*4+2]=i%997*.37,this.meshesFor(e.model,e.cls).t.height*e.sy}mark(e,t){let n=.5+.5*Math.sin(t/420),r=Math.max(0,1-e.y/8);if(r>0){let t=e.span*.5+2.5,i=e.length*.5+2.5;this.brackets.visible=!0,this.brackets.position.set(e.x,.15,e.z),this.brackets.rotation.set(0,id(e.hdg),0);let a=Math.min(t,i);this.brackets.scale.set(t,1,i),this.bracketMat.opacity=(.45+.3*n)*r,this.halo.visible=!0,this.halo.position.set(e.x,.1,e.z),this.halo.rotation.set(0,id(e.hdg),0),this.halo.scale.set(a*2.6,1,Math.max(i,a)*2.4),this.haloMat.opacity=(.16+.1*n)*r*(1-this.night*.4)}if(e.y>4){let t=this.dropGeo.getAttribute(`position`);t.setXYZ(0,e.x,e.y-2,e.z),t.setXYZ(1,e.x,.2,e.z),t.needsUpdate=!0,this.drop.visible=!0,this.dropMat.opacity=.35+.25*n}}lamp(e,t,n,r,i,a,o=!0){let s=this.dummy;this.v.set(t.x,t.y,t.z).applyMatrix4(s.matrix);let c=this.v.x,l=this.v.y,u=this.v.z,d=e.hdg+a,f=Math.sin(d*Z),p=-Math.cos(d*Z),m=this.night*n;o&&this.nBeam<ih&&(s.position.set(c,l,u),s.rotation.set((e.pitch-3)*Z,id(d),0,`YXZ`),s.scale.set(i*r,i*r,i),s.updateMatrix(),this.beams.setMatrixAt(this.nBeam,s.matrix),this.col.setRGB(.13*m,.122*m,.105*m),this.beams.setColorAt(this.nBeam++,this.col));let h=Math.max(0,l),g=1-Math.min(1,h/250);if(g>0&&this.nPool<ih){let t=Math.min(1,e.span/36+.3)*(r>.2?.7:1),n=(22+h*5)*t;s.position.set(c+f*n,0,u+p*n),s.rotation.set(0,id(d),0,`YXZ`);let i=(20+h*.6)*Math.min(1.3,e.span/36+.4)*(r>.2?1.2:1);s.scale.set(i,1,i*(2.1+Math.min(1,h/40)*.7)),s.updateMatrix(),this.pools.setMatrixAt(this.nPool,s.matrix);let a=.5*m*g;this.col.setRGB(a,a*.94,a*.82),this.pools.setColorAt(this.nPool++,this.col)}this.place(e)}glowAt(e,t,n,r,i,a){if(this.nPool>=ih||n<.005)return;this.v.set(e.x,e.y,e.z).applyMatrix4(this.dummy.matrix);let o=this.glowDummy;o.position.set(this.v.x,0,this.v.z),o.rotation.set(0,0,0),o.scale.set(t,1,t),o.updateMatrix(),this.pools.setMatrixAt(this.nPool,o.matrix),this.col.setRGB(r*n,i*n,a*n),this.pools.setColorAt(this.nPool++,this.col)}put=(e,t,n,r=1,i=0,a=0,o=0,s=-1)=>{this.v.set(e.x,e.y,e.z).applyMatrix4(this.dummy.matrix),this.lights.add(this.v.x,this.v.y,this.v.z,t.r,t.g,t.b,n,r,i,a,o,s)};end(e){for(let e of this.models.values())for(let t of e.lods)if(t.mesh.count=t.n,t.mesh.visible=t.n>0,t.n){t.mesh.instanceMatrix.clearUpdateRanges(),t.mesh.instanceMatrix.addUpdateRange(0,t.n*16),t.mesh.instanceMatrix.needsUpdate=!0;for(let e of[t.anim,t.liv,t.ctl,t.lit])e.clearUpdateRanges(),e.addUpdateRange(0,t.n*4),e.needsUpdate=!0}for(let e of this.wrecks.values())if(e.mesh.count=e.n,e.mesh.visible=e.n>0,e.n){e.mesh.instanceMatrix.needsUpdate=!0;for(let t of[e.anim,e.liv,e.cut0,e.cut1,e.wk])t.needsUpdate=!0}this.shadows.count=this.nShadow,this.nShadow&&(this.shadows.instanceMatrix.needsUpdate=!0,this.shadowFade.clearUpdateRanges(),this.shadowFade.addUpdateRange(0,this.nShadow),this.shadowFade.needsUpdate=!0),this.tugs.count=this.nTug,this.nTug&&(this.tugs.instanceMatrix.needsUpdate=!0);for(let[e,t]of[[this.pools,this.nPool],[this.beams,this.nBeam]])e.count=t,t&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0);this.puffs.update(e)}showAllForCompile(){let e=this.models.keys().next();!e.done&&!this.wrecks.size&&this.wreckMeshesFor(e.value,`narrow`);let t=[this.puffs.mesh,this.brackets,this.halo,this.drop,...[...this.wrecks.values()].map(e=>e.mesh)].filter(e=>!e.visible);for(let e of t)e.visible=!0;return()=>{for(let e of t)e.visible=!1}}lodCounts(){let e=0,t=0;for(let n of this.models.values())e+=n.lods[1].n,t+=n.lods[0].n;return{near:e,far:t}}setSun(e,t,n){let r=Math.hypot(e,t)||1,i=Math.min(3,1/Math.tan(Math.max(1,n)*Z));this.sunOx=-e/r*i,this.sunOz=-t/r*i}setShadowStrength(e,t=.5){this.sunK=e,this.aoK=t}setRealShadows(e,t){this.reach=e,this.camAt.copy(t)}addShadows(e){let t=this.dummy;if(e.y<nh&&this.nShadow<rh){let n=1-e.y/nh;t.position.set(e.x,0,e.z),t.rotation.set(0,id(e.hdg),0,`YXZ`),t.scale.set(e.span*1.12,1,e.length*1.06),t.updateMatrix(),this.shadowFade.array[this.nShadow]=this.aoK*n*n,this.shadows.setMatrixAt(this.nShadow++,t.matrix)}let n=this.sunK;if(this.reach>0){let t=Math.hypot(e.x-this.camAt.x,e.y-this.camAt.y,e.z-this.camAt.z),r=Math.min(1,Math.max(0,(t-this.reach*.72)/(this.reach*.22)));n*=r*r*(3-2*r)}if(n>.01&&this.nShadow<rh){let r=1-e.y/th,i=1+(1-r)*.25;t.position.set(e.x+this.sunOx*e.y,0,e.z+this.sunOz*e.y),t.rotation.set(0,id(e.hdg),0,`YXZ`),t.scale.set(e.span*i,1,e.length*i),t.updateMatrix(),this.shadowFade.array[this.nShadow]=n*(e.onGround?1:.85*r*r),this.shadows.setMatrixAt(this.nShadow++,t.matrix)}this.place(e)}setNight(e,t){this.night=e,this.mat.emissive.setRGB(.05*e,.055*e,.065*e),this.tugMat.emissive.setRGB(.04*e,.04*e,.04*e),this.puffs.setLight(t)}dispose(){this.disposed=!0;for(let e of this.models.values())for(let t of e.lods)t.mesh.geometry.dispose(),t.mesh.dispose();for(let e of this.wrecks.values())e.mesh.geometry.dispose(),e.mesh.dispose();this.mat.dispose(),this.wreckMat.dispose(),this.depthMat.dispose(),this.palTex.dispose(),this.atlasTex.dispose(),this.shadowMat.dispose(),this.shadowTex.dispose(),this.shadowGeo.dispose(),this.shadows.dispose(),this.puffs.dispose();for(let e of[this.glowTex,this.beamTex,this.poolGeo,this.poolMat,this.pools,this.beamGeo,this.beamMat,this.beams,this.tugGeo,this.tugMat,this.tugs,this.bracketGeo,this.bracketMat,this.haloMat,this.dropGeo,this.dropMat])e.dispose()}},sh=120/1852,ch=2e3/1852,lh=400/1852,uh=75/1852,dh=160/1852,fh=12/1852;function ph(e,t,n=[]){let r=l(e),i=e.trueHdg*Math.PI/180,a=Math.sin(i),o=Math.cos(i),s=(t,n)=>(t-e.threshold.x)*o-(n-e.threshold.y)*a,c=Math.sign(s(r.x,r.y))||1,u=[],d=new Map,f=(e,t)=>{let n=`${Math.round(e*4e3)},${Math.round(t*4e3)}`,r=d.get(n);return r===void 0&&(d.set(n,r=u.length),u.push({x:e,y:t,next:new Set})),r},p=(e,t)=>{e!==t&&(u[e].next.add(t),u[t].next.add(e))},m=(e,t,n)=>Math.hypot(e-r.x,t-r.y)<n;for(let e of t){let t=e.line;for(let e=0;e+3<t.length;e+=2)(m(t[e],t[e+1],ch*1.5)||m(t[e+2],t[e+3],ch*1.5))&&p(f(t[e],t[e+1]),f(t[e+2],t[e+3]))}let h=(e,t,n,r)=>{let i=t.x-e.x,a=t.y-e.y,o=i*i+a*a,s=o>0?Math.max(0,Math.min(1,((n-e.x)*i+(r-e.y)*a)/o)):0;return{k:s,d:Math.hypot(n-e.x-i*s,r-e.y-a*s),x:e.x+i*s,y:e.y+a*s}},g=()=>{let e=[];return u.forEach((t,n)=>t.next.forEach(t=>n<t&&e.push([n,t]))),e},_=u.map((e,t)=>e.next.size===1?t:-1).filter(e=>e>=0);for(let e of _){let t=u[e],n=null;for(let[r,i]of g()){if(r===e||i===e||t.next.has(r)||t.next.has(i))continue;let a=h(u[r],u[i],t.x,t.y);a.d<fh&&(!n||a.d<n.d)&&(n={a:r,b:i,...a})}n&&(n.k<=0?p(e,n.a):(n.k>=1||(u[n.a].next.delete(n.b),u[n.b].next.delete(n.a),p(n.a,e)),p(e,n.b)))}let v=null;for(let[e,t]of g()){let n=h(u[e],u[t],r.x,r.y);(!v||n.d<v.d)&&(v={a:e,b:t,...n})}if(!v||v.d>sh)return null;let y=[];for(let e of n){let t=e.line??[];for(let n=0;n+3<t.length;n+=2)y.push(t[n],t[n+1],t[n+2],t[n+3],e.w/2+25/1852)}let b=(e,t)=>{for(let n=0;n<y.length;n+=5){let r=y[n+2]-y[n],i=y[n+3]-y[n+1],a=r*r+i*i,o=a>0?Math.max(0,Math.min(1,((e-y[n])*r+(t-y[n+1])*i)/a)):0;if(Math.hypot(e-y[n]-r*o,t-y[n+1]-i*o)<y[n+4])return!0}return!1},x=(e,t,n,r,i,l)=>{if(s(n,r)*c<uh||b(n,r))return-1/0;let u=Math.hypot(n-e,r-t)||1,d=(n-e)/u,f=(r-t)/u,p=d*i+f*l;if(p<-.5)return-1/0;let m=(d*o-f*a)*c,h=s(e,t)*c<dh?.8*m:-.4*Math.abs(m);return d*a+f*o+h+.4*p},S=(e,t)=>{let n=[v.x,v.y],r=0,i=t,a=e,o=0,s=0,c=new Set;for(;r<ch&&!c.has(a);){c.add(a);let e=u[a],t=n[n.length-2],l=n[n.length-1],d=Math.hypot(e.x-t,e.y-l);d>1e-9&&(n.push(e.x,e.y),r+=d,o=(e.x-t)/d,s=(e.y-l)/d);let f=-1,p=-.35;for(let t of e.next){if(t===i)continue;let n=x(e.x,e.y,u[t].x,u[t].y,o,s);n>p&&(p=n,f=t)}if(f<0)break;i=a,a=f}return n},C=e=>{let t=0;for(let n=0;n+3<e.length;n+=2)t+=Math.hypot(e[n+2]-e[n],e[n+3]-e[n+1]);return t},w=[v.a,v.b].filter(e=>x(v.x,v.y,u[e].x,u[e].y,0,0)>-1/0).map(e=>({s:x(v.x,v.y,u[e].x,u[e].y,0,0),p:S(e,e===v.a?v.b:v.a)})).sort((e,t)=>t.s-e.s);if(!w.length)return null;let T=C(w[0].p)>=lh||w.length<2||C(w[0].p)>=C(w[1].p)?w[0].p:w[1].p;return C(T)>=lh?T:null}function mh(e,t){let n=0;for(;n+3<e.length;n+=2){let r=Math.hypot(e[n+2]-e[n],e[n+3]-e[n+1]);if(t<=r||n+5>=e.length){let i=r>0?t/r:0,a=e[n+2]-e[n],o=e[n+3]-e[n+1],s=(Math.atan2(-a,-o)*180/Math.PI+360)%360;return{x:e[n]+a*i,y:e[n+1]+o*i,hdg:s}}t-=r}return{x:e[0],y:e[1],hdg:0}}var hh=18;function gh(e,t,n){let r=new Map,i=new Map;for(let t of e){if(t.ground||t.kind!==`departure`||t.phase!==`taxi`&&t.phase!==`holding`||!t.runway)continue;let e=i.get(t.runway);e||i.set(t.runway,e=[]),e.push(t)}for(let[e,o]of i){let i=t.find(t=>t.id===e);if(!i)continue;o.sort((e,t)=>(e.phase===t.phase?0:e.phase===`holding`?-1:1)||(e.readyAt??1/0)-(t.readyAt??1/0)||e.spawnedAt-t.spawnedAt||(e.callsign<t.callsign?-1:1));let s=n?.(i)??null;if(s){let e=0,t=0;o.forEach((n,i)=>{let o=a(n.type).length/2/1852;i>0&&(e+=t+hh/1852+o);let c=mh(s,e);r.set(n.callsign,{x:c.x,y:c.y,hdg:i===0?n.hdg:c.hdg}),t=o});continue}let c=l(i),u=i.trueHdg*Math.PI/180,d=Math.sin(u),f=Math.cos(u),p=0,m=0;o.forEach((e,t)=>{let n=a(e.type).length/2/1852;t===0?r.set(e.callsign,{x:c.x,y:c.y,hdg:e.hdg}):(p+=m+hh/1852+n,r.set(e.callsign,{x:c.x+d*p,y:c.y+f*p,hdg:(i.trueHdg+180)%360})),m=n})}return r}var _h=.5,vh=[0,.25,.45,.7,1],yh=.3,bh=1.2,xh=(e,t,n)=>e<t?t:e>n?n:e;function Sh(e){let t=xh(e,0,1);return t*t*(3-2*t)}function Ch(e){let t=xh(e,0,1);return t*t*t*(t*(t*6-15)+10)}function wh(e,t){return e<=.5?t:t*(1-Ch((e-.5)/3.5))}function Th(e){switch(e){case`light`:return 7;case`turboprop`:return 8;case`wide`:case`widerk`:return 7.5;case`quad`:case`b747`:case`jumbo`:return 7;default:return 9}}function Eh(e){return e===`light`?9:e===`turboprop`?11:e===`narrow`||e===`regional`||e===`rearjet`?16:13}function Dh(e,t){return e/(t+_h-.5)}function Oh(e,t,n,r){if(e<=0)return 0;let i=Dh(t,n),a=e<1?i*e*e/2:i*(e-.5),o=Math.max(r,t),s=xh(o-t,.5,3),c=o-s;return a<=c?a:o-s*Math.exp(-(a-c)/s)}function kh(e,t){return 2.6+e*3.4-(t?.6:0)}function Ah(e,t,n,r){return xh(e+kh(t,n),-4,r)}function jh(e,t,n,r,i,a){let o=3*(1-Sh((i-(a+25))/25));return xh(e+kh(t,n)+o,-4,r)}function Mh(e,t,n,r){return jh(Math.atan(e/((t+25)*101.27))*180/Math.PI,yh,n,r,t+25,t)}var Nh=.55;function Ph(e){return-xh(e*Nh,-4,4)}function Fh(e,t=25){return Sh((t+5-e)/t)}function Ih(e){return e.phase===`airborne`&&e.kind!==`departure`&&!e.onLoc&&!!e.climbing}function Lh(e){return e.phase===`airborne`?e.kind===`departure`?+(e.aglFt<50):Ih(e)?+(e.aglFt<100):e.aglFt<2e3||e.onLoc&&e.distNm<8?1:0:1}function Rh(e){if(e.parked)return 0;if(e.phase!==`airborne`)return e.phase===`rollout`?e.kind===`departure`?yh:1:e.kind===`departure`?yh:+!e.vacated;if(e.kind===`departure`)return e.aglFt<1e3?yh:e.aglFt<2500?vh[1]:0;if(Ih(e))return e.aglFt<1500?vh[3]:e.aglFt<2500?vh[1]:0;if(e.onLoc&&e.aglFt<1500)return 1;let t=e.minClean+10;if(e.ias>=t)return 0;let n=(t-e.ias)/Math.max(1,t-e.appSpeed);return n<.2?vh[1]:n<.5?vh[2]:n<.85?vh[3]:1}function zh(e){return+(e.phase===`rollout`&&e.ias>35)}function Bh(e){return+(e.phase===`rollout`&&e.kind!==`departure`&&e.ias>65)}function Vh(e,t,n,r,i){return t>e?Math.min(t,e+n*i):Math.max(t,e-r*i)}function Hh(e,t,n,r){return e<0?+!!t:t?Vh(e,1,.3,.3,r):Math.max(0,e-n*r/150)}function Uh(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return(t>>>0)/4294967296}function Wh(e,t,n){if(e<=0||e>3e3)return 0;let r=xh(.45+t/30+Math.max(0,n-t)/25,.45,2),i=.35+.65*Sh(e/200),a=1-Sh((e-2e3)/1e3);return r*i*a}function Gh(e,t,n,r){let i=e*6283.185,a=Math.PI*2;return r.roll=n*(.55*Math.sin(a*.21*t+i)+.3*Math.sin(a*.47*t+i*1.7)+.15*Math.sin(a*1.13*t+i*2.3)),r.pitch=n*.28*(.6*Math.sin(a*.29*t+i*.7)+.4*Math.sin(a*.83*t+i*3.1)),r}function Kh(e,t,n,r){return+(e*n/Math.max(t,1)>(r===1?85:110))}function qh(e){return xh(e/20,-1,1)}function Jh(e,t){return xh(e/4+t*.25,-1,1)}function Yh(e,t,n,r){return t?xh(n/7,-1,1)*.45:xh(e/8+r*.08,-1,1)}function Xh(e,t,n){if(Math.hypot(t,n)<.02)return NaN;let r=((Math.atan2(t,-n)*180/Math.PI-e)%360+540)%360-180;return r>90?r-=180:r<-90&&(r+=180),xh(r,-75,75)}var Zh=class{pitch=0;roll=0;gear=1;flap=0;spoiler=0;reverse=0;fan=0;fanRate=0;aileron=0;elevator=0;rudder=0;steer=0;wheelMain=0;wheelNose=0;wheelV=0;sx=NaN;sz=NaN;wheelStep=0;lod=0;last=-1;touchdownAt=-1/0;tdPitch=0;rotateAt=1/0;liftAt=-1/0;liftPitch=0;touched=!1;seed=0;noseK=-1;noseOff=-1;mgx=0;mgz=0;nx=NaN;nz=NaN;qx=NaN;qz=0;qh=0;sprayAt=-1/0;lights=new cm;airborne=!1;started=!1;turb={roll:0,pitch:0};update(e){let t=!this.started,n=this.roll,r=this.pitchOut,i=t?0:e.rt-this.last,a=i<0||i>2;a&&(i=0),this.wheelStep=i,this.last=e.rt,this.touched=!1;let o=e.fixedGear?1:Lh(e),s=Rh(e),c=zh(e),l=Bh(e),u=e.h>.03;if(t||a)this.started=!0,this.gear=o,this.flap=s,this.spoiler=c,this.reverse=l,this.fanRate=e.running?this.runRate(e):0,this.airborne=u,this.pitch=u?e.kind===`departure`?jh(e.fpa,s,e.heavy,Eh(e.cls),e.ias,e.vr):Ah(e.fpa,s,e.heavy,Eh(e.cls)):0,this.roll=u?e.bank:0,this.touchdownAt=-1/0,this.rotateAt=1/0,this.liftAt=-1/0;else{this.gear=Vh(this.gear,o,1/7,1/7,i),this.flap=Vh(this.flap,s,1/12,1/12,i),this.spoiler=Vh(this.spoiler,c,1.2,.5,i),this.reverse=Vh(this.reverse,l,.8,.6,i);let t=e.running?this.runRate(e)*(e.starting?.6:1):0;this.fanRate+=(t-this.fanRate)*(1-Math.exp(-i/(t>this.fanRate?3:6)))}this.fan=(this.fan+this.fanRate*i*Math.PI*2)%(Math.PI*2);let d=Eh(e.cls),f=Th(e.cls),p=Mh(e.climbFpm,e.vr,e.heavy,d),m,h=0;if(!u&&(e.phase===`takeoff`||e.phase===`airborne`&&this.rotateAt!==1/0))this.rotateAt===1/0&&e.ias>30&&(e.phase===`airborne`?this.rotateAt=e.rt-e.rotS:Number.isFinite(e.rotateIn)&&e.simT+e.rotateIn-e.rt<=1&&(this.rotateAt=e.simT+e.rotateIn)),m=e.rt>=this.rotateAt?Oh(e.rt-this.rotateAt,f,e.rotS,p):0,this.pitch=m;else if(u){this.airborne||(this.liftAt=e.rt,this.liftPitch=this.pitch);let t=e.kind===`departure`?jh(e.fpa,this.flap,e.heavy,d,e.ias,e.vr):Ah(e.fpa,this.flap,e.heavy,d);e.kind!==`departure`&&e.aglFt<50&&(t+=Fh(e.aglFt,e.flareFt));let n=e.rt-this.rotateAt;this.rotateAt!==1/0&&n<e.rotS+.5+8+2?this.pitch=Oh(n,f,e.rotS,p):this.pitch+=(t-this.pitch)*(1-Math.exp(-i*2.2)),h=e.bank;let r=Wh(e.aglFt,e.windKt,e.gustKt);r>0&&(Gh(e.seed,e.rt,r,this.turb),h+=this.turb.roll),this.roll+=(h-this.roll)*(1-Math.exp(-i*3)),m=this.pitch+(r>0?this.turb.pitch:0)}else{this.airborne&&e.kind!==`departure`&&(this.touchdownAt=e.rt,this.tdPitch=this.pitch,this.touched=!0);let t=e.rt-this.touchdownAt;m=t<4.5?wh(t,this.tdPitch):0,e.phase===`rollout`&&e.kind!==`departure`&&(m-=.35*Sh((t-4)/1.5)*Sh((e.ias-25)/30)),this.pitch=m,this.roll+=(0-this.roll)*(1-Math.exp(-i*6)),this.rotateAt=1/0}this.airborne=u,this.pitchOut=m;let g=i>0?(this.roll-n)/i:0,_=i>0?(m-r)/i:0,v=u&&e.kind!==`departure`&&e.aglFt<50?Fh(e.aglFt,e.flareFt):0,y=e.demand,b=y?y.aileron:u?qh(g):0,x=y?y.elevator:Jh(_,v),S=y?y.rudder:Yh(e.slip??0,!u,this.steer,b);i<=0?(this.aileron=b,this.elevator=x,this.rudder=S):(this.aileron=Vh(this.aileron,b,2,2,i),this.elevator=Vh(this.elevator,x,2,2,i),this.rudder=Vh(this.rudder,S,2,2,i))}wheels(e,t,n,r,i,a,o){let s=this.wheelStep;s<=0&&(this.sx=NaN);let c=Number.isFinite(this.sx)?Math.hypot(e-this.sx,t-this.sz):0,l=this.steer;if(!r)l=0;else if(c>=.02){let r=Xh(n,e-this.sx,t-this.sz);Number.isNaN(r)||(l=r)}(!Number.isFinite(this.sx)||c>=.02||!r)&&(this.sx=e,this.sz=t),this.steer=s>0?Vh(this.steer,l,40,40,s):l,this.wheelV=r?i:this.wheelV*Math.exp(-s/bh),this.wheelV<.05&&(this.wheelV=0);let u=Math.PI*2;this.wheelMain=(this.wheelMain+this.wheelV*s/Math.max(.1,a))%u,this.wheelNose=(this.wheelNose+this.wheelV*s/Math.max(.1,o))%u}pitchOut=0;runRate(e){return e.props?4.2:2.3}},Qh=null;function $h(e,t,n){let r=new Float32Array(t*t),i=n;for(let e=0;e<r.length;e++)i=Math.imul(i,0x41c64e6d)+12345>>>0,r[e]=(i>>>8)/16777216;let a=new Float32Array(e*e);for(let n=0;n<e;n++)for(let i=0;i<e;i++){let o=i/e*t,s=n/e*t,c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l;u=u*u*(3-2*u),d=d*d*(3-2*d);let f=(e,n)=>r[(n+t)%t*t+(e+t)%t],p=f(c,l)+(f(c+1,l)-f(c,l))*u,m=f(c,l+1)+(f(c+1,l+1)-f(c,l+1))*u;a[n*e+i]=p+(m-p)*d}return a}function eg(){if(Qh)return Qh;let e=[$h(256,128,11),$h(256,64,12)],t=[$h(256,16,21),$h(256,32,22),$h(256,8,23)],n=[$h(256,4,31),$h(256,8,32)],r=new Uint8Array(262144);for(let i=0;i<65536;i++){let a=e[0][i]*.65+e[1][i]*.35,o=t[0][i]*.5+t[1][i]*.3+t[2][i]*.2,s=n[0][i]*.7+n[1][i]*.3;r[i*4]=Math.round(a*255),r[i*4+1]=Math.round(o*255),r[i*4+2]=Math.round(s*255),r[i*4+3]=255}return Qh=new Wi(r,256,256,Ee),Qh.wrapS=Qh.wrapT=ie,Qh.generateMipmaps=!0,Qh.minFilter=ue,Qh.magFilter=R,Qh.anisotropy=8,Qh.needsUpdate=!0,Qh}function tg(){Qh?.dispose(),Qh=null}var ng={value:new W(1,0)};function rg(e){let t=e*Math.PI/180;ng.value.set(Math.cos(t),Math.sin(t))}function ig(){let e=new Wi(new Uint8Array([0]),1,1,Oe);return e.needsUpdate=!0,e}var ag={uGdStraw:{value:new G(.3,.27,.14)},uGdSoil:{value:new G(.22,.17,.11)},uGdBare:{value:0},uGdEdge:{value:ig()},uGdEdgeXf:{value:new gn(0,0,0,0)}},og=(e,t)=>{let n=new q().setHex(e);t.set(n.r,n.g,n.b)};function sg(e){og(e.straw,ag.uGdStraw.value),og(e.soil,ag.uGdSoil.value),ag.uGdBare.value=e.bare}function cg(e,t,n,r,i){let a=ag.uGdEdge.value;ag.uGdEdge.value=e,ag.uGdEdgeXf.value.set(t,n,1/r,1/i),a!==e&&a.dispose()}function lg(e){ag.uGdEdge.value===e&&(ag.uGdEdge.value=ig(),ag.uGdEdgeXf.value.set(0,0,0,0)),e.dispose()}function ug(e,t,n=2048){let r=1/0,i=1/0,a=-1/0,o=-1/0,s=e=>{r=Math.min(r,e.x),i=Math.min(i,e.z),a=Math.max(a,e.x),o=Math.max(o,e.z)};for(let t of e)t.pts.forEach(s);for(let e of t)e.forEach(s);if(!Number.isFinite(r)||typeof document>`u`)return null;r-=150,i-=150,a+=150,o+=150;let c=Math.max(a-r,o-i),l=n/c,u=document.createElement(`canvas`);u.width=u.height=n;let d=u.getContext(`2d`,{willReadFrequently:!0});if(!d)return null;d.fillStyle=`#000`,d.fillRect(0,0,n,n),d.fillStyle=d.strokeStyle=`#fff`,d.lineJoin=d.lineCap=`round`;for(let e of t)e.length<3||(d.beginPath(),e.forEach((e,t)=>t?d.lineTo((e.x-r)*l,(e.z-i)*l):d.moveTo((e.x-r)*l,(e.z-i)*l)),d.closePath(),d.fill());for(let t of e)t.pts.length<2||(d.lineWidth=Math.max(1,t.w*l),d.beginPath(),t.pts.forEach((e,t)=>t?d.lineTo((e.x-r)*l,(e.z-i)*l):d.moveTo((e.x-r)*l,(e.z-i)*l)),d.stroke());let f=d.getImageData(0,0,n,n).data,p=new Uint8Array(n*n);for(let e=0;e<p.length;e++)p[e]=f[e*4];let m=Math.max(1,Math.round(3.5*l)),h=new Uint8Array(p.length);for(let e=0;e<3;e++)for(let e of[!0,!1]){for(let t=0;t<n;t++){let r=0,i=r=>e?t*n+r:r*n+t;for(let e=-m;e<=m;e++)r+=p[i(Math.min(n-1,Math.max(0,e)))];for(let e=0;e<n;e++)h[i(e)]=r/(2*m+1),r+=p[i(Math.min(n-1,e+m+1))]-p[i(Math.max(0,e-m))]}[p,h]=[h,p]}let g=new Wi(p,n,n,Oe);return g.wrapS=g.wrapT=ae,g.magFilter=R,g.minFilter=ue,g.generateMipmaps=!0,g.needsUpdate=!0,{tex:g,x0:r,z0:i,w:c,d:c}}var dg=`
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
  // Mown in stripes along the runways: 18 m swaths, alternately lighter and darker (the grass laid one way, then the
  // other), seen out to a few kilometres from the cab; each swath a little uneven along its length.
  float sw = dot(w.xz, uGdMow) / 18.0;
  float wob = gdN(texture2D(uGdNoise, vec2(dot(w.xz, vec2(-uGdMow.y, uGdMow.x)) / 160.0, floor(sw) * 0.37)).g);
  float s = sin(sw * 3.14159);
  float stripe = mix(1.0, mix(0.89, 1.09, smoothstep(-0.35, 0.35, s)) * mix(0.97, 1.03, wob), (1.0 - smoothstep(14.0, 40.0, m)) * mowK);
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
  float stain = mix(1.0, mix(0.9, 1.06, gdN(texture2D(uGdNoise, w.xz / 6.5).g)), 1.0 - smoothstep(0.8, 4.0, m));
  float mac = gdMacro(w.xz + 517.0);
  float tone = mix(0.8, 1.14, mac);
  // Oil and fuel spots: blotches of the middle noise, thick where a larger one clusters them.
  float spots = smoothstep(0.74, 1.0, gdN(texture2D(uGdNoise, w.xz / 9.0 + 0.5).g)) * smoothstep(0.66, 0.95, gdN(texture2D(uGdNoise, w.xz / 77.0).b));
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
    float slab = mix(1.0, mix(0.93, 1.06, gdHash(sc)), 1.0 - smoothstep(1.2, 4.0, m));
    vec2 g = abs(fract(r / 7.5) - 0.5) * 7.5;
    float jd = 3.75 - max(g.x, g.y);
    float aa = m * 1.5;
    float joint = (1.0 - smoothstep(0.06, 0.06 + aa, jd)) * 0.45 * (1.0 - smoothstep(0.15, 0.5, m));
    vec2 gb = abs(fract(r / 15.0) - 0.5) * 15.0;
    float jb = 7.5 - max(gb.x, gb.y);
    // (A bay joint is drawn at least a pixel wide but faint in proportion, so it never flickers.)
    float bw = max(0.12, m * 0.8);
    float bjoint = (1.0 - smoothstep(0.0, bw, jb)) * 0.3 * min(1.0, 0.25 / bw * 4.0) * (1.0 - smoothstep(2.5, 6.0, m));
    j = bay * slab * (1.0 - max(joint, bjoint));
  }
  return grain * stain * tone * patchTone * j * oil;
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
`;function fg(e,t,n={}){let r=eg(),i=n.mask??`1.0`,a=n.mow??`1.0`,o=n.tint??`1.0`,s=n.slabs?`1.0`:`0.0`;e.onBeforeCompile=e=>{n.chain?.(e),e.uniforms.uGdNoise={value:r},e.uniforms.uGdMow=ng,Object.assign(e.uniforms,ag),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vGdWorld;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vGdWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`);let c=t===`grass`?`diffuseColor.rgb = mix(diffuseColor.rgb, gdGrass(diffuseColor.rgb, vGdWorld, length(vGdWorld - cameraPosition), ${a}, ${o}), ${i});`:`diffuseColor.rgb = gdPaint(diffuseColor.rgb, vGdWorld) * gdPaved(vGdWorld, length(vGdWorld - cameraPosition), ${s});`;e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${dg}`).replace(`#include <color_fragment>`,`#include <color_fragment>\n${c}`)};let c=e.customProgramCacheKey?.bind(e);e.customProgramCacheKey=()=>`gd-${t}-${s}-${i}-${a}-${o}-${c?c():``}`}function pg(e,t,n){let r=e/864e5+2440587.5-2451545,i=(357.529+.98560028*r)*Z,a=(280.459+.98564736*r+1.915*Math.sin(i)+.02*Math.sin(2*i))*Z,o=(23.439-36e-8*r)*Z,s=Math.atan2(Math.cos(o)*Math.sin(a),Math.cos(a)),c=Math.asin(Math.sin(o)*Math.sin(a)),l=(((18.697374558+24.06570982441908*r)*15+n)*Z-s)%(2*Math.PI),u=t*Z,d=Math.asin(Math.sin(u)*Math.sin(c)+Math.cos(u)*Math.cos(c)*Math.cos(l)),f=Math.atan2(-Math.sin(l),Math.tan(c)*Math.cos(u)-Math.sin(u)*Math.cos(l))/Z;return f<0&&(f+=360),{elev:d/Z,az:f}}var mg=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function hg(e,t,n){let r=Math.min(1,Math.max(0,n)),i=n=>Math.round((e>>n&255)+((t>>n&255)-(e>>n&255))*r);return i(16)<<16|i(8)<<8|i(0)}var gg=e=>Math.round(255*Math.min(1,Math.max(0,e<=.0031308?12.92*e:1.055*e**(1/2.4)-.055)));function _g(e){let t=Math.max(0,Math.sin(Math.max(0,e)*Z)),n=Math.min(.17,Math.max(.08,.09*(4.1*t+.6)/.8));return gg(+n)<<16|gg(n*.95)<<8|gg(n*.78)}var vg={zenith:396052,horizon:1055531},yg={zenith:5012134,horizon:0xaec4d6},bg={zenith:2372172,horizon:0xc98a5e};function xg(e){let t=mg(-5,14,e),n=Math.max(0,1-Math.abs(e-1)/9)*(1-mg(8,14,e)),r=1-mg(-3,7,e),i=hg(vg.zenith,yg.zenith,t),a=hg(vg.horizon,yg.horizon,t),o=hg(i,bg.zenith,n*.4),s=hg(a,bg.horizon,n*.75);return{day:t,glow:n,lights:r,zenith:o,horizon:s,fog:hg(s,0,.06),fogDensity:64e-6+(1-t)*2e-5,sunColor:hg(0xfff2df,0xffa565,n),sunIntensity:4.1*mg(-2,10,e),hemiSky:hg(3425887,0xc6d8ea,t),hemiGround:hg(724754,_g(e),t),hemiIntensity:.4+t*.4,moonIntensity:(1-t)*.42}}function Sg(e,t){if(t<=0)return e;let n=(e,n)=>{let r=Math.round((e>>16&255)*.3+(e>>8&255)*.55+(e&255)*.15);return hg(e,Math.min(255,r*n)<<16|Math.min(255,r*n)<<8|Math.min(255,r*n*1.04),t)};return{...e,zenith:n(hg(e.zenith,e.horizon,.5*t),.95),horizon:n(e.horizon,.97),fog:n(e.fog,.97),fogDensity:e.fogDensity*(1+.9*t),glow:e.glow*(1-.7*t),sunColor:n(e.sunColor,1),sunIntensity:e.sunIntensity*(1-.7*t),hemiIntensity:e.hemiIntensity*(1+.45*t*e.day)}}var Cg={mediterranean:{dry:[.12,.06,.05,.14,.38,.6,.74,.8,.8,.72,.45,.2],green:6122302,parched:9274211,soil:8352352,bare:.25},temperate:{dry:[.06,.05,.05,.08,.12,.2,.32,.36,.22,.1,.06,.06],green:5663037,parched:8355672,soil:7300180,bare:.1},monsoonDry:{dry:[.55,.55,.66,.84,.92,.82,.38,.16,.22,.46,.56,.56],green:6187834,parched:9076578,soil:8812127,bare:.55},monsoonWet:{dry:[.66,.76,.84,.9,.9,.42,.06,.02,.08,.32,.52,.62],green:5204021,parched:8878940,soil:8348752,bare:.45},tropical:{dry:[.1,.1,.1,.1,.1,.1,.1,.1,.1,.1,.1,.1],green:5269562,parched:8157781,soil:7692364,bare:.15},continental:{dry:[.62,.6,.5,.26,.1,.08,.14,.2,.22,.32,.5,.6],green:5794108,parched:8617312,soil:7168339,bare:.15}},wg={KSFO:`mediterranean`,EGLL:`temperate`,VIDP:`monsoonDry`,VABB:`monsoonWet`};function Tg(e,t){let n=wg[e.toUpperCase()];if(n)return n;let r=Math.abs(t);return r<12?`tropical`:r<24?`monsoonWet`:r<34?`monsoonDry`:r<42?`mediterranean`:r<50?`continental`:`temperate`}function Eg(e,t,n,r=15){let i=Cg[Tg(e,t)],a=t<0&&!wg[e.toUpperCase()]?(n+6)%12:n,o=(Math.min(31,Math.max(1,r))-15.5)/30.5,s=(a%12+12)%12,c=(s+(o>=0?1:11))%12,l=i.dry[s]+(i.dry[c]-i.dry[s])*Math.abs(o),u=hg(i.green,i.parched,l);return{dry:l,grass:u,straw:hg(hg(u,i.parched,.5+.4*l),0xa39c80,.18),soil:i.soil,bare:i.bare*Math.max(0,(l-.35)/.65),open:hg(hg(7109196,u,.35),i.parched,l*.55),park:hg(6125635,u,.2+.4*l),farm:hg(9079896,i.soil,l*.45),forest:hg(3822898,5132851,l*.5)}}function Dg(e){let t=new Date(e);return{month:t.getUTCMonth(),day:t.getUTCDate()}}var Og={x:.15,y:.15,height:64,eye:57,lat:0,lon:0};function kg(e){return{x:nd(e.x),y:e.eye,z:rd(e.y)}}var Ag=(e,t)=>2*Math.atan(Math.tan(e*Z/2)/t)/Z,jg=(e,t)=>2*Math.atan(Math.tan(e*Z/2)*t)/Z,Mg=[20,36];function Ng(e,t,n){if(!t.length)return{yaw:0,pitch:-6,fov:40};let r=0,i=0;for(let n of t){let t=pd(e,n).yaw*Z;r+=Math.sin(t)*n.w,i+=Math.cos(t)*n.w}let a=(Math.atan2(r,i)/Z+360)%360,o=0,s=0,c=1/0,l=null;for(let n of t){if(!n.frame)continue;let t=Xu(a,pd(e,n).yaw);o=Math.min(o,t),s=Math.max(s,t),c=Math.min(c,Math.hypot(n.x-e.x,n.z-e.z)),(!l||n.w>l.w)&&(l=n)}let u=Math.min(Mg[1],Math.max(Mg[0],Ag(Math.min(s-o+10,170),n))),d=jg(u,n)/2-5;if(s-o<=2*d)a+=(o+s)/2;else if(l){let t=Xu(a,pd(e,l).yaw);Math.abs(t)>d&&(a+=t-Math.sign(t)*d)}a=(a+360)%360;let f=Math.atan2(e.y,Math.max(200,(Number.isFinite(c)?c:1500)*.6))/Z,p=Math.min(-.2*u,Math.max(-.32*u,u/2-f));return{yaw:a,pitch:p,fov:u}}function Pg(e,t){let n=[],r=(e,t,r,i)=>{let a=nd(e.threshold.x),o=rd(e.threshold.y),s=nd(e.end.x),c=rd(e.end.y),l=Math.hypot(s-a,c-o)||1,u=Math.min(1,t/l);n.push({x:a+(s-a)*u,y:0,z:o+(c-o)*u,w:r,frame:i})},i=new Set;return t.arrivals.forEach((t,n)=>{let a=e.runways.find(e=>e.id===t);if(!a||i.has(t))return;i.add(t);let o=n===0?1:.6;r(a,450,o,!0),r(a,Math.hypot(a.end.x-a.threshold.x,a.end.y-a.threshold.y)*1852*.45,o*.35,!1)}),t.departures.forEach((t,n)=>{let a=e.runways.find(e=>e.id===t);if(!a)return;let o=(n===0?.8:.5)*(i.has(t)?.5:1);r(a,150,o,!0),r(a,Math.hypot(a.end.x-a.threshold.x,a.end.y-a.threshold.y)*1852*.4,o*.3,!1)}),!n.length&&e.runways[0]&&r(e.runways[0],450,1,!0),n}function Fg(e,t,n,r=16/9){let i=kg(n),a=Ng(i,Pg(e,t),r);return{id:`tower`,label:`TWR`,eye:i,yaw:a.yaw,pitch:a.pitch,fov:a.fov}}function Ig(e,t){let n=[...t.arrivals,...t.departures],r=[...e.runways].sort((e,t)=>{let r=n.indexOf(e.id),i=n.indexOf(t.id);return(r<0?99:r)-(i<0?99:i)||e.id.localeCompare(t.id)}),i=[];for(let e of r){let t=nd(e.threshold.x),n=rd(e.threshold.y),r=nd(e.end.x),a=rd(e.end.y),o=Math.hypot(r-t,a-n)||1,s=(r-t)/o,c=(a-n)/o,l=-c,u=s,d={x:t+s*380+l*140,y:16,z:n+c*380+u*140},f=pd(d,{x:t-s*1600,y:85,z:n-c*1600});i.push({id:`rwy-${e.id}`,label:e.id,eye:d,yaw:f.yaw,pitch:f.pitch,fov:38})}let a=e.runways.flatMap(e=>[nd(e.threshold.x),nd(e.end.x)]),o=e.runways.flatMap(e=>[rd(e.threshold.y),rd(e.end.y)]),s=a.length?(Math.min(...a)+Math.max(...a))/2:0,c=o.length?(Math.min(...o)+Math.max(...o))/2:0,l=a.length?Math.max(Math.max(...a)-Math.min(...a),Math.max(...o)-Math.min(...o)):3e3,u={x:s-l*.45,y:l*.32,z:c+l*.55},d=pd(u,{x:s,y:0,z:c});return i.push({id:`field`,label:`FIELD`,eye:u,yaw:d.yaw,pitch:d.pitch,fov:50}),i}var Lg=new q,Rg=class{pos=[];nor=[];col=[];tags=[];tagNow=0;tagged=!1;r=1;g=1;b=1;get triangles(){return this.pos.length/9}color(e,t=1){return Lg.setHex(e),this.r=Lg.r*t,this.g=Lg.g*t,this.b=Lg.b*t,this}tag(e){return this.tagNow=e,e&&(this.tagged=!0),this}tri(e,t,n,r,i=!1){let a=t.x-e.x,o=t.y-e.y,s=t.z-e.z,c=n.x-e.x,l=n.y-e.y,u=n.z-e.z,d=o*u-s*l,f=s*c-a*u,p=a*l-o*c,m=Math.hypot(d,f,p);if(m<1e-12)return this;if(d/=m,f/=m,p/=m,r){let a=r.x,o=r.y,s=r.z;if(i&&(a=(e.x+t.x+n.x)/3-r.x,o=(e.y+t.y+n.y)/3-r.y,s=(e.z+t.z+n.z)/3-r.z),d*a+f*o+p*s<0){let e=t;t=n,n=e,d=-d,f=-f,p=-p}}return this.pos.push(e.x,e.y,e.z,t.x,t.y,t.z,n.x,n.y,n.z),this.nor.push(d,f,p,d,f,p,d,f,p),this.col.push(this.r,this.g,this.b,this.r,this.g,this.b,this.r,this.g,this.b),this.tags.push(this.tagNow,this.tagNow,this.tagNow),this}quad(e,t,n,r,i,a=!1){return this.tri(e,t,n,i,a),this.tri(e,n,r,i,a),this}groundTri(e,t,n,r,i,a){return this.tri({x:e,y:0,z:t},{x:n,y:0,z:r},{x:i,y:0,z:a},zg)}band(e,t,n,r,i){let a=n-e,o=r-t,s=Math.hypot(a,o);if(s<1e-6)return this;let c=-o/s*(i/2),l=a/s*(i/2);return this.groundTri(e+c,t+l,n+c,r+l,n-c,r-l),this.groundTri(e+c,t+l,n-c,r-l,e-c,t-l)}disc(e,t,n,r=8){for(let i=0;i<r;i++){let a=i/r*Math.PI*2,o=(i+1)/r*Math.PI*2;this.groundTri(e,t,e+Math.cos(a)*n,t+Math.sin(a)*n,e+Math.cos(o)*n,t+Math.sin(o)*n)}return this}addGeometry(e,t,n,r=1){let i=e.index?e.toNonIndexed():e;i.getAttribute(`normal`)||i.computeVertexNormals();let a=i.getAttribute(`position`),o=i.getAttribute(`normal`);this.color(t,r);for(let e=0;e<a.count;e++)this.pos.push(a.getX(e)+(n?.x??0),a.getY(e)+(n?.y??0),a.getZ(e)+(n?.z??0)),this.nor.push(o.getX(e),o.getY(e),o.getZ(e)),this.col.push(this.r,this.g,this.b),this.tags.push(this.tagNow);return i!==e&&i.dispose(),this}build(){let e=new Zr;return e.setAttribute(`position`,new J(new Float32Array(this.pos),3)),e.setAttribute(`normal`,new J(new Float32Array(this.nor),3)),e.setAttribute(`color`,new J(new Float32Array(this.col),3)),this.tagged&&e.setAttribute(`aFacade`,new J(new Float32Array(this.tags),1)),e.computeBoundingSphere(),e}},zg={x:0,y:1,z:0},$={open:0,water:1,residential:2,industrial:3,forest:4,park:5,farmland:6,airport:7,wetland:8,sand:9,parking:10,commercial:11},Bg={house:0,apartments:1,industrial:2,commercial:3,civic:4,other:5,garage:6},Vg={motorway:0,primary:1,tertiary:2,minor:3,rail:4},Hg=[22,13,9,6.5,5];async function Ug(e,t){let n=new Response(new Blob([e]).stream().pipeThrough(t));return new Uint8Array(await n.arrayBuffer())}async function Wg(e){let t=e instanceof Uint8Array?e:new Uint8Array(e);if(String.fromCharCode(t[0],t[1],t[2],t[3])!==`ASUR`)throw Error(`not a surroundings file`);let n=new DataView(t.buffer,t.byteOffset).getUint16(4,!0);if(n!==1)throw Error(`surroundings file version ${n}`);let r=await Ug(t.subarray(6),new DecompressionStream(`deflate-raw`)),i=new DataView(r.buffer,r.byteOffset,r.byteLength),a=0,o=i.getUint16(a,!0),s=i.getFloat32(a+2,!0);a+=6;let c=r.slice(a,a+o*o);a+=o*o;let l=[],u=i.getUint32(a,!0);a+=4;for(let e=0;e<u;e++)l.push({x:i.getInt16(a,!0),y:i.getInt16(a+2,!0),w:i.getUint8(a+4)/2,d:i.getUint8(a+5)/2,angle:i.getUint8(a+6)/256*Math.PI,h:i.getUint8(a+7),kind:i.getUint8(a+8)}),a+=9;let d=[],f=i.getUint32(a,!0);a+=4;for(let e=0;e<f;e++){let e=i.getUint8(a),t=i.getUint8(a+1),n=i.getUint8(a+2);a+=3;let r=[];for(let t=0;t<e;t++)r.push(i.getInt16(a,!0),i.getInt16(a+2,!0)),a+=4;d.push({pts:r,h:t,kind:n})}let p=[],m=i.getUint32(a,!0);a+=4;for(let e=0;e<m;e++){let e=i.getUint8(a),t=i.getUint16(a+1,!0);a+=3;let n=[];for(let e=0;e<t;e++)n.push(i.getInt16(a,!0),i.getInt16(a+2,!0)),a+=4;p.push({cls:e,pts:n})}return{n:o,extent:s,land:c,boxes:l,polys:d,roads:p}}function Gg(e){let t=e.length/2,n=0;for(let r=0;r<t;r++){let i=(r+1)%t;n+=e[r*2]*e[i*2+1]-e[i*2]*e[r*2+1]}n=Math.abs(n)/2;let r=[],i=0,a=0;for(let n=0;n<t;n++){let r=(n+1)%t,o=e[r*2]-e[n*2],s=e[r*2+1]-e[n*2+1],c=Math.hypot(o,s);c>i&&(i=c,a=Math.atan2(s,o))}r.push(a);for(let e=0;e<90;e+=2)r.push(e*Math.PI/180);let o={x:0,y:0,w:0,d:0,angle:0,fill:0,area:n},s=1/0;for(let i of r){let r=Math.cos(i),a=Math.sin(i),c=1/0,l=-1/0,u=1/0,d=-1/0;for(let n=0;n<t;n++){let t=e[n*2],i=e[n*2+1],o=t*r+i*a,s=-t*a+i*r;o<c&&(c=o),o>l&&(l=o),s<u&&(u=s),s>d&&(d=s)}let f=(l-c)*(d-u);if(f<s-1e-6){s=f;let e=(c+l)/2,t=(u+d)/2;o={x:e*r-t*a,y:e*a+t*r,w:l-c,d:d-u,angle:i,fill:f>0?n/f:0,area:n}}}return o}var Kg=class{pos=[];col=[];r=0;g=0;b=0;tint(e,t,n){return this.r=e,this.g=t,this.b=n,this}v(e,t,n){this.pos.push(e,0,t),this.col.push(this.r,this.g,this.b,n)}band(e,t){if(e.length<2||t.length<2)return;let n=[];for(let t=0;t<e.length;t++){let r=e[Math.max(0,t-1)],i=e[Math.min(e.length-1,t+1)],a=i.x-r.x,o=i.z-r.z,s=Math.hypot(a,o)||1;a/=s,o/=s;let c=-o,l=a;if(t>0&&t<e.length-1){let n=e[t],i=n.x-r.x,a=n.z-r.z,o=Math.hypot(i,a)||1,s=Math.abs(c*(-a/o)+i/o*l),u=1/Math.max(.5,s);c*=u,l*=u}n.push({x:c,z:l})}for(let r=0;r+1<e.length;r++){let i=e[r],a=e[r+1];if(Math.hypot(a.x-i.x,a.z-i.z)<.05)continue;let o=n[r],s=n[r+1];for(let e=0;e+1<t.length;e++){let[n,r]=t[e],[c,l]=t[e+1];if(r<=0&&l<=0)continue;let u={x:i.x+o.x*n,z:i.z+o.z*n},d={x:i.x+o.x*c,z:i.z+o.z*c},f={x:a.x+s.x*n,z:a.z+s.z*n},p={x:a.x+s.x*c,z:a.z+s.z*c};this.v(u.x,u.z,r),this.v(f.x,f.z,r),this.v(p.x,p.z,l),this.v(u.x,u.z,r),this.v(p.x,p.z,l),this.v(d.x,d.z,l)}}}blot(e,t,n,r,i,a=0,o=1,s=1){let c=Math.cos(a),l=Math.sin(a),u=[];for(let r=0;r<12;r++){let a=r/12*Math.PI*2,d=n*(.65+.35*qg(Math.sin(i*12.9898+r*78.233)*43758.5453)),f=Math.cos(a)*d*o,p=Math.sin(a)*d*s;u.push({x:e+f*c-p*l,z:t+f*l+p*c})}for(let n=0;n<12;n++){let i=u[n],a=u[(n+1)%12];this.v(e,t,r),this.v(i.x,i.z,0),this.v(a.x,a.z,0)}}build(){let e=new Zr;return e.setAttribute(`position`,new J(new Float32Array(this.pos),3)),e.setAttribute(`color`,new J(new Float32Array(this.col),4)),e}},qg=e=>e-Math.floor(e);function Jg(){let e=new ki({vertexColors:!0,transparent:!0,depthWrite:!1,side:2}),t=eg();return e.onBeforeCompile=e=>{e.uniforms.uWearNoise={value:t},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vWearW;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vWearW = (modelMatrix * vec4(transformed, 1.0)).xz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D uWearNoise;
varying vec2 vWearW;`).replace(`#include <color_fragment>`,`#include <color_fragment>
{
  float n1 = texture2D(uWearNoise, vWearW / 5.0).g;
  float n2 = texture2D(uWearNoise, vWearW / 31.0 + 0.4).b;
  // (Clamped to 1: in the bloom's half-float buffer an alpha over 1 is kept, and 1 - alpha below 0 turned the
  // stains into bright smears after dusk.)
  diffuseColor.a = clamp(diffuseColor.a * clamp((n1 * 0.6 + n2 * 0.7 - 0.35) * 1.8, 0.15, 1.4), 0.0, 1.0);
}`)},e.customProgramCacheKey=()=>`ground-wear`,e}function Yg(e){let t=new Kg;t.tint(.02,.02,.02);for(let n of e.taxiways){let e=n.w/2;t.band(n.pts,[[-Math.min(6.5,e*.7),0],[-2.2,.3],[0,.42],[2.2,.3],[Math.min(6.5,e*.7),0]]),t.band(n.pts,[[-e,.36],[-e+Math.min(3.5,e*.3),0]]),t.band(n.pts,[[e-Math.min(3.5,e*.3),0],[e,.36]])}for(let n of e.runways){let e=n.w/2;t.band(n.pts,[[-e*.55,0],[-e*.28,.3],[-e*.12,.2],[e*.12,.2],[e*.28,.3],[e*.55,0]]),t.band(n.pts,[[-e,.22],[-e+4,0]]),t.band(n.pts,[[e-4,0],[e,.22]])}t.tint(.035,.03,.022);for(let n of e.stands){let e=n.hdg*Math.PI/180,r=Math.sin(e),i=-Math.cos(e),a=(e,t)=>({x:n.x-r*e-i*t,z:n.z-i*e+r*t}),o=Math.atan2(i,r),s=n.seed,c=a(1.5,0);t.blot(c.x,c.z,7,.34,s+1,o,1,.8);for(let e of[-1,1])for(let[n,r,i]of[[14,5.8,4.6],[19,10.5,5.2]]){let c=a(n,e*r);t.blot(c.x,c.z,i,.4+.12*qg(Math.sin((s+n)*7.1+e)*911.3),s*3+n+e,o,1.2,.8)}let l=a(38,0);t.blot(l.x,l.z,5,.2,s+9,o);let u=a(20,0);t.blot(u.x,u.z,26,.2,s+5,o,.9,1.3)}let n=new Vi(t.build(),Jg());return n.renderOrder=-8.85,n.frustumCulled=!1,n}var Xg={gpu:[2.4,1.4],airstart:[3.6,1.9],tractor:[2.9,1.5],cart:[3.1,1.6],uld:[3.1,1.7],belt:[7.6,2.1],catering:[8.6,2.5],fuel:[9.2,2.5],tug:[6.2,2.9]};function Zg(e){let t=Math.imul(e^739982445,0x9e3779b1)>>>0;return t=Math.imul(t^t>>>15,0x85ebca77)>>>0,((t^t>>>13)>>>0)/4294967296}function Qg(e,t){let n=[];for(let r of e){if(Zg(r.seed*31+7)>.82)continue;let e=Math.sin(r.hdg*Math.PI/180),i=-Math.cos(r.hdg*Math.PI/180),a=-i,o=e,s=Math.atan2(i,e),c=Math.atan2(o,a),l=(t,n)=>({x:r.x+e*t+a*n,z:r.z+i*t+o*n}),u=(e,i,a,o,s)=>{let c=l(i,a),[u,d]=Xg[e],f=Math.cos(o),p=Math.sin(o);for(let[e,n]of[[0,0],[-u/2-1,-d/2-1],[u/2+1,-d/2-1],[u/2+1,d/2+1],[-u/2-1,d/2+1]])if(!t(c.x+e*f-n*p,c.z+e*p+n*f))return!1;return n.push({kind:e,x:c.x,z:c.z,angle:o,seed:r.seed*17+s}),!0};Zg(r.seed+3)<.8&&u(`gpu`,10,6.8,c,1);let d=Zg(r.seed*7+1);if(d<.45){if(u(`tractor`,13.5,9.5,c+Math.PI,2)){let e=2+Math.floor(Zg(r.seed+9)*3);for(let t=0;t<e&&u(Zg(r.seed*3+t)<.5?`cart`:`uld`,13.5,12.8+t*3.5,c+Math.PI,3+t);t++);}u(`belt`,19.5,9,s+Math.PI,8)}else d<.7?(u(`catering`,14,10.5,s+Math.PI,2),u(`airstart`,10,11,c,3)):(u(`fuel`,15,11,c,2),u(`tug`,12,12.5,s+Math.PI,3))}return n}var $g=[0xeeeeea,0xe8c33a,0xe07b2a,0x9aa1a6,4091292,0xf2f1ec];function e_(e,t){let n=Math.cos(t.angle),r=Math.sin(t.angle),i=(e,i,a)=>({x:t.x+e*n-i*r,y:a,z:t.z+e*r+i*n}),a=(e,t,n)=>i(e,t,n),o=(t,n,r,o,s,c,l,u=1,d=c)=>{let f=a((t+n)/2,(r+o)/2,(s+Math.min(c,d))/2),p=e=>e===t?c:d,m=[[t,r],[n,r],[n,o],[t,o]];for(let t=0;t<4;t++){let[n,r]=m[t],[a,o]=m[(t+1)%4];e.color(l,u*(t%2?.86:1)),e.quad(i(n,r,s),i(a,o,s),i(a,o,p(a)),i(n,r,p(n)),f,!0)}e.color(l,u*1.06),e.quad(i(t,r,c),i(n,r,d),i(n,o,d),i(t,o,c),{x:0,y:1,z:0})},s=(e,t,n=.3)=>{for(let r of e)for(let e of[-t,t])o(r-n,r+n,e-.12,e+.12,0,n*2,1842720)},c=$g[Math.floor(Zg(t.seed)*$g.length)],l=2503226;switch(e.tag(0),t.kind){case`gpu`:o(-1.2,1.2,-.7,.7,.35,1.45,Zg(t.seed)<.5?0xd9dbd8:0xe2c23f),o(-1.15,-.5,-.72,.72,.5,1.3,5265244),s([-.8,.8],.62,.22);break;case`airstart`:o(-1.8,1.8,-.95,.95,.4,1.75,Zg(t.seed)<.5?0xeeeeea:0x9ea6ab),o(1.2,1.8,-.7,.7,1.75,2.1,5923174),s([-1.2,1.2],.85);break;case`tractor`:o(-1.45,1.45,-.75,.75,.3,1.05,c);for(let e of[-.9,.3])for(let t of[-.65,.6])o(e,e+.08,t,t+.08,1.05,2,2829873);o(-1,.45,-.72,.72,2,2.1,c),o(.55,1.4,-.6,.6,1.05,1.4,2829873),s([-.95,.95],.7,.34);break;case`cart`:o(-1.55,1.55,-.8,.8,.35,.55,7239034),o(-1.4,1.4,-.7,.7,.55,1.15+Zg(t.seed+1)*.4,[3885660,5913914,3092788,4872766][Math.floor(Zg(t.seed+2)*4)]);for(let e of[-1.5,1.42])for(let t of[-.8,.72])o(e,e+.08,t,t+.08,.55,1.95,4870228);o(-1.55,1.55,-.82,.82,1.95,2.02,8358546),s([-1.1,1.1],.62,.2);break;case`uld`:o(-1.55,1.55,-.85,.85,.3,.5,7239034),o(-1.25,1.25,-.78,.78,.5,2.1,0xb8bec2,1,2.1),o(-1.25,-.6,-.78,.78,.5,2.1,0xa6adb2,1,1.3),s([-1.1,1.1],.7,.2);break;case`belt`:o(-3.8,2.6,-1.05,1.05,.35,1.1,c),o(-3.8,-2.2,-1,.1,1.1,2.3,c),o(-3.7,-2.3,-.95,.05,1.6,2.2,l),o(-2.4,3.8,-.45,.45,1.2,1.35,2763822,1,3.6);for(let e of[-.52,.45])o(-2.4,3.8,e,e+.07,1.35,1.75,0x9aa0a4,1,4);s([-2.8,1.8],.95,.35);break;case`catering`:o(2.6,4.3,-1.2,1.2,.5,2.9,0xeeeeea),o(3.6,4.32,-1.1,1.1,1.7,2.6,l),o(-4.3,2.5,-1.15,1.15,.5,1.1,3817025),o(-4.2,2.3,-1.25,1.25,1.2,3.9,c===0xe8c33a?0xf2f1ec:c),s([-3,-1.8,3.2],1.05,.45);break;case`fuel`:{o(3,4.6,-1.2,1.2,.5,2.9,Zg(t.seed)<.5?0xe9e9e4:0xd8b734),o(3.95,4.62,-1.1,1.1,1.7,2.6,l),o(-4.6,2.9,-1,1,.5,1,3817025);let n=new Aa(1.15,1.15,7.2,12);n.rotateZ(Math.PI/2),n.rotateY(-t.angle),e.addGeometry(n,0xdcdedc,i(-.9,0,2.05)),n.dispose(),s([-3.6,-2.4,3.6],1.05,.45);break}case`tug`:o(-3.1,3.1,-1.45,1.45,.3,1.35,Zg(t.seed)<.6?0xe2c23f:0xeeeeea),o(-3.1,-1.6,-1.2,1.2,1.35,2.25,3422267),o(-3.12,-1.62,-1.1,1.1,1.5,2.1,l),o(2.6,3.2,-1,1,.45,.9,1974306),s([-2.1,2.1],1.35,.5)}}function t_(e){return/^[KP]/.test(e)?`faa`:`icao`}var n_=8;function r_(e,t){if(e===`faa`){if(t<1200)return{tdz:[],aim:null};let e=.3048;return{tdz:[[500*e,3],[1500*e,2],[2e3*e,2],[2500*e,1],[3e3*e,1]],aim:{at:1020*e,len:150*e,w:30*e,inner:36*e}}}if(t<800)return{tdz:[],aim:null};let n=t>=2400?{at:400,len:55,w:9,inner:10}:t>=1200?{at:300,len:45,w:6,inner:9}:{at:250,len:30,w:4,inner:6},r=t>=2400?6:t>=1500?5:t>=1200?4:3,i=[3,3,2,2,1,1],a=[];for(let e=0;e<r;e++){let t=150*(e+1);t+22.5>n.at-50&&t<n.at+n.len+50||a.push([t,i[e]])}return{tdz:a,aim:n}}function i_(e){let t=[],n=(e,n,r,i)=>t.push({color:`white`,kind:e,a:n,c:r,w:i}),r=e.width,i=e.len/2,a=e.behind>=n_?e.behind:0,o=Math.min(a,Math.max(0,e.displaced)),s=a-o,c=r>=55?16:r>=44?12:r>=29?8:6,l=r-6,u=l/c;for(let e=0;e<c;e++){let t=-l/2+u*(e+.5);t+=t<0?-1.2:1.2,n(`key`,[6,t],[36,t],1.8)}if(a>0){let t=e.style===`faa`?3:1.8;n(`bar`,[-t/2,-(r/2-.5)],[-t/2,r/2-.5],t)}for(let t=90;t<i-10;t+=50)n(`centre`,[t,0],[Math.min(i-10,t+30),0],e.style===`faa`?.9:1.2);for(let e of[-1,1])n(`edge`,[-o,e*(r/2-1.2)],[i,e*(r/2-1.2)],.9);let{tdz:d,aim:f}=r_(e.style,e.len);if(f&&f.at+f.len<i)for(let e of[-1,1]){let t=e*(f.inner+f.w/2);n(`aim`,[f.at,t],[f.at+f.len,t],f.w)}let p=1.8;e.style;let m=f?f.inner:9;for(let[e,t]of d){if(e+22.5>i-100)break;for(let r of[-1,1])for(let i=0;i<t;i++){let t=r*(m+p/2+i*3.3);n(`tdz`,[e,t],[e+22.5,t],p)}}if(o>0){let e=(e,t,r,i)=>{n(`arrow`,[e,t],[e-r,t-i],.9),n(`arrow`,[e,t],[e-r,t+i],.9)};if(o>14)for(let t of[-r*.3,0,r*.3])e(-4,t,6,3);for(let t=-24;t-30>-o+2;t-=60)n(`arrow`,[t-30,0],[t,0],.9),e(t,0,6,3)}if(s>0){let e=-o,n=-a,i=r/2-1;for(let r=e-10;r>n+2;r-=30)for(let e of[-1,1]){let a=Math.min(i,r-n);t.push({color:`yellow`,kind:`chevron`,a:[r,0],c:[r-a,e*a],w:.9})}}return t}var a_=e=>e.replace(/^0+(?=\d)/,``).toUpperCase();function o_(e,t,n){let r=Rp(t),i=a_(t.id),a=0;for(let t of e)if(t.ref.split(`/`).map(a_).includes(i)){for(let e of[t.line,t.poly])if(e)for(let t=0;t+1<e.length;t+=2){let i=nd(e[t])-r.t.x,o=rd(e[t+1])-r.t.z,s=i*r.ux+o*r.uz,c=i*r.rx+o*r.rz;Math.abs(c)<=n&&s<0&&(a=Math.max(a,-s))}}return a>1e3?0:a}function s_(e){return e<15?`A`:e<24?`B`:e<36?`C`:e<52?`D`:e<65?`E`:`F`}var c_={A:15.5,B:20,C:26,D:37,E:43.5,F:51},l_={A:12,B:16.5,C:22.5,D:33.5,E:42,F:50.5};function u_(e){return e<=36?4.5:7.5}var d_=100,f_=(e,t)=>({x:nd(e.x[t]),z:rd(e.y[t])});function p_(e,t,n,r,i,a=``){let o=Math.sin(n*Math.PI/180),s=-Math.cos(n*Math.PI/180),c=u_(i),l=r-7+c,u=(8-l)/2;return{x:e+o*u,z:t+s*u,ux:o,uz:s,hu:(8+l)/2,hv:i/2+c,why:a}}function m_(e){let t=[],n=[];for(let n of e.edges){if(n.kind===2||n.kind===3)continue;let r=f_(e,n.a),i=f_(e,n.b),a=s_(n.maxSpan??80),o=n.kind===1?l_[a]:c_[a];t.push({ax:r.x,az:r.z,bx:i.x,bz:i.z,r:o,why:`taxi ${n.ref||`-`}`})}for(let r of e.stands)h_(e,r,t,n);let r={caps:t,boxes:n,cells:new Map},i=(e,t,n,i,a)=>{for(let o=Math.floor(t/d_);o<=Math.floor(i/d_);o++)for(let t=Math.floor(n/d_);t<=Math.floor(a/d_);t++){let n=`${o},${t}`,i=r.cells.get(n);i||r.cells.set(n,i=[]),i.push(e)}};return t.forEach((e,t)=>i(t,Math.min(e.ax,e.bx)-e.r,Math.min(e.az,e.bz)-e.r,Math.max(e.ax,e.bx)+e.r,Math.max(e.az,e.bz)+e.r)),n.forEach((e,n)=>{let r=Math.abs(e.ux)*e.hu+Math.abs(e.uz)*e.hv,a=Math.abs(e.uz)*e.hu+Math.abs(e.ux)*e.hv;i(t.length+n,e.x-r,e.z-a,e.x+r,e.z+a)}),r}function h_(e,t,n,r){let a=t.span??80,o=t.len??76,s=f_(e,t.node);r.push(p_(s.x,s.z,t.hdg,o,a,`stand ${t.ref}`));let c=a/2+u_(a),l=i(e,t);if(!l)return;for(let i=0;i+1<l.length;i++){let a=f_(e,l[i]),o=f_(e,l[i+1]),s=Math.hypot(o.x-a.x,o.z-a.z);s<.001||(r.push({x:(a.x+o.x)/2,z:(a.z+o.z)/2,ux:(o.x-a.x)/s,uz:(o.z-a.z)/s,hu:s/2,hv:c,why:`push ${t.ref}`}),i>0&&n.push({ax:a.x,az:a.z,bx:a.x,bz:a.z,r:c,why:`push ${t.ref}`}))}let u=f_(e,l[l.length-1]);n.push({ax:u.x,az:u.z,bx:u.x,bz:u.z,r:Math.max(c,o*.75),why:`push turn ${t.ref}`})}function g_(e,t,n,r=0){let i=e.cells.get(`${Math.floor(t/d_)},${Math.floor(n/d_)}`);if(!i)return null;let a=e.caps.length;for(let o of i)if(o<a){let i=e.caps[o],a=i.bx-i.ax,s=i.bz-i.az,c=a*a+s*s,l=c>0?Math.max(0,Math.min(1,((t-i.ax)*a+(n-i.az)*s)/c)):0;if(Math.hypot(i.ax+a*l-t,i.az+s*l-n)<i.r+r)return i.why}else{let i=e.boxes[o-a],s=(t-i.x)*i.ux+(n-i.z)*i.uz,c=-(t-i.x)*i.uz+(n-i.z)*i.ux;if(Math.abs(s)<i.hu+r&&Math.abs(c)<i.hv+r)return i.why}return null}function __(e,t,n,r=0){return g_(e,t,n,r)===null}var v_={grass:5925697,apron:8750979,taxiway:4409163,runway:3553597,white:0xe4e8eb,yellow:0xd1b14e,shoulder:4936264,taxiShoulder:5593178},y_=(e,t)=>({x:nd(e),z:rd(t)});function b_(e){let t=[];for(let n=0;n+1<e.length;n+=2)t.push(y_(e[n],e[n+1]));if(t.length>2){let e=t[0],n=t[t.length-1];Math.abs(e.x-n.x)<.01&&Math.abs(e.z-n.z)<.01&&t.pop()}return t}function x_(e){let t=0;for(let n=0;n<e.length;n++){let r=e[n],i=e[(n+1)%e.length];t+=r.x*i.z-i.x*r.z}return t/2}function S_(e,t,n=0){if(t.length<3)return;let r=t.map(e=>new W(e.x,e.z)),i;try{i=mo.triangulateShape(r,[])}catch{return}for(let[r,a,o]of i)e.tri({x:t[r].x,y:n,z:t[r].z},{x:t[a].x,y:n,z:t[a].z},{x:t[o].x,y:n,z:t[o].z},zg)}function C_(e,t,n,r=!0){for(let r=0;r+1<t.length;r++)e.band(t[r].x,t[r].z,t[r+1].x,t[r+1].z,n);if(r)for(let r of t)e.disc(r.x,r.z,n/2,n>10?10:6)}function w_(e,t,n,r,i,a){let o=Math.hypot(n.x-t.x,n.z-t.z);if(o<.001)return;let s=(n.x-t.x)/o,c=(n.z-t.z)/o;for(let n=0;n<o;n+=i+a){let a=Math.min(o,n+i);e.band(t.x+s*n,t.z+c*n,t.x+s*a,t.z+c*a,r)}}var T_=e=>e.replace(/^0+(?=\d)/,``).toUpperCase();function E_(e,t){let n=T_(t.id);for(let t of e?.runways??[])if(t.ref.split(`/`).map(T_).includes(n)&&t.w>0)return t.w*ed;return 45}function D_(e,t,n,r,i,a){let o=Rp(t);for(let t of i_({len:o.len,width:n,style:r,behind:i,displaced:a})){e.color(t.color===`yellow`?v_.yellow:v_.white);let n=o.at(t.a[0],t.a[1]),r=o.at(t.c[0],t.c[1]);e.band(n.x,n.z,r.x,r.z,t.w)}}function O_(e){let t=document.createElement(`canvas`);t.width=Math.max(1,e.length)*128,t.height=192;let n=t.getContext(`2d`);n.clearRect(0,0,t.width,t.height),n.fillStyle=`#ffffff`,n.textAlign=`center`,n.textBaseline=`middle`;let r=new Map;e.forEach((t,i)=>{let a=t.replace(/[LRC]$/,``),o=t.slice(a.length);n.font=`bold ${o?92:120}px ui-monospace, Menlo, monospace`,n.fillText(a.padStart(2,`0`),i*128+64,o?126.72:96,122),o&&(n.font=`bold 72px ui-monospace, Menlo, monospace`,n.fillText(o,i*128+64,42.24,122)),r.set(t,{u0:i/e.length,u1:(i+1)/e.length})});let i=new wa(t);return i.colorSpace=xt,i.anisotropy=8,{tex:i,cell:r}}function k_(e,t){if(!e.length)return null;let{tex:n,cell:r}=O_(e.map(e=>e.id)),i=[],a=[],o=[];for(let n of e){let e=Rp(n),s=t.get(n.id)??45,c=Math.min(36,s*.75),l=128/192*c,u=r.get(n.id),d=e.at(48,-l/2),f=e.at(48,l/2),p=e.at(48+c,l/2),m=e.at(48+c,-l/2),h=[[d,u.u0,0],[f,u.u1,0],[p,u.u1,1],[d,u.u0,0],[p,u.u1,1],[m,u.u0,1]];for(let[e,t,n]of h)i.push(e.x,0,e.z),a.push(t,n),o.push(0,1,0)}let s=new Zr;s.setAttribute(`position`,new J(new Float32Array(i),3)),s.setAttribute(`uv`,new J(new Float32Array(a),2)),s.setAttribute(`normal`,new J(new Float32Array(o),3));let c=new Mo({map:n,transparent:!0,depthWrite:!1,side:2,color:0xe4e8eb}),l=new Vi(s,c);return l.renderOrder=-8,{mesh:l,dispose(){s.dispose(),c.dispose(),n.dispose()}}}function A_(e){let t=[...new Set(e.map(e=>e.ref).filter(Boolean))];if(!t.length)return null;let n=Math.ceil(t.length/16),r=document.createElement(`canvas`);r.width=2048,r.height=n*80;let i=r.getContext(`2d`);i.textAlign=`center`,i.textBaseline=`middle`;let a=new Map;t.forEach((e,t)=>{let n=t%16*128,o=Math.floor(t/16)*80;i.fillStyle=`rgba(16,16,16,0.9)`,i.fillRect(n+4,o+6,120,68),i.fillStyle=`#e2bd3c`,i.font=`bold ${e.length>3?46:58}px ui-monospace, Menlo, monospace`,i.fillText(e,n+64,o+40+2,110),a.set(e,{u0:n/r.width,u1:(n+128)/r.width,v0:1-(o+80)/r.height,v1:1-o/r.height})});let o=[],s=[],c=[],l=6.4;for(let t of e){let e=a.get(t.ref);if(!e)continue;let n=Math.sin(t.hdg*Math.PI/180),r=-Math.cos(t.hdg*Math.PI/180),i=-r,u=n,d=(e,a)=>[t.x+n*e+i*a,t.z+r*e+u*a],f=[[d(11,-3.2),e.u0,e.v0],[d(11,l/2),e.u1,e.v0],[d(15,l/2),e.u1,e.v1],[d(15,-3.2),e.u0,e.v1]];for(let e of[0,1,2,0,2,3])o.push(f[e][0][0],0,f[e][0][1]),s.push(f[e][1],f[e][2]),c.push(0,1,0)}let u=new Zr;u.setAttribute(`position`,new J(new Float32Array(o),3)),u.setAttribute(`uv`,new J(new Float32Array(s),2)),u.setAttribute(`normal`,new J(new Float32Array(c),3));let d=new wa(r);d.colorSpace=xt,d.anisotropy=8;let f=new Mo({map:d,transparent:!0,depthWrite:!1,side:2}),p=new Vi(u,f);return p.renderOrder=-8,{mesh:p,dispose(){u.dispose(),f.dispose(),d.dispose()}}}function j_(e,t,n){let r=n*n,i=null;for(let n=0;n<e.length;n+=5){let a=e[n],o=e[n+1],s=e[n+2],c=e[n+3],l=s-a,u=c-o,d=l*l+u*u;if(d<1e-6)continue;let f=((t.x-a)*l+(t.z-o)*u)/d;f=f<0?0:f>1?1:f;let p=a+l*f-t.x,m=o+u*f-t.z,h=p*p+m*m;if(h<r){r=h;let t=Math.sqrt(d);i={ux:l/t,uz:u/t,w:e[n+4]}}}return i}function M_(){let e=document.createElement(`canvas`);e.width=128,e.height=512;let t=e.getContext(`2d`),n=4242,r=()=>(n=n*0x41c64e6d+12345&0x7fffffff,n/0x7fffffff),i=e=>64+e/26*128;for(let e of[-5,5]){let n=t.createLinearGradient(0,0,0,512);n.addColorStop(0,`rgba(0,0,0,0.05)`),n.addColorStop(.12,`rgba(0,0,0,0.42)`),n.addColorStop(.45,`rgba(0,0,0,0.22)`),n.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=n,t.filter=`blur(6px)`,t.fillRect(i(e)-3.2/26*128,0,6.4/26*128,512)}t.filter=`none`;for(let e=0;e<1400;e++){let e=[-6,-5.5,-3.9,3.9,5.5,6,0],n=Math.floor(r()*e.length),a=i(e[n]+(r()-.5)*2.4),o=r()**1.6*512*.9,s=20+r()*140;t.strokeStyle=`rgba(0,0,0,${((n===6?.07:.15)*(1-o/512)+r()*.05).toFixed(3)})`,t.lineWidth=1+r()*2.5,t.beginPath(),t.moveTo(a,o),t.lineTo(a+(r()-.5)*3,o+s),t.stroke()}let a=new wa(e);return a.anisotropy=8,a.flipY=!1,a}function N_(e,t){let n=[],r=[];for(let i of e){let e=Rp(i);if(e.len<1200)continue;let a=Math.min(13,(t.get(i.id)??45)*.32),o=[e.at(120,-a),e.at(120,a),e.at(1150,a),e.at(1150,-a)],s=[[0,0],[1,0],[1,1],[0,1]];for(let e of[0,1,2,0,2,3])n.push(o[e].x,0,o[e].z),r.push(s[e][0],s[e][1])}let i=new Zr;i.setAttribute(`position`,new J(new Float32Array(n),3)),i.setAttribute(`uv`,new J(new Float32Array(r),2));let a=M_(),o=new ki({map:a,transparent:!0,depthWrite:!1,side:2,color:789516}),s=new Vi(i,o);return s.renderOrder=-8.9,{mesh:s,dispose(){i.dispose(),o.dispose(),a.dispose()}}}function P_(){let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`),n=t.createImageData(256,256),r=1234567,i=()=>(r=r*0x41c64e6d+12345&0x7fffffff,r/0x7fffffff);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let r=Math.sin(t/256*Math.PI*4)*.035,a=.9+i()*.12+r,o=(e*256+t)*4;n.data[o]=Math.min(255,255*a),n.data[o+1]=Math.min(255,255*a),n.data[o+2]=Math.min(255,255*a),n.data[o+3]=255}t.putImageData(n,0,0);let a=new wa(e);return a.wrapS=a.wrapT=ie,a.repeat.set(220,220),a.anisotropy=8,a.colorSpace=xt,a}function F_(e,t,n){let r=e[t],i=e[(t+1)%e.length],a=i.x-r.x,o=i.z-r.z,s=Math.hypot(a,o);return s<1e-6?{nx:0,nz:0,len:0}:n?{nx:o/s,nz:-a/s,len:s}:{nx:-o/s,nz:a/s,len:s}}function I_(e,t){let n=x_(e)>0,r=e.length,i=e.map((t,r)=>F_(e,r,n));return e.map((e,n)=>{let a=i[(n-1+r)%r],o=i[n],s=a.nx+o.nx,c=a.nz+o.nz,l=Math.hypot(s,c);if(l<1e-6)return{x:e.x+o.nx*t,z:e.z+o.nz*t};s/=l,c/=l;let u=Math.min(2.5,1/Math.max(.4,s*o.nx+c*o.nz));return{x:e.x+s*t*u,z:e.z+c*t*u}})}function L_(e,t,n,r,i){let a=[];for(let e of t)a.push(e.x,-e.z);let o=Gg(a);if(o.fill<.86||Math.min(o.w,o.d)<40)return;let s=o.w>=o.d,c=s?o.w:o.d,l=s?o.d:o.w,u=o.angle+(s?0:Math.PI/2),d=Math.cos(u),f=-Math.sin(u),p=-f,m=d,h=o.x,g=-o.y,_=Math.min(9,l*.1),v=n+(r.parapet||.4),y=(e,t,n)=>({x:h+p*e+d*t,y:n,z:g+m*e+f*t}),b=e=>v+_*(1-(2*e/l)**2),x=c/2-.5,S=H_(i*5+2)<.5?0xb9c0c5:0xa8b1b8,C={x:h,y:v-20,z:g};for(let t=0;t<10;t++){let n=-l/2+l*t/10,r=-l/2+l*(t+1)/10,i=t===3||t===6;e.tag(+!!i).color(i?5927812:S,i?1:.94+.06*Math.cos(t/10*Math.PI)),e.quad(y(n,-x,b(n)),y(r,-x,b(r)),y(r,x,b(r)),y(n,x,b(n)),C,!0),e.tag(1).color(6189440);for(let t of[-x,x])e.tri(y(n,t,v),y(r,t,v),y(r,t,b(r)),{x:d*Math.sign(t),y:0,z:f*Math.sign(t)}).tri(y(n,t,v),y(r,t,b(r)),y(n,t,b(n)),{x:d*Math.sign(t),y:0,z:f*Math.sign(t)})}e.tag(0),B_(e,h,g,2.4,c*.8,Math.atan2(f,d)+Math.PI/2,v+_-.2,v+_+1.1,9410719)}function R_(e,t,n,r,i){if(t.length<3)return;let a=x_(t)>0,o=r.overhang?I_(t,r.overhang):null;for(let i=0;i<t.length;i++){let s=t[i],c=t[(i+1)%t.length],{nx:l,nz:u,len:d}=F_(t,i,a);if(d<.2)continue;let f={x:l,y:0,z:u},p=.86+.14*(l*.5-u*.5);for(let[t,i,a,o,l]of r.bands)e.tag(d<4&&a===1?0:a).color(o,p*l),e.quad({x:s.x,y:n*t,z:s.z},{x:c.x,y:n*t,z:c.z},{x:c.x,y:n*i,z:c.z},{x:s.x,y:n*i,z:s.z},f);if(r.overhang&&r.parapet>0){let a=o,d=a[i],m=a[(i+1)%t.length],h=n-.4,g=n+r.parapet;e.tag(0).color(r.parapetColor,.62),e.quad({x:s.x,y:h,z:s.z},{x:d.x,y:h,z:d.z},{x:m.x,y:h,z:m.z},{x:c.x,y:h,z:c.z},{x:0,y:-1,z:0}),e.color(r.parapetColor,p*1.02),e.quad({x:d.x,y:h,z:d.z},{x:m.x,y:h,z:m.z},{x:m.x,y:g,z:m.z},{x:d.x,y:g,z:d.z},f),e.color(r.parapetColor,1.05),e.quad({x:s.x,y:g,z:s.z},{x:c.x,y:g,z:c.z},{x:m.x,y:g,z:m.z},{x:d.x,y:g,z:d.z},zg);let _=-l*.6,v=-u*.6;e.color(r.parapetColor,.8),e.quad({x:s.x+_,y:n,z:s.z+v},{x:c.x+_,y:n,z:c.z+v},{x:c.x+_,y:g,z:c.z+v},{x:s.x+_,y:g,z:s.z+v},{x:-l,y:0,z:-u}),e.color(r.parapetColor,1.05),e.quad({x:s.x,y:g,z:s.z},{x:c.x,y:g,z:c.z},{x:c.x+_,y:g,z:c.z+v},{x:s.x+_,y:g,z:s.z+v},zg)}else if(r.parapet>0){e.tag(0).color(r.parapetColor,p);let t=n+r.parapet;e.quad({x:s.x,y:n,z:s.z},{x:c.x,y:n,z:c.z},{x:c.x,y:t,z:c.z},{x:s.x,y:t,z:s.z},f);let i=-l*.6,a=-u*.6;e.color(r.parapetColor,.8),e.quad({x:s.x+i,y:n,z:s.z+a},{x:c.x+i,y:n,z:c.z+a},{x:c.x+i,y:t,z:c.z+a},{x:s.x+i,y:t,z:s.z+a},{x:-l,y:0,z:-u}),e.color(r.parapetColor,1.05),e.quad({x:s.x,y:t,z:s.z},{x:c.x,y:t,z:c.z},{x:c.x+i,y:t,z:c.z+a},{x:s.x+i,y:t,z:s.z+a},zg)}}if(e.tag(0).color(r.roof),S_(e,t,n),r.vault&&L_(e,t,n,r,i),r.plant){let r=t.reduce((e,n)=>({x:e.x+n.x/t.length,z:e.z+n.z/t.length}),{x:0,z:0}),a=Math.min(16,4+Math.floor(Math.abs(x_(t))/4e3)),o=0,s=0;for(let e=0;e<t.length;e++){let n=t[e],r=t[(e+1)%t.length],i=Math.hypot(r.x-n.x,r.z-n.z);i>s&&(s=i,o=Math.atan2(r.z-n.z,r.x-n.x))}let c=[0xa9aeb2,9344410,0xc4c6c3,8225929,0xb7b3a8];for(let s=0;s<a;s++){let a=t[Math.floor(H_(i*13+s)*t.length)],l=.25+H_(i*7+s)*.5,u=r.x+(a.x-r.x)*l,d=r.z+(a.z-r.z)*l;if(!z_(t,u,d))continue;let f=6+H_(i+s*3)*10,p=4+H_(i+s*5)*8,m=o+(H_(i+s)>.5?Math.PI/2:0);B_(e,u,d,f,p,m,n,n+2.5+H_(i*3+s)*2,c[Math.floor(H_(i*11+s)*c.length)]);let h=2+Math.floor(H_(i*5+s)*3),g=Math.cos(m),_=Math.sin(m);for(let r=0;r<h;r++){let i=-f/2+1.2+r*2.6,a=p/2+2,o=u+i*g-a*_,s=d+i*_+a*g;z_(t,o,s)&&B_(e,o,s,2,2,m,n,n+1.3,6054502)}}}}function z_(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let o=e[i],s=e[a];o.z>n!=s.z>n&&t<(s.x-o.x)*(n-o.z)/(s.z-o.z)+o.x&&(r=!r)}return r}function B_(e,t,n,r,i,a,o,s,c,l=1){let u=Math.cos(a),d=Math.sin(a),f=(e,r)=>({x:t+e*u-r*d,z:n+e*d+r*u}),p=[f(-r/2,-i/2),f(r/2,-i/2),f(r/2,i/2),f(-r/2,i/2)],m={x:t,y:(o+s)/2,z:n};for(let t=0;t<4;t++){let n=p[t],r=p[(t+1)%4];e.color(c,l*(t%2?.9:1)),e.quad({x:n.x,y:o,z:n.z},{x:r.x,y:o,z:r.z},{x:r.x,y:s,z:r.z},{x:n.x,y:s,z:n.z},m,!0)}e.color(c,l*1.08),e.quad({x:p[0].x,y:s,z:p[0].z},{x:p[1].x,y:s,z:p[1].z},{x:p[2].x,y:s,z:p[2].z},{x:p[3].x,y:s,z:p[3].z},zg)}function V_(e,t,n,r,i,a,o,s){let c=Math.hypot(n.x-t.x,n.z-t.z)||1,l=-(n.z-t.z)/c*(r/2),u=(n.x-t.x)/c*(r/2),d=(e,t,n)=>({x:e.x+l*t,y:n,z:e.z+u*t}),f={x:(t.x+n.x)/2,y:(i+a)/2+o/2,z:(t.z+n.z)/2};for(let r of[-1,1])e.tag(1).color(s,.95),e.quad(d(t,r,i),d(n,r,a),d(n,r,a+o),d(t,r,i+o),f,!0);e.tag(0).color(s,1.05),e.quad(d(t,-1,i+o),d(n,-1,a+o),d(n,1,a+o),d(t,1,i+o),f,!0),e.color(s,.6),e.quad(d(t,-1,i),d(n,-1,a),d(n,1,a),d(t,1,i),f,!0)}function H_(e){let t=e*0x9e3779b1;return t^=t>>>15,(t>>>0)/4294967296}function U_(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);for(let e=0;e<=12;e++){let t=e/12,r=(1-Math.min(1,t*t*1))**2.4*(1-.25*t*t);n.addColorStop(t,`rgba(255,255,255,${r.toFixed(3)})`)}t.fillStyle=n,t.fillRect(0,0,64,64);let r=new wa(e);return r.colorSpace=xt,r}function W_(e){let t=new Rg,n=e.eye-9;t.tag(2),B_(t,0,7,30,18,0,0,9,0xc3c6c4),t.tag(0),B_(t,4,9,8,5,0,9,11.2,0x9ea4a8),t.addGeometry(new Aa(3.3,5,n,16),0xc6c9c8,{x:0,y:n/2,z:0});for(let e=14;e<n-6;e+=14){let r=5-1.7*e/n+.15;t.addGeometry(new Aa(r,r,.7,16),0x9aa0a3,{x:0,y:e,z:0})}t.tag(1),B_(t,0,3.9-.2,1.4,.6,0,10,n-2,5333099),t.tag(2),t.addGeometry(new Aa(6.6,6.2,3.4,10),0xb9bec1,{x:0,y:n+1.7,z:0}),t.addGeometry(new Aa(8.2,7.4,3.6,10),0xc0c5c8,{x:0,y:n+5.2,z:0}),t.tag(1),t.addGeometry(new Aa(10.4,8.6,5.2,12),2242629,{x:0,y:e.eye+.3,z:0}),t.tag(0),t.addGeometry(new Aa(8.6,8.4,.8,12),9278360,{x:0,y:e.eye-2.7,z:0}),t.addGeometry(new Aa(11.2,10.6,1.2,12),0xb4b9bd,{x:0,y:e.eye+3.5,z:0}),t.addGeometry(new Aa(4.5,5.5,1.6,10),0x9ea4a8,{x:0,y:e.eye+4.9,z:0});let r=Math.max(2,e.height-e.eye-5.7);t.addGeometry(new Aa(.25,.45,r,6),0xd0d4d8,{x:0,y:e.eye+5.7+r/2,z:0}),t.addGeometry(new bo(1.6,10,6),0xe9ecee,{x:3.2,y:e.eye+7,z:1.5});let i=Cm({faces:`attr`,fade:`none`}),a=new Vi(t.build(),i);return a.position.set(nd(e.x),0,rd(e.y)),a}function G_(e){let t=new Yn,n=1/Math.tan(24*Math.PI/180),r=n-.75,i=new Mo({color:2830647,side:2}),a=new Mo({color:1777701,side:2}),o=new Mo({color:2369581,side:2}),s=new ki({color:1521730}),c=new Mo({color:1119255,side:2}),l=new yo(r,n,32,1),u=new Aa(r,r,.66,32,1,!0),d=new ka(n+.6,32),f=new vo(.5,.26),p=new vo(.56,.32),m=e.eye-1,h=new Vi(l,i);h.rotation.x=-Math.PI/2,h.position.y=m,t.add(h);let g=new Vi(u,a);g.position.y=m-.33,t.add(g);let _=new Vi(d,o);_.rotation.x=-Math.PI/2,_.position.y=e.eye-1.65,t.add(_);for(let e=0;e<14;e++){let n=e/14*Math.PI*2+.11,i=r+.32;for(let[e,r,a]of[[p,c,.055],[f,s,.06]]){let o=new Vi(e,r);o.position.set(Math.sin(n)*i,m+a,-Math.cos(n)*i),o.rotation.set(0,-n,0,`YXZ`),o.rotateX(-1.2),t.add(o)}}return t.position.set(nd(e.x),0,rd(e.y)),t.visible=!1,{group:t,dispose(){for(let e of[l,u,d,f,p])e.dispose();for(let e of[i,a,o,s,c])e.dispose()}}}function K_(e,t){let n=[];for(let r of t){let t=Math.sin(r.hdg*Math.PI/180),i=-Math.cos(r.hdg*Math.PI/180),a={x:r.x+t*7,z:r.z+i*7},o=45,s=null;for(let n of e){let e=x_(n)>0;for(let c=0;c<n.length;c++){let l=n[c],u=n[(c+1)%n.length],d=u.x-l.x,f=u.z-l.z,p=d*d+f*f;if(p<4)continue;let m=Math.max(0,Math.min(1,((a.x-l.x)*d+(a.z-l.z)*f)/p)),h=l.x+d*m,g=l.z+f*m,_=Math.hypot(a.x-h,a.z-g),v=F_(n,c,e);_<o&&(h-r.x)*t+(g-r.z)*i>4&&v.nx*(r.x-h)+v.nz*(r.z-g)>0&&(o=_,s={q:{x:h,z:g},nx:v.nx,nz:v.nz})}}if(!s)continue;let c=i,l=-t,u={x:s.q.x+s.nx*2.5,z:s.q.z+s.nz*2.5},d={x:r.x-+t+c*4.2,z:r.z-+i+l*4.2},f=Math.hypot(d.x-u.x,d.z-u.z);f<5||(f>55&&(d={x:u.x+(d.x-u.x)/f*55,z:u.z+(d.z-u.z)/f*55},f=55),n.push({stand:r,rot:u,door:d,len:f,ux:(d.x-u.x)/f,uz:(d.z-u.z)/f,wallAngle:Math.atan2(s.nz,s.nx)}))}return n}function q_(e,t,n=48,r=90){let i=[],a=(e,n)=>t.some(t=>z_(t,e,n)),o=(t,n)=>e.some(e=>z_(e,t,n));return e.forEach((e,t)=>{let s=x_(e)>0;for(let c=0;c<e.length&&i.length<r;c++){let l=e[c],u=e[(c+1)%e.length],d=F_(e,c,s);if(d.len<n+20)continue;let f=(u.x-l.x)/d.len,p=(u.z-l.z)/d.len;for(let e=25;e<=d.len-25&&i.length<r;e+=n){let r=l.x+f*e+d.nx*15,s=l.z+p*e+d.nz*15,u=r+d.nx*40,m=s+d.nz*40;if(!a(r,s)||!a(u,m)||o(r,s)||o(u,m)||o(r+d.nx*20,s+d.nz*20)||i.some(e=>Math.hypot(e.x-r,e.z-s)<n*.8))continue;let h=Math.atan2(-d.nx,d.nz)*180/Math.PI;h<0&&(h+=360),i.push({x:r,z:s,hdg:h,seed:t*1e3+c*37+Math.round(e)})}}}),i}var J_={us:{walls:[0xd6d3cb,0xc6bfaf,0xb5b7b3,0x98a2a7,0xcbb898,0xe0ddd5],cladding:[0xd9dad6,0xb9c0c6,0xcfc6b4,0x9ea6ad,0xe4e3de],doors:[0xd8dcdc,0xb9c3c9,9346988,0xe3e1d9],roofs:[0x9a9c9a,9080204,8225413,0xa5a49f,7304311]},uk:{walls:[0xc7c6bf,9070166,9990750,0xb2b6b5,7240064,0xd6d4cc,8227462],cladding:[0xc9ced0,0xdadad3,0x9aa3aa,0xb4bcc3,8358802],doors:[0xc9cfd2,7307148,0xdad9d2,0x9aa8b2],roofs:[8817807,7765119,9803926,6844531,0x9e9f9c]},in:{walls:[0xe0d9c8,0xd3c4a4,0xb98a6f,0xcac9c1,0xa8b2b6,0xe8e2d4,0xc7b08c],cladding:[0xe2e0d8,0xcfc8b6,0xb9c1c6,0xd8cfc0,0xa9b3b9],doors:[0xd9dbd6,9413294,0xe3dfd2,0xb5bec2],roofs:[0x9d9b95,9407878,8751242,0xa6a39b,8028033]},other:{walls:[0xc9c8c1,0xb4b6b3,0xa59f94,0x9aa2a6,0xd5d2c9],cladding:[0xb4bcc3,0xdadad3,0xc2b8a5,9410462,0xc9ced0],doors:[0xd0d4d4,0x9aa8b2,0xdcdad2],roofs:[0x9a9d9f,8686480,9604742,8028808,0xa4a49f]}};function Y_(e){let t=e.toUpperCase();return t.startsWith(`K`)||t.startsWith(`C`)||t.startsWith(`P`)?J_.us:t.startsWith(`EG`)||t.startsWith(`EI`)?J_.uk:t.startsWith(`V`)?J_.in:J_.other}function X_(e,t){if(e.length<4||Math.abs(x_(e))<2500)return-1;let n=[];for(let t of e)n.push(t.x,-t.z);if(Gg(n).fill<.85)return-1;let r=x_(e)>0,i=-1,a=30;for(let n=0;n<e.length;n++){let o=F_(e,n,r);if(o.len<=a)continue;let s=e[n],c=e[(n+1)%e.length],l=(s.x+c.x)/2+o.nx*20,u=(s.z+c.z)/2+o.nz*20;t.some(e=>z_(e,l,u))&&(i=n,a=o.len)}return i}function Z_(e,t=.42){let n=[],r=[],i=(e,t,i)=>{n.push(e,0,t),r.push(0,0,0,i)};for(let{pts:n,h:r}of e){if(n.length<3)continue;let e=x_(n)>0,a=Math.min(11,Math.max(3,r*.45)),o=t*Math.min(1,.55+r/40),s=n.map((t,r)=>F_(n,r,e));for(let e=0;e<n.length;e++){let t=n[e],r=n[(e+1)%n.length],{nx:c,nz:l,len:u}=s[e];if(u<.5)continue;i(t.x,t.z,o),i(r.x,r.z,o),i(r.x+c*a,r.z+l*a,0),i(t.x,t.z,o),i(r.x+c*a,r.z+l*a,0),i(t.x+c*a,t.z+l*a,0);let d=s[(e+1)%n.length];d.len>=.5&&c*d.nz-l*d.nx!==0&&(i(r.x,r.z,o),i(r.x+c*a,r.z+l*a,0),i(r.x+d.nx*a,r.z+d.nz*a,0))}}return{pos:n,col:r}}function Q_(e){let t=1/0,n=1/0,r=-1/0,i=-1/0;for(let a of e)t=Math.min(t,a.x),n=Math.min(n,a.z),r=Math.max(r,a.x),i=Math.max(i,a.z);return{pts:e,x0:t,z0:n,x1:r,z1:i}}function $_(e,t,n,r=0){return e.some(e=>t>=e.x0-r&&t<=e.x1+r&&n>=e.z0-r&&n<=e.z1+r&&(z_(e.pts,t,n)||r>0&&e1(e.pts,t,n)<r))}function e1(e,t,n){let r=1/0;for(let i=0;i<e.length;i++){let a=e[i],o=e[(i+1)%e.length],s=o.x-a.x,c=o.z-a.z,l=s*s+c*c||1,u=Math.max(0,Math.min(1,((t-a.x)*s+(n-a.z)*c)/l));r=Math.min(r,Math.hypot(a.x+s*u-t,a.z+c*u-n))}return r}var t1=1.05;function n1(e,t,n,r,i=[],a){let o=[],s=(e,t)=>i.some(({a:n,b:r})=>{let i=r.x-n.x,a=r.z-n.z,o=i*i+a*a||1,s=Math.max(0,Math.min(1,((e-n.x)*i+(t-n.z)*a)/o));return Math.hypot(n.x+i*s-e,n.z+a*s-t)<9}),c=(n,i)=>o.some(e=>Math.hypot(e.x-n,e.z-i)<70)||$_(t,n,i,3)||s(n,i)||!e.some(e=>z_(e,n,i)||e1(e,n,i)<12)?!1:!r||__(r,n,i,1);n.forEach((e,t)=>{let n=Math.sin(e.hdg*Math.PI/180),r=-Math.cos(e.hdg*Math.PI/180),i=(a?.[t]??60)/2;for(let[t,a]of[[16,-i],[16,i],[18,0]]){let i=e.x+n*t-r*a,s=e.z+r*t+n*a;c(i,s)&&o.push({x:i,z:s})}});for(let t of e){if(Math.abs(x_(t))<12e3)continue;let e=0,n=0;for(let r of t)e+=r.x/t.length,n+=r.z/t.length;let r=60;for(let i=0;i<t.length;i++){let a=t[i],s=t[(i+1)%t.length],l=Math.hypot(s.x-a.x,s.z-a.z);for(;r<l;r+=170){let t=r/l,i=a.x+(s.x-a.x)*t,u=a.z+(s.z-a.z)*t,d=Math.hypot(e-i,n-u)||1;i+=(e-i)/d*6,u+=(n-u)/d*6,c(i,u)&&o.push({x:i,z:u})}r-=l}}return o.slice(0,220)}function r1(e,t,n,r){let i=null;if(!n){let e=r;i=(t,n)=>{for(let r=0;r<e.length;r+=5){let i=e[r],a=e[r+1],o=e[r+2]-i,s=e[r+3]-a,c=o*o+s*s||1,l=Math.max(0,Math.min(1,((t-i)*o+(n-a)*s)/c));if(Math.hypot(i+o*l-t,a+s*l-n)<e[r+4]/2+8)return!0}return!1}}return(r,a)=>e.some(e=>z_(e,r,a))&&!$_(t,r,a)&&(n?__(n,r,a):!i(r,a))}function i1(e,t,n,r,i){let a=new Yn,o=[],s=[],c=P_(),l=new Mo({color:i?.grass??v_.grass,map:c,depthTest:!1,depthWrite:!1});fg(l,`grass`);let u=new vo(6e4,6e4);u.rotateX(-Math.PI/2);let d=new Vi(u,l);d.renderOrder=-10,d.receiveShadow=!0,d.frustumCulled=!1,a.add(d),o.push(c,l,u);let f=new Rg().color(v_.apron);for(let e of t?.aprons??[])S_(f,b_(e));let p=new Mo({vertexColors:!0,depthTest:!1,depthWrite:!1,side:2});fg(p,`paved`,{slabs:!0});let m=f.build(),h=new Vi(m,p);h.renderOrder=-9.5,h.receiveShadow=!0,a.add(h),o.push(p,m);let g=new Rg,_=[];{let e=(t?.aprons??[]).map(b_).filter(e=>e.length>=3),n=(t,n)=>e.some(e=>z_(e,t,n));g.color(v_.taxiShoulder);for(let e of t?.taxiways??[]){let t=Math.max(10,e.w*ed);if(t<20)continue;let r=b_(e.line);for(let e=0;e+1<r.length;e++){let i=r[e],a=r[e+1];n((i.x+a.x)/2,(i.z+a.z)/2)||(g.band(i.x,i.z,a.x,a.z,t+14),n(a.x,a.z)||g.disc(a.x,a.z,t/2+7,10))}}}g.color(v_.taxiway);for(let e of t?.taxiways??[]){let t=b_(e.line),n=Math.max(10,e.w*ed);C_(g,t,n);for(let e=0;e+1<t.length;e++)_.push(t[e].x,t[e].z,t[e+1].x,t[e+1].z,n)}let y=new Float64Array(_),b=new Map;for(let n of e.runways)b.set(n.id,E_(t,n));g.color(v_.shoulder);let x=new Set;if(t?.runways.length){for(let e of t.runways)e.line&&C_(g,b_(e.line),e.w*ed+15,!1);g.color(v_.runway);for(let e of t.runways)e.poly?S_(g,b_(e.poly)):e.line&&C_(g,b_(e.line),e.w*ed,!1)}else{g.color(v_.runway);for(let t of e.runways){let e=[t.id,t.opposite].sort().join(`/`);if(x.has(e))continue;x.add(e);let n=Rp(t),r=n.at(-60,0),i=n.at(n.len+60,0);g.band(r.x,r.z,i.x,i.z,b.get(t.id)??45)}}{let n=t_(e.icao),r=v[e.icao]??{};for(let i of e.runways){let e=b.get(i.id)??45;D_(g,i,e,n,o_(t?.runways??[],i,e),r[T_(i.id).padStart(2,`0`)]?.before??r[i.id]?.before??0)}}g.color(v_.yellow);for(let e of t?.taxiways??[])C_(g,b_(e.line),1.2,!1);if(n){for(let e of n.edges){if(e.kind!==3&&e.kind!==1)continue;let t=y_(n.x[e.a],n.y[e.a]),r=y_(n.x[e.b],n.y[e.b]);g.band(t.x,t.z,r.x,r.z,1)}for(let e of n.stands){let t=y_(n.x[e.node],n.y[e.node]),r=Math.sin(e.hdg*Math.PI/180),i=-Math.cos(e.hdg*Math.PI/180);g.band(t.x-i*3.5+r*2,t.z+r*3.5+i*2,t.x+i*3.5+r*2,t.z-r*3.5+i*2,.9)}}for(let e of t?.holds??[]){let t=null,n=null;if(e.at)t=y_(e.at[0],e.at[1]);else if(e.line&&e.line.length>=4){let r=y_(e.line[0],e.line[1]),i=y_(e.line[e.line.length-2],e.line[e.line.length-1]);t={x:(r.x+i.x)/2,z:(r.z+i.z)/2};let a=Math.hypot(i.x-r.x,i.z-r.z)||1;n={ux:-(i.z-r.z)/a,uz:(i.x-r.x)/a,w:a}}if(!t||(n??=j_(y,t,60),!n))continue;let r=Math.min(60,Math.max(18,n.w)),i=-n.uz,a=n.ux;for(let e=0;e<4;e++){let o=(e-1.5)*1.4,s=t.x+n.ux*o,c=t.z+n.uz*o,l={x:s-i*r*.5,z:c-a*r*.5},u={x:s+i*r*.5,z:c+a*r*.5};e<2?g.band(l.x,l.z,u.x,u.z,.6):w_(g,l,u,.6,2.5,2)}s.push({x:t.x,z:t.z,ux:n.ux,uz:n.uz,w:r})}let S=new Mo({vertexColors:!0,depthTest:!1,depthWrite:!1,side:2});fg(S,`paved`);let C=g.build(),w=new Vi(C,S);w.renderOrder=-9,w.receiveShadow=!0,a.add(w),o.push(S,C);let T=N_(e.runways,b);a.add(T.mesh),o.push(T);{let e=n?n.stands.map(e=>({...y_(n.x[e.node],n.y[e.node]),hdg:e.hdg,seed:e.node})):q_((t?.terminals??[]).map(b_).filter(e=>e.length>=3),(t?.aprons??[]).map(b_).filter(e=>e.length>=3)),r=Yg({taxiways:(t?.taxiways??[]).map(e=>({pts:b_(e.line),w:Math.max(10,e.w*ed)})),runways:(t?.runways??[]).filter(e=>e.line).map(e=>({pts:b_(e.line),w:e.w*ed})),stands:e});a.add(r),o.push(r.geometry,r.material)}{let e=ug([...(t?.taxiways??[]).map(e=>({pts:b_(e.line),w:Math.max(10,e.w*ed)})),...(t?.runways??[]).filter(e=>e.line).map(e=>({pts:b_(e.line),w:e.w*ed+15}))],[...(t?.aprons??[]).map(b_),...(t?.runways??[]).filter(e=>e.poly).map(e=>b_(e.poly))]);e&&(cg(e.tex,e.x0,e.z0,e.w,e.d),o.push({dispose:()=>lg(e.tex)}))}let E=k_(e.runways,b);if(E&&(a.add(E.mesh),o.push(E)),n?.stands.length){let e=A_(n.stands.map(e=>({...y_(n.x[e.node],n.y[e.node]),hdg:e.hdg,ref:e.ref})));e&&(a.add(e.mesh),o.push(e))}let D=new Rg,O=nd(r.x),k=rd(r.y),A=e=>e.reduce((t,n)=>({x:t.x+n.x/e.length,z:t.z+n.z/e.length}),{x:0,z:0}),j=e=>{if(z_(e,O,k))return Math.abs(x_(e))<4e3;if(Math.abs(x_(e))>2500)return!1;let t=A(e);return Math.hypot(t.x-O,t.z-k)<45},M=[],N=[],P=new Set;for(let e of t?.terminals??[]){let t=b_(e);if(t.length<3)continue;let n=A(t),r=`${Math.round(n.x/8)},${Math.round(n.z/8)},${Math.round(Math.abs(x_(t))/400)}`;P.has(r)||(P.add(r),N.push(t))}let ee=Y_(e.icao),F=(e,t)=>e[Math.floor(H_(t)*e.length)],I=(t?.aprons??[]).map(b_).filter(e=>e.length>=3);N.forEach((e,t)=>{let n=Math.abs(x_(e)),r=[];for(let t of e)r.push(t.x,-t.z);let i=Gg(r),a=Math.max(i.w,i.d)/Math.max(1,Math.min(i.w,i.d)),o=(a>3.2||n<6e3?11:n>6e4?21:n>25e3?18:15)+H_(t*31+5)*4,s=F([4940404,4153187,6185568,3428460,5399658],t*23+4),c=F(ee.cladding,t*29+7),l=a>3.2,u={wall:c,roof:F(ee.roofs,t*17+1),bands:l?[[0,.1,0,c,.72],[.1,.9,1,s,1],[.9,1,0,c,1.04]]:[[0,.12,0,c,.7],[.12,.88,1,s,1],[.88,1,0,c,1]],parapet:1.3,parapetColor:c,plant:n>8e3,vault:n>2e4&&a<3.2,overhang:l?1.8:3.2};R_(D,e,o,u,t),M.push({pts:e,h:o})}),(t?.buildings??[]).forEach((e,t)=>{let n=b_(e);if(n.length<3||j(n))return;let r=Math.abs(x_(n)),i=r>5e3,a=i?X_(n,I):-1,o=a>=0,s=i?9+Math.min(14,Math.sqrt(r)/9)+H_(t+999)*3:5+Math.min(12,Math.sqrt(r)/6)+H_(t+999)*4;o&&(s=Math.max(s,16+Math.min(14,Math.sqrt(r)/10)+H_(t+31)*3));let c=F(ee.walls,t+7),l=F(ee.roofs,t*13+3),u=i?{wall:c,roof:l,bands:[[0,.06,0,c,.72],[.06,.82,4,c,1],[.82,.93,1,5662063,1],[.93,1,4,c,1.03]],parapet:0,parapetColor:c,plant:!1,vault:o&&H_(t*3+11)<.55}:{wall:c,roof:l,bands:[[0,.15,0,c,.8],[.15,1,2,c,1]],parapet:.8,parapetColor:c,plant:r>1500};if(R_(D,n,s,u,t+500),o){let e=x_(n)>0,r=n[a],i=n[(a+1)%n.length],o=F_(n,a,e),l=(i.x-r.x)/o.len,u=(i.z-r.z)/o.len,d=Math.min(s-3,Math.max(12,s*.8)),f={x:r.x+l*3+o.nx*.35,z:r.z+u*3+o.nz*.35},p={x:i.x-l*3+o.nx*.35,z:i.z-u*3+o.nz*.35};D.tag(3+d/1e3).color(F(ee.doors,t*7+1)),D.quad({x:f.x,y:0,z:f.z},{x:p.x,y:0,z:p.z},{x:p.x,y:d,z:p.z},{x:f.x,y:d,z:f.z},{x:o.nx,y:0,z:o.nz}),D.tag(0),B_(D,(f.x+p.x)/2+o.nx*.5,(f.z+p.z)/2+o.nz*.5,Math.hypot(p.x-f.x,p.z-f.z)+1.6,1.4,Math.atan2(u,l),d,d+1.6,c,.85);for(let e of[f,p])B_(D,e.x+o.nx*.5,e.z+o.nz*.5,1.4,1.4,Math.atan2(u,l),0,d,c,.8)}M.push({pts:n,h:s})});let te=(t?.aprons??[]).map(b_).filter(e=>e.length>=3),ne=n?[]:q_(N,te);{let e=n?n.stands.map(e=>({...y_(n.x[e.node],n.y[e.node]),hdg:e.hdg,seed:e.node})):ne;for(let t of K_(N,e)){let{rot:e,door:n,len:r,ux:i,uz:a,wallAngle:o}=t;{let t=e.x-Math.cos(o)*2.5,n=e.z-Math.sin(o)*2.5;D.tag(0),B_(D,t+Math.cos(o)*.25,n+Math.sin(o)*.25,.6,5.2,o,2.6,7.6,1448220)}D.tag(0),D.addGeometry(new Aa(.6,.7,4.4,8),7107448,{x:e.x,y:2.2,z:e.z}),D.addGeometry(new Aa(2.6,2.6,3.4,10),0x9aa3aa,{x:e.x,y:5.9,z:e.z}),D.addGeometry(new Aa(2.8,2.8,.4,10),8226445,{x:e.x,y:7.8,z:e.z});let s=Math.atan2(a,i),c={x:e.x+i*r*.55,z:e.z+a*r*.55};V_(D,{x:e.x+i*2.2,z:e.z+a*2.2},{x:c.x+i*2,z:c.z+a*2},2.6,4.6,4.05,2.7,0xc9ced2),V_(D,c,n,3.1,3.9,3.45,3.1,0xd3d7da),B_(D,n.x-i*1.5,n.z-a*1.5,3.8,4,s,3.2,6.8,0xb9bfc4),B_(D,n.x+i*.6,n.z+a*.6,1.2,3.4,s,3.4,6.5,4278350);let l={x:e.x+i*r*.72,z:e.z+a*r*.72};B_(D,l.x,l.z,.8,.8,s,.9,3.9,6186347),B_(D,l.x-a*1.1,l.z+i*1.1,.7,.7,s,.9,3.9,6186347),B_(D,l.x-a*.55,l.z+i*.55,2.2,3.4,s,.35,1.05,3422268);for(let e of[-1,1])B_(D,l.x-a*(.55+e*1.5),l.z+i*(.55+e*1.5),1.1,.5,s,0,1,1908771)}}for(let e of s){let t=-e.uz,n=e.ux,r=Math.atan2(n,t);for(let i of[-1,1]){let a=e.w/2+15,o=e.x+t*a*i,s=e.z+n*a*i;D.tag(0),B_(D,o-t*.7,s-n*.7,2.6,.3,r,.3,t1,0xb02a22),B_(D,o+t*1.35,s+n*1.35,1.4,.3,r,.3,t1,1908255),B_(D,o+t*1.35,s+n*1.35,.9,.34,r,.42,.9,0xe2bd3c);for(let e of[-1.6,1.6])B_(D,o+t*e,s+n*e,.16,.16,r,0,.3,9080723)}}let re=n?m_(n):null,ie=[...N,...(t?.buildings??[]).map(b_).filter(e=>e.length>=3)].map(Q_),ae=n?n.stands.map(e=>({...y_(n.x[e.node],n.y[e.node]),hdg:e.hdg,seed:e.node})):ne;for(let e of Qg(ae,r1(te,ie,re,_)))e_(D,e);let oe=n1(te,ie,ae,re,K_(N,ae).map(e=>({a:e.rot,b:e.door})),n?n.stands.map(e=>e.span??60):void 0);for(let e of oe)D.tag(0).addGeometry(new Aa(.3,.55,30,6),0x9aa0a5,{x:e.x,y:15,z:e.z}),B_(D,e.x,e.z,5,1.2,H_(Math.round(e.x))*Math.PI,29.6,30.9,7304828);let L=Cm({faces:`attr`,fade:`none`}),se=D.build(),ce=new Vi(se,L);ce.castShadow=!0,ce.receiveShadow=!0,a.add(ce),o.push(L,se);{let{pos:e,col:t}=Z_(M),n=new Zr;n.setAttribute(`position`,new J(new Float32Array(e),3)),n.setAttribute(`color`,new J(new Float32Array(t),4));let r=new ki({vertexColors:!0,transparent:!0,depthWrite:!1,side:2}),i=new Vi(n,r);i.renderOrder=-8.8,i.frustumCulled=!1,a.add(i),o.push(n,r)}let R=[],le=[],ue=[],de=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]],fe=(e,t,n,r,i,a)=>{let o=Math.cos(i),s=Math.sin(i);for(let[i,c]of de)R.push(e+i*n*o-c*r*s,0,t+i*n*s+c*r*o),le.push((i+1)/2,(c+1)/2),ue.push(a,a*.97,a*.9)};for(let e of oe)fe(e.x,e.z,80,80,0,.28);let pe=n?n.stands.map(e=>({...y_(n.x[e.node],n.y[e.node]),hdg:e.hdg})):ne;for(let e of pe){let t=Math.sin(e.hdg*Math.PI/180),n=-Math.cos(e.hdg*Math.PI/180);fe(e.x-t*18,e.z-n*18,30,42,Math.atan2(n,t)-Math.PI/2,1.25)}let me=new Zr;me.setAttribute(`position`,new J(new Float32Array(R),3)),me.setAttribute(`uv`,new J(new Float32Array(le),2)),me.setAttribute(`color`,new J(new Float32Array(ue),3));let he=U_(),ge=new ki({map:he,color:0xffd9a8,vertexColors:!0,transparent:!0,opacity:0,blending:2,depthWrite:!1,side:2}),_e=new Vi(me,ge);_e.renderOrder=-8.6,_e.frustumCulled=!1,a.add(_e),o.push(me,ge,he);let ve=W_(r);ve.castShadow=!0,ve.receiveShadow=!0,a.add(ve),o.push(ve.geometry,ve.material);let ye=G_(r);a.add(ye.group),o.push(ye);let be=Hp({runways:e.runways,widths:b,us:e.icao.toUpperCase().startsWith(`K`),taxiSegs:y,holds:s,stands:n?n.stands.map(e=>y_(n.x[e.node],n.y[e.node])):[],masts:oe.map(e=>({...e,h:30}))});be.lights.push({x:nd(r.x),y:r.height+.5,z:rd(r.y),kind:`obstruction`,color:0xff2a1a});let xe=new am(be);return a.add(xe.points),{group:a,grass:d,decor:ne,lights:xe,tower:ve,cab:ye.group,poolMaterial:ge,field:be,apronMaterial:p,dispose(){for(let e of o)e.dispose();xe.dispose()}}}var a1=[1400,4300,9500];function o1(e,t,n,r){let i=t-e.x,a=n-e.z,o=Math.max(0,Math.hypot(i,a)-r*1.2),s=Math.hypot(o,e.y*.5);if(e.fov>=40)return s;let c=Math.atan2(i,-a)*180/Math.PI,l=Math.abs(((c-e.yaw)%360+540)%360-180),u=Math.atan(Math.tan(e.fov*Math.PI/360)*e.aspect)*360/Math.PI,d=Math.atan2(r,Math.max(1,Math.hypot(i,a)))*180/Math.PI;return l-=d,l>u/2+4?s:s*Math.max(.1,e.fov/45)}function s1(e,t){let n=t;for(;n>0&&e<a1[n-1]*.88;)n--;if(n!==t)return n;for(;n<3&&e>a1[n]*1.12;)n++;return n}var c1=1e3,l1={[$.open]:7109196,[$.water]:3428447,[$.residential]:8817276,[$.industrial]:8751500,[$.forest]:3822898,[$.park]:6125635,[$.farmland]:9079896,[$.airport]:v_.grass,[$.wetland]:4940112,[$.sand]:0xc2b48a,[$.parking]:7303797,[$.commercial]:9210501},u1=[[0xd9cdb5,0xc4a58a,0xb98f73,0xe3ded2,0xcbb9a0],[0xd6d3cb,0xc9c4b8,0xb9b8b3,0xe0dcd2],[0xa9b0b6,0x9ea6ad,0xb8bcbf,9411235],[0xc9cdd0,0xb7bec4,0xd8d6d0],[0xcdbf9f,0xc8b8a0,0xd4cab4],[0xc2bdb1,0xb0aea8,0xd0cbc0],[0xa3a29d,0x9a9890]],d1=e=>{let t=Math.imul(e^0x9e3779b9,0x85ebca6b);return t^=t>>>13,t=Math.imul(t,0xc2b2ae35),t^=t>>>16,(t>>>0)/4294967296},f1=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,p1=4,m1=class{m=[];c=[];add(e,t,n,r,i,a,o,s=1){let c=Math.cos(n),l=Math.sin(n);this.m.push(c*r,0,-l*r,0,0,a,0,0,l*i,0,c*i,0,e,0,-t,1),this.c.push(f1((o>>16&255)/255)*s,f1((o>>8&255)/255)*s,f1((o&255)/255)*s)}done(){return{m:new Float32Array(this.m),c:new Float32Array(this.c),n:this.c.length/3}}};function h1(){let e=new Rg,t=(e,t,n)=>({x:e,y:t,z:n});for(let[n,r,i,a,o]of[[-.5,-.5,.5,-.5,.92],[.5,-.5,.5,.5,1],[.5,.5,-.5,.5,.86],[-.5,.5,-.5,-.5,.95]]){let s={x:(a-r)*-1,y:0,z:i-n},c={x:(n+i)/2,y:0,z:(r+a)/2},l=c.x*s.x+c.z*s.z<0?{x:-s.x,y:0,z:-s.z}:s;e.color(0xffffff,o*.72),e.tri(t(n,0,r),t(i,0,a),t(i,.35,a),l),e.tri(t(n,0,r),t(i,.35,a),t(n,.35,r),l),e.color(0xffffff,o),e.tri(t(n,.35,r),t(i,.35,a),t(i,1,a),l),e.tri(t(n,.35,r),t(i,1,a),t(n,1,r),l)}return e.color(0xffffff,.8),e.quad(t(-.5,1,-.5),t(.5,1,-.5),t(.5,1,.5),t(-.5,1,.5),zg),e.build()}function g1(){let e=new Rg,t=(e,t,n)=>({x:e,y:t,z:n}),n=.62;for(let[r,i,a,o,s]of[[-.5,-.5,.5,-.5,.92],[.5,-.5,.5,.5,1],[.5,.5,-.5,.5,.86],[-.5,.5,-.5,-.5,.95]]){let c={x:(r+a)/2,y:0,z:(i+o)/2};e.color(0xffffff,s),e.quad(t(r,0,i),t(a,0,o),t(a,n,o),t(r,n,i),c)}e.color(0xffffff,.9);for(let r of[-.5,.5])e.tri(t(r,n,-.5),t(r,n,.5),t(r,1,0),{x:r,y:0,z:0});return e.color(0x9a5a48,.95),e.quad(t(-.52,.6,-.56),t(.52,.6,-.56),t(.52,1,0),t(-.52,1,0),{x:0,y:1,z:-1}),e.color(0x9a5a48,.8),e.quad(t(-.52,.6,.56),t(.52,.6,.56),t(.52,1,0),t(-.52,1,0),{x:0,y:1,z:1}),e.build()}function _1(){let e=new Rg;e.addGeometry(new Aa(.035,.05,.35,4,1,!0),7035461,{x:0,y:.175,z:0});let t=new _o(.34,0);t.scale(1,1.15,1);let n=t.getAttribute(`position`);for(let e=0;e<n.count;e++){let t=.86+.28*(Math.sin(n.getX(e)*91.7+n.getY(e)*47.3+n.getZ(e)*13.1)*43758.5453%1+1)%1;n.setXYZ(e,n.getX(e)*t,n.getY(e)*t,n.getZ(e)*t)}return t.computeVertexNormals(),e.addGeometry(t,0xffffff,{x:0,y:.62,z:0}),t.dispose(),e.build()}var v1=`
uniform vec3 uSkyZ;
uniform vec3 uSkyH;
uniform vec3 uSunDir;
uniform vec3 uSunCol;
uniform float uSunOn;
uniform float uTime;
vec2 swell(vec2 p, vec2 dir, float k, float speed, float amp, float px) {
  float a = amp * clamp(1.5 - px * k * 1.2, 0.0, 1.0);
  return dir * (a * k * cos(dot(p, dir) * k + uTime * speed));
}
vec3 waterShade(vec3 base, vec3 w, float water) {
  vec2 p = w.xz;
  float px = length(fwidth(p));
  // (Five trains from different ways at unrelated wavelengths, so no single set of stripes shows.)
  vec2 g = swell(p, vec2(0.80, 0.60), 0.052, 0.9, 0.55, px);
  g += swell(p, vec2(-0.28, 0.96), 0.083, 1.2, 0.45, px);
  g += swell(p, vec2(0.97, -0.24), 0.17, 1.7, 0.3, px);
  g += swell(p, vec2(-0.71, -0.70), 0.31, 2.4, 0.16, px);
  g += swell(p, vec2(0.12, -0.99), 0.67, 3.3, 0.07, px);
  vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
  vec3 v = normalize(cameraPosition - w);
  float fres = 0.03 + 0.97 * pow(1.0 - max(dot(n, v), 0.0), 5.0);
  vec3 r = reflect(-v, n);
  // The sky's gradient, steepened so the swells' slopes show as bands of lighter and darker reflection.
  vec3 sky = mix(uSkyH, uSkyZ, clamp(r.y * 4.0, 0.0, 1.0));
  float rd = max(dot(r, uSunDir), 0.0);
  float spec = (pow(rd, 400.0) * 2.2 + pow(rd, 40.0) * 0.18) * uSunOn;
  vec3 body = base * 0.72;
  vec3 col = mix(body, sky * 0.9, clamp(fres, 0.0, 0.72)) + uSunCol * spec;
  return mix(base, col, water);
}
`,y1=class{data;climate;group=new Yn;lights=new Xp;ground;tiles=[];blockMat=Cm({faces:`windows`,fade:`instanced`});blockGeo=h1();houseGeo=g1();treeGeo=_1();treeMat=Cm({faces:`none`,fade:`instanced`});water={uSkyZ:{value:new q},uSkyH:{value:new q},uSunDir:{value:new G(0,1,0)},uSunCol:{value:new q},uSunOn:{value:1}};groups=[];disposables=[];queue=[];urban;counts={blocks:0,houses:0,trees:0,meshes:0,tiers:[0,0,0,0]};treeK;constructor(e,t,n=1,r){if(this.data=e,this.climate=r,this.treeK=n,t){let n=(e,n)=>Math.hypot(e-t.x,-n-t.z)>40;e.boxes=e.boxes.filter(e=>n(e.x,e.y)),e.polys=e.polys.filter(e=>n(e.pts[0],e.pts[1]))}this.ground=this.buildGround();{let t=0;for(let n of e.land)(n===$.residential||n===$.industrial||n===$.commercial||n===$.parking)&&t++;this.urban=Math.min(1,t/Math.max(1,e.land.length)*2.5)}this.group.add(this.ground),this.group.add(this.buildRoads()),b1(e);let i=Math.ceil(2*e.extent/c1),a=(t,n)=>{let r=Math.floor((t+e.extent)/c1),a=Math.floor((n+e.extent)/c1);return r>=0&&a>=0&&r<i&&a<i?a*i+r:-1};for(let t=0;t<i;t++)for(let n=0;n<i;n++){let r=-e.extent+(n+.5)*c1,a=-e.extent+(t+.5)*c1;this.tiles.push({i:t*i+n,group:Math.floor(t/p1)*Math.ceil(i/p1)+Math.floor(n/p1),cx:r,cz:-a,boxes:[],polys:[],tier:3,from:3,t0:-1e9})}e.boxes.forEach((e,t)=>{let n=a(e.x,e.y);n>=0&&this.tiles[n].boxes.push(t)}),e.polys.forEach((e,t)=>{let n=0,r=0,i=e.pts.length/2;for(let t=0;t<i;t++)n+=e.pts[t*2]/i,r+=e.pts[t*2+1]/i;let o=a(n,r);o>=0&&this.tiles[o].polys.push(t)});let o=e,s=2*o.extent/o.n;for(let e=0;e<o.n;e+=2)for(let t=0;t<o.n;t+=2){let n=o.land[e*o.n+t];if(n===$.forest||n===$.park||n===$.residential||n===$.wetland){let n=a(-o.extent+(t+.5)*s,-o.extent+(e+.5)*s);n>=0&&this.green.add(n)}}let c=Math.ceil(i/p1),l=Array(c*c).fill(0),u={[$.forest]:1.4,[$.park]:.35,[$.residential]:.16,[$.farmland]:.03,[$.open]:.05,[$.wetland]:.25,[$.commercial]:.04,[$.industrial]:.03};for(let e=0;e<o.n;e++)for(let t=0;t<o.n;t++){let n=a(-o.extent+(t+.5)*s,-o.extent+(e+.5)*s);n>=0&&(l[this.tiles[n].group]+=(u[o.land[e*o.n+t]]??0)+.02)}for(let e=0;e<c*c;e++){let t=this.tiles.filter(t=>t.group===e),n=t.reduce((e,t)=>e+t.boxes.length,0),r=t.reduce((e,t)=>e+t.polys.length,0),i=new Ur(new G(t.reduce((e,t)=>e+t.cx,0)/t.length,40,t.reduce((e,t)=>e+t.cz,0)/t.length),p1*c1/Math.SQRT2+150),a=(e,t,n)=>{let r=this.instanced(e,t,Math.max(1,Math.ceil(n)));return r.boundingSphere=i,r.frustumCulled=!0,r};this.groups.push({tiles:t,flat:a(this.blockGeo,this.blockMat,2*(n+r)+t.length*64),houses:a(this.houseGeo,this.blockMat,n),trees:a(this.treeGeo,this.treeMat,l[e]*1.45+64),dirty:!0,fadeUntil:0})}for(let t of e.roads){if(t.cls===Vg.rail)continue;let e=t.cls===Vg.minor?70:45,n=Hg[t.cls]/2+1,r=0;for(let i=0;i+3<t.pts.length;i+=2){let a=t.pts[i],o=t.pts[i+1],s=t.pts[i+2],c=t.pts[i+3],l=Math.hypot(s-a,c-o);if(l<.001)continue;let u=-(c-o)/l,d=(s-a)/l,f=r;for(;f<l;f+=e){let r=f/l,i=t.cls<=Vg.primary?1:Math.round(f/e)%2*2-1;this.lights.add(a+(s-a)*r+u*n*i,9,-(o+(c-o)*r+d*n*i),0xffb460,1.8),t.cls<=Vg.primary&&this.lights.add(a+(s-a)*r-u*n,9,-(o+(c-o)*r-d*n),0xffb460,1.8)}r=f-l}}this.lights.finish(),this.group.add(this.lights.points),this.buildPerimeter(),this.disposables.push(this.blockMat,this.blockGeo,this.houseGeo,this.treeGeo,this.treeMat,this.lights)}buildPerimeter(){let e=this.data,t=2*e.extent/e.n,n=(t,n)=>t<0||n<0||t>=e.n||n>=e.n?-1:e.land[t*e.n+n],r=e=>e===$.open||e===$.farmland||e===$.park||e===$.forest||e===$.wetland||e===$.residential,i=new m1,a=Math.round(9e3*this.treeK);for(let o=1;o<e.n-1&&i.c.length/3<a;o++)for(let a=1;a<e.n-1;a++){if(!r(n(o,a)))continue;let s=9;for(let e=-2;e<=2;e++)for(let t=-2;t<=2;t++)n(o+e,a+t)===$.airport&&(s=Math.min(s,Math.max(Math.abs(e),Math.abs(t))));if(s>2)continue;let c=d1(Math.floor(o/4)*7919+Math.floor(a/4)*104729+17);if(c<.3)continue;let l=o*e.n+a+31,u=Math.round((c-.3)*9*this.treeK*(s===1?1:.6));for(let n=0;n<u;n++){let r=-e.extent+(a+d1(l*7+n*13))*t,c=-e.extent+(o+d1(l*11+n*17))*t,u=s===1&&d1(l*3+n)<.45,d=u?2+d1(l+n*5)*2.2:8+d1(l+n*31)*9,f=u?d*(1.4+d1(l+n)*.8):d*.65,p=.72+d1(l*5+n)*.36;i.add(r,c,d1(l+n)*6,f,f,d,u?5664831:d1(l*9+n)<.3?4020790:4942654,p)}}let o=i.done();if(!o.n)return;let s=this.instanced(this.treeGeo,this.treeMat,o.n);s.instanceMatrix.array.set(o.m),s.instanceColor.array.set(o.c),s.count=o.n,s.instanceMatrix.needsUpdate=!0,s.instanceColor.needsUpdate=!0,this.perimeterTrees=o.n}perimeterTrees=0;instanced(e,t,n){let r=new Zr;for(let t of Object.keys(e.attributes))r.setAttribute(t,e.getAttribute(t));r.setAttribute(`aFade`,new Gi(new Float32Array(n*2),2).setUsage(Dt));let i=new $i(r,t,n);return i.instanceMatrix.setUsage(Dt),i.instanceColor=new Gi(new Float32Array(n*3),3).setUsage(Dt),i.count=0,i.frustumCulled=!1,i.castShadow=!0,i.receiveShadow=!0,this.group.add(i),this.disposables.push(i),i}buildGround(){let{n:e,land:t}=this.data,n=new Uint8Array(e*e*4),r=this.climate,i=r?{...l1,[$.open]:r.open,[$.park]:r.park,[$.farmland]:r.farm,[$.forest]:r.forest,[$.airport]:r.grass}:l1,a=Object.fromEntries(Object.entries(i).map(([e,t])=>[e,[t>>16&255,t>>8&255,t&255]]));for(let r=0;r<e*e;r++){let e=a[t[r]]??a[$.open],i=.93+d1(r)*.12;n[r*4]=Math.min(255,e[0]*i),n[r*4+1]=Math.min(255,e[1]*i),n[r*4+2]=Math.min(255,e[2]*i),n[r*4+3]=t[r]===$.water?0:t[r]===$.airport?217:255}let o=new Wi(n,e,e,Ee);o.colorSpace=xt,o.generateMipmaps=!0,o.minFilter=ue,o.magFilter=R,o.wrapS=o.wrapT=ae,o.anisotropy=8,o.needsUpdate=!0;let s=new Uint8Array(16384);for(let e=0;e<4096;e++){let t=200+d1(e+77)*55;s[e*4]=s[e*4+1]=s[e*4+2]=t,s[e*4+3]=255}let c=new Wi(s,64,64,Ee);c.wrapS=c.wrapT=ie,c.generateMipmaps=!0,c.minFilter=ue,c.magFilter=R,c.needsUpdate=!0;let l=7e4,u=new vo(l,l,1,1);u.rotateX(-Math.PI/2);let d=u.getAttribute(`position`),f=u.getAttribute(`uv`),p=this.data.extent;for(let e=0;e<d.count;e++)f.setXY(e,(d.getX(e)+p)/(2*p),(-d.getZ(e)+p)/(2*p));let m=new Mo({map:o,depthTest:!1,depthWrite:!1,side:2});m.customProgramCacheKey=()=>`ground-water`,fg(m,`grass`,{chain:e=>{e.uniforms.uDetail={value:c},Object.assign(e.uniforms,this.water,{uTime:mm.uTime}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vDetailUv;
varying vec3 vGW;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vDetailUv = position.xz / 37.0;
vGW = (modelMatrix * vec4(position, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\nuniform sampler2D uDetail;\nvarying vec2 vDetailUv;\nvarying vec3 vGW;\nfloat vWater = 0.0;\n${v1}`).replace(`#include <map_fragment>`,`#ifdef USE_MAP
  vec2 uvc = clamp(vMapUv, 0.0, 1.0);
  float outside = max(max(-vMapUv.x, vMapUv.x - 1.0), max(-vMapUv.y, vMapUv.y - 1.0));
  // Beyond the mapped square: the colour of the land (or sea) at its edge, blurred out to the horizon.
  vec4 near = texture2D(map, vMapUv);
  vec4 far = textureLod(map, uvc, 6.5);
  vec4 sampledDiffuseColor = mix(near, far, smoothstep(-0.04, 0.08, outside));
  vWater = smoothstep(0.7, 0.2, sampledDiffuseColor.a);
  sampledDiffuseColor.a = 1.0;
  sampledDiffuseColor.rgb *= mix(mix(0.88, 1.08, texture2D(uDetail, vDetailUv).r), 1.0, vWater);
  diffuseColor *= sampledDiffuseColor;
#endif`).replace(`#include <opaque_fragment>`,`if (vWater > 0.01) outgoingLight = waterShade(outgoingLight, vGW, vWater);
#include <opaque_fragment>`)},mask:`(1.0 - vWater)`,mow:`smoothstep(0.97, 0.9, near.a)`,tint:`(0.3 + 0.7 * smoothstep(0.97, 0.9, near.a))`});let h=new Vi(u,m);return h.renderOrder=-10,h.frustumCulled=!1,h.receiveShadow=!0,this.disposables.push(o,c,u,m),h}buildRoads(){let e=new Rg,t=[4869456,5593179,6053729,6777194,5919049];for(let n of[Vg.rail,Vg.minor,Vg.tertiary,Vg.primary,Vg.motorway]){e.color(t[n]);let r=Hg[n];for(let t of this.data.roads)if(t.cls===n)for(let i=0;i+3<t.pts.length;i+=2)e.band(t.pts[i],-t.pts[i+1],t.pts[i+2],-t.pts[i+3],r),n<=Vg.tertiary&&i>0&&e.disc(t.pts[i],-t.pts[i+1],r/2,6)}let n=e.build(),r=new Mo({vertexColors:!0,depthTest:!1,depthWrite:!1,side:2}),i=new Vi(n,r);return i.renderOrder=-9.8,i.receiveShadow=!0,this.disposables.push(n,r),i}wall(e,t){let n=u1[t]??u1[Bg.other];return n[Math.floor(d1(e*7+3)*n.length)]}buildNear(e){let t=new m1,n=new m1,r=this.data;for(let i of e.boxes){let e=r.boxes[i],a=this.wall(i,e.kind);if((e.kind===Bg.house||e.kind===Bg.other&&e.w*e.d<160&&e.h<=9)&&e.w*e.d<400){let t=e.w>=e.d;n.add(e.x,e.y,e.angle+(t?0:Math.PI/2),t?e.w:e.d,t?e.d:e.w,e.h+2,a)}else t.add(e.x,e.y,e.angle,e.w,e.d,e.h,a)}let i=null;if(e.polys.length){let t=new Rg;for(let n of e.polys){let e=r.polys[n],i=e.pts.length/2,a=[];for(let t=0;t<i;t++)a.push({x:e.pts[t*2],z:-e.pts[t*2+1]});let o=0;for(let e=0;e<i;e++){let t=a[e],n=a[(e+1)%i];o+=t.x*n.z-n.x*t.z}let s=o>0,c=this.wall(n+1e5,e.kind);for(let n=0;n<i;n++){let r=a[n],o=a[(n+1)%i],l=o.x-r.x,u=o.z-r.z,d=Math.hypot(l,u);if(d<.3)continue;let f=u/d,p=-l/d;s||(f=-f,p=-p);let m=.86+.14*(f*.5-p*.5);t.color(c,m*.75),t.quad({x:r.x,y:0,z:r.z},{x:o.x,y:0,z:o.z},{x:o.x,y:e.h*.35,z:o.z},{x:r.x,y:e.h*.35,z:r.z},{x:f,y:0,z:p}),t.color(c,m),t.quad({x:r.x,y:e.h*.35,z:r.z},{x:o.x,y:e.h*.35,z:o.z},{x:o.x,y:e.h,z:o.z},{x:r.x,y:e.h,z:r.z},{x:f,y:0,z:p})}t.color(c,.78);try{for(let[n,r,i]of mo.triangulateShape(a.map(e=>new W(e.x,e.z)),[]))t.tri({x:a[n].x,y:e.h,z:a[n].z},{x:a[r].x,y:e.h,z:a[r].z},{x:a[i].x,y:e.h,z:a[i].z},zg)}catch{}}t.triangles&&(i=new Vi(t.build(),Cm({faces:`windows`,fade:`uniform`})),i.visible=!1,i.castShadow=!0,i.receiveShadow=!0,this.group.add(i))}return{flat:t.done(),houses:n.done(),trees:this.buildTrees(e,this.treeK),mesh:i}}buildMid(e){let t=new m1,n=this.data;for(let r of e.boxes){let e=n.boxes[r];t.add(e.x,e.y,e.angle,e.w,e.d,e.h+ +(e.kind===Bg.house),this.wall(r,e.kind))}for(let r of e.polys){let e=n.polys[r],i=Gg(e.pts),a=Math.sqrt(Math.max(.35,Math.min(1,i.fill)));t.add(i.x,i.y,i.angle,i.w*a,i.d*a,e.h,this.wall(r+1e5,e.kind))}return{flat:t.done(),trees:this.buildTrees(e,.3*this.treeK)}}buildFar(e){let t=new Map,n=this.data,r=e.cx-c1/2,i=-e.cz-c1/2,a=(e,n,a,o)=>{let s=Math.floor((e-r)/125)*8+Math.floor((n-i)/125),c=t.get(s)??{a:0,ah:0,x:0,y:0};c.a+=a,c.ah+=a*o,c.x+=a*e,c.y+=a*n,t.set(s,c)};for(let t of e.boxes){let e=n.boxes[t];a(e.x,e.y,e.w*e.d,e.h)}for(let t of e.polys){let e=n.polys[t],r=Gg(e.pts);a(r.x,r.y,r.area,e.h)}let o=new m1;for(let[n,r]of t){if(r.a<150)continue;let t=Math.min(118,Math.sqrt(r.a)*1.05);o.add(r.x/r.a,r.y/r.a,d1(n+e.i*64)*.3,t,t,r.ah/r.a*.92,0xb7b4ab,.92)}return{flat:o.done()}}buildTrees(e,t){let n=this.data,r=new m1,i=2*n.extent/n.n,a=Math.floor((e.cx-c1/2+n.extent)/i),o=Math.floor((-e.cz-c1/2+n.extent)/i),s=Math.ceil(c1/i),c={[$.forest]:1.4,[$.park]:.35,[$.residential]:.16,[$.farmland]:.03,[$.open]:.05,[$.wetland]:.25,[$.commercial]:.04,[$.industrial]:.03};for(let e=o;e<o+s;e++)if(!(e<0||e>=n.n))for(let o=a;o<a+s;o++){if(o<0||o>=n.n)continue;let a=n.land[e*n.n+o],s=(c[a]??0)*t;if(!s)continue;let l=e*n.n+o,u=Math.floor(s);d1(l*3+1)<s-u&&u++;for(let t=0;t<u;t++){let s=-n.extent+(o+d1(l*7+t*13+5))*i,c=-n.extent+(e+d1(l*11+t*17+9))*i,u=(a===$.forest?11:8)+d1(l+t*31)*7,d=.75+d1(l*5+t)*.35;r.add(s,c,d1(l+t)*6,u*.62,u*.62,u,a===$.forest?4284986:5207106,d)}}return r.done()}update(e,t=3){let n=performance.now(),r=n/1e3,i=this.queue;i.length=0;for(let t of this.tiles){if(!t.boxes.length&&!t.polys.length&&!this.hasGreen(t))continue;let n=s1(o1(e,t.cx,t.cz,c1/2),t.tier);n!==t.tier&&(t.want=n,i.push(t))}if(i.length){i.sort((t,n)=>Math.hypot(t.cx-e.x,t.cz-e.z)-Math.hypot(n.cx-e.x,n.cz-e.z));let a=0;for(let e of i){if(a>=t||a>0&&performance.now()-n>4)break;let i=e.want;i===0&&!e.near&&(e.near=this.buildNear(e)),i===1&&!e.mid&&(e.mid=this.buildMid(e)),i===2&&!e.far&&(e.far=this.buildFar(e)),e.from=e.tier,e.t0=r,e.tier=i;let o=e.near?.mesh;o&&(i===0?(o.visible=!0,wm(o.material,r,1)):e.from===0&&wm(o.material,r,-1));let s=this.groups[e.group];s.dirty=!0,s.fadeUntil=Math.max(s.fadeUntil,r+pm+.05),a++}}for(let e of this.groups)if(e.fadeUntil&&r>=e.fadeUntil){e.fadeUntil=0,e.dirty=!0;for(let t of e.tiles)t.tier!==0&&t.near?.mesh&&(t.near.mesh.visible=!1)}return this.groups.some(e=>e.dirty)&&this.rewrite(r),performance.now()-n}green=new Set;hasGreen(e){return this.green.has(e.i)}rewrite(e){let t=(e,t)=>{let n=e.instanceMatrix.count,r=e.instanceMatrix.array,i=e.instanceColor.array,a=e.geometry.getAttribute(`aFade`),o=a.array,s=0;for(let{p:e,t0:a,dir:c}of t){let t=Math.min(e.n,n-s);if(t<=0){if(s>=n)break}else{r.set(t===e.n?e.m:e.m.subarray(0,t*16),s*16),i.set(t===e.n?e.c:e.c.subarray(0,t*3),s*3);for(let e=s;e<s+t;e++)o[e*2]=a,o[e*2+1]=c;s+=t}}e.count=s;for(let t of[e.instanceMatrix,e.instanceColor,a])t.clearUpdateRanges(),t.addUpdateRange(0,s*t.itemSize),t.needsUpdate=!0};for(let n of this.groups){if(!n.dirty)continue;n.dirty=!1;let r=[],i=[],a=[],o=(e,t,n,o)=>{t===0&&e.near?(r.push({p:e.near.flat,t0:n,dir:o}),i.push({p:e.near.houses,t0:n,dir:o}),a.push({p:e.near.trees,t0:n,dir:o})):t===1&&e.mid?(r.push({p:e.mid.flat,t0:n,dir:o}),a.push({p:e.mid.trees,t0:n,dir:o})):t===2&&e.far&&r.push({p:e.far.flat,t0:n,dir:o})};for(let t of n.tiles){let n=e-t.t0<.5&&t.from!==t.tier;o(t,t.tier,t.t0,+!!n),n&&o(t,t.from,t.t0,-1)}t(n.flat,r),t(n.houses,i),t(n.trees,a)}let n=[0,0,0,0],r=0;for(let e of this.tiles)n[e.tier]++,e.tier===0&&e.near?.mesh&&r++;let i=e=>this.groups.reduce((t,n)=>t+n[e].count,0);this.counts={blocks:i(`flat`),houses:i(`houses`),trees:i(`trees`),meshes:r,tiers:n}}setSky(e,t,n,r,i){let a=this.water;a.uSkyZ.value.setHex(e),a.uSkyH.value.setHex(t),a.uSunDir.value.copy(n),a.uSunCol.value.setHex(r).multiplyScalar(i),a.uSunOn.value=+(n.y>-.02)}dispose(){for(let e of this.tiles)e.near?.mesh?.geometry.dispose(),(e.near?.mesh?.material)?.dispose();for(let e of this.groups)for(let t of[e.flat,e.houses,e.trees])t.geometry.dispose();for(let e of this.disposables)e.dispose()}};function b1(e){let{n:t,extent:n,land:r}=e,i=2*n/t,a=new Uint8Array(t*t),o=(e,r)=>{let o=Math.floor((e+n)/i),s=Math.floor((r+n)/i);for(let e=-1;e<=1;e++)for(let n=-1;n<=1;n++){let r=s+e,i=o+n;r>=0&&i>=0&&r<t&&i<t&&(a[r*t+i]=1)}};for(let t of e.boxes)o(t.x,t.y);for(let t of e.polys)for(let e=0;e<t.pts.length;e+=2)o(t.pts[e],t.pts[e+1]);let s=0;for(let o=0;o<t;o++)for(let c=0;c<t;c++){let l=o*t+c,u=r[l];if(u!==$.residential&&u!==$.commercial||a[l])continue;let d=-n+c*i,f=-n+o*i;if(Math.hypot(d,f)>6e3)continue;let p=u===$.residential;if(d1(l*3+11)>(p?.62:.35))continue;let m=d1(Math.floor(o/8)*4099+Math.floor(c/8))*Math.PI,h=p?6+d1(l+5)*6:14+d1(l+5)*14,g=p?5+d1(l+6)*4:10+d1(l+6)*10,_=p?4+d1(l+7)*5:8+d1(l+7)*12;e.boxes.push({x:d+i*(.3+d1(l+8)*.4),y:f+i*(.3+d1(l+9)*.4),w:Math.min(h,i*.9),d:Math.min(g,i*.9),angle:m,h:_,kind:p?Bg.house:Bg.commercial}),s++}return s}async function x1(e){try{let t=await fetch(`/airsimai-play/surroundings/${e.toLowerCase()}.bin`);return t.ok?await Wg(await t.arrayBuffer()):null}catch{return null}}var S1=256,C1=8e3;function w1(e){let t=e>>>0||1;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296)}function T1(e,t){let n=w1(e),r=new Float32Array(1600).map(()=>n());return(e,n)=>{let i=(e+C1)/t,a=(n+C1)/t,o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=(e,t)=>r[(t%40+40)%40*40+(e%40+40)%40],d=c*c*(3-2*c),f=l*l*(3-2*l),p=u(o,s)+(u(o+1,s)-u(o,s))*d;return p+(u(o,s+1)+(u(o+1,s+1)-u(o,s+1))*d-p)*f}}function E1(e,t,n){for(let r of e.runways){let e=r.threshold.x*1852,i=r.threshold.y*1852,a=r.end.x*1852,o=r.end.y*1852,s=Math.hypot(a-e,o-i)||1,c=(a-e)/s,l=(o-i)/s,u=(t-e)*c+(n-i)*l,d=Math.abs(-(t-e)*l+(n-i)*c);if(u>-600&&u<s+600&&d<1100)return!0;let f=u<0?-u:u-s;if(f>0&&d<250+f*.08)return!0}return!1}function D1(e){let t=7;for(let n of e.icao)t=Math.imul(t^n.charCodeAt(0),0x9e3779b1);let n=T1(t,2600),r=T1(t+1,900),i=w1(t+2),a=new Uint8Array(S1*S1),o=2*C1/S1;for(let t=0;t<S1;t++)for(let i=0;i<S1;i++){let s=-8e3+(i+.5)*o,c=-8e3+(t+.5)*o,l=$.farmland;E1(e,s,c)?l=Math.hypot(s,c)<3500&&O1(e,s,c)?$.airport:$.open:n(s,c)>.55?l=n(s,c)>.8?$.commercial:$.residential:r(s,c)>.68?l=$.forest:r(s,c)<.18&&(l=$.park),a[t*S1+i]=l}let s=[];for(let t=0;t<S1;t++)for(let n=0;n<S1;n++){let r=a[t*S1+n];if(r!==$.residential&&r!==$.commercial)continue;let c=-8e3+n*o,l=-8e3+t*o;if(Math.hypot(c,l)>6e3)continue;let u=(Math.floor(c/1500)*7+Math.floor(l/1500)*3)%4*.39,d=r===$.commercial?2:4;for(let t=0;t<d;t++){let t=c+8+i()*46.5,n=l+8+i()*46.5;if(E1(e,t,n))continue;let a=r===$.commercial;s.push({x:t,y:n,w:a?25+i()*30:9+i()*5,d:a?18+i()*20:7+i()*4,angle:u,h:a?10+i()*18:6+i()*2,kind:a?Bg.commercial:Bg.house})}}let c=[],l=[];for(let e=0;e<=64;e++)l.push(Math.cos(e/64*Math.PI*2)*4800,Math.sin(e/64*Math.PI*2)*4300);c.push({cls:Vg.motorway,pts:l});for(let e=0;e<6;e++){let t=e/6*Math.PI*2+.3;c.push({cls:Vg.primary,pts:[Math.cos(t)*3e3,Math.sin(t)*3e3,Math.cos(t)*7900,Math.sin(t)*7900]})}return{n:S1,extent:C1,land:a,boxes:s,polys:[],roads:c}}function O1(e,t,n){for(let r of e.runways){let e=r.threshold.x*1852,i=r.threshold.y*1852,a=r.end.x*1852,o=r.end.y*1852,s=Math.hypot(a-e,o-i)||1,c=(a-e)/s,l=(o-i)/s,u=(t-e)*c+(n-i)*l,d=Math.abs(-(t-e)*l+(n-i)*c);if(u>-400&&u<s+400&&d<900)return!0}return!1}var k1=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,A1=`
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uGround;
uniform vec3 uSun;
uniform vec3 uSunColor;
uniform float uGlow;
uniform float uSunDisc;
uniform float uHalo;
uniform sampler2D uNoise;
uniform float uCover;
uniform float uTime;
uniform float uDay;
uniform vec3 uCity;
uniform float uOvercast;
uniform float uCirrus;
varying vec3 vDir;
// The cloud deck's density along a view ray's crossing point p (noise at three scales, stretched round a half).
float cloudN(vec2 p) {
  float n = texture2D(uNoise, p * 0.22).b * 0.6 + texture2D(uNoise, p * 0.7 + 0.37).g * 0.3 + texture2D(uNoise, p * 2.1 + 0.71).r * 0.1;
  return clamp((n - 0.5) * 2.6 + 0.5, 0.0, 1.0);
}
void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 sunD = normalize(uSun);
  // Towards the sun round the horizon (0 away .. 1 under it): a low sun reddens its side of the sky, and the far side
  // takes the pink band and the blue shadow of the earth above it.
  vec2 dh = normalize(d.xz + 1e-5);
  vec2 sh = normalize(sunD.xz + 1e-5);
  float toward = dot(dh, sh) * 0.5 + 0.5;
  vec3 horizon = uHorizon;
  horizon = mix(horizon, horizon * vec3(1.18, 0.86, 0.7) + vec3(0.12, 0.03, 0.0), uGlow * pow(toward, 2.0));
  horizon = mix(horizon, horizon * vec3(0.8, 0.78, 1.0), uGlow * pow(1.0 - toward, 2.0) * 0.6);
  vec3 c = h > 0.0 ? mix(horizon, uZenith, pow(smoothstep(0.0, 0.6, h), 0.8)) : mix(horizon, uGround, smoothstep(0.0, -0.08, h));
  // (The pink band a few degrees up on the side away from the sun at dusk.)
  c += vec3(0.16, 0.06, 0.1) * uGlow * pow(1.0 - toward, 3.0) * exp(-abs(h - 0.12) * 18.0);
  float s = max(dot(d, sunD), 0.0);
  // After dark, the towns round the airport light the haze along the horizon (warm, uneven round it).
  float az = atan(d.x, d.z);
  float cityK = 0.55 + 0.45 * texture2D(uNoise, vec2(az * 0.159 * 3.0, 0.37)).b;
  vec3 city = uCity * cityK * exp(-max(h, 0.0) * 14.0) * smoothstep(-0.06, 0.0, h);
  c += city;
  // The sun: its disc, a tight bright corona and the wide glow round it (wider and warmer when it is low).
  c += uSunColor * (pow(s, 6.0) * 0.2 * (0.4 + uGlow) * uHalo + pow(s, 64.0) * 0.35 * uHalo * uSunDisc + pow(s, 900.0) * 1.6 * uSunDisc);
  if (h > 0.0 && uCover > 0.0) {
    // A cloud deck: the view ray's crossing of a flat layer, drifting with the wind, thinned out towards the horizon.
    vec2 p = d.xz / (h + 0.07) * 0.75 + vec2(uTime * 0.0011, uTime * 0.0004);
    float n = cloudN(p);
    float cov = smoothstep(1.0 - uCover, 1.0 - uCover + 0.28, n) * smoothstep(0.015, 0.14, h);
    // Light through the cloud: denser a step towards the sun means this side is in its own shade (dark bases, bright
    // rims); thin edges near the sun glow (the silver lining).
    float toSun = cloudN(p + sh * 0.06);
    float shade = clamp((toSun - n) * 2.2 + 0.5, 0.0, 1.0);
    float thick = smoothstep(1.0 - uCover + 0.05, 1.0, n);
    vec3 lit = mix(vec3(0.07, 0.085, 0.11), vec3(1.0, 0.99, 0.97), uDay);
    vec3 base = mix(vec3(0.05, 0.06, 0.08), mix(vec3(0.62, 0.66, 0.72), vec3(0.5, 0.53, 0.58), uOvercast), uDay);
    vec3 cc = mix(lit, base, clamp(thick * 0.6 + shade * 0.5, 0.0, 1.0));
    cc += uSunColor * (pow(s, 5.0) * 0.4 * (1.0 - thick) + pow(s, 24.0) * 0.9 * (1.0 - cov) + uGlow * 0.22 * (1.0 - shade)) * uHalo;
    cc = mix(cc, horizon, smoothstep(0.25, 0.02, h) * 0.6);
    // (Faint at night: the city's glow on their bases, no more.)
    cc += uCity * cityK * (1.4 - thick * 0.6) * exp(-h * 4.0);
    c = mix(c, cc, cov * 0.94 * (0.3 + 0.7 * uDay));
    #if CLOUD_LAYERS > 1
    // High thin cloud: streaks of cirrus well above the deck, drifting a little faster, lit by the low sun at dusk.
    vec2 q = d.xz / (h + 0.03) * 0.28 + vec2(uTime * 0.0018, -uTime * 0.0006);
    float ci = texture2D(uNoise, vec2(q.x * 0.35, q.y * 1.6) + 0.13).g;
    ci = smoothstep(0.55, 0.85, ci) * smoothstep(0.03, 0.2, h) * (1.0 - cov) * uCirrus;
    vec3 cic = mix(vec3(0.08, 0.09, 0.12), vec3(0.98, 0.97, 0.95), uDay) + uSunColor * uGlow * 0.6;
    c = mix(c, cic, ci * 0.5 * (0.25 + 0.75 * max(uDay, uGlow)));
    #endif
  }
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}
`,j1=class{material=new ko({uniforms:{uZenith:{value:new q},uHorizon:{value:new q},uGround:{value:new q},uSun:{value:new G(0,1,0)},uSunColor:{value:new q},uGlow:{value:0},uSunDisc:{value:1},uHalo:{value:1},uNoise:{value:eg()},uCover:{value:.36},uTime:{value:0},uDay:{value:1},uCity:{value:new q(0,0,0)},uOvercast:{value:0},uCirrus:{value:.5}},defines:{CLOUD_LAYERS:2},vertexShader:k1,fragmentShader:A1,side:1,depthWrite:!1,depthTest:!1,fog:!1});geometry=new bo(4e3,32,16);mesh=new Vi(this.geometry,this.material);constructor(){this.mesh.renderOrder=-100,this.mesh.frustumCulled=!1}set(e,t,n,r,i,a,o,s){let c=this.material.uniforms;c.uZenith.value.setHex(e),c.uHorizon.value.setHex(t),c.uGround.value.setHex(n),c.uSun.value.copy(r),c.uSunColor.value.setHex(i),c.uGlow.value=a,c.uSunDisc.value=o,c.uHalo.value=s}setClouds(e,t,n=0,r=.5){let i=this.material.uniforms;i.uCover.value=e,i.uDay.value=t,i.uOvercast.value=n,i.uCirrus.value=r}setLayers(e){let t=e>1?2:1;this.material.defines.CLOUD_LAYERS!==t&&(this.material.defines.CLOUD_LAYERS=t,this.material.needsUpdate=!0)}setCity(e,t,n){this.material.uniforms.uCity.value.setRGB(e,t,n)}setTime(e){this.material.uniforms.uTime.value=e}dispose(){this.geometry.dispose(),this.material.dispose()}},M1=[[`C172`,`PA28`,`SR22`,`DA40`,`AT76`,`DH8D`,`E75L`,`E190`,`CRJ9`],[`A319`,`A320`,`A20N`,`A321`,`A21N`,`B737`,`B738`,`B38M`,`B739`,`B752`],[`A332`,`A333`,`A339`,`A359`,`A35K`,`B763`,`B772`,`B77W`,`B788`,`B789`],[`B744`,`B748`,`A388`]],N1=9,P1=30;function F1(e,t,n){let r=Math.sin(n*Math.PI/180),i=-Math.cos(n*Math.PI/180),a=-i,o=r,s=Object.keys(g),c=new Map,l=(e,t)=>{let n=s.filter(t=>g[t].fleet.includes(e)||g[t].longFleet?.includes(e));return n.length?(n.sort((e,t)=>(c.get(e)??0)-(c.get(t)??0)||s.indexOf(e)-s.indexOf(t)),c.set(n[0],(c.get(n[0])??0)+1),n[0]):_[e]?.wake===`L`?[`G`,`N`,`VT`,`D`][t%4]:s[t%s.length]},u=[],d=0,f=0,p=M1.map(e=>e.filter(e=>_[e])),m=p.map(e=>Math.max(...e.map(e=>_[e].length??40)));return d=(m.reduce((e,t)=>e+t,0)+P1*(p.length-1))/2,p.forEach((s,c)=>{let p=-(s.reduce((e,t)=>e+(_[t].span??40),0)+N1*(s.length-1))/2,h=d-m[c]/2;for(let d of s){let s=_[d],m=s.span??40,g=s.length??40,v=p+m/2;u.push({icao:d,airline:l(d,f++),row:c,x:e+a*v+r*h,z:t+o*v+i*h,hdg:n,span:m,length:g}),p+=m+N1}d-=m[c]+P1}),u}function I1(e,t){let n=Math.sin(t*Math.PI/180),r=-Math.cos(t*Math.PI/180),i=1/0,a=-1/0,o=1/0,s=-1/0,c=0,l=0;for(let t of e)c+=t.x/e.length,l+=t.z/e.length;for(let t of e){let e=(t.x-c)*n+(t.z-l)*r,u=(t.x-c)*-r+(t.z-l)*n;i=Math.min(i,e-t.length/2),a=Math.max(a,e+t.length/2),o=Math.min(o,u-t.span/2),s=Math.max(s,u+t.span/2)}let u=(i+a)/2,d=(o+s)/2;return{x:c+n*u-r*d,z:l+r*u+n*d,w:s-o+60,l:a-i+60}}function L1(e,t){return n(`${e}@${Math.round(t*4)}`)}var R1=(e,t,n,r)=>n+(r-n)*d(e,t),z1=e=>e<0?0:e>1?1:e,B1=e=>Math.sin(e*Z),V1=e=>-Math.cos(e*Z),H1=[0,0,0,-1];function U1(e,t,n){return{x:e*Math.cos(n*Z)-t*B1(n),z:e*Math.sin(n*Z)-t*V1(n)}}function W1(e){let t=e.seed,n=e.length,r=e.span/2,i=R1(t,1,5,24)*(d(t,2)<.5?-1:1),a=e.hdg+i,o=d(t,3)<.5?-1:1,s=-e.belly*e.sy*.9,c=[],l=[],u=[],f=!e.light&&d(t,4)<.8,p=!e.light&&d(t,5)<.55,m=(R1(t,6,.56,.7)-.5)*e.tLength,h=m*e.sz,g=R1(t,7,.4,.55)*(e.tSpan/2),_=[...f?[0,0,-1,-m]:H1,...p?[-o,0,0,-g]:H1],v=-R1(t,8,1.5,3.5),y=o*R1(t,9,3,8);c.push({dx:0,dy:s-Math.abs(Math.sin(y*Z))*e.span*.04,dz:0,hdg:a,pitch:v,roll:y,cut:_});let b=e.fast?a+180:e.impactHdg;if(f){let r=a+R1(t,10,12,40)*(d(t,11)<.5?-1:1),i=R1(t,12,3,9)+(e.fast?n*.12:n*.05),o=U1(0,h,a),f=U1(0,h,r),p=-R1(t,13,3,8);c.push({dx:o.x-f.x+B1(b)*i,dy:s+Math.sin(p*Z)*h,dz:o.z-f.z+V1(b)*i,hdg:r,pitch:p,roll:R1(t,14,-18,18),cut:[0,0,1,m,...H1]});let g={x:o.x+B1(b)*i*.5,z:o.z+V1(b)*i*.5};l.push({dx:g.x,dy:.5,dz:g.z,k:R1(t,15,.7,1)}),u.push(g.x,g.z,6+n*.12,8+n*.15,r)}if(p){let n=a+R1(t,16,15,60)*o,r=R1(t,17,6,18),i=-.05*e.tLength*e.sz,u=o*g*e.sx,d=U1(u,i,a),p=U1(u,i,n);c.push({dx:d.x-p.x+B1(e.impactHdg)*r,dy:s-.3,dz:d.z-p.z+V1(e.impactHdg)*r,hdg:n,pitch:0,roll:o*R1(t,18,0,4),cut:[o,0,0,g,...f?[0,0,-1,-m]:H1]});let h=U1(u,i,a);l.push({dx:h.x+B1(e.impactHdg)*r,dy:.4,dz:h.z+V1(e.impactHdg)*r,k:R1(t,19,.6,.95)})}for(let i of[-1,1]){let o=U1(i*r*.28,-.04*n,a);l.push({dx:o.x,dy:.6,dz:o.z,k:R1(t,20+i,.75,1)*(e.light?.5:1)})}let x=e.fast?a+180:e.impactHdg+180;for(let i=0;i<2;i++){let a=n*(.6+i*.5)*R1(t,22+i,.7,1.2),o=R1(t,24+i,-.25,.25)*r;l.push({dx:B1(x)*a+B1(x+90)*o,dy:.2,dz:V1(x)*a+V1(x+90)*o,k:R1(t,26+i,.35,.6)*(e.light?.5:1)})}u.push(0,0,r*.9,n*.62,a),u.push(B1(x)*n*.8,V1(x)*n*.8,r*.5,n*.7,x);let S=Math.round(Math.min(90,20+e.span*.9)),C=new Float32Array(S*10),w=e.fast?a:e.impactHdg;for(let i=0;i<S;i++){let a=40+i*11,o=d(t,a)**.8,s=e.fast?-o*n*2.6+n*.5*d(t,a+1):(o-.25)*n*1.6,c=(d(t,a+2)-.5)*2*(4+Math.abs(s)*.3+r*.4),l=d(t,a+3)>.93?R1(t,a+4,2.5,5.5):R1(t,a+4,.25,1.8),u=i*10;C[u]=B1(w)*s+B1(w+90)*c,C[u+1]=V1(w)*s+V1(w+90)*c,C[u+3]=d(t,a+5)*Math.PI*2,C[u+4]=(d(t,a+6)-.5)*.7,C[u+5]=(d(t,a+7)-.5)*.7,C[u+6]=l,C[u+7]=Math.max(.06,l*R1(t,a+8,.05,.3)),C[u+8]=l*R1(t,a+9,.4,1),C[u+2]=C[u+7]*.4,C[u+9]=d(t,a+10)}return{pieces:c,gear:R1(t,30,.18,.32),scorch:R1(t,31,.65,.95),debris:C,fires:l,scorchMarks:u,cx:0,cz:0,radius:Math.max(r,n*.5)+6}}function G1(e,t){if(e<0)return 0;let n=Math.min(1,e/1.5)*(1+.5*Math.exp(-e/4));return e>240&&(n*=Math.max(0,1-(e-240)/420*.9)),e>660&&(n*=Math.max(0,1-(e-240-420)/240)),t>=0&&(n*=Math.exp(-t/18)),n<.03?0:n}function K1(e,t,n){let r=Math.min(1,G1(e,t)),i=t>=0?t:Math.max(0,e-240),a=e<0?0:.35*Math.max(0,1-i/(t>=0?420:900))*Math.min(1,e/2);n.amount=Math.max(r,a),n.dark=n.amount>0?z1(r/Math.max(.01,n.amount))*.85+.1*r:0}var q1=9.81;function J1(e,t,n,r,i,a,o,s,c){let l=(1-Math.exp(-o*s))/o;c.x=e+r*l,c.z=n+a*l,c.y=t+(i+q1/o)*l-q1/o*s}function Y1(e,t,n){if(e<=0)return 0;let r=Math.max(1,(t+Math.sqrt(t*t+2*q1*e))/q1);for(let i=0;i<30;i++){let i=Math.exp(-n*r),a=e+(t+q1/n)*((1-i)/n)-q1/n*r,o=(t+q1/n)*i-q1/n;if(Math.abs(o)<1e-9)break;let s=r-a/o;if(!Number.isFinite(s))break;if(Math.abs(s-r)<1e-4){r=s;break}r=Math.max(0,s)}return r}function X1(e,t,n,r,i,a,o,s){let c=nd(t),l=rd(n),u=[],f=0,p=(t,n,s,p,m,h)=>{let g=300+f*13;f++;let _=(a[t]??0)*.5144*(n?.7:.45),v=i[t]??0,y=d(e,g)*360,b=R1(e,g+1,-.3,.8),x=B1(v)*_+B1(y)*p*(1-Math.abs(b)*.5),S=V1(v)*_+V1(y)*p*(1-Math.abs(b)*.5),C=(o[t]??0)*td/60+b*p,w=Y1(r,C,m),T={x:0,y:0,z:0};J1(c,r,l,x,C,S,m,w,T);let E=n?.6:3;u.push({ac:t,major:n,part:s,x:c,y:r,z:l,vx:x,vy:C,vz:S,k:m,tLand:w,lx:T.x,lz:T.z,wx:R1(e,g+2,-E,E),wy:R1(e,g+3,-E,E),wz:R1(e,g+4,-E,E),a0:d(e,g+5)*6.283,size:h,shade:d(e,g+6)})};for(let t=0;t<i.length;t++){let n=s[t]??30;p(t,!0,0,R1(e,280+t,4,12),.16,n),p(t,!0,1,R1(e,290+t,8,20),.2,n);for(let n=0;n<34;n++)p(t,!1,0,R1(e,400+t*50+n,15,45),R1(e,450+t*50+n,.35,.9),R1(e,500+t*50+n,.4,3.2))}return{x:c,y:r,z:l,fallers:u}}var Z1=`
attribute vec4 aP;
attribute vec4 aC;
attribute float aR;
varying vec2 vUv;
varying vec4 vC;
#include <fog_pars_vertex>
void main() {
  vUv = uv;
  vC = aC;
  vec4 mvPosition = viewMatrix * vec4(aP.xyz, 1.0);
  float c = cos(aR);
  float s = sin(aR);
  vec2 q = vec2(position.x * c - position.y * s, position.x * s + position.y * c);
  mvPosition.xy += q * aP.w;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}
`,Q1=`
varying vec2 vUv;
varying vec4 vC;
#include <fog_pars_fragment>
void main() {
  vec2 d = vUv - 0.5;
  float r = length(d) * 2.0;
  float ang = atan(d.y, d.x);
  // A soft, lumpy blob (billowing smoke; ragged flame).
  float lump = 0.8 + 0.12 * sin(ang * 5.0 + r * 7.0) + 0.08 * sin(ang * 9.0 - r * 4.0);
  float a = (1.0 - smoothstep(0.2 * lump, 1.0, r)) * vC.a;
  if (a < 0.003) discard;
#ifdef ADDITIVE
  // A hot core; faded out in the haze (to nothing, not to the haze's colour: light adds).
  vec3 col = vC.rgb * (0.85 + 0.45 * (1.0 - smoothstep(0.0, 0.5, r)));
  float ff = 1.0 - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
  gl_FragColor = vec4(col * a * (1.0 - ff), 1.0);
#else
  // Lit from above: billows a little lighter on top, darker underneath.
  vec3 col = vC.rgb * (0.72 + 0.5 * vUv.y);
  gl_FragColor = vec4(col, a);
  #include <fog_fragment>
#endif
}
`,$1=class{cap;mesh;geo=new vs;mat;p;c;r;aP;aC;aR;n=0;constructor(e,t){this.cap=e;let n=new vo(1,1);this.geo.index=n.index,this.geo.setAttribute(`position`,n.getAttribute(`position`)),this.geo.setAttribute(`uv`,n.getAttribute(`uv`)),this.p=new Float32Array(e*4),this.c=new Float32Array(e*4),this.r=new Float32Array(e),this.aP=new Gi(this.p,4).setUsage(Dt),this.aC=new Gi(this.c,4).setUsage(Dt),this.aR=new Gi(this.r,1).setUsage(Dt),this.geo.setAttribute(`aP`,this.aP),this.geo.setAttribute(`aC`,this.aC),this.geo.setAttribute(`aR`,this.aR),this.geo.instanceCount=0,this.mat=new ko({uniforms:Eo.merge([X.fog]),vertexShader:Z1,fragmentShader:Q1,defines:t?{ADDITIVE:1}:{},transparent:!0,depthWrite:!1,...t?{blending:2}:{},fog:!0}),this.mesh=new Vi(this.geo,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=t?5:6,this.mesh.visible=!1}add(e,t,n,r,i,a,o,s,c){if(this.n>=this.cap||s<.004||r<=0)return;let l=this.n++,u=this.p,d=this.c;u[l*4]=e,u[l*4+1]=t,u[l*4+2]=n,u[l*4+3]=r,d[l*4]=i,d[l*4+1]=a,d[l*4+2]=o,d[l*4+3]=s,this.r[l]=c}end(){let e=this.n;if(this.geo.instanceCount=e,this.mesh.visible=e>0,e)for(let[t,n]of[[this.aP,4],[this.aC,4],[this.aR,1]])t.clearUpdateRanges(),t.addUpdateRange(0,e*n),t.needsUpdate=!0}dispose(){this.geo.dispose(),this.mat.dispose()}},e0=`
attribute vec4 aD;
attribute float aS;
varying vec2 vUv;
varying vec4 vD;
varying float vS;
#include <fog_pars_vertex>
void main() {
  vUv = uv;
  vD = aD;
  vS = aS;
  vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}
`,t0=`
varying vec2 vUv;
varying vec4 vD;
varying float vS;
#include <fog_pars_fragment>
void main() {
  vec2 d = (vUv - 0.5) * 2.0;
  float r = length(d);
  float ang = atan(d.y, d.x);
  // A ragged patch, its own shape per seed.
  float edge = 0.72 + 0.12 * sin(ang * 3.0 + vS) + 0.1 * sin(ang * 7.0 + vS * 2.3) + 0.06 * sin(ang * 13.0 + vS * 5.1);
  float a = (1.0 - smoothstep(edge * 0.55, edge, r)) * vD.a;
  if (a < 0.003) discard;
#ifdef ADDITIVE
  float ff = 1.0 - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
  gl_FragColor = vec4(vD.rgb * a * (1.0 - ff), 1.0);
#else
  gl_FragColor = vec4(vD.rgb, a);
  #include <fog_fragment>
#endif
}
`,n0=class{cap;lift;mesh;d;s;aD;aS;mat;o=new Jn;n=0;constructor(e,t,n){this.cap=e,this.lift=n;let r=new vo(1,1).rotateX(-Math.PI/2);this.d=new Float32Array(e*4),this.s=new Float32Array(e),this.aD=new Gi(this.d,4).setUsage(Dt),this.aS=new Gi(this.s,1).setUsage(Dt),r.setAttribute(`aD`,this.aD),r.setAttribute(`aS`,this.aS),this.mat=new ko({uniforms:Eo.merge([X.fog]),vertexShader:e0,fragmentShader:t0,defines:t?{ADDITIVE:1}:{},transparent:!0,depthWrite:!1,...t?{blending:2}:{},polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6,fog:!0}),this.mesh=new $i(r,this.mat,e),this.mesh.instanceMatrix.setUsage(Dt),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=t?-3:-4,this.mesh.visible=!1}add(e,t,n,r,i,a,o,s,c,l){if(this.n>=this.cap||c<.004)return;let u=this.n++,d=this.o;d.position.set(e,this.lift,t),d.rotation.set(0,id(i),0),d.scale.set(n,1,r),d.updateMatrix(),this.mesh.setMatrixAt(u,d.matrix),this.d[u*4]=a,this.d[u*4+1]=o,this.d[u*4+2]=s,this.d[u*4+3]=c,this.s[u]=l%1e3*.0173}end(){let e=this.n;this.mesh.count=e,this.mesh.visible=e>0,e&&(this.mesh.instanceMatrix.needsUpdate=!0,this.aD.needsUpdate=!0,this.aS.needsUpdate=!0)}dispose(){this.mesh.geometry.dispose(),this.mat.dispose(),this.mesh.dispose()}},r0=e=>`${e.id}@${e.at}`,i0=4,a0=10,o0=class{fleet;lights;typeOf;group=new Yn;smoke=new $1(1400,!1);flames=new $1(560,!0);burnt=new n0(64,!1,.22);glow=new n0(24,!0,.3);debrisGeo=mp();debrisMat=new Mo({vertexColors:!0});debris;nDebris=0;truckGeo=pp();truckMat=new Mo({vertexColors:!0});trucks;nTrucks=0;wrecks=new Map;debrisCache=new WeakMap;accs=new Map;frame=0;rt=0;day=1;night=0;windX=0;windZ=0;windMs=0;o=new Jn;col=new q;d={...Gm(),lod:1};sm={amount:0,dark:0};bp={x:0,y:0,z:0};gp={x:0,y:0,z:0,pitch:0,hdg:0};gq={x:0,y:0,z:0,pitch:0,hdg:0};counts={wrecks:0,sites:0,trucks:0,smoke:0,flames:0,ms:0};flash=0;ms=0;constructor(e,t,n){this.fleet=e,this.lights=t,this.typeOf=n,this.debris=new $i(this.debrisGeo,this.debrisMat,700),this.debris.instanceMatrix.setUsage(Dt),this.debris.instanceColor=new Gi(new Float32Array(2100),3).setUsage(Dt),this.debris.count=0,this.debris.frustumCulled=!1,this.trucks=new $i(this.truckGeo,this.truckMat,24),this.trucks.instanceMatrix.setUsage(Dt),this.trucks.count=0,this.trucks.frustumCulled=!1;for(let e of[this.debris,this.trucks])e.visible=!1;this.group.add(this.burnt.mesh,this.glow.mesh,this.debris,this.trucks,this.flames.mesh,this.smoke.mesh)}showAllForCompile(){let e=[this.burnt.mesh,this.glow.mesh,this.debris,this.trucks,this.flames.mesh,this.smoke.mesh].filter(e=>!e.visible);for(let t of e)t.visible=!0;return()=>{for(let t of e)t.visible=!1}}setLight(e,t){this.day=e,this.night=t}begin(e,t){this.frame++,this.ms=0,this.rt=e,this.flash=0,this.smoke.n=0,this.flames.n=0,this.burnt.n=0,this.glow.n=0,this.nDebris=0,this.nTrucks=0,this.counts.wrecks=0,this.counts.sites=0;let n=(t.dir+180)*Z;this.windMs=Math.max(1.5,t.speed*.5144),this.windX=Math.sin(n),this.windZ=-Math.cos(n)}get busy(){return this.wrecks.size>0||this.accs.size>0}drawWreck(e,t,n){let r=performance.now(),i=this.wreckNow(e,t,n);return this.ms+=performance.now()-r,i}wreckNow(e,t,n){let r=t.wreck?.at??0;if(t.wreck?.closes){let i=(e.accidents??[]).find(e=>e.kind===`fuel`&&e.at===r&&e.callsigns.includes(t.callsign)),a=i?this.accVis(e,i):null,o=a?.glide,s=a?.types[0];if(!o||!s)return-1;let c=this.rt-r;return c<o.tLand?(f(o,Math.max(0,c),this.gp),n.x=this.gp.x,n.y=this.gp.y,n.z=this.gp.z,s.length*.25):(n.x=o.lx,n.y=0,n.z=o.lz,Math.max(3,s.length*.12))}let i=this.wrecks.get(t.callsign);if(!i||i.at!==r){let n=this.typeOf(t.type.icao);if(!n)return-1;let a=(e.accidents??[]).find(e=>e.kind===`surface`&&e.at===r&&e.callsigns.includes(t.callsign)),o=t.hdg,s=!1;if(a){let n=0;for(let e=1;e<a.gs.length;e++)a.gs[e]>a.gs[n]&&(n=e);o=a.hdgs[n];let r=a.callsigns.indexOf(t.callsign);s=r>=0&&a.gs[r]>=a.gs[n]-5&&a.gs[r]>30,this.accVis(e,a)}let c=L1(t.callsign,r),l=W1({seed:c,hdg:t.hdg,impactHdg:o,fast:s,length:n.length,span:n.span,sx:n.sx,sy:n.sy,sz:n.sz,tLength:n.tLength,tSpan:n.tSpan,belly:n.belly,light:n.cls===`light`});i={cs:t.callsign,at:r,seed:c,type:n,livery:Dp(t.airline.code),plan:l,x:0,z:0,acc:a?r0(a):``,seen:0,gone:-1},this.wrecks.set(t.callsign,i)}return i.seen=this.frame,i.gone=-1,i.x=nd(t.pos.x),i.z=rd(t.pos.y),n.x=i.x,n.y=0,n.z=i.z,this.drawWreckVis(i,0)}drawWreckVis(e,t){let n=this.rt-e.at,r=e.acc?this.accs.get(e.acc):void 0,i=r&&Number.isFinite(r.foam)?r.foam:-1;return this.drawWreckAt(e.plan,e.type,e.livery,e.seed,e.x,e.z,n,i,t,1)}drawWreckAt(e,t,n,r,i,a,o,s,c,l){this.counts.wrecks++;let u=this.d,d=s>=0&&o>s?o-s:-1,f=G1(o,d)*(1-c),p=e.scorch*Math.min(1,.45+o/90),m=0;u.model=t.model,u.cls=t.cls,u.sx=t.sx,u.sy=t.sy,u.sz=t.sz,u.span=t.span,u.length=t.length,u.livery=n,u.gear=e.gear,u.flap=.55,u.spoiler=1,u.fan=0;for(let t of e.pieces)u.x=i+t.dx,u.y=t.dy,u.z=a+t.dz,u.hdg=t.hdg,u.pitch=t.pitch,u.roll=t.roll,m=Math.max(m,this.fleet.addWreck(u,t.cut,p,c,r));this.addDebris(e.debris,i,a,0,c,p);let h=Math.min(1,.3+o/40),g=e.scorchMarks;for(let e=0;e+4<g.length;e+=5)this.burnt.add(i+g[e],a+g[e+1],g[e+2]*2*h,g[e+3]*2*h,g[e+4],.035,.03,.028,.72*(1-c),r+e);if(d>0){let t=Math.min(1,d/50);this.burnt.add(i,a,e.radius*2.6*(.4+.6*t),e.radius*2.4*(.4+.6*t),r%360,.82,.84,.82,.38*t*(1-c),r+77)}let _=0,v=0,y=0,b=Math.min(a0,e.fires.length);for(let t=0;t<b;t++){let n=e.fires[t],o=f*n.k;o>.01&&this.flamesAt(i+n.dx,n.dy,a+n.dz,o*l,r+t*31),_+=n.dx*n.k,v+=n.dz*n.k,y+=n.k}if(y>0&&(_/=y,v/=y),f>.01){let t=Math.min(1,f)*(.18+.6*this.night);this.glow.add(i+_,a+v,e.radius*3.4,e.radius*3.4,0,+t,.45*t,.12*t,1,r)}return this.column(i+_,2,a+v,r,o,s,l*(t.span>45?1.25:t.span<20?.55:1),1-c),m}addDebris(e,t,n,r,i,a){let o=e.length/10,s=this.debrisCache.get(e);if(!s||s.x!==t||s.z!==n){let i=this.o;s={x:t,z:n,mats:new Float32Array(o*16),cols:new Float32Array(o*3)};for(let c=0;c<o;c++){let o=c*10;i.position.set(t+e[o],r+e[o+2],n+e[o+1]),i.rotation.set(e[o+4],e[o+3],e[o+5],`YXZ`),i.scale.set(e[o+6],e[o+7]*3,e[o+8]),i.updateMatrix(),i.matrix.toArray(s.mats,c*16),this.debrisShade(e[o+9],a).toArray(s.cols,c*3)}this.debrisCache.set(e,s)}let c=Math.min(Math.round(o*(1-i)),700-this.nDebris);c<=0||(this.debris.instanceMatrix.array.set(c<o?s.mats.subarray(0,c*16):s.mats,this.nDebris*16),this.debris.instanceColor.array.set(c<o?s.cols.subarray(0,c*3):s.cols,this.nDebris*3),this.nDebris+=c)}debrisShade(e,t){let n=this.col;return e<.38?n.setRGB(.06,.055,.05):e<.72?n.setRGB(.5,.52,.55):n.setRGB(.86,.86,.84),n.multiplyScalar(1-t*.45*(e*7.3%1))}flamesAt(e,t,n,r,i){let a=this.rt,o=this.windMs*.35;for(let s=0;s<11;s++){let c=.8+.5*d(i,s),l=a/c+s/11+d(i,s+50),u=Math.floor(l),f=l-u,p=d(i,s*7+u*131),m=d(i,s*7+u*131+1),h=(2+5*r)*Math.min(1.6,r+.4),g=e+(p-.5)*h+this.windX*o*f*c*4,_=n+(m-.5)*h+this.windZ*o*f*c*4,v=t+f*(5+14*r)+1,y=(3+9*Math.min(1.5,r))*(1-.55*f)*(.7+.6*p),b=Math.min(1,f*8)*(1-f)**1.4*Math.min(1,r*1.4)*.42,x,S,C;if(f<.25)x=1,S=.7-f*.6,C=.28-f*.6;else{let e=(f-.25)/.75;x=1-.5*e,S=.55-.42*e,C=.13-.1*e}this.flames.add(g,v,_,y,x,S,C,b,m*6.283)}this.counts.flames+=11}column(e,t,n,r,i,a,o,s){if(i<0||s<=0)return;let c=Math.round(72*Math.min(1.3,Math.max(.5,o))),l=this.sm,u=.28+.72*this.day;for(let f=0;f<c;f++){let p=i+f*95/c,m=Math.floor(p/95),h=p-m*95,g=i-h;if(g<0||(K1(g,a>=0&&g>a?g-a:-1,l),l.amount<.02))continue;let _=d(r,f*13+m*7919),v=d(r,f*13+m*7919+1),y=d(r,f*13+m*7919+2),b=(160+460*l.amount)*Math.min(1.4,o),x=1-Math.exp(-h/42),S=b*x,C=this.windMs*(h-42*x*.6)*(.35+.65*Math.min(1,S/140)),w=o*(12+36*l.amount)*(.55+2.6*Math.sqrt(h/95))+y*10,T=w*.45,E=e+this.windX*C+(_-.5)*T,D=n+this.windZ*C+(v-.5)*T,O=Math.min(1,h/1.5)*(1-h/95)**1.2*(.2+.42*l.amount)*s,k=.58+-.51*l.dark,A=this.night*Math.max(0,l.dark)*Math.max(0,1-S/90)*.5;this.smoke.add(E,t+S,D,w,k*u+A,k*.98*u+A*.45,k*1.02*u+A*.12,O,_*6.283+h*.04*(v-.5))}K1(i,a>=0&&i>a?i-a:-1,l);let f=Math.min(1,l.amount)*l.dark;if(f>.03)for(let i=0;i<22;i++){let a=7+4*d(r,900+i),c=this.rt/a+i/22,l=Math.floor(c),p=c-l,m=d(r,1e3+i*5+l*17),h=d(r,1001+i*5+l*17),g=.06*u;this.smoke.add(e+(m-.5)*22*o+this.windX*p*a*this.windMs*.5,t+6+p*45*o,n+(h-.5)*22*o+this.windZ*p*a*this.windMs*.5,o*(14+22*p),g,g,g,.6*f*Math.min(1,p*5)*(1-p)*s,m*6.283)}this.counts.smoke+=c}foamArc(e,t,n,r,i,a,o){let s=3+Math.hypot(r-e,i-n)*.16,c=.35+.65*this.day;for(let l=0;l<40;l++){let u=this.rt/1.5+l/40,f=Math.floor(u),p=u-f,m=d(a,l*3+f*101),h=d(a,l*3+f*101+1),g=p*p*3,_=e+(r-e)*p+(m-.5)*g,v=n+(i-n)*p+(h-.5)*g,y=t+(1-t)*p+s*4*p*(1-p),b=.93*c;this.smoke.add(_,y,v,1.1+5*p,b,b,b*1.01,.7*o*Math.min(1,p*12)*(1-p**5),m*6.28)}for(let e=0;e<6;e++){let t=this.rt/2.2+e/6,n=Math.floor(t),s=t-n,l=d(a,500+e*3+n*41),u=d(a,501+e*3+n*41),f=.9*c;this.smoke.add(r+(l-.5)*8,1.5+s*3,i+(u-.5)*8,3+7*s,f,f,f,.5*o*(1-s),l*6.28)}}fireball(e,t,n,r,i,a){if(r<0)return;let o=.28+.72*this.day;if(r>.8){let s=Math.round(26+30*Math.min(1,i/3));for(let c=0;c<s;c++){let s=.8+3.5*d(a,140+c),l=r-s;if(l<0||l>300)continue;let u=d(a,160+c)*6.283,f=d(a,170+c),p=i*(22+110*Math.sqrt(l/300))*(.3+.7*d(a,180+c)),m=i*80*(1-Math.exp(-l/35))*(.6+.8*f)+l*.4,h=this.windMs*l*(.7+.3*f),g=e+Math.cos(u)*p+this.windX*h,_=n+Math.sin(u)*p+this.windZ*h,v=t+(f-.35)*22*i+s*3*i+m,y=i*(30+120*Math.sqrt(l/300)+14*d(a,220+c)),b=(.07+.2*Math.min(1,l/300))*o,x=Math.min(1,l/1.5)*(1-l/300)**1.1*.7;this.smoke.add(g,v,_,y,b,b*.96,b*.92,x,u+l*.01*(f-.5))}}if(!(r>9)){if(r<2.5){let a=Math.exp(-r/.32),o=Math.exp(-r/.8);this.flames.add(e,t,n,i*160*(.6+.4*(1-o)),1,.62,.3,.55*o,0),this.flames.add(e,t,n,i*55*(.5+.5*(1-a)),1,.95,.8,.95*a,1),this.smoke.add(e,t,n,i*230*(.5+.5*(1-o)),1,.74,.42,.6*o*this.day,.5),this.smoke.add(e,t,n,i*60*(.5+.5*(1-a)),1,.97,.85,.95*a,2),this.flash=Math.max(this.flash,Math.min(1,i/3)*(.25*o+.75*a))}for(let s=0;s<36;s++){let c=r-d(a,40+s)*.6;if(c<0||c>8)continue;let l=d(a,60+s)*6.283,u=Math.acos(2*d(a,80+s)-1),f=1-Math.exp(-c*1.8),p=.4+.6*d(a,100+s),m=i*40*f*p,h=d(a,140+s)<.3?1.7:1,g=c*(.55+.75*p)*h,_=.85+.3*d(a,150+s),v=c*.35*(d(a,120+s)-.5),y=e+Math.sin(u)*Math.cos(l+v)*m,b=t+Math.cos(u)*m*.75+i*9*c*(1-c/20),x=n+Math.sin(u)*Math.sin(l+v)*m,S=i*(9+30*(1-Math.exp(-c*1.2)))*(.7+.6*d(a,130+s)),C,w,T;if(g<.3){let e=g/.3;C=1,w=.95-.3*e,T=.75-.55*e}else if(g<1.6){let e=(g-.3)/1.3;C=1,w=.65-.25*e,T=.2-.1*e}else if(g<4){let e=(g-1.6)/2.4;C=1-.55*e,w=.4-.28*e,T=.1-.05*e}else{let e=Math.min(1,(g-4)/2.5);C=.45-.35*e,w=.12-.04*e,T=.05+.03*e}let E=Math.min(1,Math.max(0,(g-2.5)/3)),D=.82+.18*Math.max(-1,Math.min(1,(b-t)/Math.max(1,m))),O=(1-E*(1-o))*_*D;this.smoke.add(y,b,x,S,Math.min(1,C*O),w*O,T*O,Math.min(1,c*8)*(1-c/8)**.7*.85,l+v),g<2.6&&this.flames.add(y,b,x,S*1.25,1,.5+.3*Math.max(0,1-g),.15,.32*(1-g/2.6),l)}for(let o=0;o<10;o++){let s=r-d(a,260+o)*.4;if(s<0||s>3.5)continue;let c=d(a,270+o)*6.283,l=i*14*(1-Math.exp(-s*1.5))*d(a,280+o),u=e+Math.cos(c)*l,f=n+Math.sin(c)*l,p=t+(d(a,290+o)-.4)*l+i*9*s*(1-s/20),m=s/3.5;this.smoke.add(u,p,f,i*(8+16*d(a,295+o))*(1-.4*m),1,.85-.4*m,.45-.35*m,.8*(1-m*m),c)}for(let s=0;s<48;s++){let c=r-d(a,300+s)*.3,l=1.8+3*d(a,310+s);if(c<0||c>l)continue;let u=d(a,320+s)*6.283,f=d(a,330+s)*1.4-.4,p=i*(14+26*d(a,340+s)),m=(1-Math.exp(-1.2*c))/1.2,h=e+Math.cos(u)*p*m,g=n+Math.sin(u)*p*m,_=t+f*p*m-.5*q1*c*c*.6,v=1-c/l;if(this.flames.add(h,_,g,1.5+2.5*i*v,1,.75*v+.2,.3*v,.9*v,u),s%3==0){let e=.1*o;this.smoke.add(h,_+2,g,3+6*i*(1-v),e,e,e,.3*v,u)}}}}accVis(e,t){let n=r0(t),r=this.accs.get(n);if(r)return r.acc=t,r;let i=te(t),a=t.types.map(e=>this.typeOf(e));r={key:n,acc:t,seed:i,types:a,liveries:t.airlines.map(e=>Dp(e)),runs:[],poses:[],foam:1/0,cx:nd(t.pos.x),cz:rd(t.pos.y),radius:20,midair:null,glide:null,wreck:null,over:!1};let o=e=>a[e]?.length??30,s=e.crewPlanOf?.(t)??null;if(s&&(r.runs=s.runs,r.cx=s.cx,r.cz=s.cz,r.radius=s.radius,r.poses=r.runs.map(()=>({x:0,z:0,hdg:0,v:0,state:0})),r.foam=m(r.runs)),t.kind===`midair`){let n=od(t.alt,e.ap.elevation);r.midair=X1(i,t.pos.x,t.pos.y,n,t.hdgs,t.gs,t.vs,t.types.map((e,t)=>o(t)))}else if(t.kind===`fuel`){r.glide=u(t,e.ap.runways,e.ap.elevation);let n=a[0];n&&(r.wreck=W1({seed:i,hdg:r.glide.hdg,impactHdg:r.glide.hdg,fast:!0,length:n.length,span:n.span,sx:n.sx,sy:n.sy,sz:n.sz,tLength:n.tLength,tSpan:n.tSpan,belly:n.belly,light:n.cls===`light`}))}return this.accs.set(n,r),r}update(e,t){let n=performance.now();this.updateNow(e,t),this.ms+=performance.now()-n,this.counts.ms+=(this.ms-this.counts.ms)*.05}updateNow(e,t){let n=e.accidents??[];if(!n.length&&!this.busy)this.end();else{for(let[e,t]of this.wrecks){if(t.seen===this.frame)continue;t.gone<0&&(t.gone=(t.acc?this.accs.get(t.acc)?.acc.cleared:void 0)??this.rt);let n=(this.rt-t.gone)/i0;n>=1||n<0?this.wrecks.delete(e):this.drawWreckVis(t,n*n)}for(let r of n){let n=this.accVis(e,r);if(n.over)continue;let i=this.rt-r.at;if(!(i<-1)){if(r.kind===`surface`){let t=r.cleared===void 0?1/0:r.cleared-r.at;!this.crews(e,n,i,t)&&Number.isFinite(t)&&(n.over=!0)}else r.kind===`midair`?this.midair(n,i):this.fuel(e,n,i,t)}}if(this.accs.size>n.length){let e=new Set(n.map(r0));for(let t of this.accs.keys())e.has(t)||this.accs.delete(t)}this.end()}}end(){this.smoke.end(),this.flames.end(),this.burnt.end(),this.glow.end(),this.debris.count=this.nDebris,this.debris.visible=this.nDebris>0,this.nDebris&&(this.debris.instanceMatrix.needsUpdate=!0,this.debris.instanceColor.needsUpdate=!0),this.trucks.count=this.nTrucks,this.trucks.visible=this.nTrucks>0,this.nTrucks&&(this.trucks.instanceMatrix.needsUpdate=!0),this.counts.trucks=this.nTrucks,this.counts.smoke=this.smoke.n,this.counts.flames=this.flames.n,this.group.visible=this.smoke.n+this.flames.n+this.burnt.n+this.glow.n+this.nDebris+this.nTrucks>0}crews(e,n,r,i){let a=e.crews?.find(e=>e.id===n.acc.id&&e.at===n.acc.at);if(!a||a.drives.length!==n.runs.length||a.done)return!1;let o=1/0;for(let e of a.drives)o=Math.min(o,e.parked);Number.isFinite(o)&&(n.foam=o+4);let s=n.foam+110,c=!1;for(let e=0;e<n.runs.length;e++){let o=n.runs[e],l=k(o,a.drives[e],r,i,t,n.poses[e]);if(l.state===0){(r<o.leave||!Number.isFinite(i))&&(c=!0);continue}if(c=!0,this.nTrucks>=24)continue;let u=this.o;u.position.set(l.x,0,l.z),u.rotation.set(0,id(l.hdg),0,`YXZ`),u.scale.set(1,1,1),u.updateMatrix(),this.trucks.setMatrixAt(this.nTrucks++,u.matrix);let d=Math.sin(l.hdg*Z),f=-Math.cos(l.hdg*Z);if(l.state!==3){let t=(this.rt+e*.37)%.6,n=l.x+d*4.75,r=l.z+f*4.75;t<.12?this.lights.add(n-f*.7,3.55,r+d*.7,.25,.45,1,1.3):t>.3&&t<.42&&this.lights.add(n+f*.7,3.55,r-d*.7,.25,.45,1,1.3)}if(l.v>1)for(let e of[-1,1])this.lights.add(l.x+d*5.75-f*e*1.1,1.7,l.z+f*5.75+d*e*1.1,1,.96,.86,.9);let p=a.drives[e].parked;if(l.state===2&&r>p+3&&r<s&&r<i){let t=Math.min(1,(r-p-3)/1.5)*Math.min(1,(s-r)/6),i=l.x+d*-fp.z-f*fp.x,a=l.z+f*-fp.z+d*fp.x;this.foamArc(i,fp.y,a,n.cx+o.aimX,n.cz+o.aimZ,n.seed+e*97,t)}}return c}midair(e,t){let n=e.midair;if(!n)return;if(t>1020){e.over=!0;return}this.counts.sites++;let r=t>900?1-(t-900)/120:1;this.fireball(n.x,n.y,n.z,t,4.2,e.seed);let i=this.o,a=this.bp;for(let o=0;o<n.fallers.length;o++){let s=n.fallers[o],c=Math.min(t,s.tLand);J1(s.x,s.y,s.z,s.vx,s.vy,s.vz,s.k,c,a);let l=t>=s.tLand;if(!s.major){if(this.nDebris>=700)continue;if(i.position.set(a.x,l?s.size*.08:Math.max(.2,a.y),a.z),!l&&o%3==0&&c<40){let e=Math.max(0,1-c/40);this.flames.add(a.x,a.y,a.z,3+s.size*2,1,.55,.15,.7*e,s.a0);let t=.12*(.28+.72*this.day);this.smoke.add(a.x-s.vx*.3,a.y+3,a.z-s.vz*.3,6+s.size*3,t,t,t,.35*e,s.a0*3)}i.rotation.set(s.a0+s.wx*c,s.a0*1.7+s.wy*c,s.wz*c,`YXZ`),i.scale.set(s.size,s.size*.3,s.size*.7),i.updateMatrix(),this.debris.setMatrixAt(this.nDebris,i.matrix),this.debris.setColorAt(this.nDebris++,this.debrisShade(s.shade,.6));continue}let u=e.types[s.ac];if(u){if(!l)this.drawSection(u,e.liveries[s.ac],s,a.x,a.y,a.z,c,e.seed+o,0),this.flamesAt(a.x,a.y-3,a.z,1.3,e.seed+o*11),this.trail(s,t,e.seed+o*17);else{this.drawSection(u,e.liveries[s.ac],s,s.lx,0,s.lz,s.tLand,e.seed+o,1-r),this.trail(s,t,e.seed+o*17);let n=t-s.tLand;this.fireball(s.lx,4,s.lz,n,.55,e.seed+o*23);let i=G1(n,-1)*r;if(i>.01){this.flamesAt(s.lx,.5,s.lz,i,e.seed+o*29),this.flamesAt(s.lx+6,.3,s.lz-4,i*.6,e.seed+o*37);let t=Math.min(1,i)*(.18+.6*this.night);this.glow.add(s.lx,s.lz,70,70,0,t,.45*t,.12*t,1,e.seed+o)}this.burnt.add(s.lx,s.lz,u.span*.7,u.length*.7,s.a0/Z%360,.035,.03,.028,.75*r,e.seed+o),this.column(s.lx,2,s.lz,e.seed+o*41,n,-1,.85,r)}}}}drawSection(e,t,n,r,i,a,o,s,c){let l=this.d,u=.12*e.tLength;l.model=e.model,l.cls=e.cls,l.sx=e.sx,l.sy=e.sy,l.sz=e.sz,l.span=e.span,l.length=e.length,l.livery=t,l.gear=.1,l.flap=.3,l.spoiler=.5,l.fan=0,l.x=r,l.z=a;let f=i<=0;l.hdg=((n.a0/Z+(f?0:n.wy*o*20))%360+360)%360,l.pitch=f?-4+8*d(s,1):n.wx*o*25%360,l.roll=f?-15+30*d(s,2):n.wz*o*25%360,l.y=f?-e.belly*e.sy*.85:i;let p=n.part===0?[0,0,-1,-u,0,0,0,-1]:[0,0,1,u,0,0,0,-1];this.fleet.addWreck(l,p,.75,c,s)}trail(e,t,n){let r=.25,i=Math.floor(Math.min(t,e.tLand)/r)*r,a=this.bp,o=.28+.72*this.day;for(let s=0;s<120;s++){let c=i-s*r;if(c<0)break;let l=t-c;if(l>30)break;J1(e.x,e.y,e.z,e.vx,e.vy,e.vz,e.k,c,a);let u=d(n,s+Math.floor(c/r)*3),f=.1*o;this.smoke.add(a.x+this.windX*this.windMs*l*.7,a.y+l*.8,a.z+this.windZ*this.windMs*l*.7,14+l*3.5,f,f,f,.45*Math.min(1,l*3)*(1-l/30)**1.3,u*6.28)}}fuel(e,t,n,i){let a=t.glide,o=t.types[0];if(!a||!o)return;let s=t.acc,c=r(s,e.aircraft),l=s.cleared===void 0?c?1/0:900:s.cleared-s.at-a.tLand,u=s.cleared===void 0?120:i0;if(n>a.tLand+Math.max(0,l)+u){t.runs.length&&this.crews(e,t,n-a.tLand,l)||(t.over=!0);return}if(this.counts.sites++,n<a.tLand){let e=this.gp;f(a,n,e);let r=this.d;r.model=o.model,r.cls=o.cls,r.sx=o.sx,r.sy=o.sy,r.sz=o.sz,r.span=o.span,r.length=o.length,r.livery=t.liveries[0],r.x=e.x,r.y=e.y,r.z=e.z,r.hdg=e.hdg??a.hdg,r.pitch=e.pitch;let s=this.gq;f(a,n+1,s),r.roll=Math.max(-25,Math.min(25,Xu(r.hdg,s.hdg??r.hdg)*8)),r.gear=0,r.flap=.25,r.spoiler=0,r.reverse=0,r.fan=0,r.onGround=!1,r.lit.nav=!0,r.lit.strobe=!0,r.selected=!1,r.tug=!1,r.smoke=!1,r.spray=!1,r.lod=1,r.rt=this.rt,r.speed=a.v,this.fleet.add(r,i);return}let d=n-a.tLand,p=d>l?Math.max(0,1-(d-Math.max(0,l))/u):1;this.fireball(a.lx,5,a.lz,d,.8,t.seed),t.runs.length&&this.crews(e,t,d,l);let m=t.runs.length&&Number.isFinite(t.foam)?t.foam:-1;t.wreck&&this.drawWreckAt(t.wreck,o,t.liveries[0],t.seed,a.lx,a.lz,d,m,1-p,1)}dispose(){this.smoke.dispose(),this.flames.dispose(),this.burnt.dispose(),this.glow.dispose(),this.debrisGeo.dispose(),this.debrisMat.dispose(),this.debris.dispose(),this.truckGeo.dispose(),this.truckMat.dispose(),this.trucks.dispose()}setNight(e){this.truckMat.emissive.setRGB(.05*e,.05*e,.05*e),this.debrisMat.emissive.setRGB(.02*e,.02*e,.02*e)}},s0=140,c0=45,l0=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function u0(e,t,n,r){let i=1/0,a=-1/0,o=1/0,s=-1/0;for(let c=0;c<t;c++){let t=e[c],l=t.dot(n),u=t.dot(r);l<i&&(i=l),l>a&&(a=l),u<o&&(o=u),u>s&&(s=u)}return{x0:i,x1:a,y0:o,y1:s}}function d0(e){return 2**(Math.ceil(Math.log2(Math.max(1,e))*8)/8)}var f0=[[-1,-1],[1,-1],[1,1],[-1,1]],p0=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]],m0=class{light;pts=Array.from({length:40},()=>new G);corners=Array.from({length:8},()=>new G);fwd=new G;right=new G;up=new G;lx=new G;ly=new G;lz=new G;c=new G;dir=new G;size=0;range=0;soft=1;get mapSize(){return this.size}get reach(){return this.size?this.range:0}texel=1;weatherK=1;constructor(e){this.light=e,e.castShadow=!0,e.shadow.autoUpdate=!0}configure(e,t,n){if(this.range=t,this.soft=n,e===this.size)return;this.size=e;let r=this.light.shadow;r.map&&=(r.map.dispose(),null),r.mapSize.set(Math.max(1,e),Math.max(1,e)),this.light.shadow.intensity=+!!e}update(e,t,n){let r=this.light.shadow,i=this.size?l0(1.5,9,n):0;if(r.intensity=i*.92*this.weatherK,r.autoUpdate=i>.01,this.dir.copy(t),this.dir.y<.06&&(this.dir.y=.06),this.dir.normalize(),!r.autoUpdate){this.light.target.position.set(0,0,0),this.light.position.copy(this.dir).multiplyScalar(1e3),this.light.updateMatrixWorld(),this.light.target.updateMatrixWorld();return}let a=e.matrixWorld.elements;this.right.set(a[0],a[1],a[2]).normalize(),this.up.set(a[4],a[5],a[6]).normalize(),this.fwd.set(-a[8],-a[9],-a[10]).normalize();let o=Math.tan(e.fov*Math.PI/360),s=o*e.aspect,c=e.position,l=this.corners,u=0;for(let t of[e.near,this.range])for(let[e,n]of f0)l[u++].copy(c).addScaledVector(this.fwd,t).addScaledVector(this.right,e*s*t).addScaledVector(this.up,n*o*t);let d=0,f=this.pts;for(let e of l)e.y>=0&&e.y<=c0&&f[d++].copy(e);for(let[e,t]of p0){let n=l[e],r=l[t];for(let e of[0,c0])(n.y-e)*(r.y-e)<0&&f[d++].copy(n).lerp(r,(e-n.y)/(r.y-n.y))}if(d<3)for(let[e,t]of f0)f[d++].set(c.x+e*50,0,c.z+t*50);this.lz.copy(this.dir),this.lx.set(0,1,0).cross(this.lz).normalize(),this.ly.copy(this.lz).cross(this.lx);let p=u0(f,d,this.lx,this.ly),m=d0((p.x1-p.x0)*1.04+8),h=d0((p.y1-p.y0)*1.04+8),g=m/this.size,_=h/this.size,v=Math.round((p.x0+p.x1)/2/g)*g,y=Math.round((p.y0+p.y1)/2/_)*_;this.texel=Math.max(g,_);let b=1/0,x=-1/0;for(let e=0;e<d;e++){let t=this.pts[e],n=t.dot(this.lz);n<b&&(b=n);let r=n+(s0-t.y)/this.lz.y;r>x&&(x=r)}x+=20,this.c.copy(this.lx).multiplyScalar(v).addScaledVector(this.ly,y).addScaledVector(this.lz,x);let S=x-b+20,C=r.camera;C.left=-m/2,C.right=m/2,C.bottom=-h/2,C.top=h/2,C.near=.5,C.far=S,C.updateProjectionMatrix(),this.light.position.copy(this.c),this.light.target.position.copy(this.c).addScaledVector(this.lz,-1),this.light.updateMatrixWorld(),this.light.target.updateMatrixWorld(),r.radius=Math.min(6,Math.max(1,this.soft/this.texel)),r.bias=-.12/S,r.normalBias=this.texel*.8}dispose(){this.light.shadow.map?.dispose(),this.light.shadow.map=null}},h0=.25,g0=class{gl;ext;pending=[];free=[];active=null;ms=0;samples=0;constructor(e){this.gl=e,this.ext=e?.getExtension(`EXT_disjoint_timer_query_webgl2`)??null}get supported(){return!!this.ext}begin(){let e=this.gl;if(!e||!this.ext||this.active||this.pending.length>=4)return;let t=this.free.pop()??e.createQuery();t&&(e.beginQuery(this.ext.TIME_ELAPSED_EXT,t),this.active=t)}end(){this.gl&&this.ext&&this.active&&(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.pending.push(this.active),this.active=null)}poll(){let e=this.gl;if(e&&this.ext)for(;this.pending.length;){let t=this.pending[0];if(!e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE))break;let n=e.getParameter(this.ext.GPU_DISJOINT_EXT),r=e.getQueryParameter(t,e.QUERY_RESULT);if(this.pending.shift(),this.free.push(t),n)continue;let i=r/1e6;this.ms=this.samples?this.ms+(i-this.ms)*Math.max(.05,1/(this.samples+1)):i,this.samples++}}reset(){this.ms=0,this.samples=0,this.free.push(...this.pending),this.pending=[]}lost(){this.pending=[],this.free=[],this.active=null,this.ms=0,this.samples=0}},_0=class{dpr;floor;cap;timed;refresh=16.7;frames=0;slow=0;windowAt=-1;quickSince=0;upAt=-1e9;upFrom=0;failed=new Map;noMsaa=!1;upWait=2e4;windowMs=500;slowRun=0;startAt=-1;constructor(e,t,n,r=!1){this.dpr=e,this.floor=t,this.cap=n,this.timed=r}frame(e){e<=0||e>250||(e<this.refresh*.92&&e>5?this.refresh=Math.max(6,e):this.refresh+=(Math.min(e,17)-this.refresh)*.002,this.frames++,e>this.refresh*1.5&&this.slow++)}decide(e,t){if(this.windowAt<0&&(this.windowAt=e,this.quickSince=e),this.startAt<0&&(this.startAt=e),e-this.windowAt<this.windowMs)return null;if(e-this.startAt<4e3||this.timed&&t===null)return this.windowAt=e,this.frames=0,this.slow=0,this.quickSince=e,null;let n=this.frames?this.slow/this.frames:0;this.windowAt=e,this.frames=0,this.slow=0;let r=t===null||t>this.refresh*.75,i=n>.1;if(this.slowRun=i?this.slowRun+1:0,i&&(this.quickSince=e),i&&this.upFrom&&e-this.upAt<2e3)return this.failed.set(this.dpr,this.upFromGpu),this.upWait=Math.min(12e4,this.upWait*2),this.set(this.upFrom,e);if(this.slowRun<2){if(i)return null}else if(r&&this.dpr>this.floor)return this.set(Math.max(this.floor,this.dpr-h0),e);if(this.slowRun>=2&&r&&!this.noMsaa)return this.noMsaa=!0,this.set(this.dpr,e);if(!i&&this.dpr<this.cap&&e-this.quickSince>this.upWait&&e-this.upAt>this.upWait){let n=Math.min(this.cap,this.dpr+h0),r=this.failed.get(n);if(!(t!==null&&t*(n/this.dpr)**2>this.refresh*1.15)&&(r===void 0||t!==null&&t<r*.75))return this.upFrom=this.dpr,this.upFromGpu=t??0,this.upAt=e,this.dpr=n,this.quickSince=e,n}return this.upFrom&&e-this.upAt>=2e3&&(this.upFrom=0),null}upFromGpu=0;set(e,t){return this.dpr=e,this.upFrom=0,this.quickSince=t,this.frames=0,this.slow=0,this.slowRun=0,e}reset(e,t){this.dpr=e,this.cap=t,this.failed.clear(),this.noMsaa=!1,this.upFrom=0,this.upWait=2e4,this.windowAt=-1,this.startAt=-1}};function v0(e,t){return e>32e5?0:t}var y0={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},b0=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},x0=new hs(-1,1,1,-1,0,1),S0=new class extends Zr{constructor(){super(),this.setAttribute(`position`,new zr([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new zr([0,2,0,0,2,0],2))}},C0=class{constructor(e){this._mesh=new Vi(S0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,x0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},w0=class extends b0{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ko?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Eo.clone(e.uniforms),this.material=new ko({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new C0(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},T0=class extends b0{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},E0=class extends b0{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},D0=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new W);this._width=n.width,this._height=n.height,t=new vn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ve}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new w0(y0),this.copyPass.material.blending=0,this.timer=new Cs}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}T0!==void 0&&(r instanceof T0?n=!0:r instanceof E0&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new W);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},O0=class extends b0{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new q}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},k0={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new q(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},A0=class e extends b0{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new W(256,256):new W(e.x,e.y),this.clearColor=new q(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new vn(i,a,{type:ve,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new vn(i,a,{type:ve,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new vn(i,a,{type:ve,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=k0;this.highPassUniforms=Eo.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ko({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new W(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Eo.clone(y0.uniforms),this.blendMaterial=new ko({uniforms:this.copyUniforms,vertexShader:y0.vertexShader,fragmentShader:y0.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new q,this._oldClearAlpha=1,this._basic=new ki,this._fsQuad=new C0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new W(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new ko({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new W(.5,.5)},direction:{value:new W(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new ko({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};A0.BlurDirectionX=new W(1,0),A0.BlurDirectionY=new W(0,1);var j0={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},M0=class extends b0{constructor(){super(),this.isOutputPass=!0,this.uniforms=Eo.clone(j0.uniforms),this.material=new Ao({name:j0.name,uniforms:this.uniforms,vertexShader:j0.vertexShader,fragmentShader:j0.fragmentShader}),this._fsQuad=new C0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},an.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},N0=`
vec3 CustomToneMapping( vec3 color ) {
  float k = clamp( ( toneMappingExposure - 1.0 ) * 8.0, 0.0, 1.0 );
  if ( k <= 0.0 ) return color;
  const float knee = 0.8;
  vec3 over = max( color - knee, 0.0 );
  vec3 sh = knee + ( 1.0 - knee ) * ( 1.0 - exp( -over / ( 1.0 - knee ) ) );
  return mix( color, sh, k * step( knee, color ) );
}`,P0=!1,F0=`
	#ifdef FOG_EXP2

		float fogLin = fogDensity * 0.3 * ( 1.0 - smoothstep( 7.4e-5, 8.2e-5, fogDensity ) );
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth - fogLin * max( vFogDepth - 4000.0, 0.0 ) );

	#else`;function I0(){P0||(P0=!0,Y.tonemapping_pars_fragment=Y.tonemapping_pars_fragment.replace(`vec3 CustomToneMapping( vec3 color ) { return color; }`,N0),Y.fog_fragment=Y.fog_fragment.replace(/#ifdef FOG_EXP2\s*float fogFactor = 1\.0 - exp\( - fogDensity \* fogDensity \* vFogDepth \* vFogDepth \);\s*#else/,F0))}function L0(e,t=1.125){return 1+(t-1)*Math.min(1,Math.max(0,e))}var R0=class{renderer;composer=null;pass=null;render0=null;w=1;h=1;dpr=1;scale=.5;samples=4;constructor(e){this.renderer=e}configure(e,t){(e!==this.scale||t!==this.samples)&&(this.scale=e,this.samples=t,this.dispose())}setSize(e,t,n){this.w=e,this.h=t,this.dpr=n,this.composer&&this.sizeAll()}sizeAll(){this.composer&&this.pass&&(this.composer.setPixelRatio(this.dpr),this.composer.setSize(this.w,this.h),this.pass.setSize(Math.max(1,Math.round(this.w*this.dpr*this.scale)),Math.max(1,Math.round(this.h*this.dpr*this.scale))))}build(e,t){let n=new vn(1,1,{type:ve,samples:this.samples}),r=new D0(this.renderer,n);this.render0=new O0(e,t),this.pass=new A0(new W(256,256),.8,.4,.72);let i=this.pass.materialHighPassFilter;i.fragmentShader=i.fragmentShader.replace(`vec4 texel = texture2D( tDiffuse, vUv );`,`vec4 texel = texture2D( tDiffuse, vUv ); texel.rgb = clamp( texel.rgb, 0.0, 64.0 ); if ( any( isnan( texel.rgb ) ) ) texel.rgb = vec3( 0.0 );`),r.addPass(this.render0),r.addPass(this.pass),r.addPass(new M0),this.composer=r,this.sizeAll()}render(e,t,n,r){if(n<=.01){this.renderer.render(e,t);return}this.composer||this.build(e,t);let i=this.composer;(i.renderTarget2.width!==i.renderTarget1.width||i.renderTarget2.height!==i.renderTarget1.height)&&this.sizeAll();let a=this.pass;a.strength=n,a.threshold=r,this.render0.camera=t,this.composer.render()}dispose(){if(this.composer){this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose();for(let e of this.composer.passes)e.dispose();this.composer.dispose(),this.composer=null,this.pass=null,this.render0=null}}},z0=22e3,B0=360;function V0(e,t=B0,n=700){let r=new Float32Array(t),i=e>>>0||1,a=()=>(i=Math.imul(i,0x41c64e6d)+12345>>>0,(i>>>8)/16777216),o=[[5,.5],[13,.28],[37,.15],[97,.07]],s=o.map(([e])=>Array.from({length:e},a));for(let e=0;e<t;e++){let i=0;o.forEach(([n,r],a)=>{let o=e/t*n,c=Math.floor(o),l=o-c;l=l*l*(3-2*l);let u=s[a][c%n]+(s[a][(c+1)%n]-s[a][c%n])*l;i+=u*r}),r[e]=Math.min(1,Math.max(0,(i-.25)/.5))**1.3*n}return r}var H0=class{mesh;mat=new ki({color:8952232,fog:!1,depthTest:!1,depthWrite:!1,side:2});c=new q;constructor(e){let t=V0(e),n=[];for(let e=0;e<B0;e++){let r=e/B0*Math.PI*2,i=(e+1)/B0*Math.PI*2,a=t[e],o=t[(e+1)%B0],s=Math.sin(r)*z0,c=-Math.cos(r)*z0,l=Math.sin(i)*z0,u=-Math.cos(i)*z0;n.push(s,-60,c,l,-60,u,l,o,u,s,-60,c,l,o,u,s,a,c)}let r=new Zr;r.setAttribute(`position`,new J(new Float32Array(n),3)),this.mesh=new Vi(r,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-50}follow(e,t){this.mesh.position.set(e,0,t)}setColor(e,t){this.c.setHex(e);let n=.86-.1*t;this.mat.color.setRGB(this.c.r*n*.97,this.c.g*n,this.c.b*n*1.02)}dispose(){this.mesh.geometry.dispose(),this.mat.dispose()}},U0=[[-.5,-1,0,-8],[0,-1,10,-22],[-1,-1,-10,-22],[-.5,-2,0,-30],[0,-.5,16,-4],[-1,-.5,-16,-4],[0,-2,16,-38],[-1,-2,-16,-38],[-.5,0,0,16]];function W0(e,t){let n=U0[t];e.x=e.ax+n[0]*e.w+n[2],e.y=e.ay+n[1]*e.h+n[3]}function G0(e,t,n,r,i,a){let o=n+i+2,s=r+a+2,c=n-2,l=r-2;for(let n=0;n<t;n++){let t=n*4;if(c<e[t+2]&&o>e[t]&&l<e[t+3]&&s>e[t+1])return!0}return!1}function K0(e,t,n,r,i=0,a=1/0,o=1/0){for(let e=0;e<t;e++)n[e]=e;for(let r=1;r<t;r++){let t=n[r],i=e[t].pri,a=r-1;for(;a>=0&&e[n[a]].pri<i;)n[a+1]=n[a],a--;n[a+1]=t}let s=0;for(let c=0;c<t;c++){let t=e[n[c]],l=-1;for(let e=-1;l<0&&e<U0.length;e++){let n=e<0?0:e===0?t.prev:e;n<0||n>=U0.length||e>0&&(n===t.prev||n===0)||(W0(t,n),t.y>=i&&t.x>=0&&t.x+t.w<=a&&t.y+t.h<=o&&!G0(r,s,t.x,t.y,t.w,t.h)&&(l=n))}if(l<0){t.slot=0,t.clear=!1,W0(t,0),t.x+t.w>a&&(t.x=a-t.w),t.x<0&&(t.x=0);continue}t.slot=l,t.clear=!0;let u=s*4;r[u]=t.x,r[u+1]=t.y,r[u+2]=t.x+t.w,r[u+3]=t.y+t.h,s++}}function q0(e,t,n,r){if(n)return 1e9;let i=Math.max(1,e)*(t?.6:1);return(r?1e6:0)+1e5/i}function J0(e,t){return{w:Math.max(e,t)*6.7+9,h:29}}function Y0(e,t,n,r){r.clear();for(let e=0;e<n;e++)(t[e].alert||t[e].call)&&r.add(t[e].cs);if(e<0||e>=n)return r;let i=t[e];if(r.add(i.cs),!i.runway)return r;let a=-1,o=-1;for(let s=0;s<n;s++){if(s===e)continue;let n=t[s];n.runway===i.runway&&((n.onRunway||n.cleared)&&r.add(n.cs),n.finalNm<0||(i.finalNm>=0?(n.finalNm<i.finalNm&&(a<0||n.finalNm>t[a].finalNm)&&(a=s),n.finalNm>=i.finalNm&&(o<0||n.finalNm<t[o].finalNm)&&(o=s)):(i.onRunway||i.cleared)&&(o<0||n.finalNm<t[o].finalNm)&&(o=s)))}return a>=0&&r.add(t[a].cs),o>=0&&r.add(t[o].cs),r}function X0(e,t,n,r){return e.selected?!0:n?t!==`look`&&r||!e.inRange?e.relevant:e.px>=7||e.relevant:!1}var Z0=40,Q0={accidents:[]},$0=new Set([`taxi`,`holding`,`lineup`,`takeoff`,`rollout`,`wreck`]),ev=new Set([`taxi`,`holding`,`lineup`]),tv=22,nv=10,rv=15,iv=2,av=4,ov=16e3,sv=90,cv=sm(),lv=e=>String(Math.max(0,Math.round(e))).padStart(3,`0`),uv=class{host;labelLayer;renderer;scene=new ir;camera=new ms(50,1,1,6e4);rig=new Cd;sky=new j1;hemi=new ns(0xffffff,4473924,1);sun=new _s(0xffffff,2);moon=new _s(9414344,.2);fog=new rr(0x9fb5c8,5e-5);shadows=new m0(this.sun);gfx=D.medium;gfxAuto=!1;gfxCheckAt=0;offGfx;bloom;gpu;governor;weather=`fair`;offWeather;glareTex=fv();glare=new Si(new ci({map:this.glareTex,blending:2,transparent:!0,depthWrite:!1,fog:!1}));fogBase=new q;fogSun=new q;fogSunK=0;glareK=0;horizon;sunElev=0;liveLights=new tm(2400);fleet=new oh(this.liveLights);crash;wreckAt={x:0,y:0,z:0};taxiLines=null;runwayLines=[];queuePaths=new Map;queuePathFor=e=>{if(!this.taxiLines)return null;let t=this.queuePaths.get(e.id);return t===void 0&&this.queuePaths.set(e.id,t=ph(e,this.taxiLines,this.runwayLines)),t};airport=null;scenery=null;sceneryMs=0;tracks=new Map;clock=new $u(.25);types=new Map;pose={x:0,y:0,h:0,hdg:0,fpa:0,turn:0,speed:0};probe=null;probeRec={cs:``,x:0,y:0,z:0,hdg:0,pitch:0,roll:0,gear:0,onGround:!1,phase:``,mode:``,simX:0,simY:0,simHdg:0,gs:0,alt:0,h:0,tug:!1,kind:``,length:0,span:0,mainX:0,mainZ:0};draw=Gm();li={phase:``,kind:``,onGround:!0,alt:0,aglFt:0,speed:0,ias:0,parked:!1,pushing:!1,starting:!1,pushIn:NaN,awaitingPush:!1,parkedFor:NaN,takeoffClearance:!1,crossing:!1,usRules:!1,gear:1,night:0,rt:0};anims=new Map;decor=[];showroom=null;ai={phase:``,kind:``,aglFt:0,ias:0,onLoc:!1,distNm:0,minClean:0,appSpeed:0,parked:!1,vacated:!1,climbing:!1,rt:0,simT:0,h:0,fpa:0,bank:0,vr:0,climbFpm:0,rotateIn:NaN,rotS:4,heavy:!1,cls:``,running:!1,starting:!1,flareFt:25,windKt:0,gustKt:0,fixedGear:!1,props:!1,seed:0};traffic=[];relevant=new Set;relevantAt=-1e9;selBox=null;selBoxShown=!1;target={x:0,y:0,z:0,hdg:0,size:40};shown=[];nShown=0;labels=[];labelByCs=new Map;boxes=Array.from({length:sv},()=>({ax:0,ay:0,w:0,h:0,pri:0,prev:-1,slot:0,x:0,y:0,clear:!0}));boxLabel=Array(sv).fill(null);boxDepth=new Float32Array(sv);order=new Int32Array(sv);rects=new Float32Array(360);labelFrame=0;lastLabelT=0;v=new G;sunDir=new G;skyColor=new q;site;towerVp;presets;presetIdx=-1;props;raf=0;running=!1;last=0;frameNo=0;renders=0;lastSimT=-1;width=1;height=1;ro;hudRo;hudBottom=Z0;dpr=1;dprCap=1;avgFrame=16.7;avgCpu=2;skyAt=-1e9;keys=new Set;drag=null;disposed=!1;hasTarget=!1;lastState=``;climate;onState=null;constructor(e,t,n){this.host=e,this.labelLayer=t,this.props=n;let r=n.sim.ap;this.site=y[r.icao]?.tower??Og,this.presets=Ig(r,n.sim.config),r.runways[0]&&rg(r.runways[0].trueHdg);{let e=Dg(n.sim.clock?.()??Date.now());this.climate=Eg(r.icao,this.site.lat,e.month,e.day),sg(this.climate)}I0(),this.renderer=new Ju({antialias:!0,powerPreference:`high-performance`,alpha:!1,stencil:!1}),this.renderer.toneMapping=5,this.renderer.toneMappingExposure=1,this.renderer.shadowMap.type=1,this.renderer.info.autoReset=!1,this.bloom=new R0(this.renderer),this.gpu=new g0(this.renderer.getContext()),this.governor=new _0(1,1,1,this.gpu.supported);let i=n.gfx??E(location.search),a=j(),o=i??a??x(dv(this.renderer),navigator.hardwareConcurrency,/Mobi|Android|iPad|iPhone/.test(navigator.userAgent));this.gfxAuto=!i&&(!a||!M()),this.applyGfx(D[o]),n.gfx||ee(o),this.offGfx=C(e=>{!this.props.gfx&&e!==this.gfx.level&&this.applyGfx(D[e])});let s=new URLSearchParams(location.search).get(`weather`);this.weather=s===`clear`||s===`overcast`||s===`fair`?s:T(),this.offWeather=A(e=>{this.weather=e,this.skyAt=-1e9}),this.horizon=new H0([...r.icao].reduce((e,t)=>Math.imul(e^t.charCodeAt(0),16777619)>>>0,0x811c9dc5)),this.horizon.mesh.visible=this.gfx.detail>0,this.scene.add(this.horizon.mesh),this.glare.renderOrder=7,this.glare.frustumCulled=!1,this.glare.visible=!1,this.renderer.setClearColor(329740,1);let c=this.renderer.domElement;c.className=`view3d-canvas`,c.tabIndex=-1,e.classList.add(`view3d-wait`),e.prepend(c),c.addEventListener(`webglcontextlost`,this.onContextLost),c.addEventListener(`webglcontextrestored`,this.onContextRestored),this.camera.rotation.order=`YXZ`,this.scene.fog=this.fog,this.crash=new o0(this.fleet,this.liveLights,e=>this.crashType(e)),this.scene.add(this.glare,this.sky.mesh,this.hemi,this.sun,this.sun.target,this.moon,this.moon.target,this.fleet.group,this.liveLights.points,this.crash.group),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(e);let l=e.querySelector(`.view3d-hud`);this.hudRo=new ResizeObserver(()=>{this.hudBottom=l?Math.max(Z0,l.offsetTop+l.offsetHeight+6):Z0}),l&&this.hudRo.observe(l),this.resize(),this.towerVp=Fg(r,n.sim.config,this.site,this.width/this.height);let u=this.towerVp;this.rig.reset(u.eye,`tower`,u.yaw,u.pitch,u.fov),this.bindInput(c),ne(r.icao).then(e=>{this.disposed||(this.airport=i1(r,e,n.sim.graph??null,this.site,this.climate),this.taxiLines=e?.taxiways??null,this.runwayLines=e?.runways??[],this.queuePaths.clear(),this.scene.add(this.airport.group),this.planDecor(this.airport),this.fleet.prepare(Object.values(_).map(e=>this.perTypeKey(e))),this.warmUp(),this.skyAt=-1e9,this.applyScenery())}),x1(r.icao).then(e=>{this.disposed||(this.scenery=new y1(e??D1(r),{x:nd(this.site.x),z:rd(this.site.y)},this.gfx.treeDensity,this.climate),this.scene.add(this.scenery.group),this.skyAt=-1e9,this.applyScenery(),this.warmUp())}),document.addEventListener(`visibilitychange`,this.onVisibility),this.setProps(n)}applyGfx(e){let t=!this.renderer.info.programs?.length;this.gfx=e,this.fleet.lamps=e.lamps,this.dprCap=Math.min(window.devicePixelRatio||1,e.dprCap),this.dpr=Math.min(this.dprCap,Math.max(1,Math.ceil(this.dprCap*.75*4)/4)),this.gpu.reset(),this.governor.reset(this.dpr,Math.max(this.dpr,Math.floor(this.dprCap*.875*4)/4)),this.renderer.setPixelRatio(this.dpr);let n=this.renderer.shadowMap.enabled;this.renderer.shadowMap.enabled=e.shadowMap>0,this.sun.castShadow=e.shadowMap>0,this.shadows.configure(e.shadowMap,e.shadowRange,e.shadowSoft),this.sky.setLayers(e.cloudLayers),this.horizon&&(this.horizon.mesh.visible=e.detail>0),e.bloom?this.bloom.configure(e.bloomScale,this.bloomMsaa()):this.bloom.dispose(),t||(this.resize(),n!==this.renderer.shadowMap.enabled&&this.warmUp())}skyWeather(e){return e&&w(e),this.weather}quality(e){return e&&F(e),this.gfx.level}warmUp(){let e=this.fleet.showAllForCompile(),t=this.crash.showAllForCompile(),n=this.crash.group.visible;this.crash.group.visible=!0;try{this.renderer.compile(this.scene,this.camera)}finally{e(),t(),this.crash.group.visible=n}}applyScenery(){let e=this.props.scenery&&!!this.scenery;this.scenery&&(this.scenery.group.visible=e),this.airport&&(this.airport.grass.visible=!e)}setProps(e){let t=this.props;if(this.props=e,e.scenery!==t.scenery&&this.applyScenery(),e.selected!==t.selected||!this.hasTarget){let t=performance.now();e.selected?(this.rig.mode===`orbit`?this.rig.orbit(t):this.rig.follow(t),this.hasTarget=!0):(this.rig.holdLook(),this.hasTarget=!1)}this.syncLoop()}towerView(){this.towerVp=Fg(this.props.sim.ap,this.props.sim.config,this.site,this.width/this.height);let e=this.towerVp,t=this.rig.eyeId===`tower`&&this.rig.mode===`look`;this.presetIdx=-1,this.rig.lookFrom(e.eye,`tower`,t?this.rig.look.yaw:e.yaw,t?this.rig.look.pitch:e.pitch,e.fov,performance.now()),this.emitState()}toggleChase(){let e=performance.now();this.props.selected&&(this.rig.mode===`orbit`?this.rig.follow(e):this.rig.orbit(e),this.emitState())}follow(){this.props.selected&&(this.rig.follow(performance.now()),this.emitState())}nextPreset(){this.presetIdx++,this.presetIdx>=this.presets.length?this.towerView():this.goPreset(this.presetIdx)}goPreset(e){let t=this.presets[e];t&&(this.presetIdx=e,this.rig.lookFrom(t.eye,t.id,t.yaw,t.pitch,t.fov,performance.now()),this.emitState())}look(e,t,n){this.rig.lookFrom(this.rig.eye,this.rig.eyeId,e,t,n,performance.now()),this.emitState()}cameraNow(){let e=this.camera,t=e.matrixWorld.elements;return{x:e.position.x,y:e.position.y,z:e.position.z,dx:-t[8],dy:-t[9],dz:-t[10],fov:e.fov,mode:this.rig.mode}}stats(){let e=this.renderer.info.render;return{fps:1e3/this.avgFrame,frameMs:this.avgFrame,cpuMs:this.avgCpu,gpuMs:this.gpu.supported?+this.gpu.ms.toFixed(2):null,dpr:this.dpr,calls:e.calls,triangles:e.triangles,aircraft:this.nShown,lod:this.fleet.lodCounts(),puffs:this.fleet.puffs.count,programs:this.renderer.info.programs?.length??0,lights:this.airport?.lights.count??0,scenery:this.scenery&&this.props.scenery?{...this.scenery.counts,ms:this.sceneryMs}:null,crash:{...this.crash.counts},quality:this.gfx.level,shadow:{map:this.shadows.mapSize,reach:this.shadows.reach,texel:+this.shadows.texel.toFixed(2)}}}emitState(){if(!this.onState)return;let e=this.rig,t=e.eyeId===`tower`?`TWR`:this.presets.find(t=>t.id===e.eyeId)?.label??e.eyeId,n=52/e.pose.fov,r={mode:e.mode,eye:t,zoom:Math.round(n*10)/10,presets:this.presets.map(e=>e.label),preset:this.presetIdx},i=JSON.stringify(r);i!==this.lastState&&(this.lastState=i,this.onState(r))}onVisibility=()=>this.syncLoop();syncLoop(){let e=this.props.active&&!document.hidden&&!this.disposed;e&&!this.running?(this.running=!0,this.last=performance.now(),this.raf=requestAnimationFrame(this.frame)):!e&&this.running&&(this.running=!1,cancelAnimationFrame(this.raf))}frame=e=>{if(!this.running)return;this.raf=requestAnimationFrame(this.frame);let t=Math.min(250,Math.max(0,e-this.last));this.last=e,t>0&&t<200&&(this.avgFrame+=(t-this.avgFrame)*.05),this.gpu.poll(),this.adaptQuality(e,t),this.checkGfx(e);let n=performance.now();try{this.step(e,t/1e3)}catch(e){this.frameNo<3&&console.error(`3D view frame failed`,e),this.redraw()}let r=performance.now()-n;this.avgCpu+=(r-this.avgCpu)*.05};checkGfx(e){if(!this.gfxAuto||(this.gfxCheckAt||=e+7e3,e<this.gfxCheckAt||!this.airport))return;this.gfxAuto=!1;let t=this.dpr>1?null:N(this.gfx.level,this.avgFrame);F(t??this.gfx.level,!1)}adaptQuality(e,t){this.governor.frame(t);let n=this.governor.decide(e,this.gpu.supported&&this.gpu.samples>=20?this.gpu.ms:null);n!==null&&(n===this.dpr?(this.gfx.bloom&&this.bloom.configure(this.gfx.bloomScale,this.bloomMsaa()),this.gpu.reset()):(this.dpr=n,this.renderer.setPixelRatio(n),this.resize(!1),this.gpu.reset()))}bloomMsaa(){return this.governor.noMsaa?0:v0(this.width*this.height*this.dpr*this.dpr,this.gfx.msaa)}resize(e=!0){let t=this.host.getBoundingClientRect(),n=Math.max(1,Math.round(t.width)),r=Math.max(1,Math.round(t.height));(n!==this.width||r!==this.height||this.dpr!==this.sizedDpr)&&(this.width=n,this.height=r,this.sizedDpr=this.dpr,this.renderer.setSize(this.width,this.height,!0),this.gfx.bloom&&this.bloom.configure(this.gfx.bloomScale,this.bloomMsaa()),this.bloom.setSize(this.width,this.height,this.dpr),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix(),e&&this.redraw())}redraw(){if(!(!this.drawn||this.lost||this.disposed))try{this.bloom.render(this.scene,this.camera,this.lastBloom,1)}catch{}}sizedDpr=0;drawn=!1;lastBloom=0;lost=!1;onContextLost=e=>{e.preventDefault(),this.disposed||(this.lost=!0,this.drawn=!1,this.gpu.lost(),this.host.classList.add(`view3d-wait`))};onContextRestored=()=>{this.disposed||(this.lost=!1,this.skyAt=-1e9,this.warmUp())};crashType(e){let t=_[e];if(!t)return null;let n=this.perType(t),r=this.fleet.templateOf(n.model,n.cls);return{model:n.model,cls:n.cls,sx:n.sx,sy:n.sy,sz:n.sz,span:n.span,length:n.length,size:n.size,tLength:-2*r.noseZ,tSpan:n.span/n.sx,belly:r.belly}}get usRules(){return this.props.sim.ap.icao.startsWith(`K`)}onRunwayStrip(e,t){for(let n of this.props.sim.ap.runways){let r=n.end.x-n.threshold.x,i=n.end.y-n.threshold.y,a=Math.hypot(r,i);if(a<1e-6)continue;let o=((e-n.threshold.x)*r+(t-n.threshold.y)*i)/a,s=Math.abs((e-n.threshold.x)*i-(t-n.threshold.y)*r)/a;if(o>0&&o<a&&s<30/1852)return!0}return!1}perTypeKey(e){let t=Od(e);return{model:op(e.icao,t),cls:t}}perType(e){let t=e.icao,n=this.types.get(t);if(!n){let r=Od(e),i=op(e.icao,r),o=sp(i)?{sx:1,sy:1,sz:1}:Ad(e,r),s=a(e),c=this.fleet.templateOf(i,r);n={cls:r,model:i,fixedGear:c.fixedGear,props:r===`light`||r===`turboprop`,...o,span:s.span,length:s.length,size:jd(e),noseGearZ:c.noseGearZ,mainGearZ:c.mainGearZ,rMain:c.tyre/2*o.sy,rNose:c.noseTyre/2*o.sy,airbus:/^A3\d/.test(e.icao)||/^A[12]\dN$/.test(e.icao)},this.types.set(t,n)}return n}ingest(e){if(e.t===this.lastSimT)return;this.lastSimT=e.t,this.frameNo++;let t=e.ap.elevation;for(let n of e.aircraft){let r=this.tracks.get(n.callsign);r||(r=new Qu,this.tracks.set(n.callsign,r));let i=!!n.ground||$0.has(n.phase),a=n.approach?.runway??n.runway,o=t;if(a){for(let t of e.ap.runways)if(t.id===a){o=t.elevation;break}}let s=!!n.ground&&!n.ground.pending&&ev.has(n.phase);r.push({t:e.t,x:n.pos.x,y:n.pos.y,h:i?0:od(n.alt,o),hdg:n.hdg,ref:+!!s,slip:n.slip??0}),r.seen=this.frameNo}if(this.switchStopBars(e),this.frameNo%20==0)for(let[e,t]of this.tracks)t.seen>=this.frameNo||(this.tracks.delete(e),this.anims.delete(e))}switchStopBars(e){let t=this.airport;if(!t||!t.field.bars.length)return;let n=[];for(let t of e.aircraft){let r=t.ground,i=t.phase===`lineup`||t.phase===`takeoff`;if(!r&&!i)continue;let a=r?[...r.cleared]:[];if(i){let n=e.ap.runways.find(e=>e.id===t.runway);n&&a.push(n.index)}a.length&&n.push({x:nd(t.pos.x),z:rd(t.pos.y),enter:a})}let r=Wp(t.field.bars,n);t.field.bars.forEach((e,n)=>t.lights.setGroup(e.group,r[n]))}step(t,n){let{sim:r,selected:i}=this.props;this.ingest(r);let a=this.clock.advance(n,r.paused||r.ended?0:r.speed,r.t);if(this.keys.size){let e=55*n,t=0,r=0;this.keys.has(`ArrowLeft`)&&(t-=e),this.keys.has(`ArrowRight`)&&(t+=e),this.keys.has(`ArrowUp`)&&(r+=e*.7),this.keys.has(`ArrowDown`)&&(r-=e*.7),(t||r)&&this.rig.nudge(t,r),this.keys.has(`PageUp`)&&this.rig.zoom(Math.exp(-1.6*n)),this.keys.has(`PageDown`)&&this.rig.zoom(Math.exp(1.6*n))}this.fleet.markSelection=this.rig.mode!==`orbit`,this.fleet.setRealShadows(this.shadows.reach,this.camera.position),this.fleet.begin(),this.liveLights.begin(),this.crash.begin(a,r.wind),this.nShown=0;let l=null,u=this.pose,d=this.draw,f=this.camera,m=this.height/(2*Math.tan(f.fov*Z/2)),g=this.showroom||r.graph?null:gh(r.aircraft,r.ap.runways,this.queuePathFor);for(let n of this.showroom?[]:r.aircraft){if(n.phase===`done`||Math.abs(n.pos.x)>tv||Math.abs(n.pos.y)>tv)continue;if(n.phase===`wreck`){let e=this.crash.drawWreck(r,n,this.wreckAt);if(e<0)continue;let t=this.perType(n.type).size;if(d.x=this.wreckAt.x,d.y=this.wreckAt.y,d.z=this.wreckAt.z,n.callsign===i){let r=this.target;r.x=d.x,r.y=d.y+e*.3,r.z=d.z,r.hdg=n.hdg,r.size=t,l=r}this.markShown(n,d,e*.8,t,!1);continue}let _=this.tracks.get(n.callsign);if(!_||!_.sample(a,u))continue;let v=this.perType(n.type),y=n.ground,b=u.h<.5,x=this.anims.get(n.callsign);x||(x=new Zh,x.seed=Uh(n.callsign),this.anims.set(n.callsign,x));let S=!!y&&(y.mode===`parked`||!y.mode&&y.arrivedAt!==void 0),C=y?.mode===`push`||!!y?.pushTurn,w=y?.mode===`start`,T=n.kind!==`departure`&&(!!n.approach?.gs||n.vfr?.leg===`final`),E=b?0:Math.atan(u.speed*u.turn*Z/9.81)*180/Math.PI+(T?Ph(u.slip??0):0),D=x.last<0?0:Math.max(0,Math.min(2,a-x.last)),k=this.ai;if(k.phase=n.phase,k.kind=n.kind,k.aglFt=b?0:u.h/.3048,k.ias=n.ias,k.onLoc=!!n.approach?.loc,k.distNm=Math.hypot(n.pos.x,n.pos.y),k.minClean=n.type.minClean,k.appSpeed=n.type.appSpeed,k.parked=S||C||w,k.vacated=n.phase===`taxi`||n.phase===`holding`,k.rt=a,k.simT=r.t,k.h=u.h,k.fpa=u.fpa,k.climbing=u.fpa>1.5,k.bank=Math.max(-28,Math.min(28,E)),k.vr=n.type.vr,k.climbFpm=n.type.climbFpm,k.rotS=o(n.type).s,k.rotateIn=NaN,n.phase===`takeoff`){let e=s(r.ap,n.runway);e&&(k.rotateIn=c(n.type,n.ias,n.gs,O(r.wind,e.trueHdg),p(n,e)))}k.heavy=n.type.wake===`H`||n.type.wake===`J`,k.cls=v.cls,k.running=!S&&!C,k.starting=w,k.flareFt=e(n.type.wake),k.windKt=r.wind.speed,k.gustKt=r.wind.gust??0,k.fixedGear=v.fixedGear,k.props=v.props,k.seed=x.seed,k.slip=T?u.slip??0:0,x.update(k);let A=nd(u.x),j=rd(u.y),M=u.hdg,N=!!y&&!y.pending&&ev.has(n.phase);x.noseK=N?u.ref??1:Hh(x.noseK,N,u.speed,D);let P=(v.mainGearZ-v.noseGearZ)*v.sz;if(x.noseK<=0){let e=-v.noseGearZ*v.sz;x.nx=A+Math.sin(M*Z)*e,x.nz=j-Math.cos(M*Z)*e,x.mgx=x.nx-Math.sin(M*Z)*P,x.mgz=x.nz+Math.cos(M*Z)*P}if(x.noseK>0){let e=-v.noseGearZ*v.sz;if(N?x.noseK<1?x.noseOff=h(n.type)*1852:x.noseOff<0?x.noseOff=e:x.noseOff+=(e-x.noseOff)*Math.min(1,u.speed*D/150):x.noseOff=-1,N&&x.noseK<1){let e=Number.isFinite(x.nx)&&D>0?ad(x.nx-x.mgx,x.nz-x.mgz):u.hdg;A+=Math.sin(e*Z)*x.noseOff*(1-x.noseK),j-=Math.cos(e*Z)*x.noseOff*(1-x.noseK)}let t=x.mgx,r=x.mgz,i=A-t,a=j-r,o=Math.hypot(i,a),s=n.phase===`lineup`,c=(S||s)&&u.speed<.5&&Math.hypot(A-x.nx,j-x.nz)<.001;if(C||D===0||o<P*.5||o>P*2)t=A-Math.sin(M*Z)*P,r=j+Math.cos(M*Z)*P;else if(c){let e=ad(i,a),n=s?av:iv,o=e+Math.max(-n*D,Math.min(n*D,Xu(e,M)));t=A-Math.sin(o*Z)*P,r=j+Math.cos(o*Z)*P}else t=A-i/o*P,r=j-a/o*P;x.mgx=t,x.mgz=r,x.nx=A,x.nz=j;let l=ad(A-t,j-r);M=N||n.phase===`takeoff`?l:Zu(u.hdg,l,x.noseK);let d=N?x.noseOff:e*x.noseK;A-=Math.sin(M*Z)*d,j+=Math.cos(M*Z)*d}let ee=g?.get(n.callsign);if(ee){let e=nd(ee.x),t=rd(ee.y);if(Number.isNaN(x.qx)||D===0)x.qx=e,x.qz=t,x.qh=ee.hdg;else{let n=e-x.qx,r=t-x.qz,i=Math.hypot(n,r),a=Math.min(i,nv*.5144*D);i>1e-6&&(x.qx+=n/i*a,x.qz+=r/i*a);let o=i>2?ad(n,r):ee.hdg,s=Xu(x.qh,o);x.qh=Zu(x.qh,o,Math.min(1,rv*D/Math.max(1e-6,Math.abs(s))))}A=x.qx,j=x.qz,M=x.qh}else x.qx=NaN;d.model=v.model,d.cls=v.cls,d.x=A,d.z=j,d.hdg=M,d.pitch=x.pitchOut,d.roll=x.roll;let F=Math.sin(d.pitch*Z);d.y=u.h+Math.max(0,v.mainGearZ*F,v.noseGearZ*F)*v.sz,d.sx=v.sx,d.sy=v.sy,d.sz=v.sz,d.span=v.span,d.length=v.length,d.livery=Dp(n.airline.code),d.onGround=b;let I=this.li;I.phase=n.phase,I.kind=n.kind,I.onGround=b,I.alt=n.alt,I.aglFt=k.aglFt,I.speed=u.speed,I.ias=n.ias,I.parked=S,I.pushing=C,I.starting=w,I.pushIn=S&&y?.pushAt!==void 0?y.pushAt-r.t:NaN,I.awaitingPush=S&&(y?.awaiting===`push`||y?.awaiting===`start`),I.parkedFor=S&&n.kind===`arrival`&&y?.arrivedAt!==void 0?r.t-y.arrivedAt:NaN,I.takeoffClearance=n.takeoffClearance,I.usRules=this.usRules,I.crossing=b&&I.usRules&&(n.phase===`taxi`||n.phase===`holding`)&&!!y&&this.onRunwayStrip(u.x,u.y),I.gear=x.gear,I.night=this.skyLights,I.rt=a,d.lit=x.lights.update(I),d.doubleStrobe=v.airbus,d.phase=x.seed*3,d.selected=n.callsign===i,d.gear=x.gear,d.flap=x.flap,d.spoiler=x.spoiler,d.reverse=x.reverse,d.fan=x.fan;let te=-v.noseGearZ*v.sz;x.wheels(d.x+Math.sin(d.hdg*Z)*te,d.z-Math.cos(d.hdg*Z)*te,d.hdg,b,u.speed,v.rMain,v.rNose),d.aileron=x.aileron,d.elevator=x.elevator,d.rudder=x.rudder,d.steer=x.steer,d.wheelMain=x.wheelMain,d.wheelNose=x.wheelNose,d.tug=C||!!y&&n.kind===`departure`&&S&&y.pushAt!==void 0&&y.pushAt-r.t<60&&!y.awaiting,d.smoke=x.touched,d.spray=x.reverse>.6&&u.speed>30&&a-x.sprayAt>.09,d.spray&&(x.sprayAt=a),d.rt=a,d.speed=u.speed;let ne=Math.hypot(d.x-f.position.x,d.y-f.position.y,d.z-f.position.z);x.lod=Kh(v.size,ne,m,x.lod),d.lod=x.lod;let re=this.fleet.add(d,t);if(this.probe&&this.probeOne(n,d,u.h),!(re<0)){if(d.selected){let e=this.target;e.x=d.x,e.y=d.y+re*.35,e.z=d.z,e.hdg=d.hdg,e.size=v.size,e.course=!b&&u.speed>20?u.course:void 0,l=e}this.markShown(n,d,re,v.size,!b||!S&&u.speed>.5)}}if(this.probe?.(null,a),this.showroom?l=this.drawShowroom(t,a,n,m):this.drawDecor(t,a,m),this.crash.update(this.showroom?Q0:r,t),this.airport){let e=this.airport.field,n=this.airport.lights;for(let[t,i]of e.landing)n.setGroup(i,!!this.showroom||r.config.arrivals.includes(t));n.setTime(t/1e3)}this.fleet.end(a),this.liveLights.end();let _=this.rig.update(t,n,i||this.showroom?l:null);if(f.position.set(_.x,_.y,_.z),f.rotation.set(_.pitch*Z,-_.yaw*Z,0,`YXZ`),Math.abs(f.fov-_.fov)>1e-4&&(f.fov=_.fov,f.near=_.fov<10?4:1,f.updateProjectionMatrix()),f.updateMatrixWorld(),this.sky.mesh.position.copy(f.position),this.horizon.follow(f.position.x,f.position.z),this.airport){let e=this.airport.tower;e.visible=Math.hypot(_.x-e.position.x,_.z-e.position.z)>30||_.y>this.site.height+10,this.airport.cab.visible=!e.visible&&Math.abs(_.y-this.site.eye)<3}if(this.scenery&&this.props.scenery){let e=this.scenery.update({x:_.x,y:_.y,z:_.z,yaw:_.yaw,fov:_.fov,aspect:this.width/this.height});this.sceneryMs+=(e-this.sceneryMs)*.05}this.updateSky(t),this.hemi.intensity=this.hemiBase+this.crash.flash*(.5+1.8*this.skyLights),mm.uTime.value=t/1e3,this.sky.setTime(t/1e3);let v=this.skyLights;this.airport&&Jp(this.airport.lights.material,this.height,_.fov,this.dpr,2.4+v*.8,v),this.scenery&&Jp(this.scenery.lights.material,this.height,_.fov,this.dpr,1.1+v*.4,v*.75),Jp(this.liveLights.material,this.height,_.fov,this.dpr,1.2+v*.6,.55+v*.6),this.viewHaze(f),this.shadows.update(f,this.sunDir,this.sunElev),this.renderer.info.reset(),this.lost||(this.lastBloom=this.gfx.bloom?v*.75:0,this.gpu.begin(),this.bloom.render(this.scene,f,this.lastBloom,1),this.gpu.end(),this.drawn||(this.drawn=!0,this.host.classList.remove(`view3d-wait`)),this.showroom?this.placeShowroomLabels():this.updateLabels(r,i,t),(++this.renders%6==0||this.rig.moving)&&this.emitState())}viewHaze(e){let t=e.matrixWorld.elements,n=-t[8],r=-t[9],i=-t[10],a=this.sunDir,o=Math.hypot(n,i)*Math.hypot(a.x,a.z)||1,s=Math.max(0,(n*a.x+i*a.z)/o);this.fog.color.copy(this.fogBase).lerp(this.fogSun,this.fogSunK*s*s*s);let c=this.sunElev>-.5&&this.glareK>.01;if(this.glare.visible=c,!c)return;let l=n*a.x+r*a.y+i*a.z,u=Math.cos((e.fov*Math.max(1,e.aspect)/2+8)*Z),d=Math.max(0,(l-u)/(1-u));this.glare.position.copy(e.position).addScaledVector(a,3e3);let f=3e3*Math.tan(e.fov*Z/2)*1.6;this.glare.scale.set(f,f,1),this.glare.material.opacity=this.glareK*(.35+.65*d*d)}skyLights=0;backdrop=``;hemiBase=1;updateSky(e){if(e-this.skyAt<500)return;this.skyAt=e;let t=this.props.sim,n=t.clock?.()??Date.now(),r=pg(n,this.site.lat,this.site.lon),i=+(this.weather===`overcast`),a=Sg(xg(r.elev),i);this.skyLights=a.lights,this.sunElev=r.elev;let o=Math.max(r.elev,-10)*Z;this.sunDir.set(Math.sin(r.az*Z)*Math.cos(o),Math.sin(o),-Math.cos(r.az*Z)*Math.cos(o)).normalize(),this.sky.set(a.zenith,a.horizon,a.fog,this.sunDir,a.sunColor,a.glow,+(r.elev>-1&&!i),Math.min(1,a.day+a.glow)*(1-.75*i));let s=Math.floor(n/864e5),c=.22+(Math.imul(s^40503,0x9e3779b1)>>>0)%1e3/1e3*.24+Math.min(.15,(t.wind.gust??0)/150),l=this.weather===`overcast`?.97:this.weather===`clear`?.04:c;this.sky.setClouds(l,a.day,i,this.weather===`clear`?.25:i?0:.55);let u=a.lights*(.25+.75*(this.scenery&&this.props.scenery?this.scenery.urban:.4))*.05;this.sky.setCity(u,u*.55,u*.26),this.fog.color.setHex(a.fog),this.fogBase.setHex(a.fog);let d=`linear-gradient(#${a.zenith.toString(16).padStart(6,`0`)}, #${a.horizon.toString(16).padStart(6,`0`)} 55%, #${a.fog.toString(16).padStart(6,`0`)})`;d!==this.backdrop&&(this.backdrop=d,this.host.style.background=d),this.horizon.setColor(a.fog,a.day),this.fogSun.setHex(hg(a.fog,a.sunColor,.55)).multiplyScalar(1.12),this.fogSunK=(.25*a.day+.75*a.glow)*(1-i)*(r.elev>-4),this.glareK=Math.min(1,a.day*.6+a.glow)*(1-i)*(r.elev>-.5),this.glare.material.color.setHex(a.sunColor),this.fog.density=a.fogDensity,this.renderer.setClearColor(a.fog,1),this.renderer.toneMappingExposure=L0(a.day),this.hemi.color.setHex(a.hemiSky),this.hemi.groundColor.setHex(a.hemiGround),this.hemiBase=a.hemiIntensity,this.hemi.intensity=a.hemiIntensity;let f=Math.max(r.elev,2)*Z;this.sun.position.set(Math.sin(r.az*Z)*Math.cos(f),Math.sin(f),-Math.cos(r.az*Z)*Math.cos(f)).multiplyScalar(1e3),this.sun.color.setHex(a.sunColor),this.sun.intensity=a.sunIntensity,this.shadows.weatherK=1-.75*i,this.moon.position.set(-this.sun.position.x,600,-this.sun.position.z),this.moon.intensity=a.moonIntensity,this.fleet.setShadowStrength(.25+a.day*.3,.3+a.day*.25),this.fleet.setNight(a.lights,a.day),this.crash.setLight(a.day,a.lights),this.crash.setNight(a.lights),this.fleet.setSun(this.sunDir.x,this.sunDir.z,r.elev),mm.uNight.value=a.lights,mm.uDay.value=a.day,this.skyColor.setHex(a.horizon),mm.uSky.value.set(this.skyColor.r,this.skyColor.g,this.skyColor.b),this.skyColor.setHex(a.zenith),mm.uZenith.value.set(this.skyColor.r,this.skyColor.g,this.skyColor.b),this.skyColor.setHex(a.fog),mm.uGroundRefl.value.set(this.skyColor.r*.12+.04*a.day,this.skyColor.g*.12+.038*a.day,this.skyColor.b*.12+.032*a.day),mm.uSunDir.value.copy(this.sunDir),this.skyColor.setHex(a.sunColor).multiplyScalar(a.sunIntensity/4.1*(1-.85*i)*(r.elev>0)),mm.uSunCol.value.set(this.skyColor.r,this.skyColor.g,this.skyColor.b),this.scenery?.setSky(a.zenith,a.horizon,this.sunDir,a.sunColor,a.day),this.airport&&(this.airport.apronMaterial.emissive.setHex(1315084).multiplyScalar(a.lights),this.airport.poolMaterial.opacity=a.lights,this.airport.poolMaterial.color.setHex(0xffd9a8).multiplyScalar(this.gfx.bloom?.2:.36),this.airport.poolMaterial.visible=a.lights>.02)}planDecor(e){let t=e=>{let t=Math.imul(e^0x5bd1e995,0x9e3779b1)>>>0;return t=Math.imul(t^t>>>15,0x85ebca77)>>>0,((t^t>>>13)>>>0)/4294967296},n=e.decor.map(e=>t(e.seed)<.72),r=[`A20N`,`A21N`,`B738`,`A320`,`A321`,`B38M`],i=[`B788`,`B77W`,`A359`,`B789`],a=[`AIC`,`IGO`,`IGO`,`IGO`,`SEJ`,`AKJ`,`AIC`,`UAE`,`QTR`,`BAW`,`DLH`,`ETD`,`SIA`];this.decor=[],e.decor.forEach((e,o)=>{if(!n[o])return;let s=!n[o-1]&&!n[o+1]&&t(e.seed+7)<.5?i:r,c=_[s[Math.floor(t(e.seed+3)*s.length)]];c&&this.decor.push({x:e.x,z:e.z,hdg:e.hdg,pt:this.perType(c),livery:Dp(a[Math.floor(t(e.seed+5)*a.length)]),lod:0})})}drawDecor(e,t,n){for(let r of this.decor){let i=-r.pt.noseGearZ*r.pt.sz;r.lod=this.drawStill(e,t,n,r.pt,r.x-Math.sin(r.hdg*Z)*i,r.z+Math.cos(r.hdg*Z)*i,0,r.hdg,r.livery,1,r.lod)}}drawStill(e,t,n,r,i,a,o,s,c,l,u){let d=this.draw,f=this.camera.position;d.model=r.model,d.cls=r.cls,d.x=i,d.z=a,d.y=o,d.hdg=s,d.pitch=0,d.roll=0,d.sx=r.sx,d.sy=r.sy,d.sz=r.sz,d.span=r.span,d.length=r.length,d.livery=c,d.onGround=o<.5,d.lit=cv,d.doubleStrobe=!1,d.phase=0,d.selected=!1,d.gear=l,d.flap=0,d.spoiler=0,d.reverse=0,d.fan=0,d.aileron=0,d.elevator=0,d.rudder=0,d.steer=0,d.wheelMain=0,d.wheelNose=0;let p=this.showroom?.ctl;return p&&(d.flap=p.flap??0,d.spoiler=p.spoiler??0,d.reverse=p.reverse??0,d.aileron=p.aileron??0,d.elevator=p.elevator??0,d.rudder=p.rudder??0,d.steer=p.steer??0),d.tug=!1,d.smoke=!1,d.spray=!1,d.rt=t,d.speed=0,d.lod=Kh(r.size,Math.hypot(d.x-f.x,d.y-f.y,d.z-f.z),n,u),this.fleet.add(d,e),d.lod}openShowroom(){let e=this.props.sim.ap.runways[0],t=e?e.trueHdg:0,n=e?e.lengthNm:0,r=e?nd(e.threshold.x+Math.sin(t*Z)*n*.5):0,i=e?rd(e.threshold.y+Math.cos(t*Z)*n*.5):0,a=(t+90)%360,o=F1(r,i,a),s=o.map(e=>this.perType(_[e.icao])),c=I1(o,a),l=new Vi(new vo(c.w,c.l).rotateX(-Math.PI/2),new Mo({color:9343896,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));l.position.set(c.x,.08,c.z),l.rotation.y=-a*Z,l.renderOrder=-6,this.scene.add(l);let u=o.map(e=>{let t=document.createElement(`div`);t.className=`tag3d tag3d-other`;let n=document.createElement(`span`);n.textContent=e.icao;let r=document.createElement(`span`);return r.className=`tag3d-2`,r.textContent=e.airline,t.append(n,r),t.style.display=`none`,this.labelLayer.append(t),t});this.showroom={slots:o,pts:s,lods:o.map(()=>0),gear:1,gearT:1,lift:0,focus:-1,row:-1,labels:u,apron:l}}drawShowroom(e,t,n,r){let i=this.showroom;i.gear=Vh(i.gear,i.gearT,1/7,1/7,n);let a=null;return i.slots.forEach((n,o)=>{if(i.row>=0&&n.row!==i.row)return;let s=i.pts[o];if(i.lods[o]=this.drawStill(e,t,r,s,n.x,n.z,i.lift,n.hdg,Dp(n.airline),i.gear,i.lods[o]),o===i.focus){let e=this.target;e.x=n.x,e.y=i.lift+this.fleet.templateOf(s.model,s.cls).height*s.sy*.35,e.z=n.z,e.hdg=n.hdg,e.size=s.size,a=e}}),a}placeShowroomLabels(){let e=this.showroom,t=this.width,n=this.height;e.slots.forEach((r,i)=>{let a=e.pts[i],o=e.lift+this.fleet.templateOf(a.model,a.cls).height*a.sy+2;this.v.set(r.x,o,r.z).project(this.camera);let s=e.labels[i],c=(e.row<0||r.row===e.row)&&this.v.z<1&&Math.abs(this.v.x)<1.1&&Math.abs(this.v.y)<1.1&&this.props.labels;s.style.display=c?``:`none`,c&&(s.style.transform=`translate3d(${((this.v.x*.5+.5)*t-20).toFixed(1)}px,${((-this.v.y*.5+.5)*n-30).toFixed(1)}px,0)`)})}showroomCmd(e){let t=this.showroom;if(!t)return[];if(e.ctl&&(t.ctl={...e.ctl}),e.row!==void 0&&(t.row=e.row),e.gear!==void 0&&(t.gearT=e.gear,e.now&&(t.gear=e.gear)),e.lift!==void 0&&(t.lift=e.lift),e.focus!==void 0){t.focus=t.slots.findIndex(t=>t.icao===e.focus);let n=performance.now();t.focus>=0?this.rig.orbit(n):this.rig.holdLook(),this.hasTarget=t.focus>=0}return t.slots}lookAt(e,t,n){let r=pd(e,t);this.rig.lookFrom({...e},`dev`,r.yaw,r.pitch,n,performance.now()),this.emitState()}orbitTo(e,t,n){this.rig.orbitAz=(e%360+360)%360,this.rig.orbitEl=t,this.rig.orbitDistT=n}probeOne(e,t,n){let r=this.probeRec;r.cs=e.callsign,r.x=t.x,r.y=t.y,r.z=t.z,r.hdg=t.hdg,r.pitch=t.pitch,r.roll=t.roll,r.gear=t.gear,r.onGround=t.onGround,r.phase=e.phase,r.mode=e.ground?.mode??(e.ground?e.ground.pending?`pending`:e.ground.arrivedAt===void 0?`taxi`:`arrived`:``),r.simX=e.pos.x,r.simY=e.pos.y,r.simHdg=e.hdg,r.gs=e.gs,r.alt=e.alt,r.h=n,r.tug=t.tug,r.kind=e.kind,r.length=t.length,r.span=t.span;let i=this.perType(e.type),a=i.mainGearZ*i.sz;r.mainX=t.x-Math.sin(t.hdg*Z)*a,r.mainZ=t.z+Math.cos(t.hdg*Z)*a,this.probe(r,t.rt)}markShown(e,t,n,r,i){let a=this.nShown++,o=this.shown[a];o||(o={cs:``,wx:0,wy:0,wz:0,top:0,size:0,sx:0,sy:0,r:0,front:!1,moving:!1,px:0},this.shown[a]=o),o.moving=i,o.cs=e.callsign,o.wx=t.x,o.wy=t.y+n*.4,o.wz=t.z,o.top=t.y+n+3,o.size=r}updateLabels(e,t,n){let r=this.camera,i=this.width,a=this.height,o=this.props.labels,s=++this.labelFrame,c=Math.min(.1,Math.max(0,(n-this.lastLabelT)/1e3));this.lastLabelT=n;let l=0,u=a/(2*Math.tan(r.fov*Z/2));n-this.relevantAt>250&&(this.relevantAt=n,this.refreshRelevant(e,t));let d=this.rig.mode,f=!1;for(let n=0;n<this.nShown;n++){let c=this.shown[n];this.v.set(c.wx,c.wy,c.wz).applyMatrix4(r.matrixWorldInverse);let p=-this.v.z,m=p>1;this.v.applyMatrix4(r.projectionMatrix);let h=(this.v.x*.5+.5)*i,g=(-this.v.y*.5+.5)*a,_=m?Math.max(14,c.size*.5/p*u):0;c.front=m&&h>-50&&g>-50&&h<i+50&&g<a+50,c.sx=h,c.sy=g,c.r=_,c.px=m?c.size/p*u:0;let v=c.cs===t;if(v&&c.front&&c.wy>14&&d!==`orbit`&&(this.placeSelBox(h,g,Math.max(18,_*1.12)),f=!0),!c.front||l>=sv||!X0({selected:v,relevant:this.relevant.has(c.cs),inRange:p<=ov,px:c.px},d,o,!!t))continue;let y=e.find(c.cs);if(!y)continue;this.v.set(c.wx,c.top,c.wz).project(r);let b=this.labelFor(y,v,e);b.seen=s;let x=this.boxes[l];x.ax=(this.v.x*.5+.5)*i,x.ay=(-this.v.y*.5+.5)*a,x.w=b.w,x.h=b.h,x.prev=b.slot,x.pri=q0(p,c.moving,v,b.cls===`alert`||b.cls===`call`),this.boxLabel[l]=b,this.boxDepth[l]=p,l++}!f&&this.selBoxShown&&this.selBox&&(this.selBox.style.display=`none`,this.selBoxShown=!1),K0(this.boxes,l,this.order,this.rects,this.hudBottom,i,a);let p=1-Math.exp(-14*c);for(let e=0;e<l;e++){let t=this.boxes[e],n=this.boxLabel[e],r=!n.shown,i=t.x-t.ax,a=t.y-t.ay;n.ox=r?i:n.ox+(i-n.ox)*p,n.oy=r?a:n.oy+(a-n.oy)*p;let o=t.clear?1:this.boxDepth[e]>2500?.16:.38;n.alpha=r?o:n.alpha+(o-n.alpha)*Math.min(1,p*.7),n.slot=t.slot;let s=t.ax+n.ox,c=t.ay+n.oy;n.el.style.transform=`translate3d(${s.toFixed(1)}px,${c.toFixed(1)}px,0)`,(Math.abs(n.alpha-n.dAlpha)>.02||n.alpha>.99&&n.dAlpha!==1)&&(n.dAlpha=n.alpha>.99?1:n.alpha,n.el.style.opacity=n.dAlpha===1?``:n.dAlpha.toFixed(2));let l=Math.min(Math.max(t.ax,s),s+n.w),u=Math.min(Math.max(t.ay,c),c+n.h),d=t.ax-l,f=t.ay-u,m=Math.hypot(d,f)-2,h=m>1.5?`translate(${(l-s).toFixed(1)}px,${(u-c).toFixed(1)}px) rotate(${Math.atan2(f,d).toFixed(3)}rad) scaleX(${m.toFixed(1)})`:`scaleX(0)`;h!==n.dLead&&(n.dLead=h,n.lead.style.transform=h),r&&(n.el.style.display=``,n.shown=!0)}for(let e=0;e<this.labels.length;e++){let t=this.labels[e];t.seen!==s&&t.shown&&(t.el.style.display=`none`,t.shown=!1,t.slot=-1,t.cs&&this.labelByCs.get(t.cs)===t&&this.labelByCs.delete(t.cs),t.cs=``)}}refreshRelevant(e,t){let n=0,r=-1;for(let i of e.aircraft){if(i.phase===`done`)continue;let a=this.traffic[n];a||(a={cs:``,runway:``,onRunway:!1,cleared:!1,finalNm:-1,alert:!1,call:!1},this.traffic[n]=a),a.cs=i.callsign;let o=i.kind===`arrival`&&i.phase===`airborne`,s=i.kind===`departure`&&(i.phase===`taxi`||i.phase===`holding`||i.phase===`lineup`||i.phase===`takeoff`);if(a.onRunway=i.phase===`lineup`||i.phase===`takeoff`||i.phase===`rollout`||!!i.ground?.lineUp,a.runway=o||s||a.onRunway?i.approach?.runway??i.runway??``:``,a.cleared=o&&i.landClearance||s&&(i.takeoffClearance||i.lineUpClearance),a.finalNm=-1,i.phase===`airborne`&&i.approach?.loc){for(let t of e.ap.runways)if(t.id===a.runway){a.finalNm=Math.hypot(i.pos.x-t.threshold.x,i.pos.y-t.threshold.y);break}}a.alert=e.alerts.has(i.callsign)||i.phase===`wreck`,a.call=!!b(i),i.callsign===t&&(r=n),n++}Y0(r,this.traffic,n,this.relevant);for(let t of e.aircraft)t.phase===`wreck`&&this.relevant.add(t.callsign)}placeSelBox(e,t,n){let r=this.selBox;r||(r=document.createElement(`div`),r.className=`sel3d`,r.append(document.createElement(`i`),document.createElement(`i`),document.createElement(`i`),document.createElement(`i`)),this.labelLayer.append(r),this.selBox=r);let i=Math.round(n*2),a=Math.round(Math.max(24,n*.9)),o=`${i}x${a}`;r.dataset.size!==o&&(r.dataset.size=o,r.style.width=`${i}px`,r.style.height=`${a}px`),r.style.transform=`translate3d(${(e-i/2).toFixed(1)}px,${(t-a/2).toFixed(1)}px,0)`,this.selBoxShown||=(r.style.display=``,!0)}labelFor(e,t,n){let r=this.labelByCs.get(e.callsign);if(!r){for(let e=0;e<this.labels.length&&!r;e++)this.labels[e].cs||(r=this.labels[e]);if(!r){let e=document.createElement(`div`);e.className=`tag3d`,e.style.display=`none`;let t=document.createElement(`span`),n=document.createElement(`span`);n.className=`tag3d-2`;let i=document.createElement(`div`);i.className=`tag3d-lead`,e.append(t,n,i);let a={el:e,l1:t,l2:n,lead:i,t1:``,t2:``,cls:``,cs:``,shown:!1,seen:0,w:60,h:29,slot:-1,ox:0,oy:0,alpha:1,dAlpha:1,dLead:``};e.addEventListener(`pointerdown`,e=>{e.stopPropagation(),e.preventDefault()}),e.addEventListener(`click`,e=>{e.stopPropagation(),a.cs&&this.props.onSelect(a.cs)}),this.labelLayer.append(e),this.labels.push(a),r=a}r.cs=e.callsign,r.slot=-1,this.labelByCs.set(e.callsign,r)}let i=e.callsign+(e.call?`*`:``),a=!e.ground&&!$0.has(e.phase),o=e.phase===`wreck`,s=o?`CRASH ${e.type.icao}`:a?`${lv(e.alt/100)} ${e.type.icao}`:e.type.icao;if(i!==r.t1||s!==r.t2){i!==r.t1&&(r.l1.textContent=i),s!==r.t2&&(r.l2.textContent=s),r.t1=i,r.t2=s;let e=J0(i.length,s.length);r.w=e.w,r.h=e.h}let c=n.alerts.get(e.callsign),l=o?t?`crash tag3d-sel`:`crash`:t?`sel`:c?`alert`:b(e)?`call`:I(e)?`mine`:`other`;return l!==r.cls&&(r.el.className=`tag3d tag3d-${l}`,r.cls=l),r}pick(e,t){let n=null,r=1/0;for(let i=0;i<this.nShown;i++){let a=this.shown[i];if(!a.front)continue;let o=Math.hypot(a.sx-e,a.sy-t);o<=a.r&&o<r&&(r=o,n=a.cs)}return n}screenOf(e){for(let t=0;t<this.nShown;t++){let n=this.shown[t];if(n.cs===e&&n.front)return{x:n.sx,y:n.sy}}return null}bindInput(e){let t=t=>{let n=e.getBoundingClientRect();return{x:t.clientX-n.left,y:t.clientY-n.top}};e.addEventListener(`pointerdown`,n=>{n.button===0&&(this.drag={id:n.pointerId,...t(n),moved:!1},e.setPointerCapture(n.pointerId))}),e.addEventListener(`pointermove`,n=>{let r=this.drag;if(!r||r.id!==n.pointerId)return;let i=t(n),a=i.x-r.x,o=i.y-r.y;!r.moved&&Math.hypot(a,o)<4||(r.moved=!0,r.x=i.x,r.y=i.y,this.rig.drag(a,o,this.height),e.style.cursor=`grabbing`)});let n=n=>{let r=this.drag;if(r&&r.id===n.pointerId&&(this.drag=null,e.style.cursor=``,!r.moved)){let e=t(n),r=this.pick(e.x,e.y);r!==this.props.selected||r===null?this.props.onSelect(r):this.follow()}};e.addEventListener(`pointerup`,n),e.addEventListener(`pointercancel`,n),e.addEventListener(`wheel`,e=>{e.preventDefault();let t=e.deltaMode===1?40:1;this.rig.zoom(Math.exp(Math.max(-.5,Math.min(.5,e.deltaY*t*.0015))))},{passive:!1}),e.addEventListener(`dblclick`,e=>{let n=t(e),r=this.pick(n.x,n.y);r&&r===this.props.selected?this.toggleChase():r||this.towerView()}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),window.addEventListener(`keydown`,this.onKeyDown),window.addEventListener(`keyup`,this.onKeyUp),window.addEventListener(`blur`,this.onBlur)}onKeyDown=e=>{if(!this.props.active||e.ctrlKey||e.metaKey||e.altKey||![`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,`PageUp`,`PageDown`].includes(e.key))return;let t=document.activeElement;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&t.tagName!==`SELECT`&&!t.isContentEditable)&&(e.preventDefault(),this.keys.add(e.key))};onKeyUp=e=>{this.keys.delete(e.key)};onBlur=()=>this.keys.clear();dispose(){this.disposed=!0,this.running=!1,cancelAnimationFrame(this.raf),this.ro.disconnect(),this.hudRo.disconnect(),document.removeEventListener(`visibilitychange`,this.onVisibility),window.removeEventListener(`keydown`,this.onKeyDown),window.removeEventListener(`keyup`,this.onKeyUp),window.removeEventListener(`blur`,this.onBlur),this.airport?.dispose(),this.scenery?.dispose(),this.fleet.dispose(),this.crash.dispose(),this.liveLights.dispose(),this.sky.dispose(),this.shadows.dispose(),this.bloom.dispose(),this.offGfx(),this.offWeather(),this.glareTex.dispose(),this.horizon.dispose(),this.glare.material.dispose(),up(),tg();for(let e of this.labels)e.el.remove();if(this.showroom){for(let e of this.showroom.labels)e.remove();this.showroom.apron?.geometry.dispose(),(this.showroom.apron?.material)?.dispose()}this.selBox?.remove(),this.renderer.domElement.removeEventListener(`webglcontextlost`,this.onContextLost),this.renderer.domElement.removeEventListener(`webglcontextrestored`,this.onContextRestored),this.host.classList.remove(`view3d-wait`),this.renderer.dispose(),this.renderer.forceContextLoss(),this.renderer.domElement.remove()}};function dv(e){try{let t=e.getContext(),n=t.getExtension(`WEBGL_debug_renderer_info`);return String(t.getParameter(n?n.UNMASKED_RENDERER_WEBGL:t.RENDERER))}catch{return null}}function fv(){let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`),n=t.createRadialGradient(128,128,0,128,128,128);n.addColorStop(0,`rgba(255,255,255,0.9)`),n.addColorStop(.04,`rgba(255,255,255,0.65)`),n.addColorStop(.15,`rgba(255,255,255,0.22)`),n.addColorStop(.45,`rgba(255,255,255,0.06)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,256,256),t.strokeStyle=`rgba(255,240,220,0.05)`,t.lineWidth=5,t.beginPath(),t.arc(128,128,76.8,0,Math.PI*2),t.stroke();let r=new wa(e);return r.colorSpace=xt,r}var pv=S();function mv(e){let t=(0,re.useRef)(null),n=(0,re.useRef)(null),r=(0,re.useRef)(null),[i,a]=(0,re.useState)(null),[o,s]=(0,re.useState)(null),c=(0,re.useRef)(e);(0,re.useLayoutEffect)(()=>{c.current=e}),(0,re.useEffect)(()=>{let i=t.current,o=n.current;if(!i||!o)return;let l;try{let e=c.current;l=new uv(i,o,{sim:e.sim,selected:e.selected,onSelect:e=>c.current.onSelect(e),labels:e.labels,active:e.active,scenery:e.scenery,gfx:e.gfx})}catch(t){s(t instanceof Error?t.message:String(t)),e.onFail?.(t instanceof Error?t.message:String(t));return}l.onState=a,r.current=l;let u={towerView:()=>l.towerView(),toggleChase:()=>l.toggleChase(),follow:()=>l.follow(),nextPreset:()=>l.nextPreset(),goPreset:e=>l.goPreset(e),look:(e,t,n)=>l.look(e,t,n),screenOf:e=>l.screenOf(e),stats:()=>l.stats(),quality:e=>l.quality(e),weather:e=>l.skyWeather(e),camera:()=>l.cameraNow(),showroom:e=>l.showroomCmd(e),lookAt:(e,t,n)=>l.lookAt(e,t,n),orbitTo:(e,t,n)=>l.orbitTo(e,t,n),crash:e=>null,probe:e=>{},setScenery:e=>{e!==c.current.scenery&&c.current.onToggleScenery()}},d=c.current.apiRef;return d&&(d.current=u),()=>{d&&d.current===u&&(d.current=null),l.dispose(),r.current=null}},[e.sim.ap]),(0,re.useEffect)(()=>{r.current?.setProps({sim:e.sim,selected:e.selected,onSelect:e=>c.current.onSelect(e),labels:e.labels,active:e.active,scenery:e.scenery,gfx:e.gfx})},[e.sim,e.selected,e.labels,e.active,e.scenery]);let l=r.current,u=e.selected,d=i?.mode??`look`;return(0,pv.jsxs)(`div`,{className:`view3d ${e.className??``}`,ref:t,children:[(0,pv.jsx)(`div`,{className:`view3d-labels`,ref:n}),!e.bare&&(0,pv.jsx)(`div`,{className:`view3d-credit`,children:`© OpenStreetMap contributors`}),e.bare?null:o?(0,pv.jsxs)(`div`,{className:`view3d-fail`,children:[`The 3D view could not start (`,o,`). WebGL may be turned off in this browser.`]}):(0,pv.jsxs)(`div`,{className:`view3d-hud`,onPointerDown:e=>e.stopPropagation(),children:[(0,pv.jsxs)(`div`,{className:`seg`,role:`group`,"aria-label":`3D camera`,children:[(0,pv.jsx)(`button`,{className:d===`look`&&i?.preset===-1?`on`:``,onClick:()=>l?.towerView(),title:`Tower cab view (F10 / ⌥0, or double-click the sky)`,children:`TWR`}),(0,pv.jsx)(`button`,{className:d===`follow`?`on`:``,disabled:!u,onClick:()=>l?.follow(),title:`Follow the selected aircraft from here (click it, or select it anywhere)`,children:`FOLLOW`}),(0,pv.jsx)(`button`,{className:d===`orbit`?`on`:``,disabled:!u,onClick:()=>l?.toggleChase(),title:`Chase camera round the selected aircraft (F8 / ⌥8, or double-click it)`,children:`CHASE`})]}),i&&(0,pv.jsx)(`div`,{className:`seg`,role:`group`,"aria-label":`Quick looks`,children:i.presets.map((e,t)=>(0,pv.jsx)(`button`,{className:i.preset===t?`on`:``,onClick:()=>l?.goPreset(t),title:`Quick look (F9 / ⌥9 steps through them)`,children:e},e))}),(0,pv.jsx)(`button`,{className:`tb-btn ${e.labels?`on`:``}`,onClick:e.onToggleLabels,title:`Callsign labels (⌥L)`,children:`LABELS`}),(0,pv.jsx)(`button`,{className:`tb-btn ${e.scenery?`on`:``}`,onClick:e.onToggleScenery,title:`The town, roads, water and trees round the airport`,children:`AREA`}),i&&(0,pv.jsxs)(`span`,{className:`view3d-readout mono`,children:[i.mode===`orbit`?`CHASE ${u??``}`:`${i.eye}${i.mode===`follow`&&u?` › ${u}`:``}`,` · ×`,i.zoom.toFixed(1)]})]})]})}export{mv as default};