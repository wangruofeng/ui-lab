import{a as rs}from"./NFCCJVOO.js";import{$ as br,A as rn,Aa as yt,B as sn,Ba as bn,C as on,Ca as vn,D as Qr,Da as Et,E as nn,Ea as Oe,F as an,G as ln,H as cn,Ha as ao,Hb as Dn,Ia as yn,Ja as wn,Jb as Mn,Ka as lr,Ma as Cn,Na as Sn,Oa as lo,Pa as Tn,Pb as yr,Rb as kn,Sa as ts,Ta as Pn,Z as Jr,_ as dn,a as Fe,b as R,c as J,ca as es,d as he,da as Se,e as Ki,f as fe,g as Yi,h as dt,i as Xi,ia as no,j as Zi,k as de,ka as vt,l as io,la as it,ma as Le,na as un,oa as Ze,pa as hn,qa as pn,r as Ft,s as Qi,sa as mn,t as Ji,ta as fn,u as en,ua as vr,va as gn,w as Y,wa as _n,x as $e,xa as xn,y as Ee,z as tn}from"./DK7R2BHZ.js";import{A as Zr,P as ot,Y as ji,w as Wi,x as Xr,y as Rt}from"./DA5CQGC6.js";import{b as qi}from"./DUFLWIOM.js";import{a as Oi,f as Ui,h as Kr}from"./OPSF3WJY.js";import{b as Yr}from"./4HYP57XZ.js";import{g as xr}from"./NYTJNVD3.js";import{a as Ni,b as At,m as Hi,o as $i}from"./V5AUCAYP.js";import{a as $r,j as jr,p as zi,q as Xe,r as Pe,s as Gi,x as It}from"./6YQL43ZV.js";import{A as Wr,C as _r,E as ee,G as st,L as Vi,Q as ct,R as He,T as me,V as ce,W as De,X as ar,a as rt,b as Kt,c as or,d as be,e as Hr,f as ir,g as lt,h as nr,i as Ei,n as ae,o as qr,q as Bt,w as $,x as oo,y as Li}from"./AZHMHI4A.js";var co=class{label;tracks;duration=0;constructor(r){this.label=r.label,this.tracks=r.tracks||[],this.duration=r.duration??this._getDuration()}_getDuration(){let r=0;for(let e=0;e<this.tracks.length;e++){let t=this.tracks[e],s=t.times[t.times.length-1];s>r&&(r=s)}return r}};var Bn=4,qu=128,ss=16,In=1e-7,An=1.0000000000000007,wr=new Uint32Array(1024),uo=new Uint32Array(ss),pe=new Float64Array(96),Rn=new Float64Array(ss),Ie=new Int32Array(64),Ge=new Float64Array(64),Fn=0,ut=new Float64Array(5),En=[],Wu=[],Ln=0;function zn(){let r=new Int32Array(Ie.length*2);r.set(Ie),Ie=r;let e=new Float64Array(Ge.length*2);e.set(Ge),Ge=e}function ho(r){return r=(r|r<<16)&50331903,r=(r|r<<8)&50393103,r=(r|r<<4)&51130563,(r|r<<2)&153391689}var On=class{triangle=-1;u=0;v=0;_positions;_indices;_bounds;_links;_nodeCount=0;_tris;constructor(r,e){this._positions=r,this._indices=e;let t=Math.floor(e?e.length/3:r.length/9),s=new Float32Array(t*6),o=new Float32Array(t*3),i=1/0,n=1/0,a=1/0,l=-1/0,c=-1/0,d=-1/0;for(let _=0;_<t;_++){let w=(e?e[_*3]:_*3)*3,b=(e?e[_*3+1]:_*3+1)*3,v=(e?e[_*3+2]:_*3+2)*3;for(let x=0;x<3;x++){let C=Math.min(r[w+x],r[b+x],r[v+x]),S=Math.max(r[w+x],r[b+x],r[v+x]);s[_*6+x]=C,s[_*6+3+x]=S,o[_*3+x]=(C+S)*.5}i=Math.min(i,o[_*3]),n=Math.min(n,o[_*3+1]),a=Math.min(a,o[_*3+2]),l=Math.max(l,o[_*3]),c=Math.max(c,o[_*3+1]),d=Math.max(d,o[_*3+2])}let h=l>i?1023.99/(l-i):0,u=c>n?1023.99/(c-n):0,p=d>a?1023.99/(d-a):0,f=new Uint32Array(t),m=new Uint32Array(t);for(let _=0;_<t;_++){let w=(o[_*3]-i)*h|0,b=(o[_*3+1]-n)*u|0,v=(o[_*3+2]-a)*p|0;f[_]=ho(w)<<2|ho(b)<<1|ho(v),m[_]=_}let y=new Uint32Array(t),g=new Uint32Array(t);for(let _=0;_<30;_+=10){wr.fill(0);for(let b=0;b<t;b++)wr[f[b]>>>_&1023]++;let w=0;for(let b=0;b<1024;b++){let v=wr[b];wr[b]=w,w+=v}for(let b=0;b<t;b++){let v=wr[f[b]>>>_&1023]++;y[v]=f[b],g[v]=m[b]}[f,y]=[y,f],[m,g]=[g,m]}this._tris=m,this._bounds=new Float32Array(Math.max(1,Math.ceil(t/Bn)*2)*8),this._links=new Uint32Array(this._bounds.buffer),this._split(s,o,f,y,g),this._nodeCount*8<this._bounds.length&&(this._bounds=this._bounds.slice(0,this._nodeCount*8),this._links=new Uint32Array(this._bounds.buffer)),this._fitBounds(s)}update(){this._fitBounds(null)}raycast(r,e=1/0){return this._walkRay(r,e,null)}_raycastAll(r,e,t){this._walkRay(r,e,t)}_walkRay(r,e,t){if(this._tris.length===0)return t===null&&(this.triangle=-1),-1;let s=r.origin.x,o=r.origin.y,i=r.origin.z,n=r.direction.x,a=r.direction.y,l=r.direction.z,c=1/n,d=1/a,h=1/l,u=this._positions,p=this._indices,f=this._tris,m=this._bounds,y=this._links,g=e,_=-1,w=0,b=0,v=0;for(Ie[v]=0,Ge[v++]=0;v>0;){let x=Ie[--v];if(Ge[v]>=g)continue;let C=y[x*8+6],S=y[x*8+7];if(S>0){for(let N=C;N<C+S;N++){let L=f[N]*3,z=(p?p[L]:L)*3,F=(p?p[L+1]:L+1)*3,H=(p?p[L+2]:L+2)*3,q=u[z],j=u[z+1],Z=u[z+2],U=u[F]-q,O=u[F+1]-j,K=u[F+2]-Z,te=u[H]-q,Q=u[H+1]-j,re=u[H+2]-Z,oe=a*re-l*Q,ie=l*te-n*re,ne=n*Q-a*te,ue=U*oe+O*ie+K*ne;if(ue>-1e-7&&ue<In)continue;let se=1/ue,le=s-q,xe=o-j,Te=i-Z,Be=se*(le*oe+xe*ie+Te*ne);if(!(Be>=0&&Be<=1))continue;let Ne=xe*K-Te*O,tt=Te*U-le*K,kt=le*O-xe*U,Wt=se*(n*Ne+a*tt+l*kt);if(!(Wt>=0&&Be+Wt<=1))continue;let jt=se*(te*Ne+Q*tt+re*kt);if(jt>=In&&jt<g){if(t!==null){t.push(jt,f[N],Be,Wt);continue}g=jt,_=N,w=Be,b=Wt}}continue}v+2>Ie.length&&zn();let T=C*8,M=(m[T]-s)*c,D=(m[T+3]-s)*c,P=(m[T+1]-o)*d,I=(m[T+4]-o)*d,A=(m[T+2]-i)*h,B=(m[T+5]-i)*h,E=Math.max(Math.min(M,D),Math.min(P,I),Math.min(A,B),0),G=Math.min(Math.max(M,D),Math.max(P,I),Math.max(A,B)),V=G*An>=E?E:G<E?1/0:0;T+=8,M=(m[T]-s)*c,D=(m[T+3]-s)*c,P=(m[T+1]-o)*d,I=(m[T+4]-o)*d,A=(m[T+2]-i)*h,B=(m[T+5]-i)*h,E=Math.max(Math.min(M,D),Math.min(P,I),Math.min(A,B),0),G=Math.min(Math.max(M,D),Math.max(P,I),Math.max(A,B));let W=G*An>=E?E:G<E?1/0:0;V<=W?(W<g&&(Ie[v]=C+1,Ge[v++]=W),V<g&&(Ie[v]=C,Ge[v++]=V)):(V<g&&(Ie[v]=C,Ge[v++]=V),W<g&&(Ie[v]=C+1,Ge[v++]=W))}return t!==null?-1:_<0?(this.triangle=-1,-1):(this.triangle=f[_],this.u=w,this.v=b,g)}closestPointToPoint(r,e,t=1/0){let s=this._nearest(r,t,!1);return s<0?(this.triangle=-1,-1):(this.triangle=this._tris[Fn],this.u=ut[0],this.v=ut[1],e.set(ut[2],ut[3],ut[4]),Math.sqrt(s))}intersectsSphere(r){return this._nearest(r.center,r.radius,!0)>=0}_nearest(r,e,t){if(this._tris.length===0||e<0)return-1;let s=r.x,o=r.y,i=r.z,n=this._positions,a=this._indices,l=this._tris,c=this._bounds,d=this._links,h=e*e,u=-1,p=0,f=0,m=0,y=0,g=0,_=0;for(Ie[_]=0,Ge[_++]=0;_>0;){let w=Ie[--_];if(Ge[_]>h)continue;let b=d[w*8+6],v=d[w*8+7];if(v>0){for(let P=b;P<b+v;P++){let I=l[P]*3,A=(a?a[I]:I)*3,B=(a?a[I+1]:I+1)*3,E=(a?a[I+2]:I+2)*3,G=n[A],V=n[A+1],W=n[A+2],N=n[B]-G,L=n[B+1]-V,z=n[B+2]-W,F=n[E]-G,H=n[E+1]-V,q=n[E+2]-W,j=s-G,Z=o-V,U=i-W,O=N*j+L*Z+z*U,K=F*j+H*Z+q*U,te=O-(N*N+L*L+z*z),Q=K-(F*N+H*L+q*z),re=O-(N*F+L*H+z*q),oe=K-(F*F+H*H+q*q),ie=O*Q-te*K,ne=re*K-O*oe,ue=te*oe-re*Q,se=0,le=0;if(O<=0&&K<=0)se=0;else if(te>=0&&Q<=te)se=1;else if(ie<=0&&O>=0&&te<=0&&O>te)se=O/(O-te);else if(oe>=0&&re<=oe)le=1;else if(ne<=0&&K>=0&&oe<=0)le=K/(K-oe);else if(ue<=0&&Q-te>=0&&re-oe>=0)le=(Q-te)/(Q-te+(re-oe)),se=1-le;else{let tt=1/(ue+ne+ie);se=ne*tt,le=ie*tt}let xe=G+N*se+F*le,Te=V+L*se+H*le,Be=W+z*se+q*le,Ne=(s-xe)*(s-xe)+(o-Te)*(o-Te)+(i-Be)*(i-Be);if(Ne<=h&&(h=Ne,u=P,p=se,f=le,m=xe,y=Te,g=Be,t)){_=0;break}}continue}_+2>Ie.length&&zn();let x=b*8,C=Math.max(c[x]-s,0,s-c[x+3]),S=Math.max(c[x+1]-o,0,o-c[x+4]),T=Math.max(c[x+2]-i,0,i-c[x+5]),M=C*C+S*S+T*T;x+=8,C=Math.max(c[x]-s,0,s-c[x+3]),S=Math.max(c[x+1]-o,0,o-c[x+4]),T=Math.max(c[x+2]-i,0,i-c[x+5]);let D=C*C+S*S+T*T;M<=D?(D>h||(Ie[_]=b+1,Ge[_++]=D),M>h||(Ie[_]=b,Ge[_++]=M)):(M>h||(Ie[_]=b,Ge[_++]=M),D>h||(Ie[_]=b+1,Ge[_++]=D))}return u<0?-1:(Fn=u,ut[0]=p,ut[1]=f,ut[2]=m,ut[3]=y,ut[4]=g,h)}traverse(r,e){if(this._tris.length===0)return!1;let t=Ln++,s=En[t]??=new Int32Array(64),o=Wu[t]??=new fe,i=this._tris,n=this._bounds,a=this._links;try{let l=0;for(s[l++]=0;l>0;){let c=s[--l]*8;if(o.min.set(n[c],n[c+1],n[c+2]),o.max.set(n[c+3],n[c+4],n[c+5]),!r(o))continue;let d=a[c+6],h=a[c+7];if(h>0){for(let u=d;u<d+h;u++)if(e(i[u])===!0)return!0;continue}if(l+2>s.length){let u=new Int32Array(s.length*2);u.set(s),s=En[t]=u}s[l++]=d+1,s[l++]=d}return!1}finally{Ln--}}_split(r,e,t,s,o){let i=this._tris,n=new Uint8Array(i.length),a=new Uint32Array(96),l=0;for(a[l++]=this._allocate(),a[l++]=0,a[l++]=i.length;l>0;){let c=a[--l],d=a[--l],h=a[--l],u=c-d;if(u<=Bn){this._links[h*8+6]=d,this._links[h*8+7]=u;continue}let p=-1;if(u>qu){let m=1/0,y=1/0,g=1/0,_=-1/0,w=-1/0,b=-1/0;for(let M=d;M<c;M++){let D=i[M]*3;m=Math.min(m,e[D]),y=Math.min(y,e[D+1]),g=Math.min(g,e[D+2]),_=Math.max(_,e[D]),w=Math.max(w,e[D+1]),b=Math.max(b,e[D+2])}let v=_-m,x=w-y,C=b-g,S=v>=x&&v>=C?0:x>=C?1:2,T=S===0?v:S===1?x:C;if(T>0&&T<1/0){let M=S===0?m:S===1?y:g,D=this._bin(r,e,n,d,c,S,M,T),P=d,I=0;for(let A=d;A<c;A++){let B=i[A];n[B]<D?(t[P]=t[A],i[P++]=B):(s[I]=t[A],o[I++]=B)}t.set(s.subarray(0,I),P),i.set(o.subarray(0,I),P),p=P}}if(p<0){let m=t[d],y=t[c-1];if(m===y)p=d+c>>>1;else{let g=1<<31-Math.clz32(m^y),_=d,w=c-1;for(;_<w;){let b=_+w>>>1;t[b]&g?w=b:_=b+1}p=_}}let f=this._allocate();if(this._allocate(),this._links[h*8+6]=f,this._links[h*8+7]=0,l+6>a.length){let m=new Uint32Array(a.length*2);m.set(a),a=m}a[l++]=f,a[l++]=d,a[l++]=p,a[l++]=f+1,a[l++]=p,a[l++]=c}}_bin(r,e,t,s,o,i,n,a){let l=this._tris,c=ss*(1-1e-6)/a;uo.fill(0);for(let b=0;b<ss;b++)pe.fill(1/0,b*6,b*6+3),pe.fill(-1/0,b*6+3,b*6+6);for(let b=s;b<o;b++){let v=l[b],x=Math.min(15,Math.max(0,(e[v*3+i]-n)*c|0));t[v]=x,uo[x]++;let C=v*6,S=x*6;pe[S]=Math.min(pe[S],r[C]),pe[S+1]=Math.min(pe[S+1],r[C+1]),pe[S+2]=Math.min(pe[S+2],r[C+2]),pe[S+3]=Math.max(pe[S+3],r[C+3]),pe[S+4]=Math.max(pe[S+4],r[C+4]),pe[S+5]=Math.max(pe[S+5],r[C+5])}let d=1/0,h=1/0,u=1/0,p=-1/0,f=-1/0,m=-1/0;for(let b=0;b<15;b++){let v=b*6;d=Math.min(d,pe[v]),h=Math.min(h,pe[v+1]),u=Math.min(u,pe[v+2]),p=Math.max(p,pe[v+3]),f=Math.max(f,pe[v+4]),m=Math.max(m,pe[v+5]),Rn[b]=d===1/0?0:(p-d)*(f-h)+(f-h)*(m-u)+(m-u)*(p-d)}let y=o-s,g=1,_=1/0,w=0;d=h=u=1/0,p=f=m=-1/0;for(let b=15;b>0;b--){let v=b*6;if(w+=uo[b],d=Math.min(d,pe[v]),h=Math.min(h,pe[v+1]),u=Math.min(u,pe[v+2]),p=Math.max(p,pe[v+3]),f=Math.max(f,pe[v+4]),m=Math.max(m,pe[v+5]),w===0||w===y)continue;let x=(p-d)*(f-h)+(f-h)*(m-u)+(m-u)*(p-d),C=Rn[b-1]*(y-w)+x*w;C<_&&(_=C,g=b)}return g}_fitBounds(r){if(this._tris.length===0)return;let e=this._positions,t=this._indices,s=this._tris,o=this._bounds,i=this._links;for(let n=this._nodeCount-1;n>=0;n--){let a=1/0,l=1/0,c=1/0,d=-1/0,h=-1/0,u=-1/0,p=i[n*8+6],f=i[n*8+7];if(r&&f>0)for(let y=p;y<p+f;y++){let g=s[y]*6;a=Math.min(a,r[g]),l=Math.min(l,r[g+1]),c=Math.min(c,r[g+2]),d=Math.max(d,r[g+3]),h=Math.max(h,r[g+4]),u=Math.max(u,r[g+5])}else if(f>0)for(let y=p;y<p+f;y++){let g=s[y]*3,_=(t?t[g]:g)*3,w=(t?t[g+1]:g+1)*3,b=(t?t[g+2]:g+2)*3;a=Math.min(a,e[_],e[w],e[b]),l=Math.min(l,e[_+1],e[w+1],e[b+1]),c=Math.min(c,e[_+2],e[w+2],e[b+2]),d=Math.max(d,e[_],e[w],e[b]),h=Math.max(h,e[_+1],e[w+1],e[b+1]),u=Math.max(u,e[_+2],e[w+2],e[b+2])}else{let y=p*8,g=y+8;a=Math.min(o[y],o[g]),l=Math.min(o[y+1],o[g+1]),c=Math.min(o[y+2],o[g+2]),d=Math.max(o[y+3],o[g+3]),h=Math.max(o[y+4],o[g+4]),u=Math.max(o[y+5],o[g+5])}let m=n*8;o[m]=a,o[m+1]=l,o[m+2]=c,o[m+3]=d,o[m+4]=h,o[m+5]=u}}_allocate(){if((this._nodeCount+1)*8>this._bounds.length){let r=new Float32Array(this._bounds.length*2);r.set(this._bounds),this._bounds=r,this._links=new Uint32Array(r.buffer)}return this._nodeCount++}};var ju=Object.freeze([]),X=class os extends ar{static defaultOptions={topology:"triangle-list",shrinkBuffersToFit:!1,interleave:!1,quantizeNormals:!0,quantizeTangents:!0};static _empty=null;static get EMPTY(){return os._empty??=(()=>{let e=new os({attributes:{}});return e.destroy=Wr,e})()}bounds3D;boundsSphere;get vertexCount(){return ln(this.attributes)}_geometryAtlasAllocation=null;_atlasVacated=!1;users=new Set;_meshUsers=new tn("_geometryMeshIndex");_geometryDataIndex=-1;_captureTick=-1;_geometryDataStore=null;dynamic;extraBits;morphTargetCount=0;_morphDeltaBase=-1;_morphDeltaFloats=0;_morphStore=null;hasMorphNormals;_morphBoundsExpansion=0;_morphTargets=null;_attributeKey=null;_bvh=null;_bvhStale=!1;_destroyed=!1;get attributeKey(){if(this._attributeKey)return this._attributeKey;let e=this.attributes,t=Object.keys(e).sort(),s="";for(let o=0;o<t.length;o++){let i=t[o],n=e[i];n.instance||(s+=`${i}:${n.format}|`)}return this._attributeKey=s,s}get bvh(){let e=this._bvh;return!e||e._positions!==this.attributes.aPosition?.buffer.data||e._indices!==(this.indexBuffer?.data??null)?this.buildBvh():(this._bvhStale&&(this._bvhStale=!1,e.update()),e)}buildBvh(){let e=this.attributes.aPosition?.buffer.data;return this._bvhStale=!1,this._bvh=this.topology==="triangle-list"&&e instanceof Float32Array?new On(e,this.indexBuffer?this.indices:null):null,this._bvh}constructor(e){e={...os.defaultOptions,...e};let{positions:t,uvs:s,uvs1:o,normals:i,tangents:n,joints:a,weights:l,colors:c,colors1:d}=e,h=e.shrinkBuffersToFit,u={};if(e.attributes)u=e.attributes;else if(e.interleave)u=an(e,h);else{let p=(f,m,y,g,_)=>{let w=sn(f,m,y,g,_);if(!w)return;let b=new De({data:w.data,label:`attribute-mesh-${m.toLowerCase().substring(1)}`,shrinkToFit:h,usage:ce.VERTEX|ce.COPY_DST});u[m]={buffer:b,format:w.format,stride:w.size*w.data.BYTES_PER_ELEMENT,offset:0}};p(t,"aPosition",3),p(s,"aUV",2),p(o,"aUV1",2),p(i,"aNormal",3,"norm",e.quantizeNormals??!0),p(n,"aTangent",4,"norm",e.quantizeTangents??!0),p(a,"aJoints",4,"int"),p(l,"aWeights",4,"norm"),p(c,"aColor",4,"norm"),p(d,"aColor1",4,"norm")}if(super({attributes:u,indexBuffer:e.indices instanceof De?e.indices:cn(e.indices,u,h),indexCount:e.indexCount,topology:e.topology}),this._morphTargets=e.morphTargets??null,this.morphTargetCount=e.morphTargets?.length??0,this.hasMorphNormals=this.morphTargetCount>0&&e.morphTargets.every(p=>!!p.normals),this.extraBits=e.extraBits??ju,this.dynamic=e.dynamic??!1,this.dynamic&&this.indexBuffer&&(this.indexBuffer.on("update",this.onBufferUpdate,this),this.indexBuffer.on("change",this.onBufferUpdate,this)),e.bounds3D)this.bounds3D=e.bounds3D;else if(t){let{data:p,format:f}=rn(t);if(f&&!f.startsWith("float32"))throw new Error(`[Geometry3D] ${f} positions need bounds3D: only float positions are scanned for it.`);this.bounds3D=Qr(p)}else this.bounds3D=new fe;this.boundsSphere=new Ee().setFromBox(this.bounds3D)}onBufferUpdate(e){let t=this._bvh;t&&e&&(e===this.attributes.aPosition?.buffer||e===this.indexBuffer)&&(e.data===t._positions||e.data===t._indices?this._bvhStale=!0:this._bvh=null),super.onBufferUpdate()}destroy(e){this._destroyed||(this._geometryAtlasAllocation?.atlas.remove(this),this._geometryDataStore?.remove(this),this._geometryDataStore=null,this._morphStore?.freeDeltas(this),super.unload(),this._bvh=null,this._meshUsers.clear(),this.users.clear(),this._destroyed=!0,super.destroy(e))}unload(){if(this._destroyed)return;let e=this._geometryAtlasAllocation;e?.atlas.remove(this);let t=this.buffers;for(let o=0;o<t.length;o++)t[o].unload();if(super.unload(),this._bvhStale=!0,e===null&&!this.dynamic)return;let s=this._meshUsers.items;for(let o=0;o<s.length;o++)s[o]._markBatchDirty();for(let o of this.users)o.onGeometryChanged(this)}get positions(){return this.attributes.aPosition.buffer.data}set positions(e){this.attributes.aPosition.buffer.data=e}get uvs(){return this.attributes.aUV?.buffer.data}set uvs(e){this.attributes.aUV&&(this.attributes.aUV.buffer.data=e)}get normals(){return this.attributes.aNormal?.buffer.data}set normals(e){this.attributes.aNormal&&(this.attributes.aNormal.buffer.data=e)}get tangents(){return this.attributes.aTangent?.buffer.data}set tangents(e){this.attributes.aTangent&&(this.attributes.aTangent.buffer.data=e)}get indices(){return this.indexBuffer.data}set indices(e){this.indexBuffer.data=e,this._bvh?._indices===e?this._bvhStale=!0:this._bvh=null}};function Gn(r){return r.geometry instanceof X}function is(r,e){return e===null?null:typeof e=="string"?e==="box"?Gn(r)?r.geometry.bounds3D:Xi(r,new fe,!1):e==="geometry"?Gn(r)?r.geometry:(ae("hitVolume: 'geometry' requires a Mesh3D \u2014 plain Container3D has no geometry; ignoring hitVolume"),null):(ae(`hitVolume: unsupported string '${String(e)}'. Expected 'box' or 'geometry'; ignoring hitVolume`),null):e instanceof fe?e:e instanceof Ee?e.radius<0?(ae("hitVolume: Sphere has a negative radius (empty) \u2014 ignoring hitVolume. Did you omit the radius argument?"),null):e:e instanceof X||typeof e.raycast=="function"&&typeof e.boundingRadiusSq=="number"?e:(ae("hitVolume: expected Box, Sphere, Geometry3D, an IHitVolume3D, string shorthand, or null; ignoring hitVolume"),null)}var po=class{weights;_weightIndex=0;_slot=-1;_slotSize=0;_store=null;constructor(r){this.weights=r}};var mo=new Ee,qe=class Un extends de{static defaultOptions={castShadow:!0,receiveShadow:!0,billboardMode:"none"};_geometry;_material;_placeholderMask=0;_billboardMode;_worldBoundsSphere=null;_worldBoundsCacheId=-1;skeleton;receiveShadow;renderOrder=0;layers=1;_morph;_enabledPassBits=0;_disabledPassBits=0;_passCache=Object.create(null);_storeIndex=-1;_lastBonePitIndex=-1;_sortKey=0;_batchDirty=!0;_geometryMeshIndex=-1;_materialMeshIndex=-1;_lastRenderPass=0;_lastDescriptorDirtyId=-1;_lastWorldVisible=1;_skinnedMeshIndex=-1;_morphedMeshIndex=-1;_allMeshIndex=-1;_sceneBatch=null;_updateQueue=null;didRenderableUpdate=!1;_storeDirty=!1;constructor(e={}){let{geometry:t=X.EMPTY,material:s=Le.EMPTY,skeleton:o,castShadow:i,receiveShadow:n,billboardMode:a,renderOrder:l,weights:c,layers:d,hitVolume:h,width:u,height:p,depth:f,parent:m,...y}={...Un.defaultOptions,...$(e)};super({label:"Mesh3D",renderPipeId:"mesh",...y}),this._geometry=t,this._material=s,this._updatePlaceholderMask(),this.skeleton=o,i&&(this._enabledPassBits=Y.SHADOW),this.receiveShadow=n,this._billboardMode=a,l!==void 0&&(this.renderOrder=l),d!==void 0&&(this.layers=d),t.morphTargetCount>0&&(this._morph=new po(c??new Float32Array(t.morphTargetCount))),h!==void 0&&(this.hitVolume=h),u!==void 0&&(this.width=u),p!==void 0&&(this.height=p),f!==void 0&&(this.depth=f),m?.addChild(this)}get weights(){return this._morph?.weights}set weights(e){this._morph&&e&&(this._morph.weights=e)}get geometry(){return this._geometry}set geometry(e){this._geometry!==e&&(this._geometryMeshIndex!==-1&&(this._geometry._meshUsers.remove(this),e._meshUsers.add(this)),this._geometry=e,this._markBatchDirty(),this._markStoreDirty(),this._worldBoundsCacheId=-1,this._updatePlaceholderMask(),e.morphTargetCount!==(this._morph?.weights.length??0)&&this._replaceMorph(),typeof this._hitVolumeInput=="string"&&(this._hitVolumeResolved=is(this,this._hitVolumeInput)))}_replaceMorph(){let e=this._morph;e?._store?.freeSlot(e);let t=this._geometry.morphTargetCount,s=t>0?new po(new Float32Array(t)):void 0;if(this._morph=s,!this._sceneBatch)return;let o=this._view3d._meshPipe.morphedMeshes;e&&!s?o.remove(this):!e&&s&&o.add(this)}_getDefaultHitVolume(){return this._geometry.bounds3D}get material(){return this._material}set material(e){this._material!==e&&(this._materialMeshIndex!==-1&&(this._material._meshUsers.remove(this),e._meshUsers.add(this)),this._material=e,this._markBatchDirty(),this._storeIndex<0&&this._markStoreDirty(),this._lastDescriptorDirtyId=-1,this._updatePlaceholderMask())}_updatePlaceholderMask(){this._placeholderMask=this._geometry===X.EMPTY||this._material===Le.EMPTY?0:-1}_queueMeshUpdate(){let e=this._updateQueue;this.didRenderableUpdate||!e||(this.didRenderableUpdate=!0,e.list[e.index++]=this)}_markBatchDirty(){this._batchDirty=!0,this._queueMeshUpdate()}_markStoreDirty(){this._storeDirty=!0,this._queueMeshUpdate()}get castShadow(){return(this._enabledPassBits&Y.SHADOW)!==0}set castShadow(e){e?this._enablePassBit(Y.SHADOW):this._disablePassBit(Y.SHADOW)}enablePass(e){this._enablePassBit(io.getOrAllocate(e))}disablePass(e){let t=io.get(e);t!==void 0&&this._disablePassBit(t)}_enablePassBit(e){this._enabledPassBits&e||(this._enabledPassBits|=e,this._disabledPassBits&=~e,this._markBatchDirty())}_disablePassBit(e){this._disabledPassBits&e||(this._enabledPassBits&=~e,this._disabledPassBits|=e,this._queueMeshUpdate())}get billboardMode(){return this._billboardMode}set billboardMode(e){this._billboardMode!==e&&(this._billboardMode=e,this._markBatchDirty())}get renderPassMask(){let e=this._material._passBit,t=(this._enabledPassBits|e)&~this._disabledPassBits&this._placeholderMask;return e&(Y.TRANSPARENT|Y.TRANSMISSION)?t&~Y.SHADOW:t}get boundingSphere(){let e=this._worldBoundsSphere||=new Ee;if(this._worldBoundsCacheId!==this._worldTransformId){this._worldBoundsCacheId=this._worldTransformId;let t=this._geometry;t.dynamic?e.makeEmpty():this._morph&&t._morphBoundsExpansion>0?(mo.copyFrom(t.boundsSphere),mo.radius+=t._morphBoundsExpansion,mo.applyMatrix4(this.worldTransform,e)):t.boundsSphere.applyMatrix4(this.worldTransform,e)}return e}invalidate(){for(let e in this._passCache)this._passCache[e].markStale();this._markBatchDirty()}unload(){this.destroyed||(super.unload(),this._geometry.unload(),this._markBatchDirty(),this._markStoreDirty())}_storeWorldTransform(){let e=this._sceneBatch;if(!e)return;let t=this._storeIndex;if(t<0){this._markStoreDirty();return}let s=e.storeBuffer,o=this.worldTransform;if(s.writeWorldTransform(t,o.elements64),s.writesSpheres){let i=this._geometry;s.writeBoundingSphere(t,o.elements,0,i,this._morph?i._morphBoundsExpansion:0)}}_storeWorldVisible(){let e=this._sceneBatch;!e||this._worldVisible===this._lastWorldVisible||(this._lastWorldVisible=this._worldVisible,this._storeIndex<0?this._markStoreDirty():e.storeBuffer.writeVisibility(this._storeIndex,this._worldVisible),e._visibilityDirtyId++)}destroy(e){this.destroyed||(super.destroy(e),this._passCache=Object.create(null),this._storeIndex=-1,this._allMeshIndex=-1,this._geometry._meshUsers.remove(this),this._material._meshUsers.remove(this),this._skinnedMeshIndex=-1,this._morphedMeshIndex=-1,dt(e,"geometry")&&this._destroyGeometry(),dt(e,"material")&&this._material.destroy(e),this._geometry=null,this._material=null)}_destroyGeometry(){this._geometry.destroy(!0)}};var Vn=class ns{animation;player;time=0;animationSpeed=1;loop=!0;weight=1;onComplete=null;onLoop=null;_playing=!1;_completed=!1;_looped=!1;_trackIndices;_accumulators=[];static _scratchBuffer=new Float32Array(4);constructor(e,t){this.player=e,this.animation=t,this._trackIndices=new Int32Array(t.tracks.length);for(let s=0;s<t.tracks.length;s++)t.tracks[s].valueSize>ns._scratchBuffer.length&&(ns._scratchBuffer=new Float32Array(t.tracks[s].valueSize))}get playing(){return this._playing}play(){return this._playing||this.player.destroyed?this:(this._playing=!0,this.player._activate(this),this)}stop(){return this._playing?(this._playing=!1,this.player._deactivate(),this):this}gotoAndPlay(e){return this.time=e,this.play()}gotoAndStop(e){return this.player.destroyed?this:(this.stop(),this.time=e,this._applyPose(),this)}_update(e){if(!this._playing)return;let t=this.animation.duration,s=this.time+e*this.animationSpeed;(s>=t||s<0)&&(this.loop?t>0?(s%=t,s<0&&(s+=t),this._looped=!0):s=0:(s=s<0?0:t,this._completed=!0,this.stop())),this.time=s;let o=this.weight;if(o===0)return;let i=ns._scratchBuffer,n=this.animation.tracks,a=this._accumulators,l=this._trackIndices;if(a.length!==0)for(let c=0;c<n.length;c++){let d=n[c],h=a[c];if(!h)continue;let u=l[c];if(!h.dirty)l[c]=d.evaluate(this.time,u,h.values),h.weight=o,h.dirty=!0;else{l[c]=d.evaluate(this.time,u,i);let p=h.weight+o;p>0&&d.blendInto(h.values,i,o/p),h.weight=p}}}_emitCallbacks(){this._looped&&(this._looped=!1,this.onLoop?.()),this._completed&&(this._completed=!1,this.onComplete?.())}_applyPose(){this.player._bind(this);let e=this.animation.tracks,t=this._accumulators,s=this._trackIndices;for(let o=0;o<e.length;o++){let i=t[o];s[o]=e[o].evaluate(this.time,s[o],i.values),i.binding.apply(i.values)}}};var ze=class{};var Nn=class extends ze{_target;constructor(r){super(),this._target=r}apply(r){let e=this._target,t=r.length;for(let s=0;s<t;s++)e[s]=r[s]}};var Hn=class extends ze{_target;_key;constructor(r,e){super(),this._target=r,this._key=e}apply(r){this._target[this._key]=r[0]}};var $n=class extends ze{_target;constructor(r){super(),this._target=r}apply(r){let e=r[0],t=r[1],s=r[2],o=r[3],i=e*e+t*t+s*s+o*o;if(i===0){this._target.set(0,0,0,1);return}let n=1/Math.sqrt(i);this._target.set(e*n,t*n,s*n,o*n)}};var qn=class extends ze{_skel;_offset3;constructor(r,e){super(),this._skel=r,this._offset3=e}apply(r){let e=this._offset3,t=this._skel.localPosition;t[e]=r[0],t[e+1]=r[1],t[e+2]=r[2],this._skel.dirty=!0}};var Wn=class extends ze{_skel;_offset4;constructor(r,e){super(),this._skel=r,this._offset4=e}apply(r){let e=this._offset4,t=this._skel.localRotation,s=r[0],o=r[1],i=r[2],n=r[3],a=s*s+o*o+i*i+n*n,l=a>0?1/Math.sqrt(a):0;t[e]=s*l,t[e+1]=o*l,t[e+2]=i*l,t[e+3]=l===0?1:n*l,this._skel.dirty=!0}};var jn=class extends ze{_skel;_offset3;constructor(r,e){super(),this._skel=r,this._offset3=e}apply(r){let e=this._offset3,t=this._skel.localScale;t[e]=r[0],t[e+1]=r[1],t[e+2]=r[2],this._skel.dirty=!0}};var Kn=class extends ze{_target;constructor(r){super(),this._target=r}apply(r){this._target.set(r[0],r[1],r[2])}};var Yn=class extends ze{apply(){}};function Xn(r){if(r.skeleton&&r.boneIndex!==void 0&&r.boneIndex!==-1){let o=r.boneIndex;switch(r.channel){case"position":return new qn(r.skeleton,o*3);case"quaternion":return new Wn(r.skeleton,o*4);case"scale":return new jn(r.skeleton,o*3)}}let e=r.target;if(!e)return new Yn;let t=r.channel,s=e[t];return s instanceof R||s instanceof Yi?new Kn(s):s instanceof he||s instanceof Ki?new $n(s):typeof s=="number"?new Hn(e,t):Ku(s)?new Nn(s):new Yn}function Ku(r){return Array.isArray(r)||r instanceof Float32Array||r instanceof Float64Array}var Zn=class{binding;values;weight=0;dirty=!1;constructor(r,e){this.binding=r,this.values=new Float32Array(e)}};var fo=class Qn{static defaultOptions={autoUpdate:!0,autoPlay:!1};target;_states=[];_stateCache=new Map;_animations=new Map;_animationLabels=null;_autoUpdate;_isConnectedToTicker=!1;_updating=!1;_destroyed=!1;_accumulators={};_accumulatorList=[];_nodeMap;_onTick=e=>{this.update(e)};constructor(e){let{target:t,animations:s,nodeMap:o,autoUpdate:i,autoPlay:n}={...Qn.defaultOptions,...$(e)};this.target=t,this._nodeMap=o,this._autoUpdate=i,s&&this.addAnimations(s);let a=n===!0?this.animationLabels[0]:n;typeof a=="string"&&this.play(a)}get animationLabels(){return this._animationLabels??=Array.from(this._animations.keys())}addAnimations(e){Array.isArray(e)?e.forEach(t=>this._animations.set(t.label,t)):Object.entries(e).forEach(([t,s])=>this._animations.set(t,s)),this._animationLabels=null}getAnimation(e){return this._animations.get(e)}play(e){return this.getState(e).play()}stop(){let e=this._states,t=this._updating;this._updating=!0;for(let s=0;s<e.length;s++)e[s].stop();this._updating=t,t||this._removeStopped()}get playing(){let e=this._states;for(let t=0;t<e.length;t++)if(e[t].playing)return!0;return!1}getState(e){if(typeof e=="string"){let s=this._animations.get(e);if(!s)throw new Error(`[AnimationPlayer] Animation "${e}" is not registered.`);e=s}let t=this._stateCache.get(e);return t||(t=new Vn(this,e),this._stateCache.set(e,t)),t}get autoUpdate(){return this._autoUpdate}set autoUpdate(e){e!==this._autoUpdate&&(this._autoUpdate=e,this._autoUpdate?this.playing&&this._connectTicker():this._disconnectTicker())}_activate(e){this._destroyed||(this._states.indexOf(e)===-1&&this._states.push(e),this._bind(e),this._autoUpdate&&this._connectTicker())}_bind(e){if(e._accumulators.length>0)return;let t=e.animation.tracks;for(let s=0;s<t.length;s++)e._accumulators[s]=this._getAccumulator(t[s])}_deactivate(){this._updating||this._removeStopped()}update(e){let t=e?e.deltaMS/1e3:.016666666666666666,s=this._states,o=s.length;this._updating=!0;for(let a=0;a<o;a++)s[a]._update(t);let i=this._accumulatorList,n=i.length;for(let a=0;a<n;a++){let l=i[a];l.dirty&&(l.binding.apply(l.values),l.dirty=!1,l.weight=0)}for(let a=0;a<o;a++)if(s[a]._emitCallbacks(),this._destroyed)return;this._updating=!1,this._removeStopped()}get destroyed(){return this._destroyed}destroy(){this._destroyed||(this._destroyed=!0,this._updating=!1,this._disconnectTicker(),this.stop(),this._stateCache.forEach(e=>{e.onComplete=null,e.onLoop=null}),this._states.length=0,this._stateCache.clear(),this._animations.clear(),this._animationLabels=null,this._accumulators={},this._accumulatorList.length=0)}_removeStopped(){let e=this._states,t=0;for(let s=0;s<e.length;s++)e[s].playing&&(e[t++]=e[s]);e.length=t,t===0&&this._disconnectTicker()}_connectTicker(){this._isConnectedToTicker||(Pe.shared.add(this._onTick,void 0,Xe.HIGH),this._isConnectedToTicker=!0)}_disconnectTicker(){this._isConnectedToTicker&&(Pe.shared.remove(this._onTick),this._isConnectedToTicker=!1)}_getAccumulator(e){let t=e.label;if(this._accumulators[t])return this._accumulators[t];let s=t.split("."),o=s.pop(),i=s.join("."),n,a,l=-1;if(this._nodeMap){let h=parseInt(i,10);if(!isNaN(h)){let u=this._nodeMap[h];u&&(u instanceof de?n=u:(a=u.skeleton,l=u.boneIndex))}}if(!n&&!a){let h=Jn(this.target,i);n=h?.node,a=h?.skeleton,l=h?.boneIndex??-1}let c=Xn({target:n,channel:o,skeleton:a,boneIndex:l}),d=new Zn(c,e.valueSize);return this._accumulators[t]=d,this._accumulatorList.push(d),d}};function Jn(r,e){if(r.label===e)return{node:r};if(r instanceof qe&&r.skeleton)try{return{skeleton:r.skeleton,boneIndex:r.skeleton.indexOf(e)}}catch{}for(let t of r.children){let s=Jn(t,e);if(s)return s}}function Yu(r,e,t){let s=0,o=t;for(;o-s>1;){let i=s+o>>1;r[i]<=e?s=i:o=i}return s}var Lt=class{label;times;values;interpolation;valueSize=0;constructor(r){this.label=r.label,this.times=r.times instanceof Float32Array?r.times:new Float32Array(r.times),this.values=r.values instanceof Float32Array?r.values:new Float32Array(r.values),this.interpolation=r.interpolation||"LINEAR",this.valueSize=r.valueSize??1}blendInto(r,e,t){let s=this.valueSize;for(let o=0;o<s;o++)r[o]+=(e[o]-r[o])*t}evaluate(r,e,t){let s=this.times,o=this.values,i=s.length,n=this.valueSize;if(r<=s[0]){if(this.interpolation==="CUBICSPLINE"){let h=n;for(let u=0;u<n;u++)t[u]=o[h+u]}else for(let h=0;h<n;h++)t[h]=o[h];return 0}if(r>=s[i-1]){if(this.interpolation==="CUBICSPLINE"){let h=(i-1)*3*n+n;for(let u=0;u<n;u++)t[u]=o[h+u]}else{let h=(i-1)*n;for(let u=0;u<n;u++)t[u]=o[h+u]}return i-2}for(s[e]>r&&(e=Yu(s,r,e));e<i-1&&s[e+1]<=r;)e++;let a=e+1;if(this.interpolation==="STEP"){let h=e*n;for(let u=0;u<n;u++)t[u]=o[h+u];return e}let l=s[e],c=s[a]-l,d=(r-l)/c;return this.interpolate(e,a,d,c,t),e}interpolate(r,e,t,s,o){let i=this.values,n=this.valueSize;if(this.interpolation==="CUBICSPLINE"){let a=n*3,l=r*a,c=e*a,d=t*t,h=d*t,u=3*d-2*h,p=h-d,f=1-u,m=p-d+t;for(let y=0;y<n;y++){let g=i[l+n+y],_=i[l+n*2+y]*s,w=i[c+y]*s,b=i[c+n+y];o[y]=f*g+m*_+u*b+p*w}}else{let a=r*n,l=e*n;for(let c=0;c<n;c++){let d=i[a+c],h=i[l+c];o[c]=d+(h-d)*t}}}};var Xu=class extends Lt{constructor(r){super({...r,valueSize:1})}blendInto(r,e,t){r[0]+=(e[0]-r[0])*t}};var go=class extends Lt{constructor(r){super({...r,valueSize:4})}blendInto(r,e,t){let s=r[0],o=r[1],i=r[2],n=r[3],a=e[0],l=e[1],c=e[2],d=e[3];s*a+o*l+i*c+n*d<0&&(a=-a,l=-l,c=-c,d=-d),r[0]=s+(a-s)*t,r[1]=o+(l-o)*t,r[2]=i+(c-i)*t,r[3]=n+(d-n)*t}interpolate(r,e,t,s,o){if(this.interpolation==="CUBICSPLINE"){super.interpolate(r,e,t,s,o);let i=o[0],n=o[1],a=o[2],l=o[3],c=1/Math.sqrt(i*i+n*n+a*a+l*l);o[0]*=c,o[1]*=c,o[2]*=c,o[3]*=c}else he.slerpFlat(o,0,this.values,r*4,this.values,e*4,t)}};var Cr=class extends Lt{constructor(r){super({...r,valueSize:3})}blendInto(r,e,t){r[0]+=(e[0]-r[0])*t,r[1]+=(e[1]-r[1])*t,r[2]+=(e[2]-r[2])*t}interpolate(r,e,t,s,o){if(this.interpolation==="CUBICSPLINE"){super.interpolate(r,e,t,s,o);return}let i=this.values,n=r*3,a=e*3,l=i[n],c=i[n+1],d=i[n+2];o[0]=l+(i[a]-l)*t,o[1]=c+(i[a+1]-c)*t,o[2]=d+(i[a+2]-d)*t}};var Sr={jsUrl:"https://www.gstatic.com/draco/versioned/decoders/1.5.7/draco_wasm_wrapper.js",wasmUrl:"https://www.gstatic.com/draco/versioned/decoders/1.5.7/draco_decoder.wasm"};function Zu(r){Object.assign(Sr,r)}var Ae={name:"uvTransform",bindings:{material:{uvOffset:"vec2<f32>",uvTransformRow0:"vec4<f32>"}},gpu:{vertex:{end:`
  let m = material.uvTransformRow0;
  uv = vec2<f32>(m.x * uv.x + m.y * uv.y,
                 m.z * uv.x + m.w * uv.y) + material.uvOffset;
`}},gl:{vertex:{end:`
  vec4 m = material.uvTransformRow0;
  uv = vec2(m.x * uv.x + m.y * uv.y,
            m.z * uv.x + m.w * uv.y) + material.uvOffset;
`}}};var ge={name:"baseColorTexture",textures:["baseColor"],requires:[Ae],gpu:{fragment:{material:"let baseTex = sampleBaseColor(baseColorUV);"}},gl:{fragment:{material:"vec4 baseTex = sampleBaseColor(baseColorUV);"}}};var _e={name:"baseAlpha",bindings:{material:{baseColor:"vec4<f32>"}},requires:[ge],gpu:{fragment:{material:"alpha *= material.baseColor.a * baseTex.a;"}},gl:{fragment:{material:"alpha *= material.baseColor.a * baseTex.a;"}}};var Qe={name:"alphaMask",level:"cutout",requires:[_e],bindings:{material:{alphaCutoff:"f32"}},gpu:{fragment:{material:`
  if (alpha < material.alphaCutoff) {
    discard;
  }
  alpha = 1.0;
`}},gl:{fragment:{material:`
  if (alpha < material.alphaCutoff) discard;
  alpha = 1.0;
`}}};var Tr={name:"flatMaterial",requires:[ge,_e],bindings:{material:{baseColor:"vec4<f32>",displayBaseColor:"vec4<f32>",alphaCutoff:"f32"}},gpu:{fragment:{material:`
  var baseColor = inputTint(material.baseColor, material.displayBaseColor);

  baseColor *= vec4<f32>(decodeColor(baseTex.rgb / max(baseTex.a, 0.001)), baseTex.a);

  albedo *= baseColor.rgb;
`}},gl:{fragment:{material:`
  vec4 baseColor = inputTint(material.baseColor, material.displayBaseColor);

  baseColor *= vec4(decodeColor(baseTex.rgb / max(baseTex.a, 0.001)), baseTex.a);

  albedo *= baseColor.rgb;
`}}};var Yt=class extends Le{colorSpace="display";lit=!1;constructor(r={}){super(r),this._descriptor=new Ft({});let e=[Ae,ge,_e,Tr,...this.extraBits];this._deriveLayoutFromBits(e,{baseColor:r.baseColorTexture,...r.textures})}getPrimaryDescriptor(r){if(!this._variantDirty)return this._descriptor;let e=[Ae,ge,_e,Tr];for(let t=0;t<this.extraBits.length;t++)e.push(this.extraBits[t]);return this._alphaMode==="mask"&&e.push(Qe),this._descriptor.update({bitsGpu:e,bitsGl:e}),this._variantDirty=!1,this._descriptor}};var as={name:"emissive",textures:["emissive"],bindings:{material:{emissive:"vec3<f32>",emissiveStrength:"f32"}},gpu:{fragment:{material:`
  emissive = material.emissive * material.emissiveStrength;
  let emissiveTex = sampleEmissive(emissiveUV).rgb;
  emissive *= pow(emissiveTex, vec3<f32>(2.2));
`}},gl:{fragment:{material:`
  emissive = material.emissive * material.emissiveStrength;
  vec3 emissiveTex = sampleEmissive(emissiveUV).rgb;
  emissive *= pow(emissiveTex, vec3(2.2));
`}}};function ht(r){let e=Object.entries(r),t=e.filter(([,o])=>o.kind==="colour");class s{_material;_bindings=e;_data;_colours=Object.create(null);_tints=Object.create(null);constructor(i){this._material=i,this._data=i.data;for(let[n,a]of t){let l=this._data[a.field].subarray(0,3);this._colours[n]=l,this._tints[n]=be.shared.setValue([vt(l[0]),vt(l[1]),vt(l[2])]).toNumber()}}}for(let[o,i]of e){let n;switch(i.kind){case"lane":{let{field:a,lane:l}=i;n={get(){return this._data[a][l]},set(c){let d=this._data[a];d[l]!==Math.fround(c)&&(d[l]=c,this._material.update())}};break}case"scalar":{let{field:a}=i;n={get(){return this._data[a]},set(l){this._data[a]=l}};break}case"colour":n={get(){return this._tints[o]},set(a){let l=be.shared.setValue(a);this._tints[o]=l.toNumber(),it(this._colours[o],0,l),this._material.update()}};break;case"texture":{let{slot:a}=i;n={get(){return this._material.textures[a]}},i.readonly||(n.set=function(l){this._material.textures[a]=l});break}}n.enumerable=!0,n.configurable=!1,Object.defineProperty(s.prototype,o,n)}return s}function nt(r){let{_material:e,_bindings:t}=r,s={};for(let[o,i]of t)s[o]=i.kind==="texture"?e._textureInput(i.slot):r[o];return s}var ls=ht({color:{kind:"colour",field:"emissive"},strength:{kind:"scalar",field:"emissiveStrength"},texture:{kind:"texture",slot:"emissive"}});var ea="normalize(select(-input.vNormal, input.vNormal, input.frontFacing))",ta="normalize(gl_FrontFacing ? vNormal : -vNormal)";function ra(r){let e=r?`
  let ccTangentNormal = sampleClearcoatNormal(clearcoatNormalUV).rgb * 2.0 - 1.0;
  let ccScaledNormal = vec3<f32>(
    ccTangentNormal.xy * material.clearcoatParams.z,
    ccTangentNormal.z,
  );
  let ccTBN = calculateTBN(${ea}, input.vPosition, clearcoatNormalUV);
  let ccNormal = normalize(ccTBN * ccScaledNormal);
`:`
  let ccNormal = ${ea};
`,t=r?`
  vec3 ccTangentNormal = sampleClearcoatNormal(clearcoatNormalUV).rgb * 2.0 - 1.0;
  vec3 ccScaledNormal = vec3(ccTangentNormal.xy * material.clearcoatParams.z, ccTangentNormal.z);
  mat3 ccTBN = calculateTBN(${ta}, vPosition, clearcoatNormalUV);
  vec3 ccNormal = normalize(ccTBN * ccScaledNormal);
`:`
  vec3 ccNormal = ${ta};
`;return{name:r?"clearcoat:normalMap":"clearcoat",requires:r?[Ze,un]:[Ze],textures:r?["clearcoat","clearcoatRoughness","clearcoatNormal"]:["clearcoat","clearcoatRoughness"],bindings:{material:{clearcoatParams:"vec4<f32>"}},gpu:{header:`const CLEARCOAT_F0: f32 = 0.04;
`,fragment:{lobePreLighting:`
  let ccFactor = material.clearcoatParams.x * sampleClearcoat(clearcoatUV).r;
  let ccRoughnessRaw = material.clearcoatParams.y * sampleClearcoatRoughness(clearcoatRoughnessUV).g;
  let ccRoughnessIBL = clamp(ccRoughnessRaw, 0.0, 1.0);
  let ccRoughness = min(max(ccRoughnessIBL, 0.04) + geometricRoughness, 1.0);
${e}
  let ccA = ccRoughness * ccRoughness;
  let ccA2 = ccA * ccA;
  let ccA2InvPi = ccA2 * INV_PI;
  let ccOneMinusA = 1.0 - ccA;
  let ccNDotV = max(dot(ccNormal, viewDir), 0.0);
  let ccVisV = ccNDotV * ccOneMinusA + ccA;

  var clearcoatLight = vec3<f32>(0.0);
`,lobePerLight:`
    {
      let ccHalfVector = normalize(viewDir + lightDir);
      let ccNDotL = max(dot(ccNormal, lightDir), 0.0);
      if (ccNDotL > 0.0) {
        let ccNDotH = max(dot(ccNormal, ccHalfVector), 0.0);
        let ccDDenom = (ccNDotH * ccNDotH * (ccA2 - 1.0) + 1.0);
        let ccD = ccA2InvPi / (ccDDenom * ccDDenom);
        let ccVis = 0.5 / (ccNDotL * ccVisV + ccNDotV * (ccNDotL * ccOneMinusA + ccA));
        let ccHDotV = max(dot(ccHalfVector, viewDir), 0.0);
        let ccFc5 = exp2((-5.55473 * ccHDotV - 6.98316) * ccHDotV);
        let ccF = CLEARCOAT_F0 + (1.0 - CLEARCOAT_F0) * ccFc5;
        clearcoatLight += ccD * ccF * ccVis * light.color * attenuation * ccNDotL * shadow;
      }
    }
`,lobePostLighting:`
  let ccFcv5 = exp2((-5.55473 * ccNDotV - 6.98316) * ccNDotV);

  let ccR = reflect(-viewDir, ccNormal);
  let ccPrefiltered = sampleEnvironment(ccR, ccRoughnessIBL);
  let ccBrdf = textureSampleLevel(uBrdfLutTexture, uBrdfLutSampler, vec2<f32>(ccNDotV, ccRoughnessIBL), 0.0).rg;
  let clearcoatIBL = ccPrefiltered * (CLEARCOAT_F0 * ccBrdf.x + ccBrdf.y);

  let ccFv = CLEARCOAT_F0 + (1.0 - CLEARCOAT_F0) * ccFcv5;
  let ccAttenuation = 1.0 - ccFactor * ccFv;
  finalColor = finalColor * ccAttenuation + (clearcoatLight + clearcoatIBL) * ccFactor;
`}},gl:{fragment:{header:`
#define CLEARCOAT_F0 0.04
`,lobePreLighting:`
  float ccFactor = material.clearcoatParams.x * sampleClearcoat(clearcoatUV).r;
  float ccRoughnessRaw = material.clearcoatParams.y * sampleClearcoatRoughness(clearcoatRoughnessUV).g;
  float ccRoughnessIBL = clamp(ccRoughnessRaw, 0.0, 1.0);
  float ccRoughness = min(max(ccRoughnessIBL, 0.04) + geometricRoughness, 1.0);
${t}
  float ccA = ccRoughness * ccRoughness;
  float ccA2 = ccA * ccA;
  float ccA2InvPi = ccA2 * INV_PI;
  float ccOneMinusA = 1.0 - ccA;
  float ccNDotV = max(dot(ccNormal, viewDir), 0.0);
  float ccVisV = ccNDotV * ccOneMinusA + ccA;

  vec3 clearcoatLight = vec3(0.0);
`,lobePerLight:`
    {
      vec3 ccHalfVector = normalize(viewDir + lightDir);
      float ccNDotL = max(dot(ccNormal, lightDir), 0.0);
      if (ccNDotL > 0.0) {
        float ccNDotH = max(dot(ccNormal, ccHalfVector), 0.0);
        float ccDDenom = (ccNDotH * ccNDotH * (ccA2 - 1.0) + 1.0);
        float ccD = ccA2InvPi / (ccDDenom * ccDDenom);
        float ccVis = 0.5 / (ccNDotL * ccVisV + ccNDotV * (ccNDotL * ccOneMinusA + ccA));
        float ccHDotV = max(dot(ccHalfVector, viewDir), 0.0);
        float ccFc5 = exp2((-5.55473 * ccHDotV - 6.98316) * ccHDotV);
        float ccF = CLEARCOAT_F0 + (1.0 - CLEARCOAT_F0) * ccFc5;
        clearcoatLight += ccD * ccF * ccVis * light.color * attenuation * ccNDotL * shadow;
      }
    }
`,lobePostLighting:`
  float ccFcv5 = exp2((-5.55473 * ccNDotV - 6.98316) * ccNDotV);

  vec3 ccR = reflect(-viewDir, ccNormal);
  vec3 ccPrefiltered = sampleEnvironment(ccR, ccRoughnessIBL);
  vec2 ccBrdf = texture(uBrdfLutTexture, vec2(ccNDotV, ccRoughnessIBL)).rg;
  vec3 clearcoatIBL = ccPrefiltered * (CLEARCOAT_F0 * ccBrdf.x + ccBrdf.y);

  float ccFv = CLEARCOAT_F0 + (1.0 - CLEARCOAT_F0) * ccFcv5;
  float ccAttenuation = 1.0 - ccFactor * ccFv;
  finalColor = finalColor * ccAttenuation + (clearcoatLight + clearcoatIBL) * ccFactor;
`}}}}var sa=ra(!1),oa=ra(!0);var _o={name:"ibl",bindings:{global:{uBrdfLutTexture:"texture_2d<f32>"}},gpu:{fragment:{lighting:`
  {
    let NdotV_ibl = max(dot(normal, viewDir), 0.0);
    let R_ibl = reflect(-viewDir, specularNormal);

    let radiance = sampleEnvironment(R_ibl, roughness);
    let irradiance = sampleEnvironment(normal, 1.0);

    let f_ab = textureSampleLevel(uBrdfLutTexture, uBrdfLutSampler, vec2<f32>(NdotV_ibl, roughness), 0.0).rg;

    let Fr = max(vec3<f32>(f90 - f90 * roughness), fresnelF0) - fresnelF0;
    let k_S = fresnelF0 + Fr * exp2((-5.55473 * NdotV_ibl - 6.98316) * NdotV_ibl);
    let FssEss = k_S * f_ab.x + f90 * f_ab.y;

    let Ems = 1.0 - (f_ab.x + f_ab.y);
    let F_avg = fresnelF0 + (f90 - fresnelF0) / 21.0;
    let Fms = FssEss * F_avg / (1.0 - F_avg * Ems + 1e-5);
    let FmsEms = Fms * Ems;

    let k_D = albedo * (1.0 - FssEss - FmsEms) * (1.0 - metallic);

    ambient += FssEss * radiance + (FmsEms + k_D) * irradiance;
  }
`}},gl:{fragment:{lighting:`
  {
    float NdotV_ibl = max(dot(normal, viewDir), 0.0);
    vec3 R_ibl = reflect(-viewDir, specularNormal);

    vec3 radiance = sampleEnvironment(R_ibl, roughness);
    vec3 irradiance = sampleEnvironment(normal, 1.0);

    vec2 f_ab = texture(uBrdfLutTexture, vec2(NdotV_ibl, roughness)).rg;

    vec3 Fr = max(vec3(f90 - f90 * roughness), fresnelF0) - fresnelF0;
    vec3 k_S = fresnelF0 + Fr * exp2((-5.55473 * NdotV_ibl - 6.98316) * NdotV_ibl);
    vec3 FssEss = k_S * f_ab.x + f90 * f_ab.y;

    float Ems = 1.0 - (f_ab.x + f_ab.y);
    vec3 F_avg = fresnelF0 + (f90 - fresnelF0) / 21.0;
    vec3 Fms = FssEss * F_avg / (1.0 - F_avg * Ems + 1e-5);
    vec3 FmsEms = Fms * Ems;

    vec3 k_D = albedo * (1.0 - FssEss - FmsEms) * (1.0 - metallic);

    ambient += FssEss * radiance + (FmsEms + k_D) * irradiance;
  }
`}}};var ia={name:"iridescence",requires:[Ze],textures:["iridescence"],bindings:{material:{transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>",iridescenceThickness:"f32",iridescenceThicknessMinimum:"f32"}},gpu:{header:`
const XYZ_TO_REC709 = mat3x3<f32>(
   3.2404542, -0.9692660,  0.0556434,
  -1.5371385,  1.8760108, -0.2040259,
  -0.4985314,  0.0415560,  1.0572252,
);

fn evalSensitivity(OPD: f32, shift: vec3<f32>) -> vec3<f32> {
  let phase = 2.0 * PI * OPD * 1e-9;
  let val = vec3<f32>(5.4856e-13, 4.4201e-13, 5.2481e-13);
  let pos = vec3<f32>(1.6810e+06, 1.7953e+06, 2.2084e+06);
  let vr  = vec3<f32>(4.3278e+09, 9.3046e+09, 6.6121e+09);
  var xyz = val * sqrt(2.0 * PI * vr) * cos(pos * phase + shift) * exp(-vr * phase * phase);
  xyz.x += 9.7470e-14 * sqrt(2.0 * PI * 4.5282e+09) * cos(2.2399e+06 * phase + shift.x) * exp(-4.5282e+09 * phase * phase);
  xyz /= 1.0685e-7;
  let srgb = XYZ_TO_REC709 * xyz;
  return srgb;
}

fn IorToFresnel0(transmittedIor: f32, incidentIor: f32) -> f32 {
  let r = (transmittedIor - incidentIor) / (transmittedIor + incidentIor);
  return r * r;
}

fn IorToFresnel0v(transmittedIor: vec3<f32>, incidentIor: f32) -> vec3<f32> {
  let r = (transmittedIor - vec3(incidentIor)) / (transmittedIor + vec3(incidentIor));
  return r * r;
}

fn Fresnel0ToIorV(f0: vec3<f32>) -> vec3<f32> {
  let sqrtF0 = sqrt(clamp(f0, vec3(0.0), vec3(0.9999)));
  return (vec3(1.0) + sqrtF0) / (vec3(1.0) - sqrtF0);
}

fn F_Schlick_scalar(f0: f32, f90: f32, VdotH: f32) -> f32 {
  let fc5 = exp2((-5.55473 * VdotH - 6.98316) * VdotH);
  return f0 + (f90 - f0) * fc5;
}

fn F_Schlick_v(f0: vec3<f32>, f90: f32, VdotH: f32) -> vec3<f32> {
  let fc5 = exp2((-5.55473 * VdotH - 6.98316) * VdotH);
  return f0 + (vec3(f90) - f0) * fc5;
}

fn evalIridescence(outsideIor: f32, iridescenceIor: f32, cosTheta: f32,
                    thinFilmThickness: f32, baseF0: vec3<f32>) -> vec3<f32> {
  let iridIor = mix(outsideIor, iridescenceIor, smoothstep(0.0, 0.03, thinFilmThickness));

  let sinTheta2Sq = (outsideIor * outsideIor) / (iridIor * iridIor)
                     * (1.0 - cosTheta * cosTheta);
  let cosTheta2Sq = 1.0 - sinTheta2Sq;
  if (cosTheta2Sq < 0.0) { return vec3<f32>(1.0); }
  let cosTheta2 = sqrt(cosTheta2Sq);

  let R12 = IorToFresnel0(iridIor, outsideIor);
  let R12s = F_Schlick_scalar(R12, 1.0, cosTheta);
  let T121 = 1.0 - R12s;
  var phi12: f32 = 0.0;
  if (iridIor < outsideIor) { phi12 = PI; }
  let phi21 = PI - phi12;

  let baseIor = Fresnel0ToIorV(baseF0);
  let R23 = IorToFresnel0v(baseIor, iridIor);
  let R23s = F_Schlick_v(R23, 1.0, cosTheta2);
  var phi23 = vec3<f32>(0.0);
  if (baseIor.x < iridIor) { phi23.x = PI; }
  if (baseIor.y < iridIor) { phi23.y = PI; }
  if (baseIor.z < iridIor) { phi23.z = PI; }

  let OPD = 2.0 * iridIor * thinFilmThickness * cosTheta2;
  let phi = vec3<f32>(phi21) + phi23;

  let R123 = clamp(R12s * R23s, vec3(1e-5), vec3(0.9999));
  let r123 = sqrt(R123);
  let Rs = (T121 * T121 * R23s) / (vec3(1.0) - R123);

  var I = vec3<f32>(R12s) + Rs;

  var Cm = Rs - vec3<f32>(T121);
  for (var m: i32 = 1; m <= 2; m = m + 1) {
    Cm *= r123;
    let mf = f32(m);
    let Sm = 2.0 * evalSensitivity(mf * OPD, mf * phi);
    I = I + Cm * Sm;
  }

  return max(I, vec3(0.0));
}
`,fragment:{material:`
  {
    let iridTex = sampleIridescence(iridescenceUV);
    let iridescenceFactor = material.transmissionVolume.w * iridTex.r;
    let iridescenceIor = material.attenuationColorIrid.w;
    let iridThickness = mix(
      material.iridescenceThicknessMinimum,
      material.iridescenceThickness,
      iridTex.g,
    );
    let iridNdotV = max(dot(normal, viewDir), 0.001);
    let iridF = evalIridescence(1.0, iridescenceIor, iridNdotV, iridThickness, fresnelF0);
    fresnelF0 = mix(fresnelF0, iridF, iridescenceFactor);
  }
`}},gl:{header:`
const mat3 XYZ_TO_REC709 = mat3(
   3.2404542, -0.9692660,  0.0556434,
  -1.5371385,  1.8760108, -0.2040259,
  -0.4985314,  0.0415560,  1.0572252
);

vec3 evalSensitivity(float OPD, vec3 shift) {
  float phase = 2.0 * PI * OPD * 1e-9;
  vec3 val = vec3(5.4856e-13, 4.4201e-13, 5.2481e-13);
  vec3 pos = vec3(1.6810e+06, 1.7953e+06, 2.2084e+06);
  vec3 vr  = vec3(4.3278e+09, 9.3046e+09, 6.6121e+09);
  vec3 xyz = val * sqrt(2.0 * PI * vr) * cos(pos * phase + shift) * exp(-vr * phase * phase);
  xyz.x += 9.7470e-14 * sqrt(2.0 * PI * 4.5282e+09) * cos(2.2399e+06 * phase + shift.x) * exp(-4.5282e+09 * phase * phase);
  xyz /= 1.0685e-7;
  vec3 srgb = XYZ_TO_REC709 * xyz;
  return srgb;
}

float IorToFresnel0(float transmittedIor, float incidentIor) {
  float r = (transmittedIor - incidentIor) / (transmittedIor + incidentIor);
  return r * r;
}

vec3 IorToFresnel0v(vec3 transmittedIor, float incidentIor) {
  vec3 r = (transmittedIor - vec3(incidentIor)) / (transmittedIor + vec3(incidentIor));
  return r * r;
}

vec3 Fresnel0ToIorV(vec3 f0) {
  vec3 sqrtF0 = sqrt(clamp(f0, 0.0, 0.9999));
  return (vec3(1.0) + sqrtF0) / (vec3(1.0) - sqrtF0);
}

float F_Schlick_scalar(float f0, float f90, float VdotH) {
  float fc5 = exp2((-5.55473 * VdotH - 6.98316) * VdotH);
  return f0 + (f90 - f0) * fc5;
}

vec3 F_Schlick_v(vec3 f0, float f90, float VdotH) {
  float fc5 = exp2((-5.55473 * VdotH - 6.98316) * VdotH);
  return f0 + (vec3(f90) - f0) * fc5;
}

vec3 evalIridescence(float outsideIor, float iridescenceIor, float cosTheta,
                      float thinFilmThickness, vec3 baseF0) {
  float iridIor = mix(outsideIor, iridescenceIor, smoothstep(0.0, 0.03, thinFilmThickness));

  float sinTheta2Sq = (outsideIor * outsideIor) / (iridIor * iridIor)
                       * (1.0 - cosTheta * cosTheta);
  float cosTheta2Sq = 1.0 - sinTheta2Sq;
  if (cosTheta2Sq < 0.0) { return vec3(1.0); }
  float cosTheta2 = sqrt(cosTheta2Sq);

  float R12 = IorToFresnel0(iridIor, outsideIor);
  float R12s = F_Schlick_scalar(R12, 1.0, cosTheta);
  float T121 = 1.0 - R12s;
  float phi12 = 0.0;
  if (iridIor < outsideIor) { phi12 = PI; }
  float phi21 = PI - phi12;

  vec3 baseIor = Fresnel0ToIorV(baseF0);
  vec3 R23 = IorToFresnel0v(baseIor, iridIor);
  vec3 R23s = F_Schlick_v(R23, 1.0, cosTheta2);
  vec3 phi23 = vec3(0.0);
  if (baseIor.x < iridIor) phi23.x = PI;
  if (baseIor.y < iridIor) phi23.y = PI;
  if (baseIor.z < iridIor) phi23.z = PI;

  float OPD = 2.0 * iridIor * thinFilmThickness * cosTheta2;
  vec3 phi = vec3(phi21) + phi23;

  vec3 R123 = clamp(R12s * R23s, 1e-5, 0.9999);
  vec3 r123 = sqrt(R123);
  vec3 Rs = (T121 * T121 * R23s) / (vec3(1.0) - R123);

  vec3 I = vec3(R12s) + Rs;

  vec3 Cm = Rs - vec3(T121);
  for (int m = 1; m <= 2; m++) {
    Cm *= r123;
    float mf = float(m);
    vec3 Sm = 2.0 * evalSensitivity(mf * OPD, mf * phi);
    I += Cm * Sm;
  }

  return max(I, vec3(0.0));
}
`,fragment:{material:`
  {
    vec4 iridTex = sampleIridescence(iridescenceUV);
    float iridescenceFactor = material.transmissionVolume.w * iridTex.r;
    float iridescenceIor = material.attenuationColorIrid.w;
    float iridThickness = mix(
      material.iridescenceThicknessMinimum,
      material.iridescenceThickness,
      iridTex.g
    );

    float iridNdotV = max(dot(normal, viewDir), 0.001);
    vec3 iridF = evalIridescence(1.0, iridescenceIor, iridNdotV, iridThickness, fresnelF0);
    fresnelF0 = mix(fresnelF0, iridF, iridescenceFactor);
  }
`}}};var na={name:"lightMap",textures:["lightMap"],bindings:{material:{lightMapIntensity:"f32"}},gpu:{fragment:{lobePreLighting:`
  let lightMapTex = sampleLightMap(lightMapUV);
  ambient += lightMapTex.rgb / max(lightMapTex.a, 0.001) * material.lightMapIntensity * albedoOverPI * (1.0 - metallic);
`}},gl:{fragment:{lobePreLighting:`
  vec4 lightMapTex = sampleLightMap(lightMapUV);
  ambient += lightMapTex.rgb / max(lightMapTex.a, 0.001) * material.lightMapIntensity * albedoOverPI * (1.0 - metallic);
`}}};var cs=`8, ${9/2}`,Qu=`
#ifndef PIXIJS_3D_GET_LIGHT_DEFINED
#define PIXIJS_3D_GET_LIGHT_DEFINED
Light getLight(int index) {
  int offset = index * 4;
  vec4 d0 = uLightData[offset + 0];
  vec4 d1 = uLightData[offset + 1];
  vec4 d2 = uLightData[offset + 2];
  vec4 d3 = uLightData[offset + 3];

  Light l;
  l.position = d0.xyz;
  l.type = d0.w;
  l.color = d1.xyz;
  l.rangeSq = d1.w;
  l.direction = d2.xyz;
  l.coneCos = d2.w;
  l.innerConeCos = d3.x;
  l.shadowDataIndex = d3.y;
  l.radiusPow4 = d3.w;
  return l;
}
#endif
`;function Xt(r){let e=`
{
${r.preLighting?.gpu??""}
{{fragmentLobePreLighting}}

  let lightClip = camera.uViewProjectionMatrix * vec4<f32>(input.vPosition, 1.0);
  let lightTile = clamp(
    vec2<i32>(lightClip.xy / lightClip.w * vec2<f32>(${cs}) + vec2<f32>(${cs})),
    vec2<i32>(0),
    vec2<i32>(15, 8)
  );
  let lightTileIndex = lightTile.y * 16 + lightTile.x;
  let lightDepthIndex = i32(clamp(
    dot(camera.uLightDepthPlane, vec4<f32>(input.vPosition, 1.0)), 0.0, 31.0
  ));
  var lightMask = u32(camera.uLightTiles[lightTileIndex >> 2][lightTileIndex & 3]) &
    u32(camera.uLightDepthMasks[lightDepthIndex >> 2][lightDepthIndex & 3]);

  for (var n: i32 = 0; n < 32; n++) {
    if (lightMask == 0u) { break; }
    let i = i32(firstTrailingBit(lightMask));
    lightMask &= lightMask - 1u;

    let lightOffset = i * 4;
    let light0 = global.uLightData[lightOffset];
    let light1 = global.uLightData[lightOffset + 1];
    let light2 = global.uLightData[lightOffset + 2];
    let light3 = global.uLightData[lightOffset + 3];
    let light = Light(light0.xyz, light0.w, light1.xyz, light1.w, light2.xyz, light2.w, light3.x, light3.y, light3.z, light3.w);

    var lightDir: vec3<f32>;
    var attenuation: f32 = 1.0;

    if (light.kind == LIGHT_DIRECTIONAL) {
      lightDir = -light.direction;
    } else {
      let toLight = light.position - input.vPosition;
      let distanceSq = dot(toLight, toLight);

      if (light.rangeSq > 0.0) {
        if (distanceSq >= light.rangeSq) { continue; }

        let distRatio = distanceSq / light.rangeSq;
        let windowFalloff = saturate(1.0 - distRatio * distRatio);
        attenuation = windowFalloff * windowFalloff * inverseSqrt(distanceSq * distanceSq + light.radiusPow4);
      } else {
        attenuation = inverseSqrt(distanceSq * distanceSq + light.radiusPow4);
      }

      lightDir = toLight * inverseSqrt(distanceSq);

      if (light.kind == LIGHT_SPOT) {
        let spotCos = dot(-lightDir, light.direction);
        let spotAtten = saturate((spotCos - light.coneCos) / max(light.innerConeCos - light.coneCos, 1e-6));
        attenuation *= spotAtten * spotAtten;
      }
    }

    if (attenuation <= 0.0) { continue; }

    let nDotL = max(dot(normal, lightDir), 0.0);
    if (nDotL <= 0.0) { continue; }

    let shadow = calculateShadow(light.shadowDataIndex, light.cascadeCount, input.vPosition, normal, nDotL);

${r.perLight.gpu??""}
{{fragmentLobePerLight}}
  }

${r.postLighting?.gpu??""}
{{fragmentLobePostLighting}}
}
`,t=`
{
${r.preLighting?.gl??""}
{{lobePreLighting}}

  vec4 lightClip = uViewProjectionMatrix * vec4(vPosition, 1.0);
  ivec2 lightTile = clamp(
    ivec2(lightClip.xy / lightClip.w * vec2(${cs}) + vec2(${cs})),
    ivec2(0),
    ivec2(15, 8)
  );
  int lightTileIndex = lightTile.y * 16 + lightTile.x;
  int lightDepthIndex = int(clamp(
    dot(uLightDepthPlane, vec4(vPosition, 1.0)), 0.0, 31.0
  ));
  uint lightMask = uint(uLightTiles[lightTileIndex >> 2][lightTileIndex & 3]) &
    uint(uLightDepthMasks[lightDepthIndex >> 2][lightDepthIndex & 3]);

  for (int n = 0; n < 32; n++) {
    if (lightMask == 0u) break;
    uint lowestBit = lightMask & (0u - lightMask);
    int i = int(floatBitsToUint(float(lowestBit)) >> 23u) - 127;
    lightMask &= lightMask - 1u;

    Light light = getLight(i);

    vec3 lightDir;
    float attenuation = 1.0;

    if (light.type == LIGHT_DIRECTIONAL) {
      lightDir = -light.direction;
    } else {
      vec3 toLight = light.position - vPosition;
      float distanceSq = dot(toLight, toLight);

      if (light.rangeSq > 0.0) {
        if (distanceSq >= light.rangeSq) continue;

        float distRatio = distanceSq / light.rangeSq;
        float windowFalloff = clamp(1.0 - distRatio * distRatio, 0.0, 1.0);
        attenuation = windowFalloff * windowFalloff * inversesqrt(distanceSq * distanceSq + light.radiusPow4);
      } else {
        attenuation = inversesqrt(distanceSq * distanceSq + light.radiusPow4);
      }

      lightDir = toLight * inversesqrt(distanceSq);

      if (light.type == LIGHT_SPOT) {
        float spotCos = dot(-lightDir, light.direction);
        float spotAtten = clamp((spotCos - light.coneCos) / max(light.innerConeCos - light.coneCos, 1e-6), 0.0, 1.0);
        attenuation *= spotAtten * spotAtten;
      }
    }

    if (attenuation <= 0.0) continue;

    float nDotL = max(dot(normal, lightDir), 0.0);
    if (nDotL <= 0.0) continue;

    float shadow = calculateShadow(light, vPosition, normal, nDotL);

${r.perLight.gl??""}
{{lobePerLight}}
  }

${r.postLighting?.gl??""}
{{lobePostLighting}}
}
`;return{name:r.name,requires:r.requires,structs:r.structs,bindings:r.bindings,textures:r.textures,gpu:{header:r.header?.gpu,fragment:{lighting:e}},gl:{header:`${Qu}
${r.header?.gl??""}`,fragment:{lighting:t}}}}var xo=Xt({name:"pbrLighting",requires:[Ze],preLighting:{gpu:`
  directLight = vec3<f32>(0.0);

  ambient += global.uGlobalLightParams.xyz * albedo * (1.0 - metallic) * INV_PI;

  let nDotV = max(dot(normal, viewDir), 0.0);
  let a = roughness * roughness;
  let a2 = a * a;
  let a2_inv_pi = a2 * INV_PI;
  let oneMinusA = 1.0 - a;
  let visV = nDotV * oneMinusA + a;
  let albedoOverPI = albedo * INV_PI;
`,gl:`
  directLight = vec3(0.0);

  ambient += uGlobalLightParams.xyz * albedo * (1.0 - metallic) * INV_PI;

  float nDotV = max(dot(normal, viewDir), 0.0);
  float a = roughness * roughness;
  float a2 = a * a;
  float a2_inv_pi = a2 * INV_PI;
  float oneMinusA = 1.0 - a;
  float visV = nDotV * oneMinusA + a;
  vec3 albedoOverPI = albedo * INV_PI;
`},perLight:{gpu:`
    let halfVector = normalize(viewDir + lightDir);
    let hDotV = max(dot(halfVector, viewDir), 0.0);

    let nDotH = max(dot(normal, halfVector), 0.0);
    let dDenom = (nDotH * nDotH * (a2 - 1.0) + 1.0);
    let distribution = a2_inv_pi / (dDenom * dDenom);

    let vis = 0.5 / max(nDotL * visV + nDotV * (nDotL * oneMinusA + a), 1e-6);

    let fc5 = exp2((-5.55473 * hDotV - 6.98316) * hDotV);
    let fresnel = fresnelF0 + (vec3<f32>(f90) - fresnelF0) * fc5;

    let specular = distribution * fresnel * vis;
    let diffuseWeight = (vec3<f32>(1.0) - fresnel) * (1.0 - metallic);

    let radiance = light.color * attenuation;
    directLight += (diffuseWeight * albedoOverPI + specular) * radiance * nDotL * shadow;
`,gl:`
    vec3 halfVector = normalize(viewDir + lightDir);
    float hDotV = max(dot(halfVector, viewDir), 0.0);

    float nDotH = max(dot(normal, halfVector), 0.0);
    float dDenom = (nDotH * nDotH * (a2 - 1.0) + 1.0);
    float distribution = a2_inv_pi / (dDenom * dDenom);

    float vis = 0.5 / max(nDotL * visV + nDotV * (nDotL * oneMinusA + a), 1e-6);

    float fc5 = exp2((-5.55473 * hDotV - 6.98316) * hDotV);
    vec3 fresnel = fresnelF0 + (vec3(f90) - fresnelF0) * fc5;

    vec3 specular = distribution * fresnel * vis;
    vec3 diffuseWeight = (vec3(1.0) - fresnel) * (1.0 - metallic);

    vec3 radiance = light.color * attenuation;
    directLight += (diffuseWeight * albedoOverPI + specular) * radiance * nDotL * shadow;
`},postLighting:{gpu:`
  finalColor = (ambient * occlusion) + directLight + emissive;
`,gl:`
  finalColor = (ambient * occlusion) + directLight + emissive;
`}});var ds={name:"pbrMaterial",textures:["metallicRoughness","occlusion","normal"],requires:[ge,_e],bindings:{material:{baseColor:"vec4<f32>",alphaCutoff:"f32",pbrParams:"vec4<f32>",transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>",normalScale:"f32"}},gpu:{fragment:{material:`
  var viewDir: vec3<f32>;
  var metallic: f32 = 0.0;
  var roughness: f32 = 1.0;
  var fresnelF0: vec3<f32>;
  var f90: f32 = 1.0;
  var emissive: vec3<f32> = vec3<f32>(0.0);
  var occlusion: f32 = 1.0;
  var directLight: vec3<f32> = vec3<f32>(0.0);
  var ambient: vec3<f32> = vec3<f32>(0.0);

  var baseColor = material.baseColor;
  metallic = material.pbrParams.x;
  roughness = material.pbrParams.y;
  occlusion = material.pbrParams.z;

  let ior = material.pbrParams.w;
  let iorRatio = (ior - 1.0) / (ior + 1.0);
  fresnelF0 = vec3<f32>(iorRatio * iorRatio);

  let baseTexLinear = baseTex.rgb / max(baseTex.a, 0.001);
  baseColor *= vec4<f32>(pow(baseTexLinear, vec3<f32>(2.2)), baseTex.a);

  let mrTex = sampleMetallicRoughness(metallicRoughnessUV);
  metallic *= mrTex.b;
  roughness *= mrTex.g;

  occlusion *= sampleOcclusion(occlusionUV).r;

  let dNdx = abs(dpdx(normal));
  let dNdy = abs(dpdy(normal));
  let dN = max(dNdx, dNdy);
  let geometricRoughness = max(max(dN.x, dN.y), dN.z);
  roughness = clamp(max(roughness, 0.045) + geometricRoughness, 0.0, 1.0);

  albedo *= baseColor.rgb;

  viewDir = normalize(camera.uCameraPosition.xyz - input.vPosition);
  fresnelF0 = mix(fresnelF0, albedo, metallic);

  var specularNormal = normal;
`}},gl:{fragment:{material:`
  vec3 viewDir;
  float metallic = 0.0;
  float roughness = 1.0;
  vec3 fresnelF0;
  float f90 = 1.0;
  vec3 emissive = vec3(0.0);
  float occlusion = 1.0;
  vec3 directLight = vec3(0.0);
  vec3 ambient = vec3(0.0);

  vec4 baseColor = material.baseColor;
  metallic = material.pbrParams.x;
  roughness = material.pbrParams.y;
  occlusion = material.pbrParams.z;

  float ior = material.pbrParams.w;
  float iorRatio = (ior - 1.0) / (ior + 1.0);
  fresnelF0 = vec3(iorRatio * iorRatio);

  vec3 baseTexLinear = baseTex.rgb / max(baseTex.a, 0.001);
  baseColor *= vec4(pow(baseTexLinear, vec3(2.2)), baseTex.a);

  vec4 mrTex = sampleMetallicRoughness(metallicRoughnessUV);
  metallic *= mrTex.b;
  roughness *= mrTex.g;

  occlusion *= sampleOcclusion(occlusionUV).r;

  vec3 dNdx = abs(dFdx(normal));
  vec3 dNdy = abs(dFdy(normal));
  vec3 dN = max(dNdx, dNdy);
  float geometricRoughness = max(max(dN.x, dN.y), dN.z);
  roughness = clamp(max(roughness, 0.045) + geometricRoughness, 0.0, 1.0);

  albedo *= baseColor.rgb;

  viewDir = normalize(uCameraPosition.xyz - vPosition);
  fresnelF0 = mix(fresnelF0, albedo, metallic);

  vec3 specularNormal = normal;
`}}};var aa={name:"sheen",requires:[Ze],textures:["sheen"],bindings:{material:{sheenParams:"vec4<f32>"}},gpu:{header:`
fn charlieD(charlieScale: f32, invAlphaHalf: f32, NdotH: f32) -> f32 {
  let cos2h = NdotH * NdotH;
  let sin2h = max(1.0 - cos2h, 0.0078125);
  return charlieScale * pow(sin2h, invAlphaHalf);
}

fn ashikhminV(NdotL: f32, NdotV: f32) -> f32 {
  return 1.0 / (4.0 * (NdotL + NdotV - NdotL * NdotV) + 1e-5);
}

fn sheenE(NdotV: f32, sheenRoughness: f32) -> f32 {
  let r = sheenRoughness;
  let a = mix(21.5473, 25.3245, r);
  let b = mix(3.82987, 3.32435, r);
  let c = mix(0.19823, 0.16801, r);
  let d = mix(-1.97760, -1.27393, r);
  let e = mix(-4.32054, -4.85967, r);
  return a / (1.0 + b * pow(NdotV, c)) + d * NdotV + e;
}
`,fragment:{lobePreLighting:`
  let sheenTex = sampleSheen(sheenUV);
  let sheenTexStraight = sheenTex.rgb / max(sheenTex.a, 0.001);
  let sheenTexColor = pow(sheenTexStraight, vec3<f32>(2.2));
  let sheenColor = material.sheenParams.rgb * sheenTexColor;

  let sheenRoughnessIBL = clamp(material.sheenParams.a * sheenTex.a, 0.0, 1.0);
  let sheenRoughness = max(sheenRoughnessIBL, 0.07);
  let sheenAlpha = sheenRoughness * sheenRoughness;
  let sheenInvAlpha = 1.0 / sheenAlpha;
  let sheenInvAlphaHalf = sheenInvAlpha * 0.5;
  let sheenCharlieScale = (2.0 + sheenInvAlpha) * INV_PI * 0.5;
  let sheenMax = max(sheenColor.r, max(sheenColor.g, sheenColor.b));

  var sheenLight = vec3<f32>(0.0);
`,lobePerLight:`
    {
      let shD = charlieD(sheenCharlieScale, sheenInvAlphaHalf, nDotH);
      let shV = ashikhminV(nDotL, nDotV);
      sheenLight += sheenColor * shD * shV * nDotL * light.color * attenuation * shadow;
    }
`,lobePostLighting:`
  let shR = reflect(-viewDir, normal);
  let shPref = sampleEnvironment(shR, sheenRoughnessIBL);
  let shE = clamp(sheenE(nDotV, sheenRoughnessIBL), 0.0, 1.0);
  let sheenIBL = sheenColor * shPref * shE;
  let sheenAlbedoScale = 1.0 - sheenMax * shE;
  finalColor = finalColor * sheenAlbedoScale + sheenLight + sheenIBL;
`}},gl:{fragment:{header:`
float charlieD(float charlieScale, float invAlphaHalf, float NdotH) {
  float cos2h = NdotH * NdotH;
  float sin2h = max(1.0 - cos2h, 0.0078125);
  return charlieScale * pow(sin2h, invAlphaHalf);
}

float ashikhminV(float NdotL, float NdotV) {
  return 1.0 / (4.0 * (NdotL + NdotV - NdotL * NdotV) + 1e-5);
}

float sheenE(float NdotV, float sheenRoughness) {
  float r = sheenRoughness;
  float a = mix(21.5473, 25.3245, r);
  float b = mix(3.82987, 3.32435, r);
  float c = mix(0.19823, 0.16801, r);
  float d = mix(-1.97760, -1.27393, r);
  float e = mix(-4.32054, -4.85967, r);
  return a / (1.0 + b * pow(NdotV, c)) + d * NdotV + e;
}
`,lobePreLighting:`
  vec4 sheenTex = sampleSheen(sheenUV);
  vec3 sheenTexStraight = sheenTex.rgb / max(sheenTex.a, 0.001);
  vec3 sheenTexColor = pow(sheenTexStraight, vec3(2.2));
  vec3 sheenColor = material.sheenParams.rgb * sheenTexColor;

  float sheenRoughnessIBL = clamp(material.sheenParams.a * sheenTex.a, 0.0, 1.0);
  float sheenRoughness = max(sheenRoughnessIBL, 0.07);
  float sheenAlpha = sheenRoughness * sheenRoughness;
  float sheenInvAlpha = 1.0 / sheenAlpha;
  float sheenInvAlphaHalf = sheenInvAlpha * 0.5;
  float sheenCharlieScale = (2.0 + sheenInvAlpha) * INV_PI * 0.5;
  float sheenMax = max(sheenColor.r, max(sheenColor.g, sheenColor.b));

  vec3 sheenLight = vec3(0.0);
`,lobePerLight:`
    {
      float shD = charlieD(sheenCharlieScale, sheenInvAlphaHalf, nDotH);
      float shV = ashikhminV(nDotL, nDotV);
      sheenLight += sheenColor * shD * shV * nDotL * light.color * attenuation * shadow;
    }
`,lobePostLighting:`
  vec3 shR = reflect(-viewDir, normal);
  vec3 shPref = sampleEnvironment(shR, sheenRoughnessIBL);
  float shE = clamp(sheenE(nDotV, sheenRoughnessIBL), 0.0, 1.0);
  vec3 sheenIBL = sheenColor * shPref * shE;
  float sheenAlbedoScale = 1.0 - sheenMax * shE;
  finalColor = finalColor * sheenAlbedoScale + sheenLight + sheenIBL;
`}}};var la={name:"specular",textures:["specular"],bindings:{material:{specularParams:"vec4<f32>"}},gpu:{fragment:{material:`
  {
    let specTex = sampleSpecular(specularUV);
    let specTexStraight = specTex.rgb / max(specTex.a, 0.001);
    let specTexColor = pow(specTexStraight, vec3<f32>(2.2));
    let specColor = material.specularParams.rgb * specTexColor;
    let specFactor = material.specularParams.w * specTex.a;

    let ior = material.pbrParams.w;
    let iorRatio = (ior - 1.0) / (ior + 1.0);
    let iorF0 = vec3<f32>(iorRatio * iorRatio);
    let dielectricF0 = min(iorF0 * specColor, vec3<f32>(1.0)) * specFactor;

    fresnelF0 = mix(dielectricF0, albedo, metallic);
    f90 = mix(specFactor, 1.0, metallic);
  }
`}},gl:{fragment:{material:`
  {
    vec4 specTex = sampleSpecular(specularUV);
    vec3 specTexStraight = specTex.rgb / max(specTex.a, 0.001);
    vec3 specTexColor = pow(specTexStraight, vec3(2.2));
    vec3 specColor = material.specularParams.rgb * specTexColor;
    float specFactor = material.specularParams.w * specTex.a;

    float ior = material.pbrParams.w;
    float iorRatio = (ior - 1.0) / (ior + 1.0);
    vec3 iorF0 = vec3(iorRatio * iorRatio);
    vec3 dielectricF0 = min(iorF0 * specColor, vec3(1.0)) * specFactor;

    fresnelF0 = mix(dielectricF0, albedo, metallic);
    f90 = mix(specFactor, 1.0, metallic);
  }
`}}};var ca={name:"screenSpaceFuncs",gpu:{header:`
fn screenUVFromWorld(worldPos: vec3<f32>) -> vec2<f32> {
  let clip = camera.uViewProjectionMatrix * vec4<f32>(worldPos, 1.0);
  let ndc = clip.xy / clip.w;
  let uv = vec2<f32>(ndc.x * 0.5 + 0.5, 1.0 - (ndc.y * 0.5 + 0.5)) * camera.uViewportUVScale;
  return clamp(uv, vec2<f32>(0.0), camera.uViewportUVScale);
}

fn sampleScreenCopy(tex: texture_2d<f32>, samp: sampler, worldPos: vec3<f32>, lod: f32) -> vec4<f32> {
  let texDims = vec2<f32>(textureDimensions(tex));
  let inset = min(exp2(lod) * 0.5 / texDims, camera.uViewportUVScale * 0.5);
  let uv = clamp(screenUVFromWorld(worldPos), inset, camera.uViewportUVScale - inset);
  return textureSampleLevel(tex, samp, uv, lod);
}
`},gl:{header:`
vec2 screenUVFromWorld(vec3 worldPos) {
  vec4 clip = uViewProjectionMatrix * vec4(worldPos, 1.0);
  vec2 uv = (clip.xy / clip.w * 0.5 + 0.5) * uViewportUVScale;
  return clamp(uv, vec2(0.0), uViewportUVScale);
}

vec4 sampleScreenCopy(sampler2D tex, vec3 worldPos, float lod) {
  vec2 texDims = vec2(textureSize(tex, 0));
  vec2 inset = min(exp2(lod) * 0.5 / texDims, uViewportUVScale * 0.5);
  vec2 uv = clamp(screenUVFromWorld(worldPos), inset, uViewportUVScale - inset);
  return textureLod(tex, uv, lod);
}
`}};var da={name:"transmission",requires:[ca],textures:["transmission","thickness"],interStage:{vModelScale:"vec3<f32>"},bindings:{material:{pbrParams:"vec4<f32>",transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>"}},gpu:{vertex:{end:`
  output.vModelScale = vec3<f32>(
    length(modelMatrix[0].xyz),
    length(modelMatrix[1].xyz),
    length(modelMatrix[2].xyz)
  );
`},fragment:{material:`
  {
    let transmissionFactor = material.transmissionVolume.x;
    let thicknessFactor = material.transmissionVolume.y;
    let ior = material.pbrParams.w;

    let txFactor = transmissionFactor * sampleTransmission(transmissionUV).r;
    let thickness = thicknessFactor * sampleThickness(thicknessUV).g;

    let colorTexDims = vec2<f32>(textureDimensions(uOpaqueColorTexture));

    let refractedDir = refract(-viewDir, normal, 1.0 / ior);
    let transmissionRay = normalize(refractedDir) * thickness * input.vModelScale;
    let exitPoint = input.vPosition + transmissionRay;

    let txRoughness = roughness * clamp(ior * 2.0 - 2.0, 0.0, 1.0);
    let txLod = log2(colorTexDims.x) * txRoughness;

    var transmittedColor = sampleScreenCopy(uOpaqueColorTexture, uBrdfLutSampler, exitPoint, txLod).rgb;

    transmittedColor = decodeToLinear(transmittedColor);

    let attenuationDistance = material.transmissionVolume.z;
    if (thickness > 0.0 && attenuationDistance < 1e9) {
      let attenuationColor = material.attenuationColorIrid.rgb;
      let attCoeff = -log(max(attenuationColor, vec3(1e-6))) / attenuationDistance;
      transmittedColor *= exp(-attCoeff * length(transmissionRay));
    }

    let txIorRatio = (ior - 1.0) / (ior + 1.0);
    let txF0 = txIorRatio * txIorRatio;
    let txNdotV = max(dot(normal, viewDir), 0.0);
    let txFc5 = exp2((-5.55473 * txNdotV - 6.98316) * txNdotV);
    let txF = f90 * (txF0 + (1.0 - txF0) * txFc5);
    let effectiveTx = txFactor * (1.0 - txF);

    emissive += transmittedColor * albedo * effectiveTx;
    albedo *= (1.0 - txFactor);
  }
`}},gl:{vertex:{end:`
  vModelScale = vec3(
    length(modelMatrix[0].xyz),
    length(modelMatrix[1].xyz),
    length(modelMatrix[2].xyz)
  );
`},fragment:{material:`
  {
    float transmissionFactor = material.transmissionVolume.x;
    float thicknessFactor = material.transmissionVolume.y;
    float ior = material.pbrParams.w;

    float txFactor = transmissionFactor * sampleTransmission(transmissionUV).r;
    float thickness = thicknessFactor * sampleThickness(thicknessUV).g;

    vec2 colorTexDims = vec2(textureSize(uOpaqueColorTexture, 0));

    vec3 refractedDir = refract(-viewDir, normal, 1.0 / ior);
    vec3 transmissionRay = normalize(refractedDir) * thickness * vModelScale;
    vec3 exitPoint = vPosition + transmissionRay;

    float txRoughness = roughness * clamp(ior * 2.0 - 2.0, 0.0, 1.0);
    float txLod = log2(colorTexDims.x) * txRoughness;

    vec3 transmittedColor = sampleScreenCopy(uOpaqueColorTexture, exitPoint, txLod).rgb;

    transmittedColor = decodeToLinear(transmittedColor);

    float attenuationDistance = material.transmissionVolume.z;
    if (thickness > 0.0 && attenuationDistance < 1e9) {
      vec3 attenuationColor = material.attenuationColorIrid.rgb;
      vec3 attCoeff = -log(max(attenuationColor, vec3(1e-6))) / attenuationDistance;
      transmittedColor *= exp(-attCoeff * length(transmissionRay));
    }

    float txIorRatio = (ior - 1.0) / (ior + 1.0);
    float txF0 = txIorRatio * txIorRatio;
    float txNdotV = max(dot(normal, viewDir), 0.0);
    float txFc5 = exp2((-5.55473 * txNdotV - 6.98316) * txNdotV);
    float txF = f90 * (txF0 + (1.0 - txF0) * txFc5);
    float effectiveTx = txFactor * (1.0 - txF);

    emissive += transmittedColor * albedo * effectiveTx;
    albedo *= (1.0 - txFactor);
  }
`}}};var Ju=ht({factor:{kind:"lane",field:"specularParams",lane:3},color:{kind:"colour",field:"specularParams"},texture:{kind:"texture",slot:"specular"}}),eh=ht({factor:{kind:"lane",field:"transmissionVolume",lane:3},ior:{kind:"lane",field:"attenuationColorIrid",lane:3},thicknessMinimum:{kind:"scalar",field:"iridescenceThicknessMinimum"},thicknessMaximum:{kind:"scalar",field:"iridescenceThickness"},texture:{kind:"texture",slot:"iridescence"}}),th=ht({factor:{kind:"lane",field:"transmissionVolume",lane:0},thickness:{kind:"lane",field:"transmissionVolume",lane:1},attenuationDistance:{kind:"lane",field:"transmissionVolume",lane:2},attenuationColor:{kind:"colour",field:"attenuationColorIrid"},texture:{kind:"texture",slot:"transmission"},thicknessTexture:{kind:"texture",slot:"thickness"}}),rh=ht({factor:{kind:"lane",field:"clearcoatParams",lane:0},roughness:{kind:"lane",field:"clearcoatParams",lane:1},normalScale:{kind:"lane",field:"clearcoatParams",lane:2},texture:{kind:"texture",slot:"clearcoat"},roughnessTexture:{kind:"texture",slot:"clearcoatRoughness"},normalTexture:{kind:"texture",slot:"clearcoatNormal",readonly:!0}}),sh=ht({color:{kind:"colour",field:"sheenParams"},roughness:{kind:"lane",field:"sheenParams",lane:3},texture:{kind:"texture",slot:"sheen"}}),oh=ht({strength:{kind:"lane",field:"anisotropyParams",lane:0},rotation:{kind:"lane",field:"anisotropyParams",lane:1},texture:{kind:"texture",slot:"anisotropy",readonly:!0}}),ih=ht({intensity:{kind:"scalar",field:"lightMapIntensity"},texture:{kind:"texture",slot:"lightMap"}}),us=class extends Le{emissive;specular;iridescence;transmission;clearcoat;sheen;anisotropy;lightMap;_featureBits=[];constructor(r={}){let{emissive:e,specular:t,iridescence:s,transmission:o,clearcoat:i,sheen:n,anisotropy:a,lightMap:l}=r;super({...r,alphaMode:r.alphaMode??"opaque",doubleSided:r.doubleSided??!1}),o&&(this._passBit=this._passBit&~Y.MATERIAL_PASS_MASK|Y.TRANSMISSION);let c={baseColor:r.baseColorTexture,metallicRoughness:r.metallicRoughnessTexture,occlusion:r.occlusionTexture,normal:r.normalTexture??Jr,...r.textures};e&&(c.emissive=e.texture,this._featureBits.push(as)),t&&(c.specular=t.colorTexture??t.texture,this._featureBits.push(la)),s&&(c.iridescence=s.texture??s.thicknessTexture,this._featureBits.push(ia)),o&&(c.transmission=o.texture,c.thickness=o.thicknessTexture,this._featureBits.push(da)),i&&(c.clearcoat=i.texture,c.clearcoatRoughness=i.roughnessTexture,i.normalTexture?(c.clearcoatNormal=i.normalTexture,this._featureBits.push(oa)):this._featureBits.push(sa)),n&&(c.sheen=n.texture??n.roughnessTexture,this._featureBits.push(aa)),a&&(a.texture?(c.anisotropy=a.texture,this._featureBits.push(pn)):this._featureBits.push(hn)),l&&(c.lightMap=l.texture,this._featureBits.push(na)),this._deriveLayoutFromBits([Ae,ge,_e,ds,...this._featureBits,...this.extraBits],c);let d=this.data;d.pbrParams[0]=r.metallic??0,d.pbrParams[1]=r.roughness??1,d.pbrParams[2]=r.occlusionStrength??1,d.pbrParams[3]=r.ior??1.5,d.normalScale=r.normalScale??1,d.transmissionVolume[2]=1e10;let h=d.attenuationColorIrid;if(it(h,0,be.shared.setValue(16777215)),h[3]=1.3,e){let u=this.emissive=new ls(this);u.color=e.color??16777215,u.strength=e.strength??1}if(t){let u=this.specular=new Ju(this);u.color=t.color??16777215,u.factor=t.factor??1}if(s){let u=this.iridescence=new eh(this);u.factor=s.factor??1,u.ior=s.ior??1.3,u.thicknessMaximum=s.thicknessMaximum??400,u.thicknessMinimum=s.thicknessMinimum??0}if(o){let u=this.transmission=new th(this);u.factor=o.factor??1,u.thickness=o.thickness??0,u.attenuationDistance=o.attenuationDistance??1e10,u.attenuationColor=o.attenuationColor??16777215}if(i){let u=this.clearcoat=new rh(this);u.factor=i.factor??1,u.roughness=i.roughness??0,u.normalScale=i.normalScale??1}if(n){let u=this.sheen=new sh(this);u.color=n.color??16777215,u.roughness=n.roughness??0}if(a){let u=this.anisotropy=new oh(this);u.strength=a.strength??1,u.rotation=a.rotation??0}if(l){let u=this.lightMap=new ih(this);u.intensity=l.intensity??1}}_descriptorByEnvKey=Object.create(null);getPrimaryDescriptor(r){this._variantDirty&&(this._descriptorByEnvKey=Object.create(null),this._variantDirty=!1);let e=r._envBit,t=e.name,s=this._descriptorByEnvKey[t];if(s)return s;let o=[Ae,ge,_e,ds,e],i=[Ae,ge,_e,ds,e];return r.environment!==null&&(o.push(_o),i.push(_o)),o.push(xo),i.push(xo),o.push(...this._featureBits),i.push(...this._featureBits),o.push(...this.extraBits),i.push(...this.extraBits),this._alphaMode==="mask"&&(o.push(Qe),i.push(Qe)),s=new Ft({}),s.update({bitsGpu:o,bitsGl:i}),this._descriptorByEnvKey[t]=s,s}_toOptions(){let{emissive:r,specular:e,iridescence:t,transmission:s,clearcoat:o,sheen:i,anisotropy:n,lightMap:a}=this;return{...super._toOptions(),metallic:this.metallic,roughness:this.roughness,occlusionStrength:this.occlusionStrength,ior:this.ior,normalScale:this.normalScale,normalTexture:this._textureInput("normal"),metallicRoughnessTexture:this._textureInput("metallicRoughness"),occlusionTexture:this._textureInput("occlusion"),emissive:r&&nt(r),specular:e&&nt(e),iridescence:t&&nt(t),transmission:s&&nt(s),clearcoat:o&&nt(o),sheen:i&&nt(i),anisotropy:n&&nt(n),lightMap:a&&nt(a)}}get metallic(){return this.data.pbrParams[0]}set metallic(r){this.data.pbrParams[0]!==Math.fround(r)&&(this.data.pbrParams[0]=r,this.update())}get roughness(){return this.data.pbrParams[1]}set roughness(r){this.data.pbrParams[1]!==Math.fround(r)&&(this.data.pbrParams[1]=r,this.update())}get occlusionStrength(){return this.data.pbrParams[2]}set occlusionStrength(r){this.data.pbrParams[2]!==Math.fround(r)&&(this.data.pbrParams[2]=r,this.update())}get ior(){return this.data.pbrParams[3]}set ior(r){this.data.pbrParams[3]!==Math.fround(r)&&(this.data.pbrParams[3]=r,this.update())}get normalScale(){return this.data.normalScale}set normalScale(r){this.data.normalScale=r}destroy(r){if(this.destroyed)return;super.destroy(r),this._descriptorByEnvKey=null,this._featureBits=null;let e=this;e.emissive=void 0,e.specular=void 0,e.iridescence=void 0,e.transmission=void 0,e.clearcoat=void 0,e.sheen=void 0,e.anisotropy=void 0,e.lightMap=void 0}};var ua={r8unorm:[1,1],r8uint:[1,1],r8sint:[1,1],rg8unorm:[2,1],rg8uint:[2,1],rg8sint:[2,1],rgba8unorm:[8,1],"rgba8unorm-srgb":[8,1],rgba8uint:[4,1],rgba8sint:[4,1],bgra8unorm:[8,1],"bgra8unorm-srgb":[8,1],r16uint:[2,2],r16sint:[2,2],r16float:[2,2],rg16uint:[4,2],rg16sint:[4,2],rg16float:[4,2],rgba16uint:[8,2],rgba16sint:[8,2],rgba16float:[8,2],r32uint:[4,4],r32sint:[4,4],r32float:[4,4],rg32uint:[8,4],rg32sint:[8,4],rg32float:[8,4],rgba32uint:[16,4],rgba32sint:[16,4],rgba32float:[16,4],rgb10a2unorm:[8,4],rg11b10ufloat:[8,4]};function ha(r,e,t){let s,o=1/0;if(t.type===He.WEBGPU){let n=t.gpu.device.limits;s=n.maxColorAttachments,o=n.maxColorAttachmentBytesPerSample}else{let n=t.gl;s=Math.min(n.getParameter(n.MAX_DRAW_BUFFERS),n.getParameter(n.MAX_COLOR_ATTACHMENTS))}if(e.length>s)throw new Error(`RenderGraph: pass "${r}" attaches ${e.length} colour textures, over this GPU's limit of ${s}: ${e.map((n,a)=>n.label??`attachment ${a}`).join(", ")}. Each scene output adds one to the scene passes, so list fewer.`);let i=0;for(let n=0;n<e.length;n++){let a=ua[e[n].format];a&&(i=Math.ceil(i/a[1])*a[1]+a[0])}if(i>o){let n=e.map((a,l)=>{let{label:c,format:d}=a;return`${c??`attachment ${l}`} (${d}, ${ua[d]?.[0]??"?"} bytes)`});throw new Error(`RenderGraph: pass "${r}" needs ${i} bytes per pixel for its colour textures, over WebGPU's limit of ${o}: ${n.join(", ")}. Give scene outputs smaller formats or list fewer. rgba8unorm counts 8 bytes, the same as rgba16float; rg16float counts 4, rg8unorm 2 and r8unorm 1.`)}}var pa=class{_graph;_current=null;_targetColor;_targetDepth;constructor(r){this._graph=r}get targetColor(){return this._mustBeInSetup("targetColor"),this._targetColor}get targetDepth(){return this._mustBeInSetup("targetDepth"),this._targetDepth}get defaultColor(){return this._graph.defaultColor}get defaultDepth(){return this._graph.defaultDepth}getSceneOutput(r){return this._graph.getSceneOutput(r)}writeColor(r){return this._mustBeInSetup("writeColor").accesses.push({handle:r,mode:"write_attachment"}),r}writeDepth(r){return this._mustBeInSetup("writeDepth").accesses.push({handle:r,mode:"write_attachment"}),r}produce(r){return this._mustBeInSetup("produce").accesses.push({handle:r,mode:"produce"}),r}readDepthAttachment(r){return this._mustBeInSetup("readDepthAttachment").accesses.push({handle:r,mode:"read_attachment"}),r}get globalTextureBindings(){return this._graph.globalTextureBindings}sample(r,e){let t=this._mustBeInSetup("sample");if(e.styleSlot!==void 0&&r._kind==="depth")throw new Error("PassBuilder.sample: a depth handle binds as a depth view, which has no sampler to bind beside it");return t.accesses.push({handle:r,mode:"sample",binding:e}),r}read(r){return this._mustBeInSetup("read").accesses.push({handle:r,mode:"read"}),r}sideEffect(){this._mustBeInSetup("sideEffect").hasSideEffect=!0}createColor(r={}){return this._mustBeInSetup("createColor"),this._graph.createColor(r)}createDepth(r={}){return this._mustBeInSetup("createDepth"),this._graph.createDepth(r)}_beginPass(r,e){if(this._current=r,e?.renderTexture){let t=this._graph._cameraTarget(e);this._targetColor=t.color,this._targetDepth=t.depth}else this._targetColor=this._graph.sceneColor,this._targetDepth=this._graph.sceneDepth}_endPass(){this._current=null}_mustBeInSetup(r){if(!this._current)throw new Error(`PassBuilder.${r}: called outside a pass.setup()`);return this._current}};var ma=class{_targets=Object.create(null);_ownedKeys=new Set;get(r){let e=this._renderTargetKey(r);return this._targets[e]||(this._targets[e]=this._createRenderTarget(r),this._ownedKeys.add(e)),this._targets[e]}addToCache(r,e){let t=this._renderTargetKey(r);this._targets[t]=e,this._ownedKeys.delete(t)}reset(){this._releaseOwned();for(let r in this._targets)delete this._targets[r]}destroy(){this.reset()}_releaseOwned(){for(let r of this._ownedKeys)this._targets[r].destroy();this._ownedKeys.clear()}_createRenderTarget(r){let e={colorAttachments:[]};if(r.colors)for(let t=0;t<r.colors.length;t++)e.colorAttachments[t]={texture:r.colors[t].texture,storeOp:"store"};if(e.colorAttachments.length===0&&!r.depth)throw new Error("RenderTargetCache: cannot build a render target with no color or depth attachment");return r.depth&&(e.depthStencilAttachment={texture:r.depth.texture,depthReadOnly:r.depthReadOnly}),new $i(e)}_renderTargetKey(r){let e=[];if(r.colors)for(let t=0;t<r.colors.length;t++)e.push(r.colors[t].texture.uid);return r.depth&&e.push(`depth${r.depth.texture.uid}${r.depthReadOnly?"_ro":""}`),e.join("_")}};var hs="depth24plus-stencil8",nh=new Bt,ah={target:null,flipY:!1,frame:null},bo={},vo=[{texture:ee.EMPTY.source}],yo={texture:ee.EMPTY.source},ps={target:null,viewport:new Bt,colorSource:null,depthSource:null};function wo(r,e,t){return t.x=Math.round(r.x*e),t.y=Math.round(r.y*e),t.width=Math.max(1,Math.round(r.width*e)),t.height=Math.max(1,Math.round(r.height*e)),t}var Co=class{_resources=[];_passes=[];_builder;_renderTargetCache=new ma;_defaultCacheKey={colors:[{texture:ee.EMPTY.source}],depth:{texture:ee.EMPTY.source}};_defaultCacheKeyReadOnlyDepth={colors:this._defaultCacheKey.colors,depth:this._defaultCacheKey.depth,depthReadOnly:!0};_cameraTargets=new Map;_sceneDrawTarget=null;_camerasSeen=new Set;_cameraTargetColors=new Set;sceneColor;get sceneIsLinear(){let r=this._sceneColorOptions?.format;return r!==void 0&&vr(r)}sceneDepth;sceneOutputs;resolution=1;_sceneOutputsByName=new Map;_clearValueById=Object.create(null);_sceneColorOptions;defaultColor;defaultDepth;_lastColorUid=-1;_lastDepthUid=-1;_lastWidth=-1;_lastHeight=-1;_activePasses=[];_acquireAt=[];_releaseAt=[];_firstUseByResId=new Int32Array(0);_lastUseByResId=new Int32Array(0);_firstWriterByResId=new Int32Array(0);_lastWriterByResId=new Int32Array(0);_lastWrittenHandleByResId=[];_depthResolveByResId=[];_depthResolvedAtByResId=new Int32Array(0);_resolveTick=0;_limitsChecked=!1;_resolveCandidates=[];_resolveStack=[];_savedBind;_bindOptions={target:null,clear:At.NONE,frame:void 0,flipY:!1};_destroyed=!1;globalTextureBindings;constructor(r){this.globalTextureBindings=r.globalTextureBindings,this.defaultColor=this.importColor(r.defaultColor),this.defaultDepth=this.importDepth(r.defaultDepth);let e=r.sceneColor;if(this.sceneColor=e?this.createColor(e):this.defaultColor,this.sceneDepth=r.sceneDepth?this.createDepth(r.sceneDepth):this.defaultDepth,this._sceneColorOptions=e??null,this.sceneOutputs=r.sceneOutputs??[],this.sceneOutputs.length>0){if(!e)throw new Error("RenderGraph: sceneOutputs need a sceneColor. The scene passes attach each output beside the scene colour, and the screen can't hold extra attachments, so give the graph a `sceneColor` and `sceneDepth`, as createDefaultGraph3D does whenever a pass requires an output.");for(let t of this.sceneOutputs){Qi(t);let s=this.createColor({width:e.width,height:e.height,antialias:e.antialias,format:t.format,scaleMode:t.format.includes("int")?"nearest":void 0,label:t.name});this._sceneOutputsByName.set(t.name,{output:t,color:s}),t.clearValue&&(this._clearValueById[s._id]=t.clearValue)}}this._builder=new pa(this)}getSceneOutput(r){let e=this._sceneOutputsByName.get(r.name);if(!e)throw new Error(`RenderGraph.getSceneOutput: this graph doesn't attach '${r.name}'. List it in the pass's \`requiredOutputs\`, so the view attaches it. A custom graph builder forwards \`options.passes\` to createDefaultGraph3D, or gives the output to its RenderGraph's \`sceneOutputs\` option.`);return e.color}hasSceneOutput(r){let e=this._sceneOutputsByName.get(r.name);return e!==void 0&&Ji(e.output,r)}importColor(r){return this._importResource("color",r)}importDepth(r){return this._importResource("depth",r)}createColor(r={}){let e=r.format??this._sceneColorOptions?.format;return this._createTransient("color",this._describe("color",{...r,format:e}))}createDepth(r={}){return this._createTransient("depth",this._describe("depth",r))}_cameraTarget(r){if(!r.renderTexture)throw new Error("RenderGraph._cameraTarget: this camera has no renderTexture.");let e=this._cameraTargets.get(r);if(e)return e;let t={width:0,height:0,format:this._cameraTargetFormat(r),label:"cameraTarget"},s={width:0,height:0,format:hs,label:"cameraTargetDepth"},o=i=>{let{frame:n,source:a}=r.renderTexture;return i.width=Math.max(1,Math.round(n.width*a.resolution)),i.height=Math.max(1,Math.round(n.height*a.resolution)),i};return e={color:this._createTransient("color",()=>(t.format=this._cameraTargetFormat(r),t.antialias=r.renderTexture.source.antialias,o(t))),depth:this._createTransient("depth",()=>(s.antialias=r.renderTexture.source.antialias,o(s))),texture:this._importResource("color",()=>r.renderTexture),draw:null},this._cameraTargetColors.add(e.color._id),this._cameraTargets.set(r,e),e}_cameraTargetFormat(r){return this.sceneIsLinear?this._sceneColorOptions.format:r.renderTexture.source.format}_drawTarget(r,e){let t=r?.renderTexture?this._cameraTarget(r):null,s=this._resources[(t?.color??this.sceneColor)._id],o=this._resources[(t?.depth??this.sceneDepth)._id],i=this._liveSource(s,e),n=this._liveSource(o,e),a=t?t.draw:this._sceneDrawTarget;if(a===null||a.colorSource!==i||a.depthSource!==n){i&&(vo[0].texture=i),n&&(yo.texture=n),bo.colors=i?vo:void 0,bo.depth=n?yo:void 0;let c=this._renderTargetCache.get(bo);vo[0].texture=ee.EMPTY.source,yo.texture=ee.EMPTY.source,a===null?(a={target:c,viewport:new Bt,colorSource:i,depthSource:n},t?t.draw=a:this._sceneDrawTarget=a):(a.target=c,a.colorSource=i,a.depthSource=n)}let l=(s.kind==="transient"?s.texture:null)??(o.kind==="transient"?o.texture:null);return l?wo(l.frame,l.source.resolution,a.viewport):a.viewport.copyFrom(e.viewport),a}get passes(){let r=[];for(let e=0;e<this._passes.length;e++)r.push(this._passes[e].pass);return r}setViewportUvScale(r,e,t){let s=jr.getOptimalSize(r,e);t.x=r/s.width,t.y=e/s.height}sceneViewport(r,e){let t=this._sceneColorOptions;return t?(e.x=0,e.y=0,this._contentSize(t,this.resolution,r,e)):e.copyFrom(r.viewport)}_contentSize(r,e,t,s){let o=t.defaultTarget.colorTexture.source.resolution,i=r.width??t.viewport.width/o,n=r.height??t.viewport.height/o;return s.width=Math.max(1,Math.round(i*e)),s.height=Math.max(1,Math.round(n*e)),s}_describe(r,e){let t=r==="depth",s=e.scaleMode??(t?"nearest":void 0),o=e.resolutionScale??1,i={width:0,height:0,format:hs,autoGenerateMipmaps:e.autoGenerateMipmaps??!1,label:e.label??(t?"depthTransient":"colorTransient")};return s&&(i.scaleMode=s),e.antialias&&(i.antialias=!0),n=>{let a=typeof e.resolution=="number"?e.resolution:this.resolution;return this._contentSize(e,a*o,n,i),i.format=e.format??(t?hs:n.defaultTarget.colorTexture.source.format??"bgra8unorm"),i}}addPass(r){let e={accesses:[],hasSideEffect:!1};this._passes.push({pass:r,record:e,dependsOn:[],isAnchored:!1,attachments:null,colorHandles:[],depthHandle:null,sampleAccesses:[],lastSampleSourceUids:[],cachedTarget:null,candidateTick:0,neededTick:0,copyCameras:[],finishedColors:[],depthResolves:[],resolvesColor:!1}),this._builder._beginPass(e,r.camera);try{r.setup(this._builder)}finally{this._builder._endPass()}return r}compile(){this._limitsChecked=!1;for(let s=0;s<this._passes.length;s++){let o=this._passes[s];o.dependsOn.length=0,o.isAnchored=o.record.hasSideEffect,o.attachments=null,o.colorHandles.length=0,o.depthHandle=null,o.sampleAccesses.length=0,o.lastSampleSourceUids.length=0,o.cachedTarget=null}let r=Object.create(null),e=Object.create(null);for(let s=0;s<this._passes.length;s++){let o=this._passes[s],i=o.record.accesses,n=!1,a=!1;for(let c=0;c<i.length;c++){let d=i[c],h=d.handle._id;if(d.mode==="write_attachment"||d.mode==="produce"){let u=r[h]??(r[h]=[]),p=u[u.length-1];p&&p!==o&&!o.dependsOn.includes(p)&&o.dependsOn.push(p),u.push(o),(this._resources[h].kind==="imported"||this._cameraTargetColors.has(h))&&(o.isAnchored=!0)}else{for(let p=0;p<i.length;p++){let f=i[p];if(p!==c&&(f.mode==="write_attachment"||f.mode==="produce")&&f.handle._id===h)throw new Error(`RenderGraph.compile: pass "${o.pass.name}" both writes and reads (mode=${d.mode}) the same resource (id ${h}). A texture can only be one of (writable attachment) or (sampled / read-only) within a single pass.`)}let u=r[h];if(u)for(let p=0;p<u.length;p++){let f=u[p];f!==o&&!o.dependsOn.includes(f)&&o.dependsOn.push(f)}d.mode==="sample"&&(o.sampleAccesses.push(d),o.lastSampleSourceUids.push(-1),d.handle._kind==="depth"&&this._resources[h].kind==="transient"&&this._ensureDepthResolve(d.handle))}if(d.mode==="write_attachment")n=!0,d.handle._kind==="color"?o.colorHandles.push(d.handle):o.depthHandle=d.handle;else if(d.mode==="read_attachment")n=!0,o.depthHandle=d.handle,a=!0;else continue;this._resources[h].kind==="transient"&&(e[h]??=o)}if(!n)continue;let l={};if(o.colorHandles.length>0){let c=[];for(let d=0;d<o.colorHandles.length;d++)c.push({texture:ee.EMPTY.source});l.colors=c}o.depthHandle!==null&&(l.depth={texture:ee.EMPTY.source},a&&(l.depthReadOnly=!0)),o.attachments=l}let t=this.globalTextureBindings.opaqueDepth.group;for(let s=0;s<this._passes.length;s++){let o=this._passes[s];for(let i=0;i<o.sampleAccesses.length;i++){let n=o.sampleAccesses[i],a=e[n.handle._id];if(n.binding.group===t&&a)throw new Error(`RenderGraph.compile: pass "${o.pass.name}" samples resource ${n.handle._id} through the view's global bind group, and pass "${a.pass.name}" attaches it. The global group stays bound while every pass draws, so a texture it holds cannot also be a render target. Sample it through a bind group the pass owns.`)}}}run(r){this.resolve(r),this.prepareCameras(r),this.execute(r)}resolve(r){this._activePasses.length=0,this._limitsChecked||this._assertAttachmentLimits(r);let e=++this._resolveTick,t=this._resolveCandidates;t.length=0;for(let p=0;p<this._passes.length;p++){let f=this._passes[p];(f.pass.condition?.(r)??!0)&&(f.candidateTick=e,t.push(f))}if(t.length===0)return;let s=this._resolveStack;s.length=0;for(let p=0;p<t.length;p++){let f=t[p];f.isAnchored&&(f.neededTick=e,s.push(f))}for(;s.length>0;){let p=s.pop().dependsOn;for(let f=0;f<p.length;f++){let m=p[f];m.candidateTick!==e||m.neededTick===e||(m.neededTick=e,s.push(m))}}for(let p=0;p<this._passes.length;p++){let f=this._passes[p];f.neededTick===e&&this._activePasses.push(f)}let o=this._activePasses.length;for(;this._acquireAt.length<o;)this._acquireAt.push([]),this._releaseAt.push([]);for(let p=0;p<o;p++)this._acquireAt[p].length=0,this._releaseAt[p].length=0,this._activePasses[p].copyCameras.length=0,this._activePasses[p].finishedColors.length=0,this._activePasses[p].depthResolves.length=0,this._activePasses[p].resolvesColor=!1;let i=this._resources.length;this._firstUseByResId.length<i&&(this._firstUseByResId=new Int32Array(i),this._lastUseByResId=new Int32Array(i),this._firstWriterByResId=new Int32Array(i),this._lastWriterByResId=new Int32Array(i),this._lastWrittenHandleByResId.length=i,this._depthResolvedAtByResId=new Int32Array(i));let n=this._firstUseByResId,a=this._lastUseByResId,l=this._firstWriterByResId,c=this._lastWriterByResId,d=this._lastWrittenHandleByResId,h=this._depthResolvedAtByResId;n.fill(-1,0,i),a.fill(-1,0,i),l.fill(-1,0,i),c.fill(-1,0,i),h.fill(-1,0,i);for(let p=0;p<o;p++){let f=this._activePasses[p].record.accesses;for(let m=0;m<f.length;m++){let y=f[m],g=y.handle._id,_=this._resources[g];if(_.kind==="transient"&&(n[g]===-1&&(n[g]=p),a[g]=p),y.mode==="write_attachment"||y.mode==="produce")l[g]===-1&&(l[g]=p),c[g]=p,_.type==="color"&&(d[g]=y.handle);else if(y.mode==="sample"&&y.handle._kind==="depth"&&_.kind==="transient"&&c[g]!==-1&&_.describe(r).antialias){let w=c[g],b=this._depthResolveByResId[g]._id;h[g]!==w&&(h[g]=w,this._activePasses[w].depthResolves.push(y.handle),n[b]===-1&&(n[b]=w)),a[b]=p}else y.mode==="sample"&&y.handle._kind==="color"&&_.kind==="transient"&&c[g]!==-1&&!this._activePasses[c[g]].resolvesColor&&_.describe(r).antialias&&(this._activePasses[c[g]].resolvesColor=!0)}}for(let p=0;p<i;p++){let f=n[p];f!==-1&&(this._acquireAt[f].push(p),this._releaseAt[a[p]].push(p));let m=c[p];m!==-1&&this._resources[p].type==="color"&&this._activePasses[m].finishedColors.push(d[p])}let u=this._camerasSeen;u.clear();for(let p=o-1;p>=0;p--){let f=this._activePasses[p],m=f.pass.camera;if(!m?.renderTexture||u.has(m))continue;let y=this._cameraTarget(m);c[y.color._id]===p&&(u.add(m),f.copyCameras.push(m),f.finishedColors.push(y.texture))}}prepareCameras(r){lo(r.view3d.camera,r);for(let e=0;e<this._activePasses.length;e++){let t=this._activePasses[e].pass.camera;t&&(Sn(t,r),lo(t,r))}}execute(r){this._maybeResetRenderTargetCache(r),this._prepareDefaultTarget(r);let e=r.renderer,t=e.renderPipes.view3d,s=this._savedBind=e.renderTarget.getBindState(this._savedBind),o=s.target,i=!!s.flipY,n=this._bindOptions,a=e.renderTarget.isFrontFaceInverted(r.defaultTarget,i),l=a!==(e.type===He.WEBGL);r.defaultFrontFaceInverted=a;for(let c=0;c<this._activePasses.length;c++)this._activePasses[c].pass.prepare?.(r);for(let c=0;c<this._activePasses.length;c++){let d=this._activePasses[c],{pass:h}=d,u=this._acquireAt[c];for(let T=0;T<u.length;T++){let M=this._resources[u[T]],D=M.describe(r),P=jr.getOptimalTexture(D);D.label&&(P.source.label=D.label),M.texture=P}let{target:p,flipY:f,frame:m}=this._resolveTarget(d,c,r,l,i);if(p===r.defaultTarget)r.activeTarget!==p&&(n.target=o,n.clear=At.NONE,n.frame=Et(r.view3d.camera).frame,n.flipY=i,e.renderTarget.bind(n),r.activeTarget=p,r.activeViewport=r.viewport);else if(p!==null&&p!==r.activeTarget){let T=this._resolveClear(d,c);n.target=p,n.clear=T,n.frame=m??void 0,n.flipY=f,e.renderTarget.bind(n),(T&At.DEPTH)!==0&&d.depthHandle!==null&&d.depthHandle._id===this.sceneDepth._id&&(r.needsDepthClear=!1),r.activeTarget=p,m&&(r.activeViewport=wo(m,(p.colorTexture?.source??p.depthStencilTexture.source).resolution,nh))}let y=d.sampleAccesses,g=d.lastSampleSourceUids;for(let T=0;T<y.length;T++){let M=y[T],D=M.binding,P=M.handle;P._kind==="depth"&&this._depthResolvedAtByResId[P._id]!==-1&&(P=this._depthResolveByResId[P._id]);let I=this._bindResource(P,r);D.group.setResource(I,D.slot),D.styleSlot!==void 0&&D.group.setResource(I.style,D.styleSlot);let A=I,B=A?.source?.uid??A?.uid??-1;if(B!==g[T]&&(g[T]=B,e.type===He.WEBGPU&&h.bit!==void 0)){let E=r.view3d._pipes;for(let G=0;G<E.length;G++)E[G].invalidateBundleCaches?.(h.bit)}}let _=p!==null&&h.camera&&h.camera!==r.view3d.camera?h.camera:null,w=_&&Cn(_,r,r.activeViewport,this.resolution);if(_===null)h.render(r);else if(w){let T=r.activeViewport;t.setViewport(w),r.activeViewport=w,h.render(r),r.activeViewport=T,t.setViewport(T)}let b=d.depthResolves;for(let T=0;T<b.length;T++)this._resolveDepth(d,b[T],p,t,r);let v=b.length>0;!v&&d.resolvesColor&&(t.resolveColor(),v=!0);let x=d.copyCameras;for(let T=0;T<x.length;T++){let M=x[T],D=M.renderTexture,P=this._drawTarget(M,r),I=D.source.format;this._cameraTargetFormat(M)===I?t.copyColor(P,D,r):(!v&&P.target.colorTexture.source.antialias&&(t.resolveColor(),v=!0),t.outputColor(P,D,r,vr(I)?null:r.view3d.toneMapping))}let C=d.finishedColors;for(let T=0;T<C.length;T++){let M=C[T],D=this.getTexture(M,r).source;!v&&D.antialias&&this._resources[M._id].kind==="transient"&&!this._cameraTargetColors.has(M._id)&&(t.resolveColor(),v=!0),D.autoGenerateMipmaps&&t.generateMips(M,r)}let S=this._releaseAt[c];for(let T=0;T<S.length;T++){let M=this._resources[S[T]];jr.returnTexture(M.texture),M.texture=null}}e.renderTarget.bind(s),r.activeTarget=null,n.target=null,n.frame=void 0}unload(){if(!this._destroyed)for(let r=0;r<this._passes.length;r++)this._passes[r].pass.unload?.()}destroy(){if(!this._destroyed){this._destroyed=!0,this._releaseTransients();for(let r=0;r<this._passes.length;r++)this._passes[r].pass.destroy?.();this._renderTargetCache.destroy();for(let r=0;r<this._resources.length;r++){let e=this._resources[r];e.cachedTexture&&(e.cachedTexture.destroy(!1),e.cachedTexture=null),e.cachedDepthView&&(e.cachedDepthView.destroy(),e.cachedDepthView=null,e.cachedDepthViewSource=null)}this._resources=null,this._passes=null,this._activePasses=null,this._cameraTargets=null,this._cameraTargetColors=null,this._sceneDrawTarget=null}}_bindResource(r,e){let t=this.getTexture(r,e).source;if(r._kind!=="depth")return t;let s=this._resources[r._id];return s.cachedDepthViewSource!==t&&(s.cachedDepthView?.destroy(),s.cachedDepthView=new qi(t,{aspect:"depth-only"}),s.cachedDepthViewSource=t),s.cachedDepthView}getTexture(r,e){let t=this._resources[r._id];if(t.kind==="transient"){if(t.texture===null)throw new Error(`RenderGraph.getTexture: '${t.describe(e).label}' isn't alive here. A graph texture only exists inside the render of a pass that declared it, with b.read, b.sample or a write, so resolve it there and use it before render returns.`);return t.texture}let s=t.getter(e);if(s instanceof ee)return s;let o=s.source;return(!t.cachedTexture||t.cachedTexture.source!==o)&&(t.cachedTexture?.destroy(!1),t.cachedTexture=new ee({source:o})),t.cachedTexture}_assertAttachmentLimits(r){let e=r.renderer;for(let t=0;t<this._passes.length;t++){let s=this._passes[t];if(s.colorHandles.length<2)continue;let o=[];for(let i=0;i<s.colorHandles.length;i++){let n=this._resources[s.colorHandles[i]._id];o.push(n.kind==="transient"?n.describe(r):n.getter(r).source)}ha(s.pass.name,o,e)}this._limitsChecked=!0}_attachmentSource(r,e){if(r.kind==="imported")return r.getter(e).source;if(r.texture===null)throw new Error("RenderGraph._resolveTarget: a transient attachment has not been allocated");return r.texture.source}_liveSource(r,e){return r.kind==="transient"&&r.texture===null?null:this._attachmentSource(r,e)}_importResource(r,e){let t=this._resources.length;return this._resources.push({kind:"imported",type:r,getter:e,cachedTexture:null,cachedDepthView:null,cachedDepthViewSource:null}),{_kind:r,_id:t}}_ensureDepthResolve(r){let e=r._id;if(this._depthResolveByResId[e])return;let t=this._resources[e],s={width:0,height:0,format:hs,scaleMode:"nearest"};this._depthResolveByResId[e]=this._createTransient("depth",o=>{let i=t.describe(o);return s.width=i.width,s.height=i.height,s.format=i.format,s.label??=`${i.label??"depthTransient"}Resolve`,s})}_resolveDepth(r,e,t,s,o){if(t===null||r.depthHandle===null||r.depthHandle._id!==e._id)throw new Error(`RenderGraph: pass "${r.pass.name}" is the last writer of a multisampled depth before a pass samples it, but doesn't attach it; a multisampled depth is resolved from the target that drew it.`);let{frame:i,source:n}=this.getTexture(e,o),a=this.getTexture(this._depthResolveByResId[e._id],o);ps.target=t,wo(i,n.resolution,ps.viewport),s.copyDepth(ps,a,o),ps.target=null}_createTransient(r,e){let t=this._resources.length;return this._resources.push({kind:"transient",type:r,describe:e,texture:null,cachedTexture:null,cachedDepthView:null,cachedDepthViewSource:null}),{_kind:r,_id:t}}_resolveTarget(r,e,t,s,o){let i=ah,n=r.attachments;if(n===null)return i.target=null,i.flipY=o,i.frame=null,i;let a=r.colorHandles,l=!1,c=null,d=o;if(n.colors)for(let h=0;h<a.length;h++){let u=a[h]._id,p=this._resources[u],f=this._attachmentSource(p,t);c===null&&p.kind==="transient"&&(c=p.texture.frame,d=this._cameraTargetColors.has(u)?o:s),n.colors[h].texture!==f&&(n.colors[h].texture=f,l=!0)}if(r.depthHandle!==null){let h=this._resources[r.depthHandle._id],u=this._attachmentSource(h,t);c===null&&h.kind==="transient"&&(c=h.texture.frame,d=s),n.depth.texture!==u&&(n.depth.texture=u,l=!0)}return i.flipY=d,(l||r.cachedTarget===null)&&(r.cachedTarget=this._renderTargetCache.get(n)),i.target=r.cachedTarget,n.colors&&i.target!==t.defaultTarget&&this._setColorAttachments(i.target,r,e),i.frame=c,i}_inputClamp(r,e,t){if(this._resources[r._id].kind!=="transient")throw new Error(`RenderGraph._inputClamp: resource ${r._id} is imported, not a transient`);let{frame:s,source:o}=this.getTexture(r,e),i=.5/o.pixelWidth,n=.5/o.pixelHeight;t[0]=i,t[1]=n,t[2]=s.width/o.pixelWidth-i,t[3]=s.height/o.pixelHeight-n}_invalidatePerPassTargets(){for(let r=0;r<this._passes.length;r++)this._passes[r].cachedTarget=null;for(let r of this._cameraTargets.values())r.draw=null;this._sceneDrawTarget=null}_prepareDefaultTarget(r){r.defaultTarget.ensureDepthStencilTexture();let e=r.defaultTarget.colorTexture.source,t=r.defaultTarget.depthStencilTexture.source,s=this._defaultCacheKey;s.colors[0].texture===e&&s.depth.texture===t||(s.colors[0].texture=e,s.depth.texture=t,this._renderTargetCache.addToCache(s,r.defaultTarget),this._renderTargetCache.addToCache(this._defaultCacheKeyReadOnlyDepth,r.defaultTarget))}_setColorAttachments(r,e,t){let s=r.colorAttachments,o=s.length>1;for(let i=0;i<s.length;i++){let n=s[i],a=e.colorHandles[i]._id,l=this._clearValueById[a];if(n.clearValue!==l&&(n.clearValue=l),o){let c=this._effectiveLoadOp(a,t);n.loadOp!==c&&(n.loadOp=c)}}}_resolveClear(r,e){let t=r.record.accesses,s=!1,o=!1;for(let i=0;i<t.length;i++){let n=t[i];n.mode==="write_attachment"&&this._effectiveLoadOp(n.handle._id,e)==="clear"&&(n.handle._kind==="color"?s=!0:n.handle._kind==="depth"&&(o=!0))}return s&&o?At.ALL:s?At.COLOR:o?At.DEPTH:At.NONE}_effectiveLoadOp(r,e){return this._firstWriterByResId[r]!==e?"load":this._resources[r].kind==="transient"||r===this.defaultDepth._id?"clear":"load"}_maybeResetRenderTargetCache(r){let e=r.defaultTarget.colorTexture.source,t=r.defaultTarget.depthStencilTexture?.source,s=e.uid,o=t?t.uid:-1,i=this._lastColorUid!==-1&&s!==this._lastColorUid,n=this._lastDepthUid!==-1&&o!==this._lastDepthUid,a=this._lastWidth!==-1&&(e.pixelWidth!==this._lastWidth||e.pixelHeight!==this._lastHeight);(i||n||a)&&(this._renderTargetCache.reset(),this._invalidatePerPassTargets(),this._defaultCacheKey.colors[0].texture=ee.EMPTY.source,this._defaultCacheKey.depth.texture=ee.EMPTY.source),this._lastColorUid=s,this._lastDepthUid=o,this._lastWidth=e.pixelWidth,this._lastHeight=e.pixelHeight}_releaseTransients(){for(let r=0;r<this._passes.length;r++){let e=this._passes[r].sampleAccesses;for(let t=0;t<e.length;t++){let s=e[t];if(this._resources[s.handle._id].kind!=="transient")continue;let o=s.binding,i=s.handle._kind==="depth"?es:ee.EMPTY.source;o.group.setResource(i,o.slot),o.styleSlot!==void 0&&o.group.setResource(ee.EMPTY.source.style,o.styleSlot)}}}};var fa={name:"background",attributes:{aPosition:"float32x3"},interStage:{vDir:"vec3<f32>"},bindings:{background:{uCube:"texture_cube<f32>",uCubeSampler:"sampler"}}},So={name:"backgroundGradient",attributes:{aPosition:"float32x3"},interStage:{vDir:"vec3<f32>"},bindings:{background:{uSkyColor:"vec3<f32>",uGroundColor:"vec3<f32>",uUp:"vec3<f32>"}}},ga=`#version 300 es

{{header}}

void main() {
  vDir = aPosition;

  mat4 view = uViewMatrix;
  view[3].xyz = vec3(0.0);

  vec4 clip = uProjectionMatrix * view * vec4(aPosition, 1.0);
  gl_Position = clip.xyww;
}
`,_a={vertex:ga,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  vec4 sampleColor = texture(uCube, normalize(vDir));
  vec3 sampleLinear = decodeToLinear(sampleColor.rgb);
  vec3 finalColor = sampleLinear * uExposure;
  {{end}}
  fragColor = vec4(finalColor, sampleColor.a);
}
`},xa={vertex:ga,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  float t = dot(normalize(vDir), uUp) * 0.5 + 0.5;
  vec3 finalColor = mix(uGroundColor, uSkyColor, t) * uExposure;
  {{end}}
  fragColor = vec4(finalColor, 1.0);
}
`};function ba(){let e=[],t=s=>{let o=[0,1,2,0,2,3];for(let i=0;i<o.length;i++){let n=s[o[i]];e.push(n[0],n[1],n[2])}};return t([[1,-1,-1],[1,-1,1],[1,1,1],[1,1,-1]]),t([[-1,-1,1],[-1,-1,-1],[-1,1,-1],[-1,1,1]]),t([[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]]),t([[-1,-1,1],[1,-1,1],[1,-1,-1],[-1,-1,-1]]),t([[-1,-1,1],[-1,1,1],[1,1,1],[1,-1,1]]),t([[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,-1]]),new ar({attributes:{aPosition:e}})}function va(){let r=new It;return r.depthTest=!1,r.depthMask=!1,r.culling=!1,r.blend=!1,r}var ya=`
@vertex
fn mainVertex(input: VertexInput) -> VertexOutput {
  var output: VertexOutput;

  output.vDir = input.aPosition;

  var view = camera.uViewMatrix;
  view[3] = vec4<f32>(0.0, 0.0, 0.0, view[3].w);

  let clip = camera.uProjectionMatrix * view * vec4<f32>(input.aPosition, 1.0);
  output.position = vec4<f32>(clip.x, clip.y, clip.w, clip.w);

  return output;
}
`,lh={bindGroups:[{name:"global",ubo:!0},"camera","background"],gpu:`
{{header}}
${ya}
@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let sample = textureSample(uCube, uCubeSampler, normalize(input.vDir));
  let sampleLinear = decodeToLinear(sample.rgb);
  var finalColor = sampleLinear * global.uExposure;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, sample.a);
}
`,gl:_a},ch={bindGroups:[{name:"global",ubo:!0},"camera","background"],gpu:`
{{header}}
${ya}
@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let t = dot(normalize(input.vDir), background.uUp) * 0.5 + 0.5;
  var finalColor = mix(background.uGroundColor, background.uSkyColor, t) * global.uExposure;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, 1.0);
}
`,gl:xa},To=class extends $e{_geometry;_state;_cubeBindGroup;_skyColor=new Float32Array(3);_groundColor=new Float32Array(3);_up=new Float32Array(3);_gradientUniforms;_gradientBindGroup;_shader=null;_cachedToneBit=null;_cachedBackgroundBit=null;_cachedDecodeBit=null;_destroyed=!1;constructor(r){super({renderer:r.renderer,name:"background",description:"Draws the View3D cubemap, hemisphere or colour background behind scene geometry.",bit:Y.BACKGROUND,camera:r.camera,attachedOutputs:r.attachedOutputs}),this._geometry=ba(),this._state=va(),this._cubeBindGroup=new ct({uCube:br.source,uCubeSampler:br.source.style}),this._gradientUniforms=new me({uSkyColor:{value:this._skyColor,type:"vec3<f32>"},uGroundColor:{value:this._groundColor,type:"vec3<f32>"},uUp:{value:this._up,type:"vec3<f32>"}}),this._gradientBindGroup=new ct({background:this._gradientUniforms})}setup(r){this._writeTarget(r)}condition(r){return r.view3d.background!==null}render(r){let{view3d:e}=r,t=e.background;if(t===null)return;let s,o,i,n=null;t instanceof ot?(s=fa,n=fn(!vr(t.source.format)),o=lh,this._cubeBindGroup.setResource(t.source,"uCube"),this._cubeBindGroup.setResource(t.source.style,"uCubeSampler"),i=this._cubeBindGroup):(s=So,o=ch,typeof t=="number"?(it(this._skyColor,0,be.shared.setValue(t)),this._groundColor.set(this._skyColor),this._up.fill(0)):Tn(t,this._skyColor,this._groundColor,this._up),i=this._gradientBindGroup);let a=e._toneMappingBit;if(this._shader&&(this._cachedToneBit!==a||this._cachedBackgroundBit!==s||this._cachedDecodeBit!==n)&&(this._shader.destroy(),this._shader=null),!this._shader){let l=[s];n&&l.push(n),a&&l.push(a),this._shader=this.pipe.renderer.material3d.compileViewShader(l,o),this._cachedToneBit=a,this._cachedBackgroundBit=s,this._cachedDecodeBit=n,s===So&&(this._cubeBindGroup.setResource(br.source,"uCube"),this._cubeBindGroup.setResource(br.source.style,"uCubeSampler"))}this._shader.groups[0]=r.globalBindGroup,this._shader.groups[1]=Et(this.camera??e.camera).bindGroup,this._shader.groups[2]=i,r.renderer.encoder.draw({geometry:this._geometry,shader:this._shader,state:this._state})}unload(){this._gradientUniforms.buffer?.unload()}destroy(){this._destroyed||(this._destroyed=!0,this._shader?.destroy(),this._shader=null,this._geometry.destroy(!0),this._cubeBindGroup.destroy(),this._gradientBindGroup.destroy(),this._gradientUniforms.buffer?.destroy())}};var We=class extends $e{uid=Ei("passUid");_drawOptions;_shadedPipes=null;constructor(r){super(r);let{sort:e,cache:t=e==="key"?"auto":"never"}=r;this._drawOptions={passBit:this.bit,mode:Oe.SHADED,cameraData:null,cullFrustum:null,passUid:this.uid,sort:e,cacheable:t==="auto"},this._updatesViewKey=e==="key"}setup(r){this._writeTarget(r)}condition(r){let e=r.view3d._pipesByMode[Oe.SHADED];for(let t=0;t<e.length;t++)if(e[t].hasDraws(this.bit))return!0;return!1}prepare(r){let e=this._fillDrawOptions(r),t=this._shadedPipes??=r.view3d._pipesByMode[Oe.SHADED];for(let s=0;s<t.length;s++)t[s].prepare?.(e,r)}render(r){let e=this._fillDrawOptions(r),t=r.view3d._pipesByMode[Oe.SHADED];for(let s=0;s<t.length;s++)t[s].draw(e,r)}destroy(){this._shadedPipes?.forEach(r=>r.releasePass?.(this.uid)),this._shadedPipes=null}_fillDrawOptions(r){let e=this.camera??r.view3d.camera,t=this._drawOptions;return t.cameraData=Et(e),t.cullFrustum=e.cullFrustum,t}};var dh=class{static from(r,e=255,t){let s=r>>16&255,o=r>>8&255,i=r&255;return this.fromRGB(s,o,i,e,t)}static fromRGB(r,e,t,s=255,o){let i=n=>new ee({source:new _r({resource:new Uint8Array([r,e,t,s]),format:"rgba8unorm",width:1,height:1,alphaMode:"premultiply-alpha-on-upload",label:o?`${o}-${n}`:`color-cube-${n}`}),label:o?`${o}-${n}`:`color-cube-${n}`});return ot.from({faces:{left:i("left"),right:i("right"),top:i("top"),bottom:i("bottom"),front:i("front"),back:i("back")},label:o??"color-cube-texture"})}};var wa=class extends Li{_container;_root;_transform=new nr;_clearColor;_clearRgba=[0,0,0,1];_renderer=null;_autoUpdate=!1;_isConnectedToTicker=!1;_onTick=()=>{this.render()};_rendererHooks={destroy:()=>{this._renderer=null,this._configureAutoUpdate()},contextChange:()=>{this.render()}};constructor(r){let{container:e}=r,t=r.width===void 0||r.height===void 0?e.getLocalBounds():void 0,s=Math.max(1,Math.ceil(r.width??t.width)),o=Math.max(1,Math.ceil(r.height??t.height));r.width===void 0&&t.width===0&&ae("ContainerSource: container has zero width bounds and no explicit width; defaulting to 1."),r.height===void 0&&t.height===0&&ae("ContainerSource: container has zero height bounds and no explicit height; defaulting to 1."),super({width:s,height:o,resolution:r.resolution??1,antialias:r.antialias??!1}),this._root=new zi,this._root.addChild(e),this._container=e,r.transform?this._transform.copyFrom(r.transform):r.width===void 0&&r.height===void 0&&this._transform.translate(-t.minX,-t.minY),this._clearColor=new be(r.clearColor??"transparent"),r.renderer&&this._setRenderer(r.renderer),(r.firstRender??!0)&&(this._renderer?this.render():r.firstRender&&ae("ContainerSource: `firstRender` was set without a `renderer`; nothing was rendered.")),r.autoUpdate&&(this.autoUpdate=!0)}get container(){return this._container}get renderer(){return this._renderer}set renderer(r){this._setRenderer(r)}get autoUpdate(){return this._autoUpdate}set autoUpdate(r){r!==this._autoUpdate&&(this._autoUpdate=r,r&&!this._renderer&&ae("ContainerSource: `autoUpdate` was enabled without a `renderer`; set one to drive it."),this._configureAutoUpdate())}get transform(){return this._transform}set transform(r){this._transform.copyFrom(r)}get clearColor(){return this._clearColor}set clearColor(r){this._clearColor.setValue(r)}setContainer(r){r!==this._container&&(this._root.removeChildren(),this._root.addChild(r),this._container=r)}render(r){let e=r??this._renderer;if(!e){ae("ContainerSource.render: no renderer passed and none retained; nothing was rendered.");return}this._setRenderer(e);let t=this._clearColor.toArray(this._clearRgba),s=t[3];t[0]*=s,t[1]*=s,t[2]*=s,e.render({container:this._root,target:this,clear:!0,clearColor:t,transform:this._transform,flipY:!0})}destroy(r=!1){this._autoUpdate=!1,this._setRenderer(null),this._root.removeChildren(),r&&this._container.destroy({children:!0}),this._root.destroy(),super.destroy()}_setRenderer(r){r!==this._renderer&&(this._renderer?.runners.destroy.remove(this._rendererHooks),this._renderer?.runners.contextChange.remove(this._rendererHooks),this._renderer=r,r?.runners.destroy.add(this._rendererHooks),r?.runners.contextChange.add(this._rendererHooks),this._configureAutoUpdate())}_configureAutoUpdate(){let r=this._autoUpdate&&this._renderer!==null;r!==this._isConnectedToTicker&&(r?Pe.shared.add(this._onTick,this,Xe.LOW+1):Pe.shared.remove(this._onTick,this),this._isConnectedToTicker=r)}};var uh=class extends ee{constructor(r){super({source:new wa(r)})}get containerSource(){return this.source}get container(){return this.containerSource.container}get renderer(){return this.containerSource.renderer}set renderer(r){this.containerSource.renderer=r}get autoUpdate(){return this.containerSource.autoUpdate}set autoUpdate(r){this.containerSource.autoUpdate=r}get transform(){return this.containerSource.transform}set transform(r){this.containerSource.transform=r}get clearColor(){return this.containerSource.clearColor}set clearColor(r){this.containerSource.clearColor=r}setContainer(r){this.containerSource.setContainer(r)}render(r){this.containerSource.render(r)}destroy(r=!1){let e=typeof r=="boolean"?r:r.source??!1,t=typeof r=="boolean"?!1:r.container??!1;(e||t)&&this.containerSource.destroy(t),super.destroy(!1)}};var Ve=class Ca{origin;direction;type="ray";constructor(e,t){this.origin=e!==void 0?e:new R,this.direction=t!==void 0?t:new R(0,0,-1)}set(e,t){return this.origin.copyFrom(e),this.direction.copyFrom(t),this}copyFrom(e){return this.origin.copyFrom(e.origin),this.direction.copyFrom(e.direction),this}copyTo(e){return e.origin.copyFrom(this.origin),e.direction.copyFrom(this.direction),e}clone(){return new Ca().copyFrom(this)}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}at(e,t){return t||=new R,t.x=this.origin.x+this.direction.x*e,t.y=this.origin.y+this.direction.y*e,t.z=this.origin.z+this.direction.z*e,t}closestPointToPoint(e,t){t||=new R;let s=e.x-this.origin.x,o=e.y-this.origin.y,i=e.z-this.origin.z,n=s*this.direction.x+o*this.direction.y+i*this.direction.z;return n<0?t.copyFrom(this.origin):t.copyFrom(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=e.x-this.origin.x,s=e.y-this.origin.y,o=e.z-this.origin.z,i=t*this.direction.x+s*this.direction.y+o*this.direction.z;if(i<0)return this.origin.distanceToSquared(e);let n=this.origin.x+this.direction.x*i,a=this.origin.y+this.direction.y*i,l=this.origin.z+this.direction.z*i,c=n-e.x,d=a-e.y,h=l-e.z;return c*c+d*d+h*h}intersectSphere(e,t){let s=this.intersectSphereT(e);return s===-1?null:this.at(s,t)}intersectSphereT(e){if(e.radius<0)return-1;let t=e.center.x-this.origin.x,s=e.center.y-this.origin.y,o=e.center.z-this.origin.z,i=t*this.direction.x+s*this.direction.y+o*this.direction.z,n=t*t+s*s+o*o-i*i,a=e.radius*e.radius;if(n>a)return-1;let l=Math.sqrt(a-n),c=i-l,d=i+l;return d<0?-1:c<0?d:c}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}intersectPlane(e,t){let s=e.normal.dot(this.direction);if(s===0)return e.distanceToPoint(this.origin)===0?(t||=new R,t.copyFrom(this.origin)):null;let o=-e.distanceToPoint(this.origin)/s;return o<0?null:this.at(o,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let s=this.intersectBoxT(e);return s===-1?null:this.at(s,t)}intersectsBox(e){return this.intersectBoxT(e)!==-1}applyMatrix4(e,t=this){return t!==this&&t.copyFrom(this),t.origin.applyAffineMatrix4(e),t.direction.transformDirection(e),t}intersectBoxT(e){let t=1/this.direction.x,s=1/this.direction.y,o=1/this.direction.z,i=this.origin,n,a,l,c,d,h;return t>=0?(n=(e.min.x-i.x)*t,a=(e.max.x-i.x)*t):(n=(e.max.x-i.x)*t,a=(e.min.x-i.x)*t),s>=0?(l=(e.min.y-i.y)*s,c=(e.max.y-i.y)*s):(l=(e.max.y-i.y)*s,c=(e.min.y-i.y)*s),n>c||l>a||((l>n||Number.isNaN(n))&&(n=l),(c<a||Number.isNaN(a))&&(a=c),o>=0?(d=(e.min.z-i.z)*o,h=(e.max.z-i.z)*o):(d=(e.max.z-i.z)*o,h=(e.min.z-i.z)*o),n>h||d>a)||((d>n||Number.isNaN(n))&&(n=d),(h<a||Number.isNaN(a))&&(a=h),a<0)?-1:n>=0?n:a}toString(){return`[@pixi/3d/math:Ray origin=(${this.origin.x}, ${this.origin.y}, ${this.origin.z}) direction=(${this.direction.x}, ${this.direction.y}, ${this.direction.z})]`}};var Re=class Sa{x=0;y=0;static get shared(){return Po.x=0,Po.y=0,Po}constructor(e=0,t=0){this.x=e,this.y=t}set(e=0,t=e){return this.x=e,this.y=t,this}copyFrom(e){return this.x=e.x,this.y=e.y,this}copyTo(e){return e.set(this.x,this.y),e}equals(e){return e.x===this.x&&e.y===this.y}clone(){return new Sa(this.x,this.y)}toString(){return`[@pixi/3d/math:Vector2 x=${this.x} y=${this.y}]`}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}add(e,t=this){return t.x=this.x+e.x,t.y=this.y+e.y,t}subtract(e,t=this){return t.x=this.x-e.x,t.y=this.y-e.y,t}multiply(e,t=this){return t.x=this.x*e.x,t.y=this.y*e.y,t}multiplyScalar(e,t=this){return t.x=this.x*e,t.y=this.y*e,t}divide(e,t=this){return t.x=this.x/e.x,t.y=this.y/e.y,t}divideScalar(e,t=this){return this.multiplyScalar(1/e,t)}addScaledVector(e,t,s=this){return s.x=this.x+e.x*t,s.y=this.y+e.y*t,s}negate(e=this){return e.x=-this.x,e.y=-this.y,e}min(e,t=this){return t.x=Math.min(this.x,e.x),t.y=Math.min(this.y,e.y),t}max(e,t=this){return t.x=Math.max(this.x,e.x),t.y=Math.max(this.y,e.y),t}clamp(e,t,s=this){return s.x=Fe(this.x,e.x,t.x),s.y=Fe(this.y,e.y,t.y),s}normalize(e=this){let t=1/(Math.sqrt(this.x*this.x+this.y*this.y)||1);return e.x=this.x*t,e.y=this.y*t,e}setLength(e,t=this){let s=e/(Math.sqrt(this.x*this.x+this.y*this.y)||1);return t.x=this.x*s,t.y=this.y*s,t}magnitude(){return Math.sqrt(this.x*this.x+this.y*this.y)}magnitudeSquared(){return this.x*this.x+this.y*this.y}distanceTo(e){let t=this.x-e.x,s=this.y-e.y;return Math.sqrt(t*t+s*s)}distanceToSquared(e){let t=this.x-e.x,s=this.y-e.y;return t*t+s*s}dot(e){return this.x*e.x+this.y*e.y}angle(){return Math.atan2(this.y,this.x)}cross(e){return this.x*e.y-this.y*e.x}applyMatrix3(e,t=this){let s=this.x,o=this.y,i=e.elements;return t.x=i[0]*s+i[3]*o+i[6],t.y=i[1]*s+i[4]*o+i[7],t}rotate(e,t=this){let s=Math.cos(e),o=Math.sin(e),i=this.x,n=this.y;return t.x=i*s-n*o,t.y=i*o+n*s,t}rotateAround(e,t,s=this){let o=Math.cos(t),i=Math.sin(t),n=this.x-e.x,a=this.y-e.y;return s.x=n*o-a*i+e.x,s.y=n*i+a*o+e.y,s}},Po=new Re;function Pr(){return{point:new R,normal:new R,uv:new Re,distance:-1,triangleIndex:-1}}function pt(){return{target:null,node:null,point:new R,localPoint:new R,normal:new R,uv:new Re,distance:-1,triangleIndex:-1}}function Do(r,e){e.target=r.target,e.node=r.node,e.point.copyFrom(r.point),e.localPoint.copyFrom(r.localPoint),e.normal.copyFrom(r.normal),e.uv.copyFrom(r.uv),e.distance=r.distance,e.triangleIndex=r.triangleIndex}function we(r,e){return Number.isFinite(r)?Math.max(e,Math.floor(r)):e}var hh=class Ta extends X{static defaultOptions={...X.defaultOptions,radius:.5,height:2,radialSegments:32,heightSegments:8};constructor(e={}){let t={...Ta.defaultOptions,...e},{radius:s,height:o}=t,i=we(t.radialSegments,3),n=we(t.heightSegments,1),a=Math.max(1,Math.ceil(i/2)),l=Math.max(0,o-2*s),c=l*.5,d=1/(l+2*s),h=s*d,u=l*d,p=1/i,f=1/n,m=1/a,y=i+1,g=new Float32Array(y),_=new Float32Array(y),w=Math.PI*2*p;for(let N=0;N<y;N++){let L=N*w;g[N]=Math.sin(L),_[N]=Math.cos(L)}let b=a,v=n+1,x=a,C=b+v+x,S=C-1,T=C*y,M=(S-1)*i*6,D=new Float32Array(T*3),P=new Float32Array(T*3),I=new Float32Array(T*2),A=new(T>65536?Uint32Array:Uint16Array)(M),B=0,E=0,G=0,V=0;for(let N=0;N<a;N++){let L=N*m,z=(1-L)*(Math.PI/2),F=h*L,H=Math.cos(z),q=Math.sin(z),j=H*s,Z=q*s+c;for(let U=0;U<=i;U++){let O=U*p,K=_[U],te=g[U];D[B++]=j*K,D[B++]=Z,D[B++]=j*te,P[E++]=H*K,P[E++]=q,P[E++]=H*te,I[G++]=O,I[G++]=F}}for(let N=0;N<=n;N++){let L=N*f,z=c-L*l,F=h+L*u;for(let H=0;H<=i;H++){let q=H*p,j=_[H],Z=g[H];D[B++]=s*j,D[B++]=z,D[B++]=s*Z,P[E++]=j,P[E++]=0,P[E++]=Z,I[G++]=q,I[G++]=F}}for(let N=1;N<=a;N++){let L=N*m,z=L*(Math.PI/2),F=h+u+h*L,H=Math.cos(z),q=Math.sin(z),j=H*s,Z=-q*s-c;for(let U=0;U<=i;U++){let O=U*p,K=_[U],te=g[U];D[B++]=j*K,D[B++]=Z,D[B++]=j*te,P[E++]=H*K,P[E++]=-q,P[E++]=H*te,I[G++]=O,I[G++]=F}}let W=S-1;for(let N=0;N<S;N++){let L=N===0,z=N===W;for(let F=0;F<i;F++){let H=N*y+F,q=H+1,j=H+y,Z=j+1;L||(A[V++]=H,A[V++]=q,A[V++]=j),z||(A[V++]=q,A[V++]=Z,A[V++]=j)}}super({...t,positions:D,normals:P,uvs:I,indices:A})}};function ms(r,e,t,s,o,i){let n=we(s,3),a=we(o,1),l=t*.5,c=(e-r)/t,d=1/Math.sqrt(1+c*c),h=c*d,u=1/n,p=1/a,f=n+1,m=new Float32Array(f),y=new Float32Array(f),g=Math.PI*2*u;for(let z=0;z<f;z++){let F=z*g;m[z]=Math.sin(F),y[z]=Math.cos(F)}let _=r===0,w=e===0,b=f*(a+1),v=n*a*6-((_?n*3:0)+(w?n*3:0)),x=!i&&!_,C=!i&&!w,S=x?f+1:0,T=C?f+1:0,M=x?n*3:0,D=C?n*3:0,P=b+S+T,I=v+M+D,A=new Float32Array(P*3),B=new Float32Array(P*3),E=new Float32Array(P*2),G=new(P>65536?Uint32Array:Uint16Array)(I),V=0,W=0,N=0,L=0;for(let z=0;z<=a;z++){let F=z*p,H=F*(e-r)+r,q=l-F*t;for(let j=0;j<=n;j++){let Z=j*u,U=m[j],O=y[j];A[V++]=H*O,A[V++]=q,A[V++]=H*U,B[W++]=O*d,B[W++]=h,B[W++]=U*d,E[N++]=Z,E[N++]=F}}for(let z=0;z<a;z++){let F=_&&z===0,H=w&&z===a-1;for(let q=0;q<n;q++){let j=z*f+q,Z=j+1,U=j+f,O=U+1;F||(G[L++]=j,G[L++]=Z,G[L++]=U),H||(G[L++]=Z,G[L++]=O,G[L++]=U)}}if(x){let z=V/3;A[V++]=0,A[V++]=l,A[V++]=0,B[W++]=0,B[W++]=1,B[W++]=0,E[N++]=.5,E[N++]=.5;for(let F=0;F<=n;F++){let H=y[F],q=m[F];A[V++]=r*H,A[V++]=l,A[V++]=r*q,B[W++]=0,B[W++]=1,B[W++]=0,E[N++]=H*.5+.5,E[N++]=q*.5+.5}for(let F=0;F<n;F++)G[L++]=z,G[L++]=z+F+2,G[L++]=z+F+1}if(C){let z=V/3;A[V++]=0,A[V++]=-l,A[V++]=0,B[W++]=0,B[W++]=-1,B[W++]=0,E[N++]=.5,E[N++]=.5;for(let F=0;F<=n;F++){let H=y[F],q=m[F];A[V++]=e*H,A[V++]=-l,A[V++]=e*q,B[W++]=0,B[W++]=-1,B[W++]=0,E[N++]=H*.5+.5,E[N++]=q*.5+.5}for(let F=0;F<n;F++)G[L++]=z,G[L++]=z+F+1,G[L++]=z+F+2}return{positions:A,normals:B,uvs:E,indices:G}}var Mo=class Pa extends X{static defaultOptions={...X.defaultOptions,radius:1,height:2,radialSegments:32,heightSegments:1,openEnded:!1};constructor(e={}){let t={...Pa.defaultOptions,...e},{radius:s,height:o,radialSegments:i,heightSegments:n,openEnded:a}=t,l=ms(0,s,o,i,n,a);super({...t,...l})}};var fs=class Da extends X{static defaultOptions={...X.defaultOptions,width:1,height:1,depth:1,widthSegments:1,heightSegments:1,depthSegments:1};constructor(e={}){let t={...Da.defaultOptions,...e},{width:s,height:o,depth:i}=t,n=we(t.widthSegments,1),a=we(t.heightSegments,1),l=we(t.depthSegments,1),c=s/2,d=o/2,h=i/2,u=2*((n+1)*(a+1))+2*((n+1)*(l+1))+2*((l+1)*(a+1)),p=2*(n*a*6)+2*(n*l*6)+2*(l*a*6),f=new Float32Array(u*3),m=new Float32Array(u*3),y=new Float32Array(u*2),g=u<=65536?new Uint16Array(p):new Uint32Array(p),_={pos:0,nrm:0,uv:0,idx:0,vert:0},w=(v,x,C,S,T,M)=>{let D=_.vert,P=T+1,I=v[0][0],A=v[0][1],B=v[0][2],E=v[1][0],G=v[1][1],V=v[1][2],W=v[2][0],N=v[2][1],L=v[2][2],z=v[3][0],F=v[3][1],H=v[3][2],q=_.pos,j=_.nrm,Z=_.uv;for(let O=0;O<=M;O++){let K=O/M,te=I+(z-I)*K,Q=A+(F-A)*K,re=B+(H-B)*K,oe=E+(W-E)*K,ie=G+(N-G)*K,ne=V+(L-V)*K;for(let ue=0;ue<=T;ue++){let se=ue/T;f[q++]=te+(oe-te)*se,f[q++]=Q+(ie-Q)*se,f[q++]=re+(ne-re)*se,m[j++]=x,m[j++]=C,m[j++]=S,y[Z++]=se,y[Z++]=K}}_.pos=q,_.nrm=j,_.uv=Z,_.vert=D+P*(M+1);let U=_.idx;for(let O=0;O<M;O++){let K=D+O*P,te=K+P;for(let Q=0;Q<T;Q++){let re=K+Q,oe=re+1,ie=te+Q,ne=ie+1;g[U++]=re,g[U++]=oe,g[U++]=ne,g[U++]=re,g[U++]=ne,g[U++]=ie}}_.idx=U};w([[-c,-d,h],[c,-d,h],[c,d,h],[-c,d,h]],0,0,1,n,a),w([[c,-d,-h],[-c,-d,-h],[-c,d,-h],[c,d,-h]],0,0,-1,n,a),w([[-c,d,h],[c,d,h],[c,d,-h],[-c,d,-h]],0,1,0,n,l),w([[-c,-d,-h],[c,-d,-h],[c,-d,h],[-c,-d,h]],0,-1,0,n,l),w([[c,-d,h],[c,-d,-h],[c,d,-h],[c,d,h]],1,0,0,l,a),w([[-c,-d,-h],[-c,-d,h],[-c,d,h],[-c,d,-h]],-1,0,0,l,a);let b=t.bounds3D??new fe(new R(-c,-d,-h),new R(c,d,h));super({...t,bounds3D:b,positions:f,normals:m,uvs:y,indices:g})}};var gs=class Ma extends X{static defaultOptions={...X.defaultOptions,radiusTop:1,radiusBottom:1,height:2,radialSegments:32,heightSegments:1,openEnded:!1};constructor(e={}){let t={...Ma.defaultOptions,...e},{radiusTop:s,radiusBottom:o,height:i,radialSegments:n,heightSegments:a,openEnded:l}=t,c=ms(s,o,i,n,a,l);super({...t,...c})}};var ph=7,mh=class ka extends X{static defaultOptions={...X.defaultOptions,radius:1,detail:0};constructor(e={}){let t={...ka.defaultOptions,...e},{radius:s}=t,o=t.detail,i=Number.isFinite(o)?Math.max(0,Math.min(ph,Math.floor(o))):0,n=(1+Math.sqrt(5))/2,a=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],l=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],c=10*4**i+2,d=new Float32Array(c*3),h=new Float32Array(c*3),u=new Float32Array(c*2),p=0,f=(v,x,C)=>{let S=Math.sqrt(v*v+x*x+C*C),T=v/S,M=x/S,D=C/S,P=p,I=P*3;d[I]=T*s,d[I+1]=M*s,d[I+2]=D*s,h[I]=T,h[I+1]=M,h[I+2]=D;let A=.5+Math.atan2(D,T)/(2*Math.PI),B=.5-Math.asin(M)/Math.PI,E=P*2;return u[E]=A,u[E+1]=B,p++,P};for(let v=0;v<a.length;v+=3)f(a[v],a[v+1],a[v+2]);let m=new Map,y=(v,x)=>{let C=v<x?v:x,S=v<x?x:v,T=C*1048576+S,M=m.get(T);if(M!==void 0)return M;let D=C*3,P=S*3,I=(d[D]+d[P])/2,A=(d[D+1]+d[P+1])/2,B=(d[D+2]+d[P+2])/2,E=f(I,A,B);return m.set(T,E),E},g=new Uint32Array(l.length);for(let v=0;v<l.length;v++)g[v]=l[v];let _=l.length/3;for(let v=0;v<i;v++){let x=new Uint32Array(_*4*3),C=0;for(let S=0;S<_;S++){let T=S*3,M=g[T],D=g[T+1],P=g[T+2],I=y(M,D),A=y(D,P),B=y(P,M);x[C]=M,x[C+1]=I,x[C+2]=B,x[C+3]=D,x[C+4]=A,x[C+5]=I,x[C+6]=P,x[C+7]=B,x[C+8]=A,x[C+9]=I,x[C+10]=A,x[C+11]=B,C+=12}g=x,_*=4}let w=_*3,b=p>65536?new Uint32Array(w):new Uint16Array(w);for(let v=0;v<w;v++)b[v]=g[v];super({...t,positions:d,normals:h,uvs:u,indices:b})}};var Dr=class _s extends X{static defaultOptions={...X.defaultOptions,width:1,height:1,widthSegments:1,heightSegments:1,flipV:!1};static _spriteQuad=null;static get spriteQuad(){return _s._spriteQuad??=(()=>{let e=new _s({flipV:!0});return e.destroy=Wr,e})()}constructor(e={}){let t={..._s.defaultOptions,...e},{width:s,height:o,flipV:i}=t,n=we(t.widthSegments,1),a=we(t.heightSegments,1),l=(n+1)*(a+1),c=n*a*2,d=new Float32Array(l*3),h=new Float32Array(l*3),u=new Float32Array(l*2),p=l>65536?new Uint32Array(c*3):new Uint16Array(c*3),f=s*.5,m=o*.5,y=1/n,g=1/a,_=0,w=0,b=0;for(let C=0;C<=a;++C){let S=C*g;for(let T=0;T<=n;++T){let M=T*y;d[_++]=M*s-f,d[_++]=S*o-m,d[_++]=0,h[w++]=0,h[w++]=0,h[w++]=1,u[b++]=M,u[b++]=i?1-S:S}}let v=n+1,x=0;for(let C=0;C<a;++C){let S=(C+0)*v,T=(C+1)*v;for(let M=0;M<n;++M){let D=S+M,P=T+M;p[x++]=D,p[x++]=D+1,p[x++]=P,p[x++]=P,p[x++]=D+1,p[x++]=P+1}}super({...t,positions:d,normals:h,uvs:u,indices:p})}};var ko=class Ba extends X{static defaultOptions={...X.defaultOptions,radius:1,widthSegments:32,heightSegments:16};constructor(e={}){let t={...Ba.defaultOptions,...e},{radius:s}=t,o=we(t.widthSegments,3),i=we(t.heightSegments,2),n=(o+1)*(i+1),a=(i-1)*o*2,l=new Float32Array(n*3),c=new Float32Array(n*3),d=new Float32Array(n*2),h=n<=65536?new Uint16Array(a*3):new Uint32Array(a*3),u=new Float64Array(i+1),p=new Float64Array(i+1);for(let b=0;b<=i;b++){let v=b/i*Math.PI;u[b]=Math.sin(v),p[b]=Math.cos(v)}let f=new Float64Array(o+1),m=new Float64Array(o+1);for(let b=0;b<=o;b++){let v=b/o*Math.PI*2;f[b]=Math.sin(v),m[b]=Math.cos(v)}let y=0,g=0;for(let b=0;b<=i;b++){let v=b/i,x=u[b],C=p[b];for(let S=0;S<=o;S++){let T=S/o,M=f[S],D=x*m[S],P=C,I=x*M;l[y]=D*s,l[y+1]=P*s,l[y+2]=I*s,c[y]=D,c[y+1]=P,c[y+2]=I,y+=3,d[g]=T,d[g+1]=v,g+=2}}let _=o+1,w=0;for(let b=0;b<i;b++)for(let v=0;v<o;v++){let x=b*_+v,C=x+1,S=x+_,T=S+1;b!==0&&(h[w]=x,h[w+1]=C,h[w+2]=S,w+=3),b!==i-1&&(h[w]=C,h[w+1]=T,h[w+2]=S,w+=3)}super({...t,positions:l,normals:c,uvs:d,indices:h})}};var xs=class Ia extends X{static defaultOptions={...X.defaultOptions,radius:1,tube:.4,radialSegments:12,tubularSegments:48,arc:Math.PI*2,thetaStart:0,thetaLength:Math.PI*2};constructor(e={}){let t={...Ia.defaultOptions,...e},{radius:s,tube:o,arc:i,thetaStart:n,thetaLength:a}=t,l=we(t.radialSegments,3),c=we(t.tubularSegments,3),d=(l+1)*(c+1),h=l*c*6,u=new Float32Array(d*3),p=new Float32Array(d*3),f=new Float32Array(d*2),m=d>65536?new Uint32Array(h):new Uint16Array(h),y=new Float64Array(c+1),g=new Float64Array(c+1);for(let C=0;C<=c;C++){let S=C/c*i;y[C]=Math.cos(S),g[C]=Math.sin(S)}let _=0,w=0,b=0;for(let C=0;C<=l;C++){let S=n+C/l*a,T=Math.cos(S),M=Math.sin(S),D=C/l,P=s+o*T,I=o*M;for(let A=0;A<=c;A++){let B=y[A],E=g[A];u[_++]=P*B,u[_++]=I,u[_++]=P*E,p[w++]=T*B,p[w++]=M,p[w++]=T*E,f[b++]=A/c,f[b++]=D}}let v=c+1,x=0;for(let C=1;C<=l;C++)for(let S=1;S<=c;S++){let T=v*C+S-1,M=v*(C-1)+S-1,D=v*(C-1)+S,P=v*C+S;m[x++]=T,m[x++]=P,m[x++]=M,m[x++]=M,m[x++]=P,m[x++]=D}super({...t,positions:u,normals:p,uvs:f,indices:m})}};var fh=class Aa extends X{static defaultOptions={...X.defaultOptions,radius:1,tube:.4,tubularSegments:64,radialSegments:8,p:2,q:3};constructor(e={}){let t={...Aa.defaultOptions,...e},{radius:s,tube:o,p:i,q:n}=t,a=we(t.tubularSegments,3),l=we(t.radialSegments,3),c=(l+1)*(a+1),d=l*a*6,h=new Float32Array(c*3),u=new Float32Array(c*3),p=new Float32Array(c*2),f=c>65536?new Uint32Array(d):new Uint16Array(d),m=new Float64Array(l+1),y=new Float64Array(l+1);for(let C=0;C<=l;C++){let S=C/l*Math.PI*2;m[C]=Math.cos(S),y[C]=Math.sin(S)}let g=n/i,_=0,w=0,b=0;for(let C=0;C<=a;C++){let S=C/a*i*Math.PI*2,T=Math.cos(S),M=Math.sin(S),D=Math.cos(g*S),P=Math.sin(g*S),I=(2+D)*.5,A=s*I*T,B=s*P*.5,E=s*I*M,G=s*.5*(-g*P*T-(2+D)*M),V=s*.5*g*D,W=s*.5*(-g*P*M+(2+D)*T),N=V*E-W*B,L=W*A-G*E,z=G*B-V*A,F=Math.sqrt(N*N+L*L+z*z),H=N/F,q=L/F,j=z/F,Z=q*W-j*V,U=j*G-H*W,O=H*V-q*G,K=Math.sqrt(Z*Z+U*U+O*O),te=Z/K,Q=U/K,re=O/K,oe=C/a;for(let ie=0;ie<=l;ie++){let ne=m[ie],ue=y[ie],se=-ne*te+ue*H,le=-ne*Q+ue*q,xe=-ne*re+ue*j;h[_++]=A+o*se,h[_++]=B+o*le,h[_++]=E+o*xe,u[w++]=se,u[w++]=le,u[w++]=xe,p[b++]=oe,p[b++]=ie/l}}let v=l+1,x=0;for(let C=1;C<=a;C++)for(let S=1;S<=l;S++){let T=v*(C-1)+(S-1),M=v*C+(S-1),D=v*C+S,P=v*(C-1)+S;f[x++]=T,f[x++]=M,f[x++]=P,f[x++]=M,f[x++]=D,f[x++]=P}super({...t,positions:h,normals:u,uvs:p,indices:f})}};var Ra=Xt({name:"phongLighting",requires:[Ze],preLighting:{gpu:`
  var directLight = vec3<f32>(0.0);

  let albedoOverPI = albedo * INV_PI;
  let specScale = (shininess * 0.5 + 1.0) * INV_PI * 0.25 * specularStrength;
`,gl:`
  vec3 directLight = vec3(0.0);

  vec3 albedoOverPI = albedo * INV_PI;
  float specScale = (shininess * 0.5 + 1.0) * INV_PI * 0.25 * specularStrength;
`},perLight:{gpu:`
    let halfVector = normalize(viewDir + lightDir);
    let nDotH = max(dot(normal, halfVector), 0.0);
    let vDotH = max(dot(viewDir, halfVector), 0.0);

    let fc5 = exp2((-5.55473 * vDotH - 6.98316) * vDotH);
    let fresnel = specularColor + (vec3<f32>(1.0) - specularColor) * fc5;
    let specular = fresnel * (specScale * pow(nDotH, shininess));

    let irradiance = light.color * (nDotL * attenuation * shadow);
    directLight += (albedoOverPI + specular) * irradiance;
`,gl:`
    vec3 halfVector = normalize(viewDir + lightDir);
    float nDotH = max(dot(normal, halfVector), 0.0);
    float vDotH = max(dot(viewDir, halfVector), 0.0);

    float fc5 = exp2((-5.55473 * vDotH - 6.98316) * vDotH);
    vec3 fresnel = specularColor + (vec3(1.0) - specularColor) * fc5;
    vec3 specular = fresnel * (specScale * pow(nDotH, shininess));

    vec3 irradiance = light.color * (nDotL * attenuation * shadow);
    directLight += (albedoOverPI + specular) * irradiance;
`},postLighting:{gpu:`
  let ambient = global.uGlobalLightParams.xyz * albedoOverPI + sampleEnvironment(normal, 1.0) * albedo;
  finalColor = ambient + directLight + emissive;
`,gl:`
  vec3 ambient = uGlobalLightParams.xyz * albedoOverPI + sampleEnvironment(normal, 1.0) * albedo;
  finalColor = ambient + directLight + emissive;
`}});var Bo={name:"phongMaterial",textures:["normal"],requires:[ge,_e],bindings:{material:{baseColor:"vec4<f32>",specularColor:"vec3<f32>",shininess:"f32",specularStrength:"f32",alphaCutoff:"f32",normalScale:"f32"}},gpu:{fragment:{material:`
  var emissive: vec3<f32> = vec3<f32>(0.0);
  var specularStrength = material.specularStrength;

  var baseColor = material.baseColor;

  let baseTexLinear = baseTex.rgb / max(baseTex.a, 0.001);
  baseColor *= vec4<f32>(pow(baseTexLinear, vec3<f32>(2.2)), baseTex.a);

  albedo *= baseColor.rgb;

  let viewDir = normalize(camera.uCameraPosition.xyz - input.vPosition);
  let specularColor = material.specularColor;
  let shininess = max(material.shininess, 1.0);
`}},gl:{fragment:{material:`
  vec3 emissive = vec3(0.0);
  float specularStrength = material.specularStrength;

  vec4 baseColor = material.baseColor;

  vec3 baseTexLinear = baseTex.rgb / max(baseTex.a, 0.001);
  baseColor *= vec4(pow(baseTexLinear, vec3(2.2)), baseTex.a);

  albedo *= baseColor.rgb;

  vec3 viewDir = normalize(uCameraPosition.xyz - vPosition);
  vec3 specularColor = material.specularColor;
  float shininess = max(material.shininess, 1.0);
`}}};var Fa={name:"phongSpecularTexture",textures:["specular"],gpu:{fragment:{material:`
  specularStrength *= sampleSpecular(specularUV).r;
`}},gl:{fragment:{material:`
  specularStrength *= sampleSpecular(specularUV).r;
`}}};var gh=class extends Le{emissive;_featureBits=[];_specularColorTint=1118481;constructor(r={}){let{specularTexture:e,normalTexture:t,emissive:s}=r;super(r);let o={baseColor:r.baseColorTexture,normal:t??Jr,...r.textures};if(e&&(o.specular=e,this._featureBits.push(Fa)),s&&(o.emissive=s.texture,this._featureBits.push(as)),this._deriveLayoutFromBits([Ae,ge,_e,Bo,...this._featureBits,...this.extraBits],o),this.shininess=r.shininess??30,this.specularStrength=r.specularStrength??1,this.specularColor=r.specularColor??1118481,this.normalScale=r.normalScale??1,s){let i=this.emissive=new ls(this);i.color=s.color??16777215,i.strength=s.strength??1}}_descriptorByEnvKey=Object.create(null);getPrimaryDescriptor(r){this._variantDirty&&(this._descriptorByEnvKey=Object.create(null),this._variantDirty=!1);let e=r._envBit,t=this._descriptorByEnvKey[e.name];if(t)return t;let s=[Ae,ge,_e,Bo,e];for(let o=0;o<this._featureBits.length;o++)s.push(this._featureBits[o]);for(let o=0;o<this.extraBits.length;o++)s.push(this.extraBits[o]);return s.push(Ra),this._alphaMode==="mask"&&s.push(Qe),t=new Ft({}),t.update({bitsGpu:s,bitsGl:s}),this._descriptorByEnvKey[e.name]=t,t}_toOptions(){let{emissive:r}=this;return{...super._toOptions(),specularColor:this.specularColor,shininess:this.shininess,specularStrength:this.specularStrength,normalScale:this.normalScale,specularTexture:this._textureInput("specular"),normalTexture:this._textureInput("normal"),emissive:r&&nt(r)}}get shininess(){return this.data.shininess}set shininess(r){this.data.shininess=r}get specularStrength(){return this.data.specularStrength}set specularStrength(r){this.data.specularStrength=r}get normalScale(){return this.data.normalScale}set normalScale(r){this.data.normalScale=r}get specularColor(){return this._specularColorTint}set specularColor(r){let e=be.shared.setValue(r);this._specularColorTint=e.toNumber();let t=this.data?.specularColor;t&&(it(t,0,e),this.update())}destroy(r){this.destroyed||(super.destroy(r),this._descriptorByEnvKey=null,this._featureBits=null,this.emissive=void 0)}};var bs=class Ea{radius=0;phi=0;theta=0;type="spherical";constructor(e=1,t=0,s=0){this.radius=e,this.phi=t,this.theta=s}set(e,t,s){return this.radius=e,this.phi=t,this.theta=s,this}copyFrom(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}copyTo(e){return e.radius=this.radius,e.phi=this.phi,e.theta=this.theta,e}clone(){return new Ea().copyFrom(this)}equals(e){return e.radius===this.radius&&e.phi===this.phi&&e.theta===this.theta}makeSafe(){return this.phi=Fe(this.phi,1e-6,Math.PI-1e-6),this}setFromPoint3D(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,s){return this.radius=Math.sqrt(e*e+t*t+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,s),this.phi=Math.acos(Fe(t/this.radius,-1,1))),this}toString(){return`[@pixi/3d/math:Spherical radius=${this.radius} phi=${this.phi} theta=${this.theta}]`}};function Io(r){return xh(_h(r)())}function _h(r){let e=1779033703^r.length;for(let t=0;t<r.length;t++)e=Math.imul(e^r.charCodeAt(t),3432918353),e=e<<13|e>>>19;return()=>(e=Math.imul(e^e>>>16,2246822507),e=Math.imul(e^e>>>13,3266489909),(e^=e>>>16)>>>0)}function xh(r){let e=new Int32Array(1);return e[0]=r,()=>{let t=e[0]=e[0]+1831565813|0,s=Math.imul(t^t>>>15,t|1);return s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296}}var wt=class{enabled;requiredOutputs;constructor(r={}){this.enabled=r.enabled??!0}destroy(){}};var Mr=class extends wt{name;_options;constructor(r){super(r),this.name=r.name,this._options=r}get stage(){return this._options.stage??(this._options.camera?.renderTexture?"beforeOpaque":"afterOpaque")}build(r,e){let t=this._options;r.addPass(new We({renderer:e.renderer,name:t.name,description:t.description,descriptor:t.descriptor,level:t.level,sort:t.sort??"key",camera:t.camera}))}};var Zt=class zt extends de{static defaultOptions={mode:"perspective",fov:60,zoom:1,near:.1,far:1e3,orthographicSize:5,clippingPlane:null,renderTexture:null};projection=new J;view=new J;viewProjection=new J;frustum=new bn;cullFrustum=this.frustum;mode;fov=0;zoom=0;near=0;far=0;orthographicSize=0;clippingPlane;renderTexture;_cameraData=null;viewport=new Bt(0,0,1,1);viewOffset=new lt;jitter=new lt;_lookAtForwardIsPositiveZ=!1;constructor(e={}){let{mode:t,fov:s,zoom:o,near:i,far:n,orthographicSize:a,clippingPlane:l,renderTexture:c,...d}={...zt.defaultOptions,...$(e)};super({label:"Camera3D",...d}),this.mode=t,this.fov=s,this.zoom=o,this.near=i,this.far=n,this.orthographicSize=a,this.clippingPlane=l??null,this.renderTexture=c??null}usePerspective(e=zt.defaultOptions.fov,t=zt.defaultOptions.near,s=zt.defaultOptions.far){this.mode="perspective",this.fov=e,this.near=t,this.far=s}useOrthographic(e=zt.defaultOptions.orthographicSize,t=zt.defaultOptions.near,s=zt.defaultOptions.far){this.mode="orthographic",this.orthographicSize=e,this.near=t,this.far=s}resetHistory(){this._cameraData&&(this._cameraData._hasHistory=!1)}destroy(e){this.destroyed||(this._cameraData?.destroy(),this._cameraData=null,super.destroy(e))}computeProjection(e,t){if(this.mode==="perspective")t.makePerspective(2*Math.atan(this._tanHalfFovY()),e,this.near,this.far);else{let s=this.orthographicSize/this.zoom;t.makeOrthographic(-s,s,s/e,-s/e,this.near,this.far)}return vn(t,this.viewOffset,2,-2),t}_tanHalfFovY(){return Math.tan(this.fov*ir/2)/this.zoom}};var Je=class extends de{get color(){return this._color}set color(r){this._color.setValue(r)}intensity=0;castShadow=!1;get canCastShadow(){return this.castShadow}shadow;_lookAtForwardIsPositiveZ=!1;_color;_gpuShadowData=null;_shadowDataIndex=-1;_shadowRefreshRequested=!0;_autoShadowBounds=null;_autoShadowBoundsFrozen=!1;constructor(r){let{color:e,intensity:t,castShadow:s,shadow:o,...i}=r;super(i),this._color=new be(e),this.intensity=t??1,this.castShadow=s??!1,this.shadow={bounds:void 0,cascades:void 0,update:1,maxDistance:void 0,lambda:.5,bias:void 0,normalBias:void 0},o&&(o.bounds!==void 0&&(this.shadow.bounds=o.bounds),o.cascades!==void 0&&(this.shadow.cascades=o.cascades),o.update!==void 0&&(this.shadow.update=o.update),o.maxDistance!==void 0&&(this.shadow.maxDistance=o.maxDistance),o.lambda!==void 0&&(this.shadow.lambda=o.lambda),o.bias!==void 0&&(this.shadow.bias=o.bias),o.normalBias!==void 0&&(this.shadow.normalBias=o.normalBias))}refreshShadows(){this._shadowRefreshRequested=!0}fitShadowBounds(){this._autoShadowBoundsFrozen=!1,this._shadowRefreshRequested=!0}destroy(r){this.destroyed||(this._shadowDataIndex=-1,this._shadowRefreshRequested=!1,this._autoShadowBounds=null,this._autoShadowBoundsFrozen=!1,super.destroy(r))}};var bh=class La extends Je{static defaultOptions={color:16777215,intensity:.5};type="ambient";constructor(e={}){super({label:"AmbientLight",...La.defaultOptions,...$(e)})}get canCastShadow(){return!1}};var kr=class za extends Je{static defaultOptions={color:16777215,intensity:1,castShadow:!1};type="directional";constructor(e={}){super({label:"DirectionalLight",...za.defaultOptions,...$(e)})}};var Ao=class Oa extends Je{static defaultOptions={color:16777215,intensity:1,range:0,radius:.1};type="point";range=0;radius=.1;constructor(e={}){let{range:t,radius:s,...o}={...Oa.defaultOptions,...$(e)};super({label:"PointLight",...o}),this.range=t,this.radius=s,this.castShadow&&ae("PointLight does not cast shadows; `castShadow` has no effect.")}get canCastShadow(){return!1}};var Ro=class Ga extends Je{static defaultOptions={color:16777215,intensity:1,castShadow:!1,range:0,radius:.1,coneAngle:60,penumbra:0};type="spot";range=0;radius=.1;coneAngle=0;penumbra=0;constructor(e={}){let{range:t,radius:s,coneAngle:o,penumbra:i,...n}={...Ga.defaultOptions,...$(e)};super({label:"SpotLight",...n}),this.range=t,this.radius=s,this.coneAngle=o,this.penumbra=i}};var vs=class{textures=[];materials=[];geometries=[];texture={};material={};geometry={};animations={};scene={};destroyed=!1;_descriptor;_imageUrls=[];constructor(r){this._descriptor=r,r.scenes&&r.scenes.forEach(e=>{e.name&&(this.scene[e.name]=e)})}destroy(){if(!this.destroyed){this.destroyed=!0;for(let r of this.geometries)if(r)for(let e of r)e.destroy(!0);for(let r of this.materials)r?.destroy();for(let r of this.textures)r&&!r.destroyed&&!dn.has(r)&&r.destroy(!0);this.geometries=null,this.materials=null,this.textures=null,this._imageUrls=null,this.geometry=null,this.material=null,this.texture=null,this.animations=null,this.scene=null}}};var Fo=new J,Ua=0,Va=class Na{static defaultOptions={};nodeCount=0;jointCount=0;parent;joints;inverseBindMatrices;localPosition;localRotation;localScale;worldMatrix;dirty=!0;_bonePitIndex=-1;_bonePitTick=-1;_worldId=++Ua;_destroyed=!1;_labelToIndex;_bindShapeInverse;_nodeWorldMatrix;_containerBones=[];constructor(e){e={...Na.defaultOptions,...$(e)};let{parent:t,joints:s,inverseBindMatrices:o,labels:i,bindShapeMatrix:n}=e;this.nodeCount=t.length,this.jointCount=s.length,this.parent=t,this.joints=s,this.inverseBindMatrices=o,this.localPosition=new Float32Array(this.nodeCount*3),this.localRotation=new Float32Array(this.nodeCount*4),this.localScale=new Float32Array(this.nodeCount*3),this._nodeWorldMatrix=new Float32Array(this.nodeCount*12),this.worldMatrix=new Float32Array(this.jointCount*12);for(let a=0;a<this.nodeCount;a++)this.localRotation[a*4+3]=1,this.localScale[a*3+0]=1,this.localScale[a*3+1]=1,this.localScale[a*3+2]=1;if(i){this._labelToIndex=Object.create(null);for(let a=0;a<i.length;a++)this._labelToIndex[i[a]]=a}if(n){Fo.fromArray(n).getInverse(Fo,!0);let a=Fo.elements;this._bindShapeInverse=new Float32Array([a[0],a[1],a[2],a[4],a[5],a[6],a[8],a[9],a[10],a[12],a[13],a[14]])}}indexOf(e){let t=this._labelToIndex[e];if(t===void 0)throw new Error(`Unknown bone label: ${e}`);return t}setLocalTRS(e,t,s,o,i,n,a,l,c=1,d=1,h=1){let u=e*3;this.localPosition[u+0]=t,this.localPosition[u+1]=s,this.localPosition[u+2]=o;let p=e*4;this.localRotation[p+0]=i,this.localRotation[p+1]=n,this.localRotation[p+2]=a,this.localRotation[p+3]=l;let f=e*3;this.localScale[f+0]=c,this.localScale[f+1]=d,this.localScale[f+2]=h,this.dirty=!0}updateWorld(){if(this._containerBones.length!==0&&this._syncContainerBones(),!this.dirty)return;let e=this.nodeCount,t=this.parent,s=this.localPosition,o=this.localRotation,i=this.localScale,n=this._nodeWorldMatrix,a=this._bindShapeInverse;for(let u=0,p=0,f=0,m=0;u<e;u++,p+=3,f+=4,m+=12){let y=s[p],g=s[p+1],_=s[p+2],w=o[f],b=o[f+1],v=o[f+2],x=o[f+3],C=i[p],S=i[p+1],T=i[p+2],M=w+w,D=b+b,P=v+v,I=w*M,A=w*D,B=w*P,E=b*D,G=b*P,V=v*P,W=x*M,N=x*D,L=x*P,z=(1-(E+V))*C,F=(A+L)*C,H=(B-N)*C,q=(A-L)*S,j=(1-(I+V))*S,Z=(G+W)*S,U=(B+N)*T,O=(G-W)*T,K=(1-(I+E))*T,te=t[u];if(te>=0){let Q=te*12,re=n[Q],oe=n[Q+1],ie=n[Q+2],ne=n[Q+3],ue=n[Q+4],se=n[Q+5],le=n[Q+6],xe=n[Q+7],Te=n[Q+8],Be=n[Q+9],Ne=n[Q+10],tt=n[Q+11];n[m]=re*z+ne*F+le*H,n[m+1]=oe*z+ue*F+xe*H,n[m+2]=ie*z+se*F+Te*H,n[m+3]=re*q+ne*j+le*Z,n[m+4]=oe*q+ue*j+xe*Z,n[m+5]=ie*q+se*j+Te*Z,n[m+6]=re*U+ne*O+le*K,n[m+7]=oe*U+ue*O+xe*K,n[m+8]=ie*U+se*O+Te*K,n[m+9]=re*y+ne*g+le*_+Be,n[m+10]=oe*y+ue*g+xe*_+Ne,n[m+11]=ie*y+se*g+Te*_+tt}else if(a!==void 0){let Q=a[0],re=a[1],oe=a[2],ie=a[3],ne=a[4],ue=a[5],se=a[6],le=a[7],xe=a[8],Te=a[9],Be=a[10],Ne=a[11];n[m]=Q*z+ie*F+se*H,n[m+1]=re*z+ne*F+le*H,n[m+2]=oe*z+ue*F+xe*H,n[m+3]=Q*q+ie*j+se*Z,n[m+4]=re*q+ne*j+le*Z,n[m+5]=oe*q+ue*j+xe*Z,n[m+6]=Q*U+ie*O+se*K,n[m+7]=re*U+ne*O+le*K,n[m+8]=oe*U+ue*O+xe*K,n[m+9]=Q*y+ie*g+se*_+Te,n[m+10]=re*y+ne*g+le*_+Be,n[m+11]=oe*y+ue*g+xe*_+Ne}else n[m]=z,n[m+1]=F,n[m+2]=H,n[m+3]=q,n[m+4]=j,n[m+5]=Z,n[m+6]=U,n[m+7]=O,n[m+8]=K,n[m+9]=y,n[m+10]=g,n[m+11]=_}let l=this.jointCount,c=this.joints,d=this.worldMatrix,h=this.inverseBindMatrices;for(let u=0,p=0,f=0;u<l;u++,p+=12,f+=16){let m=c[u]*12,y=n[m],g=n[m+1],_=n[m+2],w=n[m+3],b=n[m+4],v=n[m+5],x=n[m+6],C=n[m+7],S=n[m+8],T=n[m+9],M=n[m+10],D=n[m+11],P=h[f],I=h[f+1],A=h[f+2],B=h[f+4],E=h[f+5],G=h[f+6],V=h[f+8],W=h[f+9],N=h[f+10],L=h[f+12],z=h[f+13],F=h[f+14];d[p]=y*P+w*I+x*A,d[p+1]=y*B+w*E+x*G,d[p+2]=y*V+w*W+x*N,d[p+3]=y*L+w*z+x*F+T,d[p+4]=g*P+b*I+C*A,d[p+5]=g*B+b*E+C*G,d[p+6]=g*V+b*W+C*N,d[p+7]=g*L+b*z+C*F+M,d[p+8]=_*P+v*I+S*A,d[p+9]=_*B+v*E+S*G,d[p+10]=_*V+v*W+S*N,d[p+11]=_*L+v*z+S*F+D}this._worldId=++Ua,this.dirty=!1}bindContainerBone(e,t){this._containerBones.push({boneIndex:e,src:t})}_syncContainerBones(){let e=this._containerBones;for(let t=0;t<e.length;t++){let{boneIndex:s,src:o}=e[t];o._localTransformDirty&&(o.updateLocalTransform(),o._localTransformDirty=!1);let i=o.localTransform.elements,n=o.quaternion,a=o.scale,l=s*3,c=s*4,d=this.localPosition,h=this.localRotation,u=this.localScale;(d[l]!==i[12]||d[l+1]!==i[13]||d[l+2]!==i[14]||h[c]!==Math.fround(n.x)||h[c+1]!==Math.fround(n.y)||h[c+2]!==Math.fround(n.z)||h[c+3]!==Math.fround(n.w)||u[l]!==Math.fround(a.x)||u[l+1]!==Math.fround(a.y)||u[l+2]!==Math.fround(a.z))&&(d[l]=i[12],d[l+1]=i[13],d[l+2]=i[14],h[c]=n.x,h[c+1]=n.y,h[c+2]=n.z,h[c+3]=n.w,u[l]=a.x,u[l+1]=a.y,u[l+2]=a.z,this.dirty=!0)}}destroy(){this._destroyed||(this._destroyed=!0,this._containerBones.length=0,this._bonePitIndex=-1,this._bonePitTick=-1)}};var ys=new J,Ha=new R,$a=new he,qa=new R,vh=new fe;function Ka(r,e){if(r instanceof qe)e.add(r.material);else if(r instanceof yr){let s=r.batch.items;for(let o=0;o<s.length;o++)s[o].material&&e.add(s[o].material)}let t=r.children;for(let s=0;s<t.length;s++){let o=t[s];o instanceof ws||Ka(o,e)}}function Wa(r,e){let t=e?r._passBit|Y.SHADOW:r._passBit;return r._passBit&(Y.TRANSPARENT|Y.TRANSMISSION)?t&~Y.SHADOW:t}function ja(r,e){if(typeof e=="function"){let s=new Map;return r.map(o=>{let i=s.get(o);return i||s.set(o,i=e(o)),i})}if(Array.isArray(e))return r.map((s,o)=>e[o]??s);let t=e;return r.map(s=>s.label!==void 0&&t[s.label]||s)}var ws=class Eo extends de{static defaultOptions={castShadow:!0,receiveShadow:!0,autoUpdate:!0,autoPlay:!1};source;player;skeletons=[];cameras=[];_builtMeshes=[];_castShadow;_materials;constructor(e){e instanceof vs&&(e={source:e});let{source:t,scene:s,castShadow:o,receiveShadow:i,autoUpdate:n,autoPlay:a,hitVolume:l,width:c,height:d,depth:h,parent:u,materials:p,...f}={...Eo.defaultOptions,...$(e)};super({label:"Model3D",...f}),this.source=t,this._castShadow=o!==!1,p&&(this._materials=ja(t.materials,p));let m=t._descriptor,y=this.skeletons,g={nodeMap:{},detachedSkinnedNodes:new Map,receiveShadow:i},{nodeMap:_,detachedSkinnedNodes:w}=g;if(m.skins&&m.skins.forEach(b=>{let v=new Va({parent:b.skeletonParent,joints:b.skeletonJoints,inverseBindMatrices:b.inverseBindMatrices,labels:b.skeletonLabels,bindShapeMatrix:b.bindShapeMatrix});if(y.push(v),!!b.skeletonNodes)for(let x=0;x<b.skeletonNodes.length;x++){let C=b.skeletonNodes[x],S=m.nodes?.[C];if(S){let T=S.position,M=S.rotation,D=S.scale;v.setLocalTRS(x,T?.[0]??0,T?.[1]??0,T?.[2]??0,M?.[0]??0,M?.[1]??0,M?.[2]??0,M?.[3]??1,D?.[0]??1,D?.[1]??1,D?.[2]??1)}_[C]={skeleton:v,boneIndex:x}}}),m.scenes&&m.scenes.length>0){let b=m.scenes[m.defaultScene??0];s&&(b=t.scene[s]||b),b.children&&b.children.forEach(v=>{let x=this._createNode(v,g);x.length&&this.addChild(...x)})}else if(m.nodes&&m.nodes.length>0){let b=this._createNode(0,g);b.length&&this.addChild(...b)}for(let[b,v]of w){let x=_[v];(x instanceof de?x:this).addChild(_[b])}if(m.skins)for(let b=0;b<m.skins.length;b++){let v=y[b],x=m.skins[b].skeletonNodes;if(x)for(let C=0;C<x.length;C++){let S=x[C];if(w.has(S))continue;let T=_[S];T instanceof de&&v.bindContainerBone(C,T)}}Object.keys(t.animations).length&&(this.player=new fo({target:this,animations:t.animations,nodeMap:_,autoUpdate:n,autoPlay:a})),l!==void 0&&(this.hitVolume=l),c!==void 0&&(this.width=c),d!==void 0&&(this.height=d),h!==void 0&&(this.depth=h),u?.addChild(this)}_createMesh(e,t){let s=this.source.geometries[e.geometry];if(!s)return new de;let o=e.materials||[],i=e.instances;if(i){let h=new de,u=i.length/16,p=new fe,f=new yr({size:u*s.length,boundsVolume:p,parent:h});return s.forEach((m,y)=>{let g=o[y],_=this.materials[g],w=Wa(_,this._castShadow),b=y*u;for(let v=0;v<u;v++){let x=b+v;ys.fromArray(i,v*16),f.setGeometryAt(x,m),f.setMaterialAt(x,_),f.setMatrixAt(x,ys),f.setPassesAt(x,w),f.items[x].receiveShadow=t.receiveShadow!==!1,p.union(m.bounds3D.applyMatrix4(ys,vh))}this._builtMeshes.push({mesh:f,index:g,first:b,count:u})}),h}let n=e.skin!==void 0?this.skeletons[e.skin]:void 0,a=s[0]?.morphTargetCount??0,l;a>0&&(l=new Float32Array(a),e.weights&&e.weights.length===a&&l.set(e.weights));let c=(h,u)=>{let p=o[u],f=new qe({geometry:h,material:this.materials[p],skeleton:n,castShadow:this._castShadow,receiveShadow:t.receiveShadow,weights:l});return this._builtMeshes.push({mesh:f,index:p}),f};if(s.length===1)return c(s[0],0);let d=new de;return s.forEach((h,u)=>d.addChild(c(h,u))),l&&(d.weights=l),d}_createLight(e){let t=this.source._descriptor.lights?.[e.light];if(!t)return new de;let{type:s,color:o,intensity:i,range:n,coneAngle:a,penumbra:l}=t;return s===0?new kr({color:o,intensity:i}):s===1?new Ao({color:o,intensity:i,range:n}):s===2?new Ro({color:o,intensity:i,range:n,coneAngle:a,penumbra:l}):new de}_createCamera(e){let t=this.source._descriptor.cameras?.[e.camera];if(!t)return new de;let{mode:s,fov:o,near:i,far:n,orthographicSize:a}=t,l=new Zt({mode:s===1?"orthographic":"perspective",fov:o,near:i,far:n,orthographicSize:a});return this.cameras.push(l),l}_createNode(e,t){let s=this.source._descriptor,o=s.nodes?.[e];if(!o)return[];let i=o.children?.flatMap(c=>this._createNode(c,t))??[];if(o.isJoint)return i;let n;o.geometry!==void 0?n=this._createMesh(o,t):o.light!==void 0?n=this._createLight(o):o.camera!==void 0?n=this._createCamera(o):n=new de;let a=o.skin!==void 0?s.skins?.[o.skin]:void 0,l=a!==void 0&&o.geometry!==void 0;return l?a.bindShapeMatrix&&(ys.fromArray(a.bindShapeMatrix).decompose(Ha,$a,qa),n.position.copyFrom(Ha),n.quaternion.copyFrom($a),n.scale.copyFrom(qa)):(o.position&&n.position.fromArray(o.position),o.scale&&n.scale.fromArray(o.scale),o.rotation&&n.quaternion.fromArray(o.rotation)),o.label&&(n.label=o.label),o.visible===!1&&(n.visible=!1),i.length&&n.addChild(...i),t.nodeMap[e]=n,l?(t.detachedSkinnedNodes.set(e,a.parentNode??-1),[]):[n]}_holds(e){let t=e.parent;for(;t&&t!==this;)t=t.parent;return t===this}get materials(){return this._materials??this.source.materials}set materials(e){this._materials=e&&ja(this.source.materials,e);let t=this.materials;for(let{mesh:s,index:o,first:i=0,count:n=0}of this._builtMeshes){if(!this._holds(s))continue;let a=t[o];if(s instanceof qe){s.material=a;continue}let l=Wa(a,this._castShadow);for(let c=i;c<i+n;c++)s.setMaterialAt(c,a),s.setPassesAt(c,l)}}static from(e,t){return new Eo({...t,source:e})}unload(){super.unload();let e=new Set;Ka(this,e);for(let t of e)t.unload()}destroy(e){if(!this.destroyed){this.player?.destroy(),this.player=void 0;for(let t of this.skeletons)t.destroy();if(!dt(e,"children"))for(let{mesh:t}of this._builtMeshes)t instanceof yr&&this._holds(t)&&t.destroy();this.skeletons=null,this.cameras=null,this._builtMeshes=null,this._materials=void 0,super.destroy(e)}}};function cr(r,e){let t=r>>16&255,s=r>>8&255,o=r&255,i=e<=0?0:e>=1?255:e*255+.5|0;return(t|s<<8|o<<16|i<<24)>>>0}function Xa(r,e){let t=e?"vec3<f32>":"vec3",s=e?"camera.uViewMatrix":"uViewMatrix",o=e?"let":"vec3",i=`${s}[0][0], ${s}[1][0], ${s}[2][0]`;return r==="horizontal"?`
  ${o} billboardRight = ${t}(1.0, 0.0, 0.0);
  ${o} billboardUp    = ${t}(0.0, 0.0, 1.0);
`:r==="cylindrical"?`
  ${o} camRight = ${t}(${i});
  ${o} billboardRight = ${e?`${t}(camRight.x, 0.0, camRight.z)`:"vec3(camRight.x, 0.0, camRight.z)"} / max(${e?"length(vec2<f32>(camRight.x, camRight.z))":"length(camRight.xz)"}, 1e-5);
  ${o} billboardUp = ${t}(0.0, 1.0, 0.0);
`:`
  ${o} billboardRight = ${t}(${i});
  ${o} billboardUp    = ${t}(${s}[0][1], ${s}[1][1], ${s}[2][1]);
`}function yh(r){return Xa(r,!0)}function wh(r){return Xa(r,!1)}var Ya=Object.create(null);function Cs(r){let{billboard:e,frames:t,localSpace:s}=r,o=`particle:${e}:${s?"local":"world"}${t?":frames":""}`,i=Ya[o];if(i)return i;let n=s?"worldPosition.xyz":"position.xyz",a=n,l={name:o,attributes:{aParticleSizeRot:"float32x2",aParticleColor:"unorm8x4",...t?{aParticleUVFrame:"unorm16x4"}:null},interStage:{vParticleColor:"vec4<f32>"},gpu:{vertex:{beforeTransform:`
  let particleCorner = vec2<f32>(uv.x - 0.5, 0.5 - uv.y);
${t?`  uv = input.aParticleUVFrame.xy + uv * input.aParticleUVFrame.zw;
`:""}
  var particleSize = input.aParticleSizeRot.x;
  var particleRotation = input.aParticleSizeRot.y;
  var particleColor = input.aParticleColor;
`,afterTransform:`${yh(e)}
  let particleCos = cos(particleRotation);
  let particleSin = sin(particleRotation);
  let particleSpun = vec2<f32>(
    particleCorner.x * particleCos - particleCorner.y * particleSin,
    particleCorner.x * particleSin + particleCorner.y * particleCos
  ) * particleSize;

  worldPosition = vec4<f32>(
    ${n} + billboardRight * particleSpun.x + billboardUp * particleSpun.y,
    1.0
  );
  clipPosition = camera.uViewProjectionMatrix * worldPosition;
`,end:"output.vParticleColor = vec4<f32>(decodeColor(particleColor.rgb), particleColor.a);"},fragment:{material:`
  albedo *= input.vParticleColor.rgb;
  alpha *= input.vParticleColor.a;
`}},gl:{vertex:{beforeTransform:`
  vec2 particleCorner = vec2(uv.x - 0.5, 0.5 - uv.y);
${t?`  uv = aParticleUVFrame.xy + uv * aParticleUVFrame.zw;
`:""}
  float particleSize = aParticleSizeRot.x;
  float particleRotation = aParticleSizeRot.y;
  vec4 particleColor = aParticleColor;
`,afterTransform:`${wh(e)}
  float particleCos = cos(particleRotation);
  float particleSin = sin(particleRotation);
  vec2 particleSpun = vec2(
    particleCorner.x * particleCos - particleCorner.y * particleSin,
    particleCorner.x * particleSin + particleCorner.y * particleCos
  ) * particleSize;

  worldPosition = vec4(
    ${a} + billboardRight * particleSpun.x + billboardUp * particleSpun.y,
    1.0
  );
  gl_Position = uProjectionMatrix * uViewMatrix * worldPosition;
`,end:"vParticleColor = vec4(decodeColor(particleColor.rgb), particleColor.a);"},fragment:{material:`
  albedo *= vParticleColor.rgb;
  alpha *= vParticleColor.a;
`}}};return Ya[o]=l,l}var Lo=class extends Le{colorSpace="display";lit=!1;_bits;_billboard;_useFrames;_localSpace;constructor(r={}){let e=r.billboard??"spherical",t=r.useFrames??!1,s=r.localSpace??!1;if(super({label:r.label,baseColorTexture:r.texture,alphaMode:r.alphaMode??"blend",alphaCutoff:r.alphaCutoff,extraBits:r.extraBits,doubleSided:!0,fog:r.fog??(r.blendMode??"normal")==="normal"}),t&&r.texture!==void 0){let{frame:o,source:i}=r.texture;if(o.x!==0||o.y!==0||o.width!==i.width||o.height!==i.height)throw new Error("[ParticleMaterial] useFrames needs the whole sheet as its texture, not one frame of it.")}this._billboard=e,this._useFrames=t,this._localSpace=s,this._descriptor=new Ft({}),this._bits=[Ae,ge,_e,Tr,Cs({billboard:e,frames:t,localSpace:s}),...this.extraBits],this._deriveLayoutFromBits(this._bits,{baseColor:r.texture,...r.textures}),this._alphaMode==="blend"&&(this.state.blendMode=r.blendMode??"normal")}getPrimaryDescriptor(r){if(!this._variantDirty)return this._descriptor;let e=this._bits.slice();return this._alphaMode==="mask"&&e.push(Qe),this._descriptor.update({bitsGpu:e,bitsGl:e}),this._variantDirty=!1,this._descriptor}_toOptions(){let{label:r,alphaMode:e,alphaCutoff:t,fog:s,textures:o}=super._toOptions();return{label:r,texture:this.textures.baseColor,billboard:this._billboard,useFrames:this._useFrames,localSpace:this._localSpace,blendMode:this.state.blendMode,alphaMode:e,alphaCutoff:t,fog:s,textures:o}}};var Ch=new Uint16Array(0);function Za(r){if(r.length<=1)return Ch;let e=r[0].source;for(let i=1;i<r.length;i++)if(r[i].source!==e)throw new Error("[ParticleContainer3D] Flipbook frames must all come from one texture source \u2014 a particle system draws in a single call and can only bind one texture. Pack the frames into a sprite sheet.");let t=new Uint16Array(r.length*4),s=e.width,o=e.height;for(let i=0;i<r.length;i++){let n=r[i];n.rotate&&ae(`[ParticleContainer3D] Frame ${i} is rotated in its sprite sheet; particles sample axis-aligned frames only. Re-pack the sheet with rotation disabled.`);let a=n.frame,l=i*4;t[l]=Ss(a.x/s),t[l+1]=Ss(a.y/o),t[l+2]=Ss(a.width/s),t[l+3]=Ss(a.height/o)}return t}function Ss(r){return Math.round(Math.min(Math.max(r,0),1)*65535)}function mt(r){return r<=0?0:r>=1?255:r*255+.5|0}function ft(r){return r<=0?0:r>=1?65535:r*65535+.5|0}var zo=16384;function Sh(r){return new De({data:Ja(r),usage:ce.VERTEX|ce.COPY_DST,label:"particle-corners",shrinkToFit:!1})}function Ja(r){let e=new Uint8Array(r*4);for(let t=0;t<r;t+=4){let s=t*4;e[s+1]=255,e[s+4]=255,e[s+5]=255,e[s+8]=255}return e}function Qa(r){let e=r<=16384?new Uint16Array(r*6):new Uint32Array(r*6);return ji(r,e)}var Th=256,Ts=null,Ps=null;function Ph(r){let e=r>zo,t=e?Ps:Ts;if(t===null||t.corners.destroyed||t.indices.destroyed){let s=e?r:Math.min(Math.max(r,Th),zo);return t={corners:Sh(s*4),indices:new De({data:Qa(s),usage:ce.INDEX|ce.COPY_DST,label:"particle-indices",shrinkToFit:!1}),capacity:s,users:0},e?Ps=t:Ts=t,t}if(t.capacity<r){let s=Math.max(r,t.capacity*2);e||(s=Math.min(s,zo)),t.corners.data=Ja(s*4),t.indices.data=Qa(s),t.capacity=s}return t}function el(r){let e=Ph(r);return e.users++,e}function tl(r){--r.users>0||(r.corners.destroy(),r.indices.destroy(),Ts===r?Ts=null:Ps===r&&(Ps=null))}var Dh=12,rl=new Set(["aUV","aPosition"]),sl=16;function ol(r,e,t){let s=t/4;if(r==="aParticleColor")return{format:e,offset:t,index:s,components:4,kind:"color"};switch(e){case"float32":return{format:e,offset:t,index:s,components:1,kind:"float"};case"float32x2":return{format:e,offset:t,index:s,components:2,kind:"float"};case"float32x3":return{format:e,offset:t,index:s,components:3,kind:"float"};case"float32x4":return{format:e,offset:t,index:s,components:4,kind:"float"};case"unorm8x4":return{format:e,offset:t,index:s,components:4,kind:"unorm8"};case"unorm16x4":return{format:e,offset:t,index:s,components:4,kind:"unorm16"};default:return{format:e,offset:t,index:s,components:4,kind:"unsupported"}}}function Ot(r,e,t){if(!(t===1?typeof e=="number":typeof e=="object"&&e!==null&&typeof e.x=="number"&&typeof e.y=="number"&&(t<3||typeof e.z=="number")&&(t<4||typeof e.w=="number"))){let s=t===1?"a number":`{ ${["x","y","z","w"].slice(0,t).join(", ")} }`;throw new Error(`[ParticleContainer3D] '${r}' takes ${s}, got ${JSON.stringify(e)}`)}}function il(r){let e=Object.create(null),t=Dh;e.aPosition=ol("aPosition","float32x3",0);let s=rl.size;for(let[o,i]of Object.entries(r))rl.has(o)||(t=Math.ceil(t/4)*4,e[o]=ol(o,i,t),t+=Vi(i).stride,s++);if(s>sl)throw new Error(`[ParticleContainer3D] the composed bits need ${s} vertex attributes and the GPU guarantees ${sl}. Pack some into fewer, wider formats.`);return{attributes:e,vertexStride:Math.ceil(t/4)*4}}var Ds=class nl extends qe{capacity=0;space;data;textures;_packedFrames;_sheet;_vertexBuffer;_quads;_floatStride=0;_sizeRotIndex=0;_colorIndex=0;_uvFrameIndex=0;_attributes;_bytesPerParticle=0;_particleMaterial;_dirtyLo=0;_dirtyHi=-1;_written=-1;static defaultOptions={capacity:1e3,billboard:"spherical",blendMode:"normal",space:"world",alphaMode:"blend",alphaCutoff:.5};constructor(e={}){let{capacity:t,billboard:s,blendMode:o,space:i,texture:n,extraBits:a,alphaMode:l,alphaCutoff:c,parent:d,...h}={...nl.defaultOptions,...$(e)};if(t===void 0||!Number.isInteger(t)||t<1)throw new Error(`[ParticleContainer3D] capacity must be a whole number of at least 1, got ${t}`);let u=n===void 0?[ee.WHITE]:Array.isArray(n)?n.slice():[n];if(u.length===0)throw new Error("[ParticleContainer3D] texture: [] names no frames");let p=Za(u),f=u.length>1,m=f?new ee({source:u[0].source}):null,y=Cs({billboard:s,frames:f,localSpace:i==="local"}),g=il(rs([y,...a??[]])),{vertexStride:_}=g,w=_/4,b=t*4,v=new ArrayBuffer(b*_),x=new Float32Array(v),C=new De({data:x,usage:ce.VERTEX|ce.COPY_DST,label:"particle-vertices",shrinkToFit:!1}),S={};for(let[P,I]of Object.entries(g.attributes))S[P]={buffer:C,format:I.format,stride:_,offset:I.offset};let T=el(t);S.aUV={buffer:T.corners,format:"unorm8x2",stride:4,offset:0};let M=new X({attributes:S,indices:T.indices,indexCount:t*6,topology:"triangle-list",dynamic:!0}),D=new Lo({texture:m??u[0],billboard:s,useFrames:f,localSpace:i==="local",blendMode:o,alphaMode:l,alphaCutoff:c,extraBits:a});super({label:"ParticleContainer3D",...h,geometry:M,material:D,castShadow:!1,receiveShadow:!1}),this.capacity=t,this.space=i,this.textures=u,this._packedFrames=p,this._sheet=m,this._particleMaterial=D,this._vertexBuffer=C,this._quads=T,this._floatStride=w,this._sizeRotIndex=g.attributes.aParticleSizeRot.index,this._colorIndex=g.attributes.aParticleColor.index,this._uvFrameIndex=f?g.attributes.aParticleUVFrame.index:-1,this._attributes=g.attributes,this._bytesPerParticle=4*_,this._dirtyLo=t,this.data={f32:x,u32:new Uint32Array(v),u16:new Uint16Array(v),floatStride:w,vertexStride:_,offsets:Object.fromEntries(Object.entries(g.attributes).map(([P,I])=>[P,I.offset]))},d?.addChild(this)}get uniforms(){return this._particleMaterial.data}get billboardMode(){return"none"}set billboardMode(e){e!=="none"&&Se("pixijs-3d-particle-billboard-mode",`[ParticleContainer3D] billboardMode '${e}' is ignored \u2014 a particle container orients each quad itself. Pass the \`billboard\` option to the constructor instead.`)}get blendMode(){return this._particleMaterial.state.blendMode}set blendMode(e){let t=this._particleMaterial;t.alphaMode!=="blend"||t.state.blendMode===e||(t.state.blendMode=e,this.invalidate())}setParticleAt(e,t,s,o,i,n=0,a=16777215,l=1,c=0){this.writePacked(e,t,s,o,i,n,cr(a,l),c)}writePacked(e,t,s,o,i,n,a,l=0){this._checkIndex(e);let c=this._floatStride,d=this._sizeRotIndex,h=this._colorIndex,{f32:u,u32:p}=this.data,f=e*4*c;for(let m=0;m<4;m++)u[f]=t,u[f+1]=s,u[f+2]=o,u[f+d]=i,u[f+d+1]=n,p[f+h]=a,f+=c;this._uvFrameIndex>=0&&this._writeFrame(e,l),e<this._dirtyLo&&(this._dirtyLo=e),e>this._dirtyHi&&(this._dirtyHi=e),e>this._written&&(this._written=e)}_writeFrame(e,t){let s=this._floatStride,o=this._uvFrameIndex,i=this.data.u16,n=this.textures.length,a=(Math.floor(t)%n+n)%n*4,l=this._packedFrames,c=l[a],d=l[a+1],h=l[a+2],u=l[a+3],p=e*4*s;for(let f=0;f<4;f++){let m=(p+o)*2;i[m]=c,i[m+1]=d,i[m+2]=h,i[m+3]=u,p+=s}}setParticle(e,t){this._checkIndex(e);let s=t,o=this._attributes,i=this._floatStride,{f32:n,u32:a,u16:l}=this.data,c=e*4*i;for(let d in s){let h=o[d];if(h===void 0)throw new Error(`[ParticleContainer3D] no attribute '${d}'. The composed bits declare: ${Object.keys(o).join(", ")}`);let u=s[d];if(u===void 0)continue;let p=c+h.index;switch(h.kind){case"float":{let f=h.components;if(Ot(d,u,f),f===1)for(let m=0;m<4;m++,p+=i)n[p]=u;else for(let m=0;m<4;m++,p+=i)n[p]=u.x,n[p+1]=u.y,f>2&&(n[p+2]=u.z),f>3&&(n[p+3]=u.w);break}case"color":{let f=cr(be.shared.setValue(u).toNumber(),be.shared.alpha);for(let m=0;m<4;m++,p+=i)a[p]=f;break}case"unorm8":{Ot(d,u,4);let f=(mt(u.x)|mt(u.y)<<8|mt(u.z)<<16|mt(u.w)<<24)>>>0;for(let m=0;m<4;m++,p+=i)a[p]=f;break}case"unorm16":{Ot(d,u,4);let f=p*2;for(let m=0;m<4;m++,f+=i*2)l[f]=ft(u.x),l[f+1]=ft(u.y),l[f+2]=ft(u.z),l[f+3]=ft(u.w);break}default:throw new Error(`[ParticleContainer3D] setParticle has no packer for '${d}'. Write it through data.offsets.`)}}e<this._dirtyLo&&(this._dirtyLo=e),e>this._dirtyHi&&(this._dirtyHi=e),e>this._written&&(this._written=e)}markDirty(e,t){let s=this.capacity-1;e>t&&(e=0,t=s),e<0&&(e=0),t>s&&(t=s),e<this._dirtyLo&&(this._dirtyLo=e),t>this._dirtyHi&&(this._dirtyHi=t),t>this._written&&(this._written=t)}upload(){let e=this._dirtyLo,t=this._dirtyHi;t<e||(this._vertexBuffer.update((t-e+1)*this._bytesPerParticle,e*this._bytesPerParticle),this._dirtyLo=this.capacity,this._dirtyHi=-1)}clear(){this._written<0||(this.data.f32.fill(0,0,(this._written+1)*4*this._floatStride),this.markDirty(0,this._written),this._written=-1)}_checkIndex(e){if(!(e>=0&&e<this.capacity))throw new Error(`[ParticleContainer3D] particle ${e} is outside the pool of ${this.capacity}`)}destroy(e){if(this.destroyed)return;let t=this.geometry,s=this.material;super.destroy(e),t.destroy(!1),tl(this._quads),this._vertexBuffer.destroy(),s.destroy(e),this._sheet?.destroy(!1)}_destroyGeometry(){}};function al(){Se("pixijs-3d-sprite3d-size-unloaded","[@pixi/3d] A Sprite3D was sized in world units while its texture had no dimensions (still loading?). The write was dropped \u2014 size the sprite after the texture resolves, or set `scale` directly.")}var Mh=class Ms extends qe{static defaultOptions={billboardMode:"spherical",tint:16777215,alpha:1,alphaMode:"blend",alphaCutoff:.5,pixelSize:.01,castShadow:!1,receiveShadow:!0};static from(e,t=!1){return e instanceof ee?new Ms(e):new Ms(ee.from(e,t)??ee.EMPTY)}_texture;_pixelSize=0;_anchor;_ownsMaterial;_onTextureUpdate=()=>{this.material._deriveUvFrame(),this._onUpdate()};constructor(e={}){e instanceof ee&&(e={texture:e});let t=$(e),{material:s,texture:o,tint:i,alpha:n,alphaMode:a,alphaCutoff:l,pixelSize:c,anchor:d,width:h,height:u,parent:p,castShadow:f,receiveShadow:m,billboardMode:y,...g}={...Ms.defaultOptions,...t};if(s&&s._slotByName.baseColor===void 0)throw new Error("[Sprite3D] The supplied material has no `baseColor` texture slot, so the sprite has no image to size itself from. Use a material built from a baseColor-bearing bit (FlatMaterial, Material3D, PhongMaterial, ...).");super({label:"Sprite3D",...g,geometry:Dr.spriteQuad,material:s??new Yt({baseColorTexture:o??ee.WHITE,baseColor:i,alpha:n,alphaMode:a,alphaCutoff:l,doubleSided:!0}),castShadow:f,receiveShadow:m,billboardMode:y}),this._ownsMaterial=s===void 0,this._pixelSize=c,this._texture=this.material.textures.baseColor??ee.WHITE,this._texture.dynamic&&this._texture.on("update",this._onTextureUpdate),s&&(o&&(this.texture=o),t.tint!==void 0&&(this.tint=t.tint),t.alpha!==void 0&&(this.alpha=t.alpha),t.alphaMode!==void 0&&(this.alphaMode=t.alphaMode),t.alphaCutoff!==void 0&&(this.alphaCutoff=t.alphaCutoff)),this._anchor=new $r({_onUpdate:()=>this._onUpdate()},.5,.5);let _=d??this._texture.defaultAnchor;_!==void 0&&(this.anchor=_),(h!==void 0||u!==void 0)&&this._fitSize(h,u),p?.addChild(this)}_fitSize(e,t){let{width:s,height:o}=this._texture.orig;if(s===0||o===0){al();return}this.width=e??t*s/o,this.height=t??e*o/s}get texture(){return this._texture}set texture(e){this._texture!==e&&(this._texture.dynamic&&this._texture.off("update",this._onTextureUpdate),this._texture=e,e.dynamic&&e.on("update",this._onTextureUpdate),this.material.textures.baseColor=e,this._onUpdate())}get anchor(){return this._anchor}set anchor(e){typeof e=="number"?this._anchor.set(e):this._anchor.copyFrom(e)}get pixelSize(){return this._pixelSize}set pixelSize(e){this._pixelSize!==e&&(this._pixelSize=e,this._onUpdate())}get tint(){return this.material.baseColor}set tint(e){this.material.baseColor=e}get alpha(){return this.material.alpha}set alpha(e){this.material.alpha=e}get alphaMode(){return this.material.alphaMode}set alphaMode(e){this.material.alphaMode!==e&&(this.material.alphaMode=e)}get alphaCutoff(){return this.material.alphaCutoff}set alphaCutoff(e){this.material.alphaCutoff=e}get width(){return Math.abs(this.scale.x)*this._texture.orig.width*this._pixelSize}set width(e){let t=this._scaleForWorldSize(e,this._texture.orig.width,this.scale.x);t!==null&&(this.scale.x=t)}get height(){return Math.abs(this.scale.y)*this._texture.orig.height*this._pixelSize}set height(e){let t=this._scaleForWorldSize(e,this._texture.orig.height,this.scale.y);t!==null&&(this.scale.y=t)}getSize(e={width:0,height:0,depth:0}){return e.width=this.width,e.height=this.height,e.depth=0,e}setSize(e,t,s){typeof e=="object"?(t=e.height??e.width,e=e.width):t??=e,this.width=e,this.height=t}_scaleForWorldSize(e,t,s){return t===0?(al(),null):e/(t*this._pixelSize)*(Math.sign(s)||1)}updateLocalTransform(){let e=this.quaternion;if(this.rotationDirty){this.rotationDirty=!1;let T=this.rotation._x,M=this.rotation._y,D=this.rotation._z,P=Math.cos(T/2),I=Math.cos(M/2),A=Math.cos(D/2),B=Math.sin(T/2),E=Math.sin(M/2),G=Math.sin(D/2);e._x=B*I*A+P*E*G,e._y=P*E*A-B*I*G,e._z=P*I*G+B*E*A,e._w=P*I*A-B*E*G}let t=e._x,s=e._y,o=e._z,i=e._w,n=t+t,a=s+s,l=o+o,c=t*n,d=t*a,h=t*l,u=s*a,p=s*l,f=o*l,m=i*n,y=i*a,g=i*l,_=this.localTransform.elements,w=this._pixelSize,b=this.scale._x*(this._texture.orig.width*w),v=this.scale._y*(this._texture.orig.height*w),x=this.scale._z;_[0]=(1-(u+f))*b,_[1]=(d+g)*b,_[2]=(h-y)*b,_[4]=(d-g)*v,_[5]=(1-(c+f))*v,_[6]=(p+m)*v,_[8]=(h+y)*x,_[9]=(p-m)*x,_[10]=(1-(c+u))*x;let C=.5-this._anchor._x,S=this._anchor._y-.5;_[12]=this.position._x+C*_[0]+S*_[4],_[13]=this.position._y+C*_[1]+S*_[5],_[14]=this.position._z+C*_[2]+S*_[6],this._origin!==null&&this._addOriginOffset()}_getOriginOffset(e){let t=this._origin,s=t._x,o=t._y,i=t._z,n=s*this.scale._x,a=o*this.scale._y,l=i*this.scale._z,c=this.quaternion,d=c._x,h=c._y,u=c._z,p=c._w,f=d+d,m=h+h,y=u+u,g=d*f,_=d*m,w=d*y,b=h*m,v=h*y,x=u*y,C=p*f,S=p*m,T=p*y;return e.x=s-((1-(b+x))*n+(_-T)*a+(w+S)*l),e.y=o-((_+T)*n+(1-(g+x))*a+(v-C)*l),e.z=i-((w-S)*n+(v+C)*a+(1-(g+b))*l),e}destroy(e){if(this.destroyed)return;let t=this._texture,s=this.material,o=!s.destroyed;t.dynamic&&t.off("update",this._onTextureUpdate),super.destroy(e),o&&s.destroyed||(this._ownsMaterial&&o?s.destroy(e):dt(e,"texture")&&t.destroy(dt(e,"textureSource"))),this._texture=null}_destroyGeometry(){}};var ll=class extends We{opaqueColorHandle;opaqueDepthHandle;constructor(r){super({renderer:r.renderer,name:"blendedRefraction",description:"Draws distance-sorted refractive materials using opaque color and depth copies.",bit:Y.BLENDED_REFRACTION,sort:"distance",camera:r.camera}),this.opaqueColorHandle=r.opaqueColorHandle,this.opaqueDepthHandle=r.opaqueDepthHandle}setup(r){r.writeColor(r.targetColor),r.readDepthAttachment(r.targetDepth),r.sample(this.opaqueColorHandle,r.globalTextureBindings.opaqueColor),r.sample(this.opaqueDepthHandle,r.globalTextureBindings.opaqueDepth)}};var cl=class extends $e{opaqueDepthHandle;constructor(r){super({renderer:r.renderer,name:"copyDepth",description:"Copies opaque depth into a texture for later screen-space sampling.",bit:Y.NONE,camera:r.camera}),this.opaqueDepthHandle=r.opaqueDepthHandle}setup(r){r.read(r.targetDepth),r.produce(this.opaqueDepthHandle)}render(r){let e=r.view3d._graph;this.pipe.copyDepth(e._drawTarget(this.camera,r),e.getTexture(this.opaqueDepthHandle,r),r)}};var dl=class extends $e{opaqueColorHandle;_backBufferWarned=!1;constructor(r){super({renderer:r.renderer,name:"copyOpaque",description:"Copies opaque color for transmission and refraction passes to sample.",bit:Y.NONE,camera:r.camera}),this.opaqueColorHandle=r.opaqueColorHandle}setup(r){r.read(r.targetColor),r.produce(this.opaqueColorHandle)}render(r){if(!this.camera&&!this._backBufferWarned){this._backBufferWarned=!0;let t=this.pipe.renderer;t.type===He.WEBGL&&!t.backBuffer.useBackBuffer&&Se(`pixijs-3d-copy-opaque-backbuffer-${t.uid}`,"[@pixi/3d] Glass is drawing with useBackBuffer off, so a View3D drawn straight to an opaque canvas refracts nothing. Pass useBackBuffer: true when you create the Application or renderer.")}let e=r.view3d._graph;this.pipe.copyColor(e._drawTarget(this.camera,r),e.getTexture(this.opaqueColorHandle,r),r)}};var ul=class extends $e{constructor(r){super({renderer:r.renderer,name:"depthClear",description:"Clears this View3D depth region before scene geometry renders.",bit:Y.NONE,camera:r.camera,attachedOutputs:r.attachedOutputs})}setup(r){this._writeTarget(r)}render(r){if(!this.camera){if(!r.needsDepthClear)return;r.needsDepthClear=!1}this.pipe.clearDepth(r)}};var hl=class extends We{constructor(r){super({renderer:r.renderer,name:"opaque",description:"Draws opaque scene geometry into scene color and depth.",bit:Y.OPAQUE,sort:"key",camera:r.camera,attachedOutputs:r.attachedOutputs})}};var pl=class extends We{opaqueColorHandle;constructor(r){super({renderer:r.renderer,name:"transmission",description:"Draws transmissive materials using the opaque scene color behind them.",bit:Y.TRANSMISSION,sort:"key",camera:r.camera,attachedOutputs:r.attachedOutputs}),this.opaqueColorHandle=r.opaqueColorHandle}setup(r){super.setup(r),r.sample(this.opaqueColorHandle,r.globalTextureBindings.opaqueColor)}};var ml=class extends We{constructor(r){super({renderer:r.renderer,name:"transparent",description:"Draws distance-sorted transparent scene geometry after opaque and refractive content.",bit:Y.TRANSPARENT,sort:"distance",camera:r.camera,attachedOutputs:r.attachedOutputs})}};var kh=new Set(["r8unorm","rg8unorm","rgba8unorm","rgba8unorm-srgb","bgra8unorm","rgb10a2unorm","r16float","rg16float","rgba16float","rg11b10ufloat"]);function fl(r,e){return e==="rgba8unorm"&&r.type===He.WEBGL?!1:kh.has(e)}var gl={name:"effectFxh",attributes:{aPosition:"float32x2"},interStage:{vUv:"vec2<f32>"},bindings:{fxh:{uFxTexel:"vec4<f32>",uFxInputClamp:"vec4<f32>",uFxInput2Clamp:"vec4<f32>"}},gpu:{header:`
fn linearDepth(d: f32) -> f32 {
  return camera.uProjectionMatrix[3].z / (d + camera.uProjectionMatrix[2].z);
}
fn projectionScale() -> vec2<f32> {
  return vec2<f32>(camera.uProjectionMatrix[0].x, -camera.uProjectionMatrix[1].y);
}
fn projectionShift() -> vec2<f32> {
  let shift = camera.uProjectionMatrix[2].xy;
  return vec2<f32>(shift.x, -shift.y);
}
fn texel() -> vec2<f32> {
  return fxh.uFxTexel.xy;
}
fn viewTexel() -> vec2<f32> {
  return fxh.uFxTexel.xy * fxh.uFxTexel.w;
}
fn fxInputUv(uv: vec2<f32>, clampRect: vec4<f32>) -> vec2<f32> {
  return clamp(uv * (clampRect.xy + clampRect.zw), clampRect.xy, clampRect.zw);
}
`},gl:{header:`
float linearDepth(float d) {
  return uProjectionMatrix[3].z / (d * 2.0 - 1.0 + uProjectionMatrix[2].z);
}
vec2 projectionScale() {
  return vec2(uProjectionMatrix[0].x, uProjectionMatrix[1].y);
}
vec2 projectionShift() {
  return uProjectionMatrix[2].xy;
}
vec2 texel() {
  return uFxTexel.xy;
}
vec2 viewTexel() {
  return uFxTexel.xy * uFxTexel.w;
}
vec2 fxInputUv(vec2 uv, vec4 clampRect) {
  return clamp(uv * (clampRect.xy + clampRect.zw), clampRect.xy, clampRect.zw);
}
`}},_l={name:"effectColorRead",bindings:{fx:{uTexture:"texture_2d<f32>",uTextureSampler:"sampler"}},gpu:{header:`
fn sampleColor(uv: vec2<f32>) -> vec4<f32> {
  return textureSampleLevel(uTexture, uTextureSampler, fxInputUv(uv, fxh.uFxInputClamp), 0.0);
}
fn sampleColorLod(uv: vec2<f32>, lod: f32) -> vec4<f32> {
  return textureSampleLevel(uTexture, uTextureSampler, fxInputUv(uv, fxh.uFxInputClamp), lod);
}
fn inputTexel() -> vec2<f32> {
  return 1.0 / (vec2<f32>(textureDimensions(uTexture, 0)) * (fxh.uFxInputClamp.xy + fxh.uFxInputClamp.zw));
}
`},gl:{header:`
vec4 sampleColor(vec2 uv) {
  return textureLod(uTexture, fxInputUv(uv, uFxInputClamp), 0.0);
}
vec4 sampleColorLod(vec2 uv, float lod) {
  return textureLod(uTexture, fxInputUv(uv, uFxInputClamp), lod);
}
vec2 inputTexel() {
  return 1.0 / (vec2(textureSize(uTexture, 0)) * (uFxInputClamp.xy + uFxInputClamp.zw));
}
`}},xl={name:"effectColor2Read",bindings:{fx:{uTexture2:"texture_2d<f32>",uTexture2Sampler:"sampler"}},gpu:{header:`
fn sampleColor2(uv: vec2<f32>) -> vec4<f32> {
  return textureSampleLevel(uTexture2, uTexture2Sampler, fxInputUv(uv, fxh.uFxInput2Clamp), 0.0);
}
`},gl:{header:`
vec4 sampleColor2(vec2 uv) {
  return textureLod(uTexture2, fxInputUv(uv, uFxInput2Clamp), 0.0);
}
`}},bl={name:"effectDepthRead",bindings:{fx:{uFxDepthTexture:"texture_depth_2d"}},gpu:{header:`
fn fxDepthContent() -> vec2<f32> {
  return round(camera.uViewportUVScale * vec2<f32>(textureDimensions(uFxDepthTexture, 0)));
}
fn depthTexel() -> vec2<f32> {
  return 1.0 / fxDepthContent();
}
fn sampleDepth(uv: vec2<f32>) -> f32 {
  let content = fxDepthContent();
  let coord = min(vec2<i32>(clamp(uv, vec2<f32>(0.0), vec2<f32>(1.0)) * content), vec2<i32>(content) - 1);
  return textureLoad(uFxDepthTexture, coord, 0);
}
fn viewPos(uv: vec2<f32>) -> vec3<f32> {
  let lz = linearDepth(sampleDepth(uv));
  let shifted = uv * 2.0 - 1.0 + projectionShift();
  return vec3<f32>(shifted * lz / projectionScale(), -lz);
}
`}},vl={name:"effectDepthRead",bindings:{fx:{uFxDepthTexture:"texture_2d<f32>"}},gl:{header:`
vec2 fxDepthContent() {
  return round(uViewportUVScale * vec2(textureSize(uFxDepthTexture, 0)));
}
vec2 depthTexel() {
  return 1.0 / fxDepthContent();
}
float sampleDepth(vec2 uv) {
  vec2 content = fxDepthContent();
  ivec2 coord = min(ivec2(clamp(uv, 0.0, 1.0) * content), ivec2(content) - 1);
  return texelFetch(uFxDepthTexture, coord, 0).r;
}
vec3 viewPos(vec2 uv) {
  float lz = linearDepth(sampleDepth(uv));
  vec2 shifted = uv * 2.0 - 1.0 + projectionShift();
  return vec3(shifted * lz / projectionScale(), -lz);
}
`}},yl={bindGroups:[{name:"global",ubo:!0},"camera","fx","fxh"],gpu:`
{{header}}

@vertex
fn mainVertex(input: VertexInput) -> VertexOutput {
  var output: VertexOutput;
  output.position = vec4<f32>(input.aPosition, 0.0, 1.0);
  let uv = input.aPosition * 0.5 + 0.5;
  output.vUv = vec2<f32>(uv.x, mix(uv.y, 1.0 - uv.y, fxh.uFxTexel.z));
  return output;
}

@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let fxColor = effect(input.vUv);
  var finalColor = fxColor.rgb;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, fxColor.a);
}
`,gl:{vertex:`#version 300 es

{{header}}

void main() {
  vec2 uv = aPosition * 0.5 + 0.5;
  vUv = vec2(uv.x, mix(uv.y, 1.0 - uv.y, uFxTexel.z));
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  vec4 fxColor = effect(vUv);
  vec3 finalColor = fxColor.rgb;
  {{end}}
  fragColor = vec4(finalColor, fxColor.a);
}
`}};var Br={gpu:"fn effect(uv: vec2<f32>) -> vec4<f32> { return sampleColor(uv); }",gl:"vec4 effect(vec2 uv) { return sampleColor(uv); }"},wl=new WeakMap,Bh=0;function Ih(r,e){let t=wl.get(r);if(t)return t;let s=Object.create(null);if(e)for(let o in e.uniformStructures)s[o]=e.uniformStructures[o].type;return t={name:`effectFragment:${Bh++}`,bindings:{fx:s},gpu:{header:r.gpu},gl:{header:r.gl}},wl.set(r,t),t}function Ah(r,e){let t={};r!==null&&Object.keys(r.uniformStructures).length>0&&(t.fx=r),e.color&&(t.uTexture=ee.WHITE.source,t.uTextureSampler=new oo({scaleMode:"linear",addressMode:"clamp-to-edge"})),e.color2&&(t.uTexture2=ee.WHITE.source,t.uTexture2Sampler=new oo({scaleMode:"linear",addressMode:"clamp-to-edge"})),e.depth&&(t.uFxDepthTexture=es);let s=new ct(t);return{group:s,color:e.color?{group:s,slot:"uTexture"}:null,color2:e.color2?{group:s,slot:"uTexture2"}:null,depth:e.depth?{group:s,slot:"uFxDepthTexture"}:null}}var Cl=[0,0,1,1],ve=class extends $e{_fragment;_uniforms;_reads;_writes;_extraBits;_isWebGL;_state;_fxBindGroup;_fxhBindGroup;_fxhUniforms;_colorBinding;_color2Binding;_depthBinding;_shader=null;_destroyed=!1;constructor(r){super({renderer:r.renderer,name:r.label??"fullscreen",bit:Y.NONE}),this._fragment=r.fragment,this._uniforms=r.uniforms??null,this._reads=r.reads??{},this._writes=r.writes,this._extraBits=r.extraBits??[],this._isWebGL="gl"in r.renderer;let e=new It;e.depthTest=!1,e.depthMask=!1,e.culling=!1,e.blend=this._writes===null||r.blendMode!==void 0,this._writes!==null&&r.blendMode&&(e.blendMode=r.blendMode),this._state=e;let t=Ah(this._uniforms,this._reads);this._fxBindGroup=t.group,this._colorBinding=t.color,this._color2Binding=t.color2,this._depthBinding=t.depth,this._fxhUniforms=new me({uFxTexel:{value:new Float32Array(4),type:"vec4<f32>"},uFxInputClamp:{value:new Float32Array(Cl),type:"vec4<f32>"},uFxInput2Clamp:{value:new Float32Array(Cl),type:"vec4<f32>"}}),this._fxhBindGroup=new ct({fxh:this._fxhUniforms})}setup(r){this._reads.color&&r.sample(this._reads.color,this._colorBinding),this._reads.color2&&r.sample(this._reads.color2,this._color2Binding),this._reads.depth&&r.sample(this._reads.depth,this._depthBinding),this._writes?r.writeColor(this._writes):(r.writeColor(r.defaultColor),r.writeDepth(r.defaultDepth))}render(r){this._shader||this._compile(),this._updateHeaderUniforms(r),this._shader.groups[0]=r.globalBindGroup,this._shader.groups[1]=Et(r.view3d.camera).bindGroup,this._shader.groups[2]=this._fxBindGroup,this._shader.groups[3]=this._fxhBindGroup,r.renderer.encoder.draw({geometry:mn(),shader:this._shader,state:this._state})}_updateHeaderUniforms(r){let e=this._fxhUniforms.uniforms.uFxTexel;e[0]=1/r.activeViewport.width,e[1]=1/r.activeViewport.height;let t=r.renderer.renderTarget.isFrontFaceInverted();e[2]=(this._isWebGL?0:1)^(t!==r.defaultFrontFaceInverted?1:0),e[3]=r.activeViewport.width/r.viewport.width;let s=r.view3d._graph;this._reads.color&&s._inputClamp(this._reads.color,r,this._fxhUniforms.uniforms.uFxInputClamp),this._reads.color2&&s._inputClamp(this._reads.color2,r,this._fxhUniforms.uniforms.uFxInput2Clamp),this._fxhUniforms.update()}_compile(){let r=[gl];this._reads.color&&r.push(_l),this._reads.color2&&r.push(xl),this._reads.depth&&r.push(this._isWebGL?vl:bl),r.push(Ih(this._fragment,this._uniforms),...this._extraBits),this._shader=this.pipe.renderer.material3d.compileViewShader(r,yl)}destroy(){this._destroyed||(this._destroyed=!0,this._shader?.destroy(),this._shader=null,this._fxBindGroup.destroy(),this._fxhBindGroup.destroy())}};var Sl=class extends ve{constructor(r){super({renderer:r.renderer,label:"output",fragment:Br,reads:{color:r.source},writes:r.writes??null,extraBits:Pn(r.toneMapping)})}};var Tl=/\b(?:sampleDepth|viewPos|depthTexel)\s*\(/,Me=class extends wt{stage;inputMips=!1;fragment;uniforms=null;constructor(r={}){super(r),this.stage=r.stage??"beforeToneMapping"}writeLane(r,e,t,s){r.uniforms[e][t]=s,r.update()}build(r,e){let t=this.fragment;if(!t)throw new Error(`${this.constructor.name}: provide a \`fragment\` or override \`build()\`.`);let s=Tl.test(t.gpu)||Tl.test(t.gl);r.addPass(new ve({renderer:e.renderer,label:this.constructor.name,fragment:t,uniforms:this.uniforms,reads:{color:e.input,depth:s?r.sceneDepth:void 0},writes:e.output}))}};function Oo(r,e){let t=e.passes?.filter(T=>T.enabled)??[],s=t.filter(T=>T.stage==="beforeOpaque"),o=t.filter(T=>T.stage==="afterOpaque"),i=t.filter(T=>T.stage==="afterTransparent"),n=t.filter(T=>T.stage==="beforeToneMapping"),a=t.filter(T=>T.stage==="afterToneMapping");Rh(r,n,a);let l=n.length>0,c=e.toneMapping,d=l&&c!=="custom"?c:void 0,h=en(e.passes??[],e.sceneOutputs),u=n.length+a.length,p=(e.composite??!1)||u>0||h.length>0,f=d||p&&u===0?["outputPass"]:[],m=[...n,...f,...a],y=m[0],g=y instanceof Me&&y.inputMips,_=r.view.antialias&&h.every(T=>fl(r,T.format)),w=new Co({globalTextureBindings:e.globalTextureBindings,defaultColor:T=>T.defaultTarget.colorTexture,defaultDepth:T=>T.defaultTarget.depthStencilTexture,sceneColor:p?{antialias:_,autoGenerateMipmaps:g,format:l?"rgba16float":void 0,label:"sceneColor"}:void 0,sceneDepth:p?{antialias:_,label:"sceneDepth"}:void 0,sceneOutputs:h}),b=w.createColor({autoGenerateMipmaps:!0,label:"opaqueColorCopy"}),v=w.createDepth({label:"opaqueDepthCopy"}),x={renderer:r,opaqueColor:b,opaqueDepth:v},C=Fh(w,r);for(let T of s)T.build(w,x);w.addPass(new ul({renderer:r,attachedOutputs:h})),w.addPass(new To({renderer:r,attachedOutputs:h})),w.addPass(new hl({renderer:r,attachedOutputs:h}));for(let T of o)T.build(w,x);w.addPass(new cl({renderer:r,opaqueDepthHandle:v})),w.addPass(new dl({renderer:r,opaqueColorHandle:b})),w.addPass(new pl({renderer:r,opaqueColorHandle:b,attachedOutputs:h})),w.addPass(new ll({renderer:r,opaqueColorHandle:b,opaqueDepthHandle:v})),w.addPass(new ml({renderer:r,attachedOutputs:h}));for(let T of i)T.build(w,x);let S=w.sceneColor;for(let T=0;T<m.length;T++){let M=m[T],D=m[T+1],P=D===void 0?null:w.createColor({autoGenerateMipmaps:D!=="outputPass"&&D.inputMips,format:d&&T>=n.length?"rgba8unorm":void 0,label:"effectChain"});M==="outputPass"?w.addPass(new Sl({renderer:r,source:S,toneMapping:d,writes:P})):M.build(w,{...x,input:S,output:P}),P&&(S=P)}return w.compile(),{graph:w,handles:{opaqueColor:b,opaqueDepth:v,shadowMap:C}}}function Rh(r,e,t){for(let s of[...e,...t])if(!(s instanceof Me))throw new Error(`${s.constructor.name}: the '${s.stage}' stage is reserved for PostEffect subclasses (extend PostEffect, or use a scene stage).`);e.length>0&&gn(r,`View3D, for the float scene that ${e[0].constructor.name} reads`)}function Fh(r,e){let t,s=r.importDepth(()=>t.renderTarget.depthStencilTexture);return t=e.renderPipes.view3d.createShadowPass({shadowMapHandle:s}),r.addPass(t),s}var Pl=.01,Dl=r=>r>0?r*r:0,Ml=r=>{let e=r>Pl?r:Pl,t=e*e;return t*t},kl=(r,e,t)=>{let s=-t[8],o=-t[9],i=-t[10],n=1/Math.sqrt(s*s+o*o+i*i);r[e+8]=s*n,r[e+9]=o*n,r[e+10]=i*n},Eh=(r,e,t)=>{let s=r.worldTransform.elements;if(e[t]=s[12],e[t+1]=s[13],e[t+2]=s[14],it(e,t+4,r.color,r.intensity),r.type==="directional")e[t+3]=0,e[t+7]=0,kl(e,t,s);else if(r.type==="point"){e[t+3]=1;let o=r;e[t+7]=Dl(o.range),e[t+15]=Ml(o.radius)}else if(r.type==="spot"){e[t+3]=2;let o=r;e[t+7]=Dl(o.range),e[t+15]=Ml(o.radius),kl(e,t,s);let i=o.coneAngle*ir;e[t+11]=Math.cos(i),e[t+12]=Math.cos(i*(1-o.penumbra))}e[t+13]=r._shadowDataIndex,e[t+14]=lr(r)},Bl=class{data=new Float32Array(512);_count=0;get count(){return this._count}reset(){this._count=0}add(r){Eh(r,this.data,this._count*16),this._count++}};var Il={name:"envSourceCube",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  let maxMip = f32(textureNumLevels(uEnvironmentTexture) - 1u);
  return textureSampleLevel(uEnvironmentTexture, uSampler, dir, roughness * maxMip).rgb;
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  return textureLod(uEnvironmentTexture, dir, roughness * uEnvironmentMaxMipLevel).rgb;
}
`}};var Go={name:"envSourceDefault",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  return vec3<f32>(0.0);
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  return vec3(0.0);
}
`}};var Al={name:"envSourceHemisphere",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  let t = dot(dir, global.uHemisphereUp) * 0.5 + 0.5;
  return mix(global.uHemisphereGround, global.uHemisphereSky, t);
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  float t = dot(dir, uHemisphereUp) * 0.5 + 0.5;
  return mix(uHemisphereGround, uHemisphereSky, t);
}
`}};var Rl={name:"exp2Fog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogD = global.uFogParams.z * input.vFogDepth;
  let fogFactor = 1.0 - exp(-fogD * fogD);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogD = uFogParams.z * vFogDepth;
  float fogFactor = 1.0 - exp(-fogD * fogD);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}};var Fl={name:"exponentialFog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogFactor = 1.0 - exp(-global.uFogParams.z * input.vFogDepth);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogFactor = 1.0 - exp(-uFogParams.z * vFogDepth);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}};var El={name:"linearFog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogFactor = smoothstep(global.uFogParams.x, global.uFogParams.y, input.vFogDepth);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogFactor = smoothstep(uFogParams.x, uFogParams.y, vFogDepth);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}};var Ll=24;function Lh(r,e,t){e.set(r.cameraData.viewProjection.elements,t),e[t+16]=r.bias,e[t+17]=r.normalBias,e[t+18]=r.mapSize,e[t+19]=r.cascadeCount;let s=r.splits;e[t+20]=s?.[0]??1e30,e[t+21]=s?.[1]??1e30,e[t+22]=s?.[2]??1e30,e[t+23]=s?.[3]??1e30}var zl=class{data=new Float32Array(wn*Ll);_count=0;get count(){return this._count}reset(){this._count=0}add(r){Lh(r,this.data,this._count*Ll),this._count++}};function Uo(r,e){return(!r.stride||r.stride===e)&&!r.offset}function ks(r,e,t,s=1/0){return Ul(r,e,s,null,t)}function Ol(r,e,t,s){return t.count=0,Ul(r,e,s,t,null),t.count}function Gl(r,e,t,s,o){let i=t.data,n=i[s*4],a=i[s*4+1],l=i[s*4+2],c=i[s*4+3],d=e.attributes.aPosition.buffer.data,h=e.indexBuffer?e.indexBuffer.data:null,u=h?h[a*3]:a*3,p=h?h[a*3+1]:a*3+1,f=h?h[a*3+2]:a*3+2,m=d[u*3],y=d[u*3+1],g=d[u*3+2],_=d[p*3]-m,w=d[p*3+1]-y,b=d[p*3+2]-g,v=d[f*3]-m,x=d[f*3+1]-y,C=d[f*3+2]-g,S=w*C-b*x,T=b*v-_*C,M=_*x-w*v,D=Math.sqrt(S*S+T*T+M*M);D>0?o.normal.set(S/D,T/D,M/D):o.normal.set(0,0,0);let P=r.origin,I=r.direction;o.point.set(P.x+I.x*n,P.y+I.y*n,P.z+I.z*n),o.distance=n,o.triangleIndex=a;let A=e.attributes.aUV,B=A&&Uo(A,8)?A.buffer.data:null;if(B instanceof Float32Array){let E=1-l-c;o.uv.x=B[u*2]*E+B[p*2]*l+B[f*2]*c,o.uv.y=B[u*2+1]*E+B[p*2+1]*l+B[f*2+1]*c}else o.uv.x=l,o.uv.y=c}function Ul(r,e,t,s,o){if(e.topology!=="triangle-list")return-1;let i=e.bounds3D,n=r.intersectBoxT(i);if(n===-1||n>=t&&!i.containsPoint(r.origin))return-1;let a=e.attributes.aPosition;if(!a||!Uo(a,12))return-1;let l=a.buffer.data;if(!(l instanceof Float32Array))return-1;let c=e.indexBuffer,d=c?c.data:null,h=e.dynamic&&e.indexCount>0?e.indexCount:1/0,u=Math.floor(d?Math.min(d.length,h)/3:l.length/9),p=r.origin.x,f=r.origin.y,m=r.origin.z,y=r.direction.x,g=r.direction.y,_=r.direction.z,w=t,b=-1,v=0,x=0,C=0,S=0,T=0,M=!e.dynamic&&u>=64?e.bvh:null;if(M){if(s!==null)return M._raycastAll(r,t,s),-1;w=M.raycast(r,t),b=M.triangle,v=M.u,x=M.v}else for(let V=0;V<u;V++){let W=d?d[V*3]:V*3,N=d?d[V*3+1]:V*3+1,L=d?d[V*3+2]:V*3+2,z=l[W*3],F=l[W*3+1],H=l[W*3+2],q=l[N*3],j=l[N*3+1],Z=l[N*3+2],U=l[L*3],O=l[L*3+1],K=l[L*3+2],te=q-z,Q=j-F,re=Z-H,oe=U-z,ie=O-F,ne=K-H,ue=g*ne-_*ie,se=_*oe-y*ne,le=y*ie-g*oe,xe=te*ue+Q*se+re*le;if(xe>-1e-7&&xe<1e-7)continue;let Te=1/xe,Be=p-z,Ne=f-F,tt=m-H,kt=Te*(Be*ue+Ne*se+tt*le);if(!(kt>=0&&kt<=1))continue;let Wt=Ne*re-tt*Q,jt=tt*te-Be*re,Fi=Be*Q-Ne*te,Vr=Te*(y*Wt+g*jt+_*Fi);if(!(Vr>=0&&kt+Vr<=1))continue;let Nr=Te*(oe*Wt+ie*jt+ne*Fi);if(Nr>=1e-7&&Nr<w){if(s!==null){s.push(Nr,V,kt,Vr);continue}w=Nr,b=V,v=kt,x=Vr,C=Q*ne-re*ie,S=re*oe-te*ne,T=te*ie-Q*oe}}if(b<0)return-1;let D=o,P=d?d[b*3]:b*3,I=d?d[b*3+1]:b*3+1,A=d?d[b*3+2]:b*3+2;if(M){let V=l[P*3],W=l[P*3+1],N=l[P*3+2],L=l[I*3]-V,z=l[I*3+1]-W,F=l[I*3+2]-N,H=l[A*3]-V,q=l[A*3+1]-W,j=l[A*3+2]-N;C=z*j-F*q,S=F*H-L*j,T=L*q-z*H}let B=Math.sqrt(C*C+S*S+T*T);B>0?D.normal.set(C/B,S/B,T/B):D.normal.set(0,0,0),D.point.set(p+y*w,f+g*w,m+_*w),D.distance=w,D.triangleIndex=b;let E=e.attributes.aUV,G=E&&Uo(E,8)?E.buffer.data:null;if(G instanceof Float32Array){let V=1-v-x;D.uv.x=G[P*2]*V+G[I*2]*v+G[A*2]*x,D.uv.y=G[P*2+1]*V+G[I*2+1]*v+G[A*2+1]*x}else D.uv.x=v,D.uv.y=x;return w}function Vl(r){let e=r instanceof X?r.bounds3D:r;if(e instanceof fe){let{min:t,max:s}=e,o=Math.max(t.x*t.x,s.x*s.x),i=Math.max(t.y*t.y,s.y*s.y),n=Math.max(t.z*t.z,s.z*s.z);return o+i+n}if(e instanceof Ee){let t=e.center,s=Math.sqrt(t.x*t.x+t.y*t.y+t.z*t.z)+Math.max(e.radius,0);return s*s}return e.boundingRadiusSq}function Nl(r,e,t,s=1/0){if(e instanceof fe){let o=r.intersectBoxT(e);return o===-1?-1:(r.at(o,t.point),t.distance=o,t.normal.set(0,0,0),t.uv.x=0,t.uv.y=0,t.triangleIndex=-1,o)}if(e instanceof Ee){let o=r.intersectSphereT(e);return o===-1?-1:(r.at(o,t.point),t.distance=o,t.normal.set(0,0,0),t.uv.x=0,t.uv.y=0,t.triangleIndex=-1,o)}return e instanceof X?ks(r,e,t,s):e.raycast(r,t)}var je={};function Ct(r){let e=r,t=e._pick3D;return t===void 0&&(t=e._pick3D={token:je,hit:pt(),hasHit:!1,target:null,currentTarget:null},Object.defineProperties(e,Hl)),t}var Hl={hit3D:{configurable:!0,get(){let r=Ct(this);return r.token===this.nativeEvent&&r.hasHit?r.hit:null}},target3D:{configurable:!0,get(){let r=Ct(this);return r.token===this.nativeEvent?r.target:null}},currentTarget3D:{configurable:!0,get(){let r=Ct(this);return r.token===this.nativeEvent?r.currentTarget:null}}};Object.defineProperties(Ui.prototype,Hl);var Wl=["pointerdown","pointerup","pointermove","pointerupoutside","pointerout","pointerover","pointertap","click","tap","rightclick","contextmenu","mousedown","mouseup","mousemove","mouseupoutside","rightdown","rightup","rightupoutside","touchstart","touchmove","touchend","touchendoutside"],zh=new Set(["pointerupoutside","mouseupoutside","rightupoutside","touchendoutside"]),$l=200,Oh=6e4,jl=Object.create(null);for(let r of[...Wl,"mouseover","mouseout","wheel"])r.endsWith("outside")||(jl[r]={onKey:"on"+r,captureKey:r+"capture"});function et(r,e,t){let s=r,o=r._events[e];if(o)if("fn"in o)o.once&&s.removeListener(e,o.fn,void 0,!0),o.fn.call(o.context,t);else for(let i=0,n=o.length;i<n&&!t.propagationImmediatelyStopped;i++)o[i].once&&s.removeListener(e,o[i].fn,void 0,!0),o[i].fn.call(o[i].context,t)}var Gh=0,Uh=1,ql=2,Vo=3;function St(r,e){return r[e]}var Ho=!1;qr.register({clear:()=>{Ho=!1}});function No(r){if(r.length===0)return null;let e=r[0];for(let t=1;t<r.length&&r[t].parent===e;t++)e=r[t];return e}var Kl=class{_view;_interactiveList=[];enableGlobalMoveEvents=!0;_dynamicPickCount=0;_clipVolumeCount=0;_currentPick3D=null;_hitAreaShape=null;_hitAreaProxy={contains:(r,e)=>{let t=this._hitAreaShape;return t!==null&&!t.contains(r,e)?(this._currentPick3D=null,!1):this._containsPoint(r,e)}};_pointerRecords=new Map;_recordPool=[];_pathPool=[];_clickHistories=new Map;_clickHistoryPool=[];_movePickToken=je;_movePick3D=null;_stoppedMouseOverToken=je;_stoppedMouseOutToken=je;_cursorFallback;_lastHit=pt();_raycastHit=pt();_scratchWorldRay=new Ve;_scratchGlobal=new Re;_scratchLocalRay=new Ve;_scratchNormalMatrix=new J;_scratchWorldPoint=new R;_scratchHit=Pr();_scratchClipRay=new Ve;_scratchClipPoint=new R;constructor(r){this._view=r,r.eventMode="static";for(let e of Wl)r.on(e,t=>this._dispatch3DEvent(e,t));r.on("mouseover",e=>{e.nativeEvent===this._stoppedMouseOverToken&&this._stopViewPropagation(e)}),r.on("mouseout",e=>{e.nativeEvent===this._stoppedMouseOutToken&&this._stopViewPropagation(e)}),r.on("wheel",e=>this._forwardToPick(e,"wheel",this._currentPick3D)),r.on("globalpointermove",e=>this._dispatchGlobalMove(e))}destroy(){for(let[e,t]of this._pointerRecords)this._freePointerRecord(e,t);this._clickHistories=null,this._clickHistoryPool=null,this._recordPool=null,this._pathPool=null;let r=this._interactiveList;for(let e=0;e<r.length;e++)r[e]._pickIndex=-1;r.length=0,this._currentPick3D=null,this._hitAreaShape=null,this._movePick3D=null,this._movePickToken=je,this._stoppedMouseOverToken=je,this._stoppedMouseOutToken=je,this._clipVolumeCount=0}get _cursor(){return this._currentPick3D?.cursor??this._cursorFallback}set _cursor(r){this._cursorFallback=r}_containsPoint(r,e){if(!Ho&&Kr.defaultEventMode!==void 0&&(Ho=!0,Kr.defaultEventMode!=="passive"&&ae(`The renderer eventMode default ('${Kr.defaultEventMode}') applies only to 2D containers; 3D nodes default to 'passive'. Set eventMode per node or group.`)),!this._inViewRect(r,e))return this._currentPick3D=null,!1;let t=this._view;return t.worldTransform.apply(this._scratchGlobal.set(r,e),this._scratchGlobal),t.screenToRay(this._scratchGlobal,this._scratchWorldRay,!0),this._currentPick3D=this._pickWithWorldRay(this._scratchWorldRay,this._lastHit)?this._lastHit.target:null,!0}_inViewRect(r,e){let t=this._view,s=t.width,o=t.height,i=(r+t.anchor.x*s)/s,n=(e+t.anchor.y*o)/o;return i>=0&&i<=1&&n>=0&&n<=1}_raycast(r,e){let t=this._view,s=t.worldTransform.applyInverse(r,this._scratchGlobal);if(!this._inViewRect(s.x,s.y))return null;t.screenToRay(r,this._scratchWorldRay,!0);let o=e??this._raycastHit;return this._pickWithWorldRay(this._scratchWorldRay,o)?(e||(this._raycastHit=pt()),o):null}_addInteractive(r){r._pickIndex===-1&&(r._pickIndex=this._interactiveList.push(r)-1,r._eventMode==="dynamic"&&this._changeDynamicCount(1))}_removeInteractive(r,e=r._eventMode==="dynamic"){let t=r._pickIndex;if(t===-1)return;let s=this._interactiveList,o=s.pop();o!==r&&(s[t]=o,o._pickIndex=t),r._pickIndex=-1,this._clearPickState(r),e&&this._changeDynamicCount(-1)}_changeDynamicCount(r){this._dynamicPickCount+=r;let e=this._dynamicPickCount>0?"dynamic":"static",t=this._view.eventMode;(t==="static"||t==="dynamic")&&t!==e&&(this._view.eventMode=e)}_clearPickState(r){this._currentPick3D===r&&(this._currentPick3D=null),this._movePick3D===r&&(this._movePick3D=null)}_pickWithWorldRay(r,e){let t=this._interactiveList,s=r.origin.x,o=r.origin.y,i=r.origin.z,n=r.direction.x,a=r.direction.y,l=r.direction.z,c=this._clipVolumeCount>0?++Gh:0,d=1/0,h=null,u=null,p=!1;for(let f=0;f<t.length;f++){let m=t[f],y=m._hitVolumeResolved??m._getDefaultHitVolume();if(!y||m._worldVisible===0)continue;let g=m.worldTransform.elements,_=g[12]-s,w=g[13]-o,b=g[14]-i,v=Math.min(d,Math.max(_*n+w*a+b*l,0)),x=_-n*v,C=w-a*v,S=b-l*v;if(x*x+C*C+S*S>Vl(y)*m._getWorldScaleSq()||c!==0&&!this._passesClipPrefilter(m,r,c))continue;let T=this._toLocalRay(r,m._getInverseWorldTransform());if(Nl(this._scratchLocalRay,y,this._scratchHit,d*T)<0)continue;this._scratchHit.point.applyAffineMatrix4(m.worldTransform,this._scratchWorldPoint);let M=this._scratchWorldPoint.x-s,D=this._scratchWorldPoint.y-o,P=this._scratchWorldPoint.z-i,I=Math.sqrt(M*M+D*D+P*P);if(I>=d)continue;let A=this._resolvePickTarget(m,this._scratchWorldPoint);A&&(d=I,h=A,u=m,p=this._scratchHit.triangleIndex!==-1,e.point.copyFrom(this._scratchWorldPoint),e.localPoint.copyFrom(this._scratchHit.point),e.normal.copyFrom(this._scratchHit.normal),e.uv.copyFrom(this._scratchHit.uv),e.triangleIndex=this._scratchHit.triangleIndex)}return h?(p?(u._getInverseWorldTransform().transpose(this._scratchNormalMatrix),e.normal.transformDirection(this._scratchNormalMatrix)):e.normal.set(0,0,0),e.target=h,e.node=u,e.distance=d,!0):!1}_toLocalRay(r,e){let t=this._scratchLocalRay;r.origin.applyAffineMatrix4(e,t.origin);let s=r.direction,o=e.elements,i=o[0]*s.x+o[4]*s.y+o[8]*s.z,n=o[1]*s.x+o[5]*s.y+o[9]*s.z,a=o[2]*s.x+o[6]*s.y+o[10]*s.z,l=Math.sqrt(i*i+n*n+a*a)||1,c=1/l;return t.direction.x=i*c,t.direction.y=n*c,t.direction.z=a*c,l}_resolvePickTarget(r,e=null){let t=e!==null&&this._clipVolumeCount>0,s=r.isInteractive()?r:null,o=r.parent;for(;o;){if(!o._interactiveChildren||o._eventMode==="none"||t&&o._hitVolumeInput!==null&&!this._clipContains(o,e))return null;s===null&&o.isInteractive()&&(s=o),o=o.parent}return s}_passesClipPrefilter(r,e,t){let s=r.parent;for(;s;){let o=s._hitVolumeInput!==null?s._hitVolumeResolved:null;if(o!==null){if(s._clipRayStamp!==t){s._clipRayStamp=t;let i=e.applyMatrix4(s._getInverseWorldTransform(),this._scratchClipRay);o instanceof fe?s._clipRayHit=i.intersectBoxT(o)!==-1:o instanceof Ee?s._clipRayHit=i.intersectSphereT(o)!==-1:o instanceof X?s._clipRayHit=i.intersectBoxT(o.bounds3D)!==-1:s._clipRayHit=!0}if(!s._clipRayHit)return!1}s=s.parent}return!0}_clipContains(r,e){let t=r._hitVolumeResolved;if(t===null)return!0;let s=e.applyAffineMatrix4(r._getInverseWorldTransform(),this._scratchClipPoint);return t instanceof fe||t instanceof Ee?t.containsPoint(s):t instanceof X?t.bounds3D.containsPoint(s):t.containsPoint===void 0||t.containsPoint(s)}_dispatch3DEvent(r,e){if((e.propagationStopped||e.propagationImmediatelyStopped)&&!zh.has(r)){this._stopViewPropagation(e);return}switch(r){case"pointerout":{let t=this._pointerRecords.get(e.pointerId),s=!1;if(this._stoppedMouseOutToken=je,t){t.lastEventTime=e.timeStamp;let o=t.overPath?No(t.overPath):null;if(t.overPath&&(this._releasePath(t.overPath),t.overPath=null),this._writeFields(e,o,null),o){let i=e.pointerType==="mouse"||e.pointerType==="pen";s=this._emit3DChain(e,"pointerout",o),i&&this._emit3DChain(e,"mouseout",o)&&(this._stoppedMouseOutToken=e.nativeEvent),this._emitEnterLeaveWalk(e,o,null,!1,i)}t.heldPressCount===0&&this._freePointerRecord(e.pointerId,t)}else this._writeFields(e,null,null);this._currentPick3D=null,s&&this._stopViewPropagation(e);return}case"pointerover":{let t=this._currentPick3D;if(this._stoppedMouseOverToken=je,!t){this._writeFields(e,null,null);return}let s=this._getPointerRecord(e.pointerId,e.timeStamp),o=e.pointerType==="mouse"||e.pointerType==="pen";this._writeFields(e,t,t);let i=this._emit3DChain(e,"pointerover",t);o&&this._emit3DChain(e,"mouseover",t)&&(this._stoppedMouseOverToken=e.nativeEvent),this._emitEnterLeaveWalk(e,t,null,!0,o),s.overPath&&this._releasePath(s.overPath),s.overPath=this._capturePath(t),i&&this._stopViewPropagation(e);return}case"pointerdown":{let t=this._currentPick3D,s=this._getPointerRecord(e.pointerId,e.timeStamp),o=e.button??0,i=s.pressPathByButton[o];i?this._releasePath(i):s.heldPressCount++,s.pressPathByButton[o]=t?this._capturePath(t):this._acquirePath(),s.clickToken=je,this._forwardToPick(e,r,t);return}case"pointermove":{let t=this._currentPick3D;this._movePickToken=e.nativeEvent,this._movePick3D=t;let s=this._pointerRecords.get(e.pointerId);if(!s&&t&&(s=this._getPointerRecord(e.pointerId,e.timeStamp)),s){s.lastEventTime=e.timeStamp;let o=s.overPath?No(s.overPath):null;if(o!==t){let i=e.pointerType==="mouse"||e.pointerType==="pen";o&&(this._writeFields(e,o,t),this._emit3DChain(e,"pointerout",o),i&&this._emit3DChain(e,"mouseout",o),this._isInChain(o,t)||this._emitEnterLeaveWalk(e,o,t,!1,i)),t&&(this._writeFields(e,t,t),this._emit3DChain(e,"pointerover",t),i&&this._emit3DChain(e,"mouseover",t),(!o||!this._isInChain(t,o))&&this._emitEnterLeaveWalk(e,t,o,!0,i)),s.overPath&&this._releasePath(s.overPath),s.overPath=t?this._capturePath(t):null}}this._forwardToPick(e,r,t);return}case"pointerup":{let t=this._currentPick3D,s=t?this._capturePath(t):null,o=!1;this._writeFields(e,t,t),t&&(o=this._emit3DChain(e,r,t,s)),this._reconcileRelease(e,s,!0),s&&this._releasePath(s),o&&this._stopViewPropagation(e);return}case"pointerupoutside":this._writeFields(e,null,null),this._reconcileRelease(e,null,!1);return;case"mouseupoutside":case"rightupoutside":case"touchendoutside":return;case"click":case"rightclick":case"tap":case"pointertap":{let t=this._pointerRecords.get(e.pointerId);if(t&&t.clickToken===e.nativeEvent){let s=t.clickTarget3D;if(this._writeFields(e,s,this._currentPick3D),!s)return;let o=e.detail;e.detail=t.clickDetail;let i;try{i=this._emit3DChain(e,r,s)}finally{e.detail=o}i&&this._stopViewPropagation(e);return}this._forwardToPick(e,r,this._currentPick3D);return}case"mousedown":case"rightdown":case"touchstart":case"mousemove":case"touchmove":case"mouseup":case"rightup":case"touchend":this._forwardToPick(e,r,this._currentPick3D);return;case"contextmenu":this._forwardToPick(e,r,this._currentPick3D);return}}_forwardToPick(r,e,t){this._writeFields(r,t,t),t&&this._emit3DChain(r,e,t)&&this._stopViewPropagation(r)}_reconcileRelease(r,e,t){let s=this._pointerRecords.get(r.pointerId);s&&(s.lastEventTime=r.timeStamp);let o=r.button??0,i=s?s.pressPathByButton[o]:null;if(!s||!i)return;let n=No(i);s.pressPathByButton[o]=null,s.heldPressCount--,this._releasePath(i);let a=n;n&&(e===null||!e.includes(n))&&(a=this._emitUpOutsideWalk(r,n,e)),t?(s.clickTarget3D=a,s.clickDetail=a?this._countClick(r.pointerId,o,a):0,s.clickToken=r.nativeEvent):s.heldPressCount===0&&this._freePointerRecord(r.pointerId,s)}_emitUpOutsideWalk(r,e,t){let s=r.pointerType,o=null,i="";s==="touch"?(o="touchendoutside",i="ontouchendoutside"):(s==="mouse"||s==="pen")&&(o=r.button===2?"rightupoutside":"mouseupoutside",i=r.button===2?"onrightupoutside":"onmouseupoutside");let n=Ct(r),a=r,l=a.type,c=r.target,d=r.currentTarget,h=n.target,u=n.currentTarget,p=r.path,f=r.eventPhase,m=r.propagationStopped,y=r.propagationImmediatelyStopped;r.propagationStopped=!1,r.propagationImmediatelyStopped=!1,r.eventPhase=Vo,r.target=e,n.target=e;let g=e;try{for(;g&&(t===null||!t.includes(g));)g.isInteractive()&&(r.currentTarget=g,n.currentTarget=g,a.type="pointerupoutside",St(g,"onpointerupoutside")?.call(g,r),et(g,"pointerupoutside",r),o&&(a.type=o,St(g,i)?.call(g,r),et(g,o,r))),g=g.parent}finally{a.type=l,r.target=c,r.currentTarget=d,n.target=h,n.currentTarget=u,r.path=p,r.eventPhase=f,r.propagationStopped=m,r.propagationImmediatelyStopped=y}return g}_isInChain(r,e){let t=e;for(;t;){if(t===r)return!0;t=t.parent}return!1}_countClick(r,e,t){let s=performance.now(),o=this._clickHistories.get(r);o||(this._sweepClickHistories(s),o=this._clickHistoryPool.pop()??{byButton:[],lastClickTime:0},this._clickHistories.set(r,o)),o.lastClickTime=s;let i=o.byButton[e];return i||(i=o.byButton[e]={clickCount:0,target:null,timeStamp:0}),i.target===t&&s-i.timeStamp<$l?i.clickCount++:i.clickCount=1,i.target=t,i.timeStamp=s,i.clickCount}_sweepClickHistories(r){for(let[e,t]of this._clickHistories)if(r-t.lastClickTime>=$l){let s=t.byButton;for(let o=0;o<s.length;o++){let i=s[o];i&&(i.clickCount=0,i.target=null,i.timeStamp=0)}this._clickHistoryPool.push(t),this._clickHistories.delete(e)}}_stopViewPropagation(r){r.propagationStopped=!0,r.propagationImmediatelyStopped=!0}_getPointerRecord(r,e){let t=this._pointerRecords.get(r);return t||(this._sweepStaleRecords(e),t=this._recordPool.pop()??{pressPathByButton:[],heldPressCount:0,overPath:null,lastEventTime:0,clickTarget3D:null,clickDetail:0,clickToken:je},this._pointerRecords.set(r,t)),t.lastEventTime=e,t}_sweepStaleRecords(r){for(let[e,t]of this._pointerRecords)r-t.lastEventTime>=Oh&&this._freePointerRecord(e,t)}_freePointerRecord(r,e){this._pointerRecords.delete(r);let t=e.pressPathByButton;for(let s=0;s<t.length;s++){let o=t[s];o&&(this._releasePath(o),t[s]=null)}e.heldPressCount=0,e.overPath&&(this._releasePath(e.overPath),e.overPath=null),e.clickTarget3D=null,e.clickDetail=0,e.clickToken=je,this._recordPool.push(e)}_acquirePath(){return this._pathPool.pop()??[]}_releasePath(r){r.length=0,this._pathPool.push(r)}_capturePath(r){let e=this._acquirePath(),t=r;for(;t;)e.push(t),t=t.parent;return e.reverse(),e}_writeFields(r,e,t){let s=Ct(r);t!==null&&Do(this._lastHit,s.hit),s.hasHit=t!==null,s.target=e,s.token=r.nativeEvent}_emit3DChain(r,e,t,s){let o=Ct(r),i=r,n=i.type,a=r.target,l=r.currentTarget,c=o.currentTarget,d=r.path,h=r.eventPhase,u=r.propagationStopped,p=r.propagationImmediatelyStopped;r.propagationStopped=!1,r.propagationImmediatelyStopped=!1,i.type=e,r.target=t;let{onKey:f,captureKey:m}=jl[e],y=s==null,g=s??this._capturePath(t);r.path=g;let _=!1;try{r.eventPhase=Uh;for(let w=0,b=g.length-1;w<b;w++){let v=g[w];if(v.isInteractive()&&(r.currentTarget=v,o.currentTarget=v,et(v,m,r),r.propagationStopped||r.propagationImmediatelyStopped)){_=!0;break}}if(!_&&t.isInteractive()&&(r.eventPhase=ql,r.currentTarget=t,o.currentTarget=t,St(t,f)?.call(t,r),et(t,m,r),et(t,e,r),(r.propagationStopped||r.propagationImmediatelyStopped)&&(_=!0)),!_){r.eventPhase=Vo;for(let w=g.length-2;w>=0;w--){let b=g[w];if(b.isInteractive()&&(r.currentTarget=b,o.currentTarget=b,St(b,f)?.call(b,r),et(b,e,r),r.propagationStopped||r.propagationImmediatelyStopped)){_=!0;break}}}}finally{y&&this._releasePath(g),i.type=n,r.target=a,r.currentTarget=l,o.currentTarget=c,r.path=d,r.eventPhase=h,r.propagationStopped=u,r.propagationImmediatelyStopped=p}return _}_emitEnterLeaveWalk(r,e,t,s,o){let i=s?"pointerenter":"pointerleave",n=s?"pointerentercapture":"pointerleavecapture",a=s?"onpointerenter":"onpointerleave",l=s?"mouseenter":"mouseleave",c=s?"mouseentercapture":"mouseleavecapture",d=s?"onmouseenter":"onmouseleave",h=Ct(r),u=r,p=u.type,f=r.target,m=r.currentTarget,y=r.path,g=r.eventPhase,_=r.propagationStopped,w=r.propagationImmediatelyStopped,b=h.target,v=h.currentTarget;r.propagationStopped=!1,r.propagationImmediatelyStopped=!1,r.eventPhase=ql;let x=e;try{for(;x&&(s?x!==t:!this._isInChain(x,t));)x.isInteractive()&&(h.target=x,h.currentTarget=x,r.target=x,r.currentTarget=x,u.type=i,St(x,a)?.call(x,r),et(x,n,r),et(x,i,r),o&&(u.type=l,St(x,d)?.call(x,r),et(x,c,r),et(x,l,r))),x=x.parent}finally{h.target=b,h.currentTarget=v,u.type=p,r.target=f,r.currentTarget=m,r.path=y,r.eventPhase=g,r.propagationStopped=_,r.propagationImmediatelyStopped=w}}_dispatchGlobalMove(r){if(!this.enableGlobalMoveEvents)return;let e=this._interactiveList;if(e.length===0)return;let t=this._movePickToken===r.nativeEvent?this._movePick3D:null;this._writeFields(r,t,t);let s=Ct(r),o=r.pointerType,i=null,n="";o==="touch"?(i="globaltouchmove",n="onglobaltouchmove"):(o==="mouse"||o==="pen")&&(i="globalmousemove",n="onglobalmousemove");let a=r,l=a.type,c=r.currentTarget,d=s.currentTarget,h=r.eventPhase,u=r.propagationStopped,p=r.propagationImmediatelyStopped;r.propagationStopped=!1,r.propagationImmediatelyStopped=!1,r.eventPhase=Vo;try{for(let f=0;f<e.length;f++){let m=e[f],y=m._events;y.globalpointermove===void 0&&!m.onglobalpointermove&&(i===null||y[i]===void 0&&!St(m,n))||m.isInteractive()&&m._worldVisible!==0&&this._resolvePickTarget(m)&&(r.currentTarget=m,s.currentTarget=m,a.type="globalpointermove",St(m,"onglobalpointermove")?.call(m,r),et(m,"globalpointermove",r),i&&(a.type=i,St(m,n)?.call(m,r),et(m,i,r)))}}finally{a.type=l,r.currentTarget=c,s.currentTarget=d,r.eventPhase=h,r.propagationStopped=u,r.propagationImmediatelyStopped=p}}};function dr(r){let e=!1,t=r.parent;for(;t;){let s=t._eventMode;if(s==="none"||!t._interactiveChildren)return 0;(s==="static"||s==="dynamic")&&(e=!0),t=t.parent}return e?2:1}function $o(r,e,t){let s=r.children;for(let o=0;o<s.length;o++){let i=s[o],n=i._eventMode;if(n==="none")continue;let a=n==="static"||n==="dynamic";(a||n==="auto"||t&&i._hasPickVolume())&&e._addInteractive(i),i._interactiveChildren&&$o(i,e,t||a)}}function qo(r,e){let t=r.children;for(let s=0;s<t.length;s++){let o=t[s];o._pickIndex!==-1&&e._removeInteractive(o),o._eventMode!=="none"&&o._interactiveChildren&&qo(o,e)}}function Yl(r,e){let t=r.children;for(let s=0;s<t.length;s++){let o=t[s],i=o._eventMode;i!=="none"&&(i==="static"||i==="dynamic"||(i!=="auto"&&o._hasPickVolume()&&e._addInteractive(o),o._interactiveChildren&&Yl(o,e)))}}function Xl(r,e){let t=r.children;for(let s=0;s<t.length;s++){let o=t[s],i=o._eventMode;i!=="none"&&(i==="static"||i==="dynamic"||(i!=="auto"&&o._pickIndex!==-1&&e._removeInteractive(o),o._interactiveChildren&&Xl(o,e)))}}var Zl={onclick:null,oncontextmenu:null,onmousedown:null,onmouseenter:null,onmouseleave:null,onmousemove:null,onglobalmousemove:null,onmouseout:null,onmouseover:null,onmouseup:null,onmouseupoutside:null,onpointercancel:null,onpointerdown:null,onpointerenter:null,onpointerleave:null,onpointermove:null,onglobalpointermove:null,onpointerout:null,onpointerover:null,onpointertap:null,onpointerup:null,onpointerupoutside:null,onrightclick:null,onrightdown:null,onrightup:null,onrightupoutside:null,ontap:null,ontouchcancel:null,ontouchend:null,ontouchendoutside:null,ontouchmove:null,onglobaltouchmove:null,ontouchstart:null,onwheel:null,_eventMode:void 0,get eventMode(){return this._eventMode??"passive"},set eventMode(r){let e=this._eventMode??"passive";if(this._eventMode=r,!this._view3d||r===e)return;let t=this._view3d.events,s=e==="dynamic",o=-1,i=!1;r!=="none"&&(this._isPickCandidate()||this._hasPickVolume())&&(o=dr(this),o!==0&&(i=this._isPickCandidate()||o===2));let n=this._pickIndex!==-1;i!==n?i?t._addInteractive(this):t._removeInteractive(this,s):n&&s!==(r==="dynamic")&&t._changeDynamicCount(r==="dynamic"?1:-1);let a=e==="static"||e==="dynamic",l=r==="static"||r==="dynamic",c=e==="none"||!this._interactiveChildren,d=r==="none"||!this._interactiveChildren;a===l&&c===d||c&&d||this.children.length===0||(o===-1&&(o=dr(this)),o!==0&&(d?qo(this,t):c?$o(this,t,l||o===2):o!==2&&(l?Yl(this,t):Xl(this,t))))},get interactive(){return this.isInteractive()},set interactive(r){this.eventMode=r?"static":"passive"},isInteractive(){return this._eventMode==="static"||this._eventMode==="dynamic"},_isPickCandidate(){return this._eventMode==="static"||this._eventMode==="dynamic"||this._eventMode==="auto"},_pickIndex:-1,_hasPickVolume(){return this._hitVolumeInput!==null||this._getDefaultHitVolume()!==null},_interactiveChildren:!0,get interactiveChildren(){return this._interactiveChildren},set interactiveChildren(r){let e=this._interactiveChildren;if(this._interactiveChildren=r,!this._view3d||r===e||this.children.length===0||this._eventMode==="none")return;let t=dr(this);if(t===0)return;let s=this._view3d.events;r?$o(this,s,this.isInteractive()||t===2):qo(this,s)},cursor:null,_hitVolumeInput:null,_hitVolumeResolved:null,_clipRayStamp:0,_clipRayHit:!1,get hitVolume(){return this._hitVolumeInput},set hitVolume(r){let e=this._hitVolumeInput!==null;this._hitVolumeInput=r,this._hitVolumeResolved=is(this,r),this._view3d&&(e!==(r!==null)&&(this._view3d.events._clipVolumeCount+=r!==null?1:-1),!(this._eventMode!==void 0&&this._eventMode!=="passive")&&(this._hasPickVolume()&&dr(this)===2?this._view3d.events._addInteractive(this):this._view3d.events._removeInteractive(this)))},_getDefaultHitVolume(){return null},_invWorldTransform:null,_invWorldTransformId:-1,_worldScaleSq:0,_worldScaleSqId:-1,_getInverseWorldTransform(){return this._invWorldTransform===null&&(this._invWorldTransform=new J,this._invWorldTransformId=-1),this._invWorldTransformId!==this._worldTransformId&&(this._invWorldTransform.getInverse(this.worldTransform),this._invWorldTransformId=this._worldTransformId),this._invWorldTransform},_getWorldScaleSq(){return this._worldScaleSqId!==this._worldTransformId&&(this._worldScaleSq=this.worldTransform.getMaxSingularValueSq(),this._worldScaleSqId=this._worldTransformId),this._worldScaleSq}};var Vh=new fe,Nh=new Ee;function Wo(r,e,t){let{center:s,radius:o}=Nh.setFromBox(e.getLocalBounds(Vh)),i=o>0?o:1,n=r._tanHalfFovY(),a=Math.atan(n),l=Math.atan(n*t),c=i/Math.sin(Math.min(l,a));r.near=c/100,r.far=c*100,r.position.set(s.x,s.y,s.z+c)}var Hh={linear:El,exponential:Fl,exp2:Rl},$h=-1,Bs=new WeakMap,Ql=new nr,ur=new lt,hr=new J,Tt=new J,gt=new R,qh=new Ve,Ko=class jo extends Gi{static defaultOptions={width:256,height:256,anchor:0,shadowQuality:"medium",shadowFilter:"pcf",toneMapping:"none",exposure:1,autoResize:!1};allowChildren=!1;renderPipeId="view3d";batched=!1;root;events;_camera;_anchor=new $r({_onUpdate:()=>this.onViewUpdate()});_width=0;_height=0;autoResize;_frameOnResize=!1;_userOnRender=null;_onRender=e=>{this.autoResize&&this._resize(e.screen.width,e.screen.height),this._userOnRender?.(e)};get onRender(){return this._userOnRender}set onRender(e){this._userOnRender=e??null}lights=[];shadowQuality;_shadowFilter="pcf";exposure=1;_background=null;_toneMapping="none";_toneMappingBit=ts.none;_fog=null;_fogBit=null;_environment=null;_envBit=Go;_meshPipe=new kn(this);_pipes=[this._meshPipe];_pipesByMode={};_pipeById=Object.create(null);_pipesInitialized=!1;passByBit=Object.create(null);_graph;_passesInitialized=!1;_graphGlobalData=null;_buildGraph;_composite;_compositeRequested=!1;_passes=[];_pipePasses;_graphPasses;_passesEnabledKey=0;_lightDataList=new Bl;_shadowDataList=new zl;_hasShadows=!1;_childrenToUpdate=Object.create(null);_updateTick=0;constructor(e={}){super({});let{root:t,camera:s,width:o,height:i,anchor:n,shadowQuality:a,shadowFilter:l,environment:c,background:d,toneMapping:h,exposure:u,fog:p,cull:f,composite:m,resolution:y,graph:g,passes:_,pipes:w,parent:b,autoResize:v,...x}={...jo.defaultOptions,...$(e)};this.events=new Kl(this),this.shadowQuality=a,this._shadowFilter=l,this.environment=c??null,this.background=d??null,this._toneMapping=h,this.exposure=u,this._composite=m??!1,this.resolution=y??"inherit",this._buildGraph=g,_&&(this._passes=_.slice()),w&&(this._pipes=[this._meshPipe,...w]);for(let C of Object.values(Oe))this._pipesByMode[C]=this._pipes.filter(S=>S.modes&C);this._pipePasses=[...new Set(this._pipes.flatMap(C=>C.passes??[]))],this._graphPasses=[...this._pipePasses,...this._passes];for(let C=0;C<this._pipes.length;C++){let S=this._pipes[C];S.id!==void 0&&(this._pipeById[S.id]=S)}p&&(this.fog=p),this.anchor=n,this._width=o,this._height=i,this.autoResize=v,this.root=t??new de,this._attach(this.root),this._meshPipe.sceneBatch.cull=f??"gpu",this.camera=s??new Zt,Object.assign(this,x),b?.addChild(this)}static from(e,t={}){let{scene:s,castShadow:o,receiveShadow:i,autoUpdate:n,autoPlay:a,materials:l,light:c,...d}=t,h=new ws({source:e,scene:s,castShadow:o,receiveShadow:i,autoUpdate:n,autoPlay:a,materials:l}),u=d.camera??h.cameras[0],p=new jo({...d,root:h,camera:u});return u||(p.autoResize?p._frameOnResize=!0:Wo(p.camera,h,p.width/p.height)),c!==!1&&!p.lights.length&&p.camera.addChild(new kr),p}get camera(){return this._camera}set camera(e){if(this._camera!==e&&(this._camera=e,e._view3d!==this)){if(e.parent!==null)throw new Error("Camera3D is parented under a Container3D that isn't in this View3D's scene graph. Add the camera (or its ancestor) to view3d.root first.");this.root.addChild(e)}}get anchor(){return this._anchor}set anchor(e){typeof e=="number"?this._anchor.set(e):this._anchor.copyFrom(e)}get width(){return this._width}set width(e){this.setSize(e,this._height)}get height(){return this._height}set height(e){this.setSize(this._width,e)}setSize(e,t){this.autoResize=!1,typeof e=="object"&&(t=e.height??e.width,e=e.width),this._resize(e,t??e)}_resize(e,t){e===this._width&&t===this._height||(this._width=e,this._height=t,this.onViewUpdate(),this._frameOnResize&&(this._frameOnResize=!1,Wo(this._camera,this.root,e/t)))}getSize(e){return e||={},e.width=this._width,e.height=this._height,e}worldToScreen(e,t,s=!1){let o=this._camera;if(o.getGlobalTransform(Tt,s),Tt.getInverse(Tt),gt.copyFrom(e).applyAffineMatrix4(Tt),o.mode==="perspective"&&gt.z>=0)return null;let i=this._width,n=this._height,{x:a,y:l,width:c,height:d}=o.viewport,h=c*i,u=d*n;return!(h>0)||!(u>0)?(Se("View3D.worldToScreen:degenerate","View3D.worldToScreen: view size or camera viewport has zero area."),null):(o.computeProjection(h/u,hr),gt.applyMatrix4(hr),ur.x=(a-this._anchor.x)*i+(gt.x*.5+.5)*h,ur.y=(l-this._anchor.y)*n+(.5-gt.y*.5)*u,this.getGlobalTransform(Ql,s).apply(ur,t))}screenToRay(e,t=new Ve,s=!1){let o=this._camera,i=this._width,n=this._height,{x:a,y:l,width:c,height:d}=o.viewport,h=c*i,u=d*n;if(!(h>0)||!(u>0))return Se("View3D.screenToRay:degenerate","View3D.screenToRay: view size or camera viewport has zero area."),t.origin.set(0),t.direction.set(0),t;this.getGlobalTransform(Ql,s).applyInverse(e,ur);let p=(ur.x-(a-this._anchor.x)*i)/h*2-1,f=1-(ur.y-(l-this._anchor.y)*n)/u*2;return o.computeProjection(h/u,hr),hr.getInverse(hr),gt.set(p,f,$h).applyMatrix4(hr),o.getGlobalTransform(Tt,s),o.mode==="perspective"?(Tt.extractPosition(t.origin),gt.applyAffineMatrix4(Tt),t.direction.copyFrom(gt).subtract(t.origin).normalize()):(gt.z=0,gt.applyAffineMatrix4(Tt,t.origin),t.direction.set(0,0,-1).transformDirection(Tt)),t}screenToWorld(e,t,s,o=!1){let i=this.screenToRay(e,qh,o);return typeof t=="number"?i.at(t,s):i.intersectPlane(t,s)}get toneMapping(){return this._toneMapping}set toneMapping(e){if(this._toneMapping!==e){if(this._toneMapping=e,this._passesInitialized&&this._graph.sceneIsLinear){this._teardownGraph();return}this._toneMappingBit=ts[e],this._notifyShaderSettingsChanged()}}get cull(){return this._meshPipe.sceneBatch.cull}set cull(e){this._meshPipe.sceneBatch.cull=e}resolution;get shadowFilter(){return this._shadowFilter}set shadowFilter(e){this._shadowFilter!==e&&(this._shadowFilter=e,this._notifyShaderSettingsChanged())}get fog(){return this._fog}set fog(e){if(this._fog===e)return;this._fog=e;let t=e?Hh[e.type??"linear"]:null;t!==this._fogBit&&(this._fogBit=t,this._notifyShaderSettingsChanged())}get passes(){return this._passes}set passes(e){this._passes=e?e.slice():[],this._graphPasses=[...this._pipePasses,...this._passes],this._passesInitialized&&this._teardownGraph()}_computePassesKey(){let e=0;for(let t=0;t<this._graphPasses.length;t++)this._graphPasses[t].enabled&&(e|=1<<(t&31));return e}_teardownGraph(){this._graph.unload();for(let e=0;e<this.lights.length;e++)this.lights[e].refreshShadows();this._graph.destroy(),this._passesInitialized=!1,this._graphGlobalData=null,this._notifyShaderSettingsChanged()}get environment(){return this._environment}set environment(e){if(this._environment===e)return;this._environment=e;let t=e===null?Go:e instanceof ot?Il:Al;t!==this._envBit&&(this._envBit=t,this._notifyShaderSettingsChanged())}get background(){return this._background}set background(e){this._background=e===null||e instanceof ot||typeof e=="object"&&"skyColor"in e?e:be.shared.setValue(e).toNumber()}_syncShadowSampling(){if(this._hasShadows)return;let e=this.lights,t=0;for(let s=0;s<e.length;s++){let o=e[s];if(!(!o._worldVisible||o.type==="ambient")){if(t>=32)return;if(t++,!!o.canCastShadow){this._hasShadows=!0,this._notifyShaderSettingsChanged();return}}}}_notifyShaderSettingsChanged(){for(let e=0;e<this._pipes.length;e++)this._pipes[e].onShaderSettingsChanged?.()}_attachToPipe(e){let t=e.renderPipeId;if(t===null)return;let s=this._pipeById[t];if(!s){Se(`View3D.renderPipeId:${t}`,`View3D: no pipe of this view has the id '${t}', so a node with that renderPipeId draws nothing.`);return}s.attach?.(e)}_detachFromPipe(e){let t=e.renderPipeId;t!==null&&this._pipeById[t]?.detach?.(e)}updateBounds(){let e=this._bounds,t=this._width,s=this._height,{x:o,y:i}=this._anchor;e.minX=-o*t,e.maxX=e.minX+t,e.minY=-i*s,e.maxY=e.minY+s}_attach(e,t=dr(e)){e._updateTick=-1,e._view3d=this,e===this.root?e._relativeSceneDepth=0:e._relativeSceneDepth=e.parent._relativeSceneDepth+1,e.didChange=!0,this._onChildUpdate(e);let s=e._eventMode,o=s==="none"||!e._interactiveChildren||t===0?0:s==="static"||s==="dynamic"?2:t,i=e.children;for(let n=0;n<i.length;n++)this._attach(i[n],o);this._attachToPipe(e),e instanceof Je&&this.lights.push(e),t!==0&&(e._isPickCandidate()||t===2&&s!=="none"&&e._hasPickVolume())&&this.events._addInteractive(e),e._hitVolumeInput!==null&&this.events._clipVolumeCount++}_detach(e){let t=e.children;for(let s=0;s<t.length;s++)this._detach(t[s]);if(this._detachFromPipe(e),e instanceof Je){let s=this.lights.indexOf(e);s>-1&&this.lights.splice(s,1),this.passByBit[Y.SHADOW]?.releaseShadow(e)}e._pickIndex!==-1?this.events._removeInteractive(e):this.events._clearPickState(e),e._hitVolumeInput!==null&&this.events._clipVolumeCount--,e._view3d=null}_onChildUpdate(e){let t=this._childrenToUpdate[e._relativeSceneDepth];t||(t=this._childrenToUpdate[e._relativeSceneDepth]={index:0,list:[]}),t.list[t.index++]=e}_invalidateDrawCaches(){for(let e=0;e<this._pipes.length;e++)this._pipes[e].invalidateDrawCaches?.()}_invalidateBundleCaches(){for(let e=0;e<this._pipes.length;e++)this._pipes[e].invalidateBundleCaches?.()}_releasePooledTextures(){this._passesInitialized&&(this._graph._releaseTransients(),this._invalidateBundleCaches())}addChild(...e){throw new Error("View3D.addChild() is not available. Use view.root.addChild() instead.")}removeChild(...e){throw new Error("View3D.removeChild() is not available. Use view.root.removeChild() instead.")}removeChildren(e,t){throw new Error("View3D.removeChildren() is not available. Use view.root.removeChildren() instead.")}removeChildAt(e){throw new Error("View3D.removeChildAt() is not available. Use view.root.removeChildAt() instead.")}getChildAt(e){throw new Error("View3D.getChildAt() is not available. Use view.root.getChildAt() instead.")}setChildIndex(e,t){throw new Error("View3D.setChildIndex() is not available. Use view.root.setChildIndex() instead.")}getChildIndex(e){throw new Error("View3D.getChildIndex() is not available. Use view.root.getChildIndex() instead.")}addChildAt(e,t){throw new Error("View3D.addChildAt() is not available. Use view.root.addChildAt() instead.")}swapChildren(e,t){throw new Error("View3D.swapChildren() is not available. Use view.root.swapChildren() instead.")}reparentChild(...e){throw new Error("View3D.reparentChild() is not available. Use view.root.reparentChild() instead.")}reparentChildAt(e,t){throw new Error("View3D.reparentChildAt() is not available. Use view.root.reparentChildAt() instead.")}_ensureInitialized(e,t,s){let o=this.resolution==="inherit"?s:this.resolution,i=this._composite||o!==s;if(this._passesInitialized){let n=this._graphPasses.length>0&&this._passesEnabledKey!==this._computePassesKey(),a=i!==this._compositeRequested&&!(i&&this._graph.sceneColor!==this._graph.defaultColor);(n||a)&&this._teardownGraph()}if(this._passesInitialized){if(this._graphGlobalData!==t)throw new Error("View3D: a view renders with one renderer; its render graph was built for another")}else{this._graphGlobalData=t;let n={composite:i,passes:this._graphPasses,toneMapping:this._toneMapping,globalTextureBindings:t.globalTextureBindings};this._graph=this._buildGraph?this._buildGraph(e,n):Oo(e,n).graph,this._graph.compile(),this._toneMappingBit=this._graph.sceneIsLinear?null:ts[this._toneMapping],this._passesEnabledKey=this._computePassesKey(),this._compositeRequested=i;for(let a in this.passByBit)delete this.passByBit[a];for(let a of this._graph.passes){let l=a;if(l.bit===Y.NONE)continue;let c=this.passByBit[l.bit];if(l.camera){if(c)continue}else if(c&&!c.camera)throw new Error(`Render pass "${l.name}" is used twice in this view; give the second one a camera.`);this.passByBit[l.bit]=l}for(let a of this._graph.passes){let l=a;if(!(l.bit===Y.NONE||!l.descriptor)&&this.passByBit[l.bit]!==l)throw new Error(`Render pass "${l.name}" has a descriptor, but another pass owns that name. Put the descriptor there, or give this pass its own name.`)}this._passesInitialized=!0}if(!this._pipesInitialized){let n=this._pipes;for(let a=0;a<n.length;a++){let l=n[a];if(!l.init)continue;let c=Bs.get(l);if(c&&c!==this&&!c.destroyed)throw new Error("View3D: a pipe draws in one view, and another view already draws this one. Give each view its own pipe.");Bs.set(l,this),l.init(e,this)}this._pipesInitialized=!0}this._graph.resolution=this._graph.sceneColor===this._graph.defaultColor?s:o}unload(){if(!this.destroyed){this._passesInitialized&&this._teardownGraph();for(let e=0;e<this._pipes.length;e++)this._pipes[e].unload?.();this._pipesInitialized=!1,super.unload()}}destroy(e){if(!this.destroyed){this.unload(),dt(e,"children")?this.root.destroy(e):(this.root._view3d===this&&this._detachFromPipe(this.root),this.root.removeChildren(0,this.root.children.length),this.root._view3d=null);for(let t=0;t<this._pipes.length;t++)Bs.get(this._pipes[t])===this&&Bs.delete(this._pipes[t]);this._childrenToUpdate=null,this.events.destroy(),this.passByBit=null,super.destroy(e),this._meshPipe.destroy(),this.lights=null}}};var Jl=["right","left","top","bottom","front","back"],ec={extension:{type:rt.LoadParser,name:"loadCubemap"},name:"loadCubemap",id:"cubemap",test(r){return Rt(r,".cubemap")},async load(r,e,t){let s=await(await st.get().fetch(r)).json(),o=r.substring(0,r.lastIndexOf("/")+1),i=await Promise.all(Jl.map(async l=>{let c=o+s[l];return[l,await t.load({src:c,parser:"texture"})]})),n=Object.fromEntries(i),a=Yr.basename(r,".cubemap");return ot.from({faces:n,label:a})},async unload(r,e,t){let s=r.source.faces,o=Jl.map(i=>s[i]._sourceOrigin);r.destroy(!0),await t.unload(o)}};var Is={POSITION:"positions",NORMAL:"normals",TEXCOORD_0:"uvs",TEXCOORD_1:"uvs1",JOINTS_0:"joints",WEIGHTS_0:"weights",TANGENT:"tangents",COLOR_0:"colors",COLOR_1:"colors1"};function As(r,e){if(e!==3)return r;let t=r.constructor,s=r.length/3,o=new t(s*4),i=r instanceof Float32Array?1:r instanceof Uint8Array?255:65535;for(let n=0;n<s;n++){let a=n*3,l=n*4;o[l]=r[a],o[l+1]=r[a+1],o[l+2]=r[a+2],o[l+3]=i}return o}var Wh="(function(){let e,t;async function n(e,t){let n=new URL(e,self.location.origin).href,r=new URL(t,self.location.origin).href;importScripts(n);let i=await fetch(r).then(e=>{if(!e.ok)throw Error(`Failed to fetch Draco WASM: ${e.status} ${e.statusText}`);return e.arrayBuffer()});return await self.DracoDecoderModule({wasmBinary:i})}let r={5120:{ctor:Int8Array,bytes:1,dtKey:`DT_INT8`},5121:{ctor:Uint8Array,bytes:1,dtKey:`DT_UINT8`},5122:{ctor:Int16Array,bytes:2,dtKey:`DT_INT16`},5123:{ctor:Uint16Array,bytes:2,dtKey:`DT_UINT16`},5125:{ctor:Uint32Array,bytes:4,dtKey:`DT_UINT32`},5126:{ctor:Float32Array,bytes:4,dtKey:`DT_FLOAT32`}};async function i(n,i){if(!e)throw Error(`Draco decoder not initialized`);let a=await e;t||=new a.Decoder;let o=t,s=new a.DecoderBuffer,c=new a.Mesh,l=0;try{s.Init(new Int8Array(n),n.byteLength);let e=o.DecodeBufferToMesh(s,c);if(!e.ok())throw Error(`Draco decode failed: ${e.error_msg()}`);let t=c.num_faces()*3,u=c.num_points(),d=u<=65535,f=d?2:4;l=a._malloc(t*f),d?o.GetTrianglesUInt16Array(c,t*2,l):o.GetTrianglesUInt32Array(c,t*4,l);let p=new(d?Uint16Array:Uint32Array)(a.HEAPU8.buffer,l,t).slice();a._free(l),l=0;let m={},h=[p.buffer],g=Object.keys(i);for(let e=0;e<g.length;e++){let t=g[e],{dracoId:n,componentType:s}=i[t],d=r[s];if(!d)throw Error(`Unsupported Draco componentType: ${s}`);let f=o.GetAttributeByUniqueId(c,n);if(!f)throw Error(`Draco attribute not found for uniqueId ${n}`);let p=u*f.num_components(),_=p*d.bytes;l=a._malloc(_),o.GetAttributeDataArrayForAllPoints(c,f,a[d.dtKey],_,l);let v=new d.ctor(a.HEAPU8.buffer,l,p).slice();a._free(l),l=0,m[t]=v,h.push(v.buffer)}return{indices:p,attributes:m,transferables:h}}finally{l&&a._free(l),a.destroy(c),a.destroy(s)}}self.onmessage=async function(t){let r=t.data;if(r.type===`init`)e=n(r.jsUrl,r.wasmUrl);else if(r.type===`decode`)try{let{indices:e,attributes:t,transferables:n}=await i(r.bufferViewBytes,r.attributeIds);self.postMessage({id:r.id,success:!0,indices:e,attributes:t},n)}catch(e){let t=e instanceof Error?e.message:String(e);self.postMessage({id:r.id,success:!1,error:t})}}})();",jh;function tc(){return jh??=URL.createObjectURL(new Blob([Wh],{type:"text/javascript;charset=utf-8"}))}var Pt,Kh=0,Rs={},pr={};function rc(r){for(let e in pr)pr[e](new Error(`Draco worker: ${r}`)),delete Rs[e],delete pr[e];Pt?.terminate(),Pt=void 0}function Yh(){return Pt||(Pt=new Worker(tc()),Pt.onmessage=r=>{let{id:e,success:t,indices:s,attributes:o,error:i}=r.data;t&&s&&o?Rs[e]?.({indices:s,attributes:o}):pr[e]?.(new Error(i??"Draco decode failed")),delete Rs[e],delete pr[e]},Pt.onerror=r=>rc(r.message||"uncaught error"),Pt.onmessageerror=()=>rc("message deserialization failed"),Pt.postMessage({type:"init",jsUrl:Sr.jsUrl,wasmUrl:Sr.wasmUrl})),Pt}function sc(r,e){let t=Yh(),s=Kh++;return new Promise((o,i)=>{Rs[s]=o,pr[s]=i,t.postMessage({type:"decode",id:s,bufferViewBytes:r,attributeIds:e},[r])})}async function oc(r,e,t,s){let o=r.bufferViews[s.bufferView],i=e[o.buffer],n=o.byteOffset??0,a=i.slice(n,n+o.byteLength),l={},c=Object.keys(s.attributes);for(let u=0;u<c.length;u++){let p=c[u],f=t.attributes[p];if(f===void 0)continue;let m=r.accessors[f];l[p]={dracoId:s.attributes[p],componentType:m.componentType}}let d=await sc(a,l),h={indices:d.indices};for(let u=0;u<c.length;u++){let p=c[u];if(!d.attributes[p])continue;let f=Is[p];if(f){let m=d.attributes[p];h[f]=f==="colors"||f==="colors1"?As(m,r.accessors[t.attributes[p]].type==="VEC3"?3:4):m}else Se(`pixijs-3d-custom-attribute-${p}`,`[@pixi/3d] custom attribute ${p} skipped`)}return h}var Yo;function Xh(){return Yo||(Yo=(async()=>{let{MeshoptDecoder:r}=await import("./HL7FVZUA.js");await r.ready;let e=Math.max(1,Math.min((navigator.hardwareConcurrency??4)-1,4));return r.useWorkers(e),r})()),Yo}async function ic(r,e){let t=r.bufferViews;if(!t)return;let s=await Xh();await Promise.all(t.map(async o=>{let i=o.extensions?.EXT_meshopt_compression??o.extensions?.KHR_meshopt_compression;if(!i)return;let n=e[i.buffer],a=new Uint8Array(n,i.byteOffset??0,i.byteLength),l=await s.decodeGltfBufferAsync(i.count,i.byteStride,a,i.mode,i.filter??"NONE"),c=e.length;e.push(l.buffer),o.buffer=c,o.byteOffset=0,o.byteLength=i.count*i.byteStride,delete o.extensions?.EXT_meshopt_compression,delete o.extensions?.KHR_meshopt_compression}))}async function Fs(r,e){if(!(r.extensionsUsed?.includes("EXT_meshopt_compression")||r.extensionsUsed?.includes("KHR_meshopt_compression")))return;await ic(r,e);let t=r.bufferViews;if(!t){e.length=0;return}let s=new Map,o=[];for(let i=0;i<t.length;i++){let n=t[i].buffer;s.has(n)||(s.set(n,o.length),o.push(e[n]))}for(let i=0;i<t.length;i++)t[i].buffer=s.get(t[i].buffer);e.length=0;for(let i=0;i<o.length;i++)e.push(o[i])}var Zh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},Qh={5126:{raw:"float32",normalized:"float32"},5120:{raw:"sint8",normalized:"snorm8"},5121:{raw:"uint8",normalized:"unorm8"},5122:{raw:"sint16",normalized:"snorm16"},5123:{raw:"uint16",normalized:"unorm16"}},Es={5120:1/127,5121:1/255,5122:1/32767,5123:1/65535};function nc(r){let e=Zh[r.type];if(!e||e===1)throw new Error(`[accessorToVertexFormat] Unsupported accessor type: ${r.type}`);let t=Qh[r.componentType];if(!t)throw new Error(`[accessorToVertexFormat] Unsupported componentType: ${r.componentType}`);let s=r.componentType===5126,o=e===3?s?"x3":"x4":`x${e}`;return`${r.normalized?t.normalized:t.raw}${o}`}var Xo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Jh={5120:1,5121:1,5122:2,5123:2,5125:4,5126:4},ac={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16};function Gt(r,e,t,s=!1){let o=r.accessors[t];if(o.sparse)return ep(r,e,t);let i=r.bufferViews[o.bufferView],n=e[i.buffer],a=o.componentType,l=Xo[a],c=ac[o.type],d=(i.byteOffset??0)+(o.byteOffset??0),h=Jh[a],u=c*h,p=i.byteStride??u,f=o.count;if(p===u){let b=new l(n,d,f*c);return s?b.slice():b}let m=new l(n),y=d/h,g=p/h,_=new l(f*c),w=0;for(let b=0;b<f;b++){let v=y+b*g;for(let x=0;x<c;x++)_[w++]=m[v+x]}return _}function ep(r,e,t){let s=r.accessors[t],o=s.sparse,i=s.componentType,n=Xo[i],a=ac[s.type],l=s.count*a,c=new n(l);if(s.bufferView!==void 0){let f=r.bufferViews[s.bufferView],m=(f.byteOffset??0)+(s.byteOffset??0);c.set(new n(e[f.buffer],m,l))}let d=r.bufferViews[o.indices.bufferView],h=new Xo[o.indices.componentType](e[d.buffer],(d.byteOffset??0)+(o.indices.byteOffset??0),o.count),u=r.bufferViews[o.values.bufferView],p=new n(e[u.buffer],(u.byteOffset??0)+(o.values.byteOffset??0),o.count*a);if(a===3)for(let f=0;f<o.count;f++){let m=h[f]*3,y=f*3;c[m]=p[y],c[m+1]=p[y+1],c[m+2]=p[y+2]}else for(let f=0;f<o.count;f++){let m=h[f]*a,y=f*a;for(let g=0;g<a;g++)c[m+g]=p[y+g]}return c}function Ir(r,e,t){let s=Gt(r,e,t);if(s instanceof Float32Array)return s;let o=r.accessors[t],i=s,n=new Float32Array(i.length);if(o.normalized===!0){let a=Es[o.componentType]??1;if(o.componentType===5120||o.componentType===5122)for(let l=0;l<i.length;l++){let c=i[l]*a;n[l]=c<-1?-1:c}else for(let l=0;l<i.length;l++)n[l]=i[l]*a}else n.set(i);return n}var tp={translation:Cr,rotation:go,scale:Cr},rp={translation:"position",rotation:"quaternion",scale:"scale",weights:"weights"};function lc(r,e,t){r.animations&&r.animations.forEach((s,o)=>{let i=[];s.channels.forEach(a=>{let l=s.samplers[a.sampler],c=sp(a.target,l,r,e);c&&i.push(c)});let n=s.name||`anim_${o}`;t.animations[n]=new co({label:n,tracks:i})})}function sp(r,e,t,s){let o=Ir(t,s,e.input),i=Ir(t,s,e.output),n=`${r.node.toString()}.${rp[r.path]??r.path}`,a=e.interpolation??"LINEAR";if(r.path==="weights"){let l=o.length>0?i.length/o.length:1,c=a==="CUBICSPLINE"?l/3:l;return new Lt({label:n,times:o,values:i,interpolation:a,valueSize:c})}return new(tp[r.path]??Cr)({label:n,times:o,values:i,interpolation:a})}function cc(r,e){if(!r.cameras){e.cameras=[];return}e.cameras=r.cameras.map(t=>{if(t.type==="perspective"){let o=t.perspective;return{fov:o.yfov*Hr,near:o.znear,far:o.zfar,mode:0}}let s=t.orthographic;return{orthographicSize:s.xmag,near:s.znear,far:s.zfar,mode:1}})}function op(r){let e=r.pbrMetallicRoughness,t=r.extensions,s=[e?.baseColorTexture,e?.metallicRoughnessTexture,r.normalTexture,r.occlusionTexture,r.emissiveTexture,t?.KHR_materials_transmission?.transmissionTexture,t?.KHR_materials_volume?.thicknessTexture,t?.KHR_materials_clearcoat?.clearcoatTexture,t?.KHR_materials_clearcoat?.clearcoatRoughnessTexture,t?.KHR_materials_clearcoat?.clearcoatNormalTexture,t?.KHR_materials_sheen?.sheenColorTexture,t?.KHR_materials_sheen?.sheenRoughnessTexture,t?.KHR_materials_specular?.specularTexture,t?.KHR_materials_specular?.specularColorTexture,t?.KHR_materials_iridescence?.iridescenceTexture,t?.KHR_materials_iridescence?.iridescenceThicknessTexture,t?.KHR_materials_anisotropy?.anisotropyTexture];for(let o of s){let i=o?.extensions?.KHR_texture_transform;if(i&&(o.texCoord??0)===0)return i}}function ip(r,e,t){let s=e.texCoord??0;s>1&&Se(`pixijs-3d-texcoord:${r}:${s}`,`[@pixi/3d] The ${r} texture on material "${t}" uses texCoord=${s}; materials sample UV sets 0 and 1 only, so it samples UV0 (may apply to other materials in this asset).`);let o=e.extensions?.KHR_texture_transform;s===1&&(o?.offset||o?.rotation||o?.scale)&&Se(`pixijs-3d-uv1-transform:${r}`,`[@pixi/3d] KHR_texture_transform on the ${r} texture (material "${t}") is ignored, as that texture samples UV1 and a material's uvTransform moves UV0 only. If gltfpack packed the file, pack the original again with -vtf, which keeps texture coordinates as floats.`);let i=o?.texCoord;i!==void 0&&i!==s&&Se(`pixijs-3d-transform-texcoord:${r}:${i}`,`[@pixi/3d] KHR_texture_transform on the ${r} texture (material "${t}") overrides texCoord (binding=${s}, transform=${i}); per-binding texCoord overrides are not supported and the binding's texCoord will be used instead.`)}function Zo(r,e,t,s){let o=e?.texCoord??0,i=t?.texCoord??0;!e||!t||o===i||Se(`pixijs-3d-packed-uv-set:${r}`,`[@pixi/3d] The two ${r} textures on material "${s}" sample different UV sets (texCoord ${o} and ${i}); they share one slot, so both sample texCoord ${o} (may apply to other materials in this asset).`)}function ke(r,e,t,s){ip(t,e,s);let o=r.textures[e.index];return e.texCoord===1?{texture:o,uvSet:1}:o}function dc(r){let[e,t]=r.offset??[0,0],[s,o]=r.scale??[1,1],i=r.rotation??0,n=Math.cos(i),a=Math.sin(i);return new nr(s*n,s*a,-o*a,o*n,e,t)}function uc(r){return r.alphaMode==="BLEND"?"blend":r.alphaMode==="MASK"?"mask":"opaque"}function Ut(r){return[vt(r[0]),vt(r[1]),vt(r[2])]}function np(r,e){let t={alphaMode:uc(r),alphaCutoff:r.alphaCutoff,doubleSided:r.doubleSided??!1,vertexColors:!0},s=r.pbrMetallicRoughness;s?.baseColorFactor!==void 0&&(t.baseColor=Ut(s.baseColorFactor),t.alpha=s.baseColorFactor[3]),s?.baseColorTexture!==void 0&&(t.baseColorTexture=ke(e,s.baseColorTexture,"baseColor",r.name??"<unnamed>"));let o=s?.baseColorTexture?.extensions?.KHR_texture_transform;return o&&(s?.baseColorTexture?.texCoord??0)===0&&(t.uvTransform=dc(o)),new Yt(t)}function ap(r,e){let t=r.name??"<unnamed>",s={alphaMode:uc(r),alphaCutoff:r.alphaCutoff,doubleSided:r.doubleSided??!1,metallic:1,roughness:1,vertexColors:!0};if(r.normalTexture!==void 0&&(s.normalTexture=ke(e,r.normalTexture,"normal",t),r.normalTexture.scale!==void 0&&(s.normalScale=r.normalTexture.scale)),r.emissiveFactor||r.emissiveTexture){let u={color:Ut(r.emissiveFactor??[0,0,0]),strength:r.extensions?.KHR_materials_emissive_strength?.emissiveStrength??1};r.emissiveTexture&&(u.texture=ke(e,r.emissiveTexture,"emissive",t)),s.emissive=u}if(r.occlusionTexture&&(s.occlusionTexture=ke(e,r.occlusionTexture,"occlusion",t),r.occlusionTexture.strength!==void 0&&(s.occlusionStrength=r.occlusionTexture.strength)),r.pbrMetallicRoughness){let u=r.pbrMetallicRoughness;u.baseColorFactor!==void 0&&(s.baseColor=Ut(u.baseColorFactor),s.alpha=u.baseColorFactor[3]),u.metallicFactor!==void 0&&(s.metallic=u.metallicFactor),u.roughnessFactor!==void 0&&(s.roughness=u.roughnessFactor),u.baseColorTexture!==void 0&&(s.baseColorTexture=ke(e,u.baseColorTexture,"baseColor",t)),u.metallicRoughnessTexture!==void 0&&(s.metallicRoughnessTexture=ke(e,u.metallicRoughnessTexture,"metallicRoughness",t))}let o=op(r);o&&(s.uvTransform=dc(o));let i=r.extensions?.KHR_materials_transmission;if(i){let u={factor:i.transmissionFactor??0};i.transmissionTexture&&(u.texture=ke(e,i.transmissionTexture,"transmission",t));let p=r.extensions?.KHR_materials_volume;p&&(u.thickness=p.thicknessFactor??0,u.attenuationDistance=p.attenuationDistance??1/0,u.attenuationColor=Ut(p.attenuationColor??[1,1,1]),p.thicknessTexture&&(u.thicknessTexture=ke(e,p.thicknessTexture,"thickness",t))),s.transmission=u,((u.factor??0)>0||u.texture!==void 0)&&s.alphaMode!=="opaque"&&(ae(`[@pixi/3d] Material "${t}" combines KHR_materials_transmission with alphaMode="${r.alphaMode??"OPAQUE"}"; the glTF spec leaves this undefined. Coercing alphaMode to OPAQUE so the transmission pass handles transparency.`),s.alphaMode="opaque")}let n=r.extensions?.KHR_materials_ior;n&&(s.ior=n.ior??1.5);let a=r.extensions?.KHR_materials_iridescence;if(a){let u={factor:a.iridescenceFactor??0,ior:a.iridescenceIor??1.3,thicknessMinimum:a.iridescenceThicknessMinimum??100,thicknessMaximum:a.iridescenceThicknessMaximum??400},p=a.iridescenceTexture?.index,f=a.iridescenceThicknessTexture?.index;Zo("iridescence",a.iridescenceTexture,a.iridescenceThicknessTexture,t),a.iridescenceTexture&&(u.texture=ke(e,a.iridescenceTexture,"iridescence",t)),a.iridescenceThicknessTexture&&(u.thicknessTexture=ke(e,a.iridescenceThicknessTexture,"iridescence",t)),s.iridescence=u,p!==void 0&&f!==void 0&&p!==f&&ae(`[@pixi/3d] KHR_materials_iridescence on material "${t}" references two different textures for iridescenceTexture (R=factor) and iridescenceThicknessTexture (G=thickness); PixiJS 3D packs both into one slot (R+G). The factor texture will be used and iridescence thickness will be sampled from its G channel. Repack into a single image with factor in R and thickness in G for the intended look.`)}let l=r.extensions?.KHR_materials_clearcoat;if(l){let u={factor:l.clearcoatFactor??0,roughness:l.clearcoatRoughnessFactor??0};l.clearcoatTexture&&(u.texture=ke(e,l.clearcoatTexture,"clearcoat",t)),l.clearcoatRoughnessTexture&&(u.roughnessTexture=ke(e,l.clearcoatRoughnessTexture,"clearcoatRoughness",t)),l.clearcoatNormalTexture&&(u.normalTexture=ke(e,l.clearcoatNormalTexture,"clearcoatNormal",t),l.clearcoatNormalTexture.scale!==void 0&&(u.normalScale=l.clearcoatNormalTexture.scale)),s.clearcoat=u}let c=r.extensions?.KHR_materials_sheen;if(c){let u={color:Ut(c.sheenColorFactor??[0,0,0]),roughness:c.sheenRoughnessFactor??0},p=c.sheenColorTexture?.index,f=c.sheenRoughnessTexture?.index;Zo("sheen",c.sheenColorTexture,c.sheenRoughnessTexture,t),c.sheenColorTexture&&(u.texture=ke(e,c.sheenColorTexture,"sheen",t)),c.sheenRoughnessTexture&&(u.roughnessTexture=ke(e,c.sheenRoughnessTexture,"sheen",t)),s.sheen=u,p!==void 0&&f!==void 0&&p!==f&&ae(`[@pixi/3d] KHR_materials_sheen on material "${t}" references two different textures for sheenColor and sheenRoughness; PixiJS 3D packs both into one slot (RGB+A). The colour texture will be used and sheen roughness will be sampled from its alpha channel (usually 1.0 on an sRGB colour texture, effectively giving factor-only roughness). Repack into a single RGBA image with roughness in alpha for the intended look.`)}let d=r.extensions?.KHR_materials_specular;if(d){let u={factor:d.specularFactor??1,color:Ut(d.specularColorFactor??[1,1,1])},p=d.specularColorTexture?.index,f=d.specularTexture?.index;Zo("specular",d.specularColorTexture,d.specularTexture,t),d.specularColorTexture&&(u.colorTexture=ke(e,d.specularColorTexture,"specular",t)),d.specularTexture&&(u.texture=ke(e,d.specularTexture,"specular",t)),s.specular=u,p!==void 0&&f!==void 0&&p!==f&&ae(`[@pixi/3d] KHR_materials_specular on material "${t}" references two different textures for specularColor (RGB) and specular (A); PixiJS 3D packs both into one slot (RGB+A). The colour texture will be used and specular factor will be sampled from its alpha channel (usually 1.0 on an sRGB colour texture, effectively giving factor-only strength). Repack into a single RGBA image with factor in alpha for the intended look.`)}let h=r.extensions?.KHR_materials_anisotropy;if(h){let u={strength:h.anisotropyStrength??0,rotation:h.anisotropyRotation??0};h.anisotropyTexture&&(u.texture=ke(e,h.anisotropyTexture,"anisotropy",t)),s.anisotropy=u}return new us(s)}function lp(r,e){return r.extensions?.KHR_materials_unlit?np(r,e):ap(r,e)}function hc(r,e){let t=r.materials??[];t.forEach((s,o)=>{let i=lp(s,e);i.label=s.name,e.materials[o]=i,s.name&&(e.material[s.name]=i)}),r.meshes?.some(s=>s.primitives.some(o=>o.material===void 0))&&(e.materials[t.length]=new us({metallic:1,roughness:1}))}var cp={directional:0,point:1,spot:2};function pc(r,e){r.extensions?.KHR_lights_punctual?.lights&&(e.lights=r.extensions.KHR_lights_punctual.lights.map(t=>{let s=t.spot?.outerConeAngle??Math.PI/4,o=t.spot?.innerConeAngle??0;return{name:t.name,color:Ut(t.color??[1,1,1]),intensity:t.intensity,type:cp[t.type],range:t.range??0,coneAngle:s*Hr,penumbra:s>0?Math.max(0,Math.min(1,1-o/s)):0}}))}var Ls=5126,dp={0:"point-list",1:"line-list",2:"line-strip",3:"line-strip",4:"triangle-list",5:"triangle-strip",6:"triangle-list"};async function up(r,e,t){let s={},o=t.extensions?.KHR_draco_mesh_compression;if(o)Object.assign(s,await oc(r,e,t,o));else{if(t.indices!==void 0){let l=Gt(r,e,t.indices);s.indices=l instanceof Uint8Array?new Uint16Array(l):l}for(let l in t.attributes){let c=Is[l];if(c){let d=t.attributes[l],h=Gt(r,e,d),u=r.accessors?.[d];if((c==="colors"||c==="colors1")&&u){s[c]=As(h,u.type==="VEC3"?3:4);continue}s[c]=h}else Se(`pixijs-3d-custom-attribute-${l}`,`[@pixi/3d] custom attribute ${l} skipped`)}if(t.targets){let l=hp(r,e,t.targets);l&&(s.morphTargets=l)}}let i=t.attributes.TEXCOORD_0;i!==void 0&&r.accessors&&(s.uvs=Qo(s.uvs,r.accessors[i]));let n=t.attributes.TEXCOORD_1;n!==void 0&&r.accessors&&(s.uvs1=Qo(s.uvs1,r.accessors[n]));let a=t.attributes.POSITION;if(a!==void 0&&r.accessors){let l=r.accessors[a];s.positions=Qo(s.positions,l);let{min:c,max:d}=l;if(c&&d){let h=l.normalized?Es[l.componentType]:1;s.bounds3D=new fe(new R(c[0]*h,c[1]*h,c[2]*h),new R(d[0]*h,d[1]*h,d[2]*h))}else if(l.componentType!==Ls)throw new Error(`[@pixi/3d] POSITION accessor ${a} stores integers but has no min and max, which glTF requires and the bounds come from.`)}return s.topology=dp[t.mode??4],new X(s)}function Qo(r,e){return e.componentType===Ls||!ArrayBuffer.isView(r)?r:{buffer:new De({data:e.type==="VEC3"?on(r):r,usage:ce.VERTEX|ce.COPY_DST}),format:nc(e)}}function hp(r,e,t){let s=[],o=0;for(let i=0;i<t.length;i++){let n=t[i].POSITION;if(n===void 0){ae(`[@pixi/3d] morph target ${i} has no POSITION deltas; rendering base pose.`);return}let a=r.accessors?.[n];if(a&&a.componentType!==Ls){ae(`[@pixi/3d] morph target ${i} uses non-float POSITION deltas, which are not supported; rendering base pose.`);return}let l={positions:Gt(r,e,n,!0)},c=t[i].NORMAL;if(c!==void 0){let d=r.accessors?.[c];d&&d.componentType!==Ls?ae(`[@pixi/3d] morph target ${i} has non-float NORMAL deltas; morphing positions only.`):(l.normals=Gt(r,e,c,!0),o++)}s.push(l)}if(o>0&&o<s.length){ae("[@pixi/3d] morph targets mix NORMAL deltas; morphing positions only.");for(let i of s)i.normals=void 0}return s.length>0?s:void 0}async function mc(r,e,t){r.meshes&&await Promise.all(r.meshes.map(async(s,o)=>{let i=await Promise.all(s.primitives.map(a=>up(r,e,a))),n=i[0]?.morphTargetCount??0;for(let a=1;a<i.length;a++)i[a].morphTargetCount!==n&&ae(`[@pixi/3d] mesh ${o} primitive ${a} has ${i[a].morphTargetCount} morph targets, expected ${n} (all primitives of a mesh must match).`);t.geometries[o]=i,s.name&&i.length>0&&(t.geometry[s.name]=i[0])}))}var pp=new J,Jo=new R,ei=new he,ti=new R;function fc(r,e,t){r.nodes&&(t.nodes=r.nodes.map((s,o)=>{let i=s.children??[],n={label:s.name||`node_${o}`,children:i};if(s.matrix&&s.matrix.length===16?(n.position=new Float32Array(3),n.rotation=new Float32Array(4),n.scale=new Float32Array(3),fp(s.matrix,n.position,n.rotation,n.scale)):(s.translation&&(n.position=new Float32Array(s.translation)),s.scale&&(n.scale=new Float32Array(s.scale)),s.rotation&&(n.rotation=new Float32Array(s.rotation))),s.camera!==void 0&&(n.camera=s.camera),s.mesh!==void 0){n.geometry=s.mesh;let a=r.meshes?.[s.mesh];if(a){let l=r.materials?.length??0;n.materials=a.primitives.map(d=>d.material??l);let c=s.weights??a.weights;c&&(n.weights=c)}}if(s.extensions){s.extensions.KHR_lights_punctual&&(n.light=s.extensions.KHR_lights_punctual.light),s.extensions.KHR_node_visibility?.visible===!1&&(n.visible=!1);let a=s.extensions.EXT_mesh_gpu_instancing;a&&s.mesh!==void 0&&s.skin===void 0&&(n.instances=mp(r,e,a.attributes))}return s.skin!==void 0&&(n.skin=s.skin),n}))}function mp(r,e,{TRANSLATION:t,ROTATION:s,SCALE:o}){let i=t??s??o;if(i===void 0)return;let n=u=>u===void 0?void 0:Ir(r,e,u),a=n(t),l=n(s),c=n(o),{count:d}=r.accessors[i],h=new Float32Array(d*16);Jo.set(0),ei.identity(),ti.set(1);for(let u=0;u<d;u++)a&&Jo.fromArray(a,u*3),l&&ei.fromArray(l,u*4),c&&ti.fromArray(c,u*3),h.set(pp.compose(Jo,ei,ti).elements,u*16);return h}function fp(r,e,t,s){let o=r,i=Math.sqrt(o[0]*o[0]+o[1]*o[1]+o[2]*o[2]),n=Math.sqrt(o[4]*o[4]+o[5]*o[5]+o[6]*o[6]),a=Math.sqrt(o[8]*o[8]+o[9]*o[9]+o[10]*o[10]);o[0]*(o[5]*o[10]-o[9]*o[6])-o[4]*(o[1]*o[10]-o[9]*o[2])+o[8]*(o[1]*o[6]-o[5]*o[2])<0&&(i=-i),e[0]=o[12],e[1]=o[13],e[2]=o[14];let l=1/i,c=1/n,d=1/a,h=o[0]*l,u=o[1]*l,p=o[2]*l,f=o[4]*c,m=o[5]*c,y=o[6]*c,g=o[8]*d,_=o[9]*d,w=o[10]*d,b=h+m+w;if(b>0){let v=.5/Math.sqrt(b+1);t[3]=.25/v,t[0]=(y-_)*v,t[1]=(g-p)*v,t[2]=(u-f)*v}else if(h>m&&h>w){let v=2*Math.sqrt(1+h-m-w);t[3]=(y-_)/v,t[0]=.25*v,t[1]=(f+u)/v,t[2]=(g+p)/v}else if(m>w){let v=2*Math.sqrt(1+m-h-w);t[3]=(g-p)/v,t[0]=(f+u)/v,t[1]=.25*v,t[2]=(_+y)/v}else{let v=2*Math.sqrt(1+w-h-m);t[3]=(u-f)/v,t[0]=(g+p)/v,t[1]=(_+y)/v,t[2]=.25*v}s[0]=i,s[1]=n,s[2]=a}function gc(r,e){r.scenes&&(e.scenes=r.scenes.map(t=>({children:t.nodes,name:t.name})),r.scene!==void 0&&r.scene<e.scenes.length&&(e.defaultScene=r.scene))}var Vt=new J,gp=new J,_p=new J,Ar=new R,Rr=new he,ri=new R,xp=new R(1,1,1),bp=1e-6;function xc(r,e,t){if(!r.skins){t.skins=[];return}let s=yp(r.nodes),o=new Map,i=[],n=[],a=r.skins.map(d=>({skinRaw:d,parentNode:wp(d.joints,s),nodes:[]})),l=d=>{if(d.nodes=Sp(d.skinRaw.joints,d.parentNode,s),!!t.nodes)for(let h of d.nodes){if(bc(r.nodes,h,o))continue;let u=t.nodes[h];u&&(u.isJoint=!0)}};a.forEach(l);let c=!0;for(;c;){c=!1;for(let d of a){let h=Cp(d.parentNode,s,r.nodes,t.nodes);h!==d.parentNode&&(d.parentNode=h,l(d),c=!0)}}for(let{skinRaw:d,parentNode:h,nodes:u}of a){let p=Gt(r,e,d.inverseBindMatrices),f=d.joints,m=new Map;u.forEach((x,C)=>m.set(x,C));let y=u.length,g=new Int16Array(y),_=new Int32Array(y);for(let x=0;x<y;x++){let C=u[x],S=s[C];_[x]=C;let T=m.get(S);g[x]=T!==void 0?T:-1}let w=new Int16Array(f.length);for(let x=0;x<f.length;x++)w[x]=m.get(f[x]);let b=u.map(x=>r.nodes?.[x]?.name||`node_${x}`),v=i.findIndex(x=>_c(x.skeletonNodes,_)&&_c(x.inverseBindMatrices,p));if(v!==-1){n.push(v);continue}n.push(i.length),i.push({name:d.name,inverseBindMatrices:p,skeletonParent:g,skeletonNodes:_,skeletonJoints:w,skeletonLabels:b,parentNode:h,bindShapeMatrix:vp(f[0],h,s,t.nodes,p)})}if(t.skins=i,t.nodes)for(let d of t.nodes)d.skin!==void 0&&(d.skin=n[d.skin])}function vp(r,e,t,s,o){if(r===void 0||!s)return;Vt.identity();for(let l=r;l!==-1&&l!==e;l=t[l]){let c=s[l];c&&(c.position?Ar.fromArray(c.position):Ar.set(0,0,0),c.rotation?Rr.fromArray(c.rotation):Rr.set(0,0,0,1),Vt.premultiply(gp.compose(Ar,Rr,c.scale?ri.fromArray(c.scale):xp)))}Vt.multiply(_p.fromArray(o));let i=Vt.elements,n=!0;for(let l=0;l<16&&n;l++)n=Math.abs(i[l]-(l%5===0?1:0))<bp;if(n)return;let a=Vt.determinant();if(!(a===0||!Number.isFinite(a)))return Vt.decompose(Ar,Rr,ri),Vt.compose(Ar,Rr,ri),new Float32Array(Vt.elements)}function _c(r,e){if(r===e)return!0;if(r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t]!==e[t])return!1;return!0}function yp(r){let e=new Int32Array(r?.length||0).fill(-1);return r?.forEach((t,s)=>{t.children?.forEach(o=>{e[o]=s})}),e}function bc(r,e,t){let s=t.get(e);if(s!==void 0)return s;t.set(e,!1);let o=r?.[e],i=o?.mesh!==void 0;if(!i&&o?.children){for(let n of o.children)if(bc(r,n,t)){i=!0;break}}return t.set(e,i),i}function wp(r,e){let t=new Set(r),s;for(let o of r){let i=e[o];if(t.has(i))continue;let n=[];for(let a=i;a!==-1;a=e[a])n.push(a);if(s=s?s.filter(a=>n.includes(a)):n,!s.length)return-1}return s?.[0]??-1}function Cp(r,e,t,s){let o=r;for(let i=r;i!==-1;i=e[i]){let n=t?.[i];(n?.mesh!==void 0&&n.skin!==void 0||s?.[i]?.isJoint)&&(o=e[i])}return o}function Sp(r,e,t){let s=new Set;for(let n of r){let a=n;for(;a!==-1&&a!==e&&!s.has(a);)s.add(a),a=t[a]}let o=new Map,i=n=>{if(o.has(n))return o.get(n);let a=0,l=n;for(;l!==-1;)a++,l=t[l];return o.set(n,a),a};return Array.from(s).sort((n,a)=>i(n)-i(a))}var Tp={wrapS:10497,wrapT:10497,magFilter:9729,minFilter:9987};function yc(r,e,t){r.textures&&r.textures.forEach((s,o)=>{let i=e[s.source],n={...Tp,...r.samplers?.[s.sampler]},a=i.source.style;a.addressModeU=vc(n.wrapS),a.addressModeV=vc(n.wrapT),a.magFilter=Pp(n.magFilter),a.minFilter=Dp(n.minFilter),i.source.autoGenerateMipmaps=!(i.source instanceof Zr)&&Mp(n.minFilter),t.textures[o]=i,s.name&&(t.texture[s.name]=i)})}function vc(r){switch(r){case 33071:return"clamp-to-edge";case 33648:return"mirror-repeat";case 10497:return"repeat";default:return"repeat"}}function Pp(r){return r===9728?"nearest":"linear"}function Dp(r){return r===9728||r===9984||r===9986?"nearest":"linear"}function Mp(r){return r!==9728&&r!==9729}async function zs(r,e=[],t=[]){let s={};fc(r,e,s),gc(r,s),pc(r,s),cc(r,s);let o=new vs(s);return lc(r,e,o),xc(r,e,s),yc(r,t,o),await mc(r,e,o),hc(r,o),o}function wc(r){let e=new DataView(r),t=e.getUint32(0,!0),s=e.getUint32(4,!0),o=e.getUint32(8,!0);if(t!==1179937895)throw new Error(`Invalid GLB magic: ${t.toString(16)}`);if(s<2)throw new Error(`Unsupported GLB version: ${s}`);let i,n=[],a=12;for(;a<o;){let l=e.getUint32(a,!0),c=e.getUint32(a+4,!0);if(a+=8,c===1313821514){let d=new TextDecoder().decode(new Uint8Array(r,a,l));i=JSON.parse(d)}else if(c===5130562){let d=r.slice(a,a+l);n.push(d)}a+=l}if(!i)throw new Error("GLB file contains no JSON chunk");return{json:i,buffers:n}}var Cc;qr.register({clear:()=>{Cc=void 0}});async function Os(r,e,t,s){let o=r.images??[],i=[],n=[],a=Array.from(await Bp(r,s),async([c,d])=>{let h=o[c];if(h.uri){let u=h.uri.startsWith("data:")?h.uri:e+h.uri;i.push(u),n[c]=await s.load({src:u,parser:d})}else if(h.bufferView!==void 0){let u=await Ip(h.bufferView,h.mimeType,r,await t);i.push(u);try{n[c]=await s.load({src:u,parser:d})}finally{URL.revokeObjectURL(u)}}}),l=(await Promise.allSettled([...a,t])).find(c=>c.status==="rejected");if(l)throw await s.unload(i),l.reason;return{textures:n,urls:i}}var kp=[{name:"KHR_texture_basisu",parser:"ktx2"},{name:"EXT_texture_avif",parser:"texture"},{name:"EXT_texture_webp",parser:"texture"}];async function Bp(r,e){let t=new Map,s=r.textures??[],o={KHR_texture_basisu:e.parsers.some(i=>i.id==="ktx2"),EXT_texture_avif:s.some(i=>i.extensions?.EXT_texture_avif)&&await(Cc??=Wi.test()),EXT_texture_webp:!0};return s.forEach((i,n)=>{let a=i.extensions??{},l=kp.find(({name:c})=>o[c]&&a[c]);if(l)i.source=a[l.name].source,t.set(i.source,l.parser);else if(i.source!==void 0)t.set(i.source,"texture");else throw a.KHR_texture_basisu?new Error(`[@pixi/3d] glTF texture ${n} has only a KHR_texture_basisu (KTX2) image, which needs pixi's KTX2 loader: import 'pixi.js/ktx2' before loading the model`):a.EXT_texture_avif?new Error(`[@pixi/3d] glTF texture ${n} has only an EXT_texture_avif image, and this browser can't decode AVIF`):new Error(`[@pixi/3d] glTF texture ${n} has no PNG, JPEG, WebP, AVIF or KTX2 image`)}),t}async function Ip(r,e,t,s){let o=t.bufferViews[r],i=s[o.buffer],n=new Blob([new Uint8Array(i,o.byteOffset||0,o.byteLength)],{type:e||"image/png"});return URL.createObjectURL(n)}var Sc={extension:{type:rt.LoadParser,name:"loadGlb"},name:"loadGlb",id:"glb",test(r){return Xr(r,"model/gltf-binary")||Rt(r,".glb")},async load(r,e,t){let s=await(await st.get().fetch(r)).arrayBuffer(),o=r.substring(0,r.lastIndexOf("/")+1),{json:i,buffers:n}=wc(s);Ap(i.buffers??[],n),await Fs(i,n);let a=await Os(i,o,n,t),l=await zs(i,n,a.textures);return l._imageUrls.push(...a.urls),l},async unload(r,e,t){for(let s of r.materials)s.destroy();await t.unload(r._imageUrls),r.destroy()}};function Ap(r,e){for(let t=e.length;t<r.length;t++)r[t].extensions?.EXT_meshopt_compression?.fallback===!0||r[t].extensions?.KHR_meshopt_compression?.fallback===!0||ae(`[@pixi/3d] GLB buffer ${t} ("${r[t].uri??"no uri"}") lives outside the container; external GLB buffers are not loaded, so anything reading it will come back empty.`),e.push(new ArrayBuffer(0))}var Tc={extension:{type:rt.LoadParser,name:"loadGltf"},name:"loadGltf",id:"gltf",test(r){return Xr(r,"model/gltf+json")||Rt(r,".gltf")},async load(r,e,t){let s=await(await st.get().fetch(r)).json(),o=r.substring(0,r.lastIndexOf("/")+1),i=(s.buffers||[]).map(async c=>{if(c.uri){let d=c.uri.startsWith("data:")?c.uri:o+c.uri;return await(await st.get().fetch(d)).arrayBuffer()}if(c.extensions?.EXT_meshopt_compression?.fallback===!0||c.extensions?.KHR_meshopt_compression?.fallback===!0)return new ArrayBuffer(0);throw new Error("GLTF buffer has no URI")}),n=Promise.all(i).then(async c=>(await Fs(s,c),c)),a=await Os(s,o,n,t),l=await zs(s,await n,a.textures);return l._imageUrls.push(...a.urls),l},async unload(r,e,t){for(let s of r.materials)s.destroy();await t.unload(r._imageUrls),r.destroy()}};var Dc=new Float32Array(1),Rp=new Uint32Array(Dc.buffer);function si(r,e){if(!(r>0))return 0;Dc[0]=Math.min(r,xn);let t=Rp[0],s=(t>>>23&255)-112;if(s<=0)return 0;let o=23-e;return(s<<e|t>>>o&(1<<e)-1)+(t>>>o-1&1)}function Fp(r,e,t,s){switch(r){case 0:s[0]=1,s[1]=-t,s[2]=-e;break;case 1:s[0]=-1,s[1]=-t,s[2]=e;break;case 2:s[0]=e,s[1]=1,s[2]=t;break;case 3:s[0]=e,s[1]=-1,s[2]=-t;break;case 4:s[0]=e,s[1]=-t,s[2]=1;break;default:s[0]=-e,s[1]=-t,s[2]=-1}}function Ep(r,e){let t=e>>1;for(let s=0;s<t;s++)for(let o=0;o<t;o++){let i=(s*2*e+o*2)*3,n=i+e*3,a=(s*t+o)*3;for(let l=0;l<3;l++)r[a+l]=.25*(r[i+l]+r[i+3+l]+r[n+l]+r[n+3+l])}}function Pc(r,e){let t=new Uint32Array(e);for(let s=0;s<e;s++)t[s]=(si(r[s*3],6)|si(r[s*3+1],6)<<11|si(r[s*3+2],5)<<22)>>>0;return t}function Mc(r,e,t){let{width:s,height:o,data:i}=r,n=new Float64Array(3),a=new Float32Array(e*e*3),l=[];for(let m=0;m<6;m++){for(let g=0;g<e;g++){let _=(g+.5)/e*2-1;for(let w=0;w<e;w++){let b=(w+.5)/e*2-1;Fp(m,b,_,n);let v=Math.sqrt(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]),x=(Math.atan2(n[2],n[0])/(2*Math.PI)+.5)*s-.5,C=(.5-Math.asin(n[1]/v)/Math.PI)*o-.5,S=Math.floor(x),T=Math.max(0,Math.floor(C)),M=x-S,D=Math.min(1,Math.max(0,C-T)),P=(S%s+s)%s,I=(P+1)%s,A=Math.min(T,o-1)*s,B=Math.min(T+1,o-1)*s,E=(g*e+w)*3;for(let G=0;G<3;G++){let V=i[(A+P)*3+G]*(1-M)+i[(A+I)*3+G]*M,W=i[(B+P)*3+G]*(1-M)+i[(B+I)*3+G]*M;a[E+G]=V*(1-D)+W*D}}}let y=[Pc(a,e*e)];for(let g=e;g>1;g>>=1)Ep(a,g),y.push(Pc(a,(g>>1)**2));l.push(new Zr({resource:y,format:"rg11b10ufloat",width:e,height:e,label:t}))}let[c,d,h,u,p,f]=l;return ot.from({faces:{right:c,left:d,top:h,bottom:u,front:p,back:f},label:t,mipLevelCount:c.mipLevelCount})}var Lp=new TextDecoder("latin1");function kc(r){let e=new Uint8Array(r),t=0,s=()=>{let h=t;for(;t<e.length&&e[t]!==10;)t++;let u=Lp.decode(e.subarray(h,t));return t++,u};for(let h=s();h!=="";h=s())if(h.startsWith("FORMAT=")&&h!=="FORMAT=32-bit_rle_rgbe")throw new Error(`parseRadianceHdr: unsupported pixel format "${h.slice(7)}"; only 32-bit_rle_rgbe is read.`);let o=/^-Y (\d+) \+X (\d+)$/.exec(s().trim());if(!o)throw new Error('parseRadianceHdr: only the standard "-Y <height> +X <width>" orientation is read.');let i=Number(o[1]),n=Number(o[2]),a=new Float32Array(n*i*3),l=new Uint8Array(n*4),c=n>=8&&n<32768,d=new Float64Array(256);for(let h=1;h<256;h++)d[h]=2**(h-136);for(let h=0;h<i;h++){if(c&&e[t]===2&&e[t+1]===2&&(e[t+2]<<8|e[t+3])===n){t+=4;for(let p=0;p<4;p++){let f=0;for(;f<n;){if(t>=e.length)throw new Error("parseRadianceHdr: the file ends inside a scanline.");let m=e[t++];if(m>128){m-=128;let y=e[t++];for(let g=0;g<m;g++)l[f++*4+p]=y}else for(let y=0;y<m;y++)l[f++*4+p]=e[t++]}}}else{if(t+n*4>e.length)throw new Error("parseRadianceHdr: the file ends inside a scanline.");l.set(e.subarray(t,t+n*4)),t+=n*4}let u=h*n*3;for(let p=0;p<n;p++){let f=d[l[p*4+3]];a[u]=(l[p*4]+.5)*f,a[u+1]=(l[p*4+1]+.5)*f,a[u+2]=(l[p*4+2]+.5)*f,u+=3}}return{width:n,height:i,data:a}}function zp(r){return Math.min(512,Math.max(16,2**Math.floor(Math.log2(r/4))))}var Bc={extension:{type:rt.LoadParser,name:"loadHdr"},name:"loadHdr",id:"hdr",test(r){return Rt(r,".hdr")},async load(r,e){let t=await st.get().fetch(r);if(!t.ok)throw new Error(`loadHdr: fetching ${r} failed with status ${t.status}.`);let s=kc(await t.arrayBuffer()),o=e?.data?.faceSize??zp(s.width);return Mc(s,o,Yr.basename(r,".hdr"))},unload(r){let e=Object.values(r.source.faces);r.destroy(!0);for(let t of e)t.destroy()}};var Ic=class{count=0;data=new Float64Array(64);push(r,e,t,s){let o=this.count++*4;if(o+4>this.data.length){let i=new Float64Array(this.data.length*2);i.set(this.data),this.data=i}this.data[o]=r,this.data[o+1]=e,this.data[o+2]=t,this.data[o+3]=s}};var Op=-1,Fr=new Ve,Qt=Pr(),Ac=new Ic,Gp=new J;function Ec(r,e,t,s,o){let i=s?.layers??Op,n=s?.filter,a=s?.maxDistance??1/0,l=e.origin.x,c=e.origin.y,d=e.origin.z,h=e.direction.x,u=e.direction.y,p=e.direction.z,f=r._meshPipe.meshes.items,m=0;for(let y=0;y<f.length;y++){let g=f[y];if(g._worldVisible===0||(g.layers&i)===0||g.billboardMode!=="none")continue;let _=g.geometry,w=g.boundingSphere;if(w.radius>=0){let S=_.boundsSphere.radius*Math.sqrt(g._getWorldScaleSq()),T=w.center.x-l,M=w.center.y-c,D=w.center.z-d,P=T*h+M*u+D*p;if(P+S<0||P-S>=a||T*T+M*M+D*D-P*P>S*S)continue}let b=g.worldTransform.determinant();if(b===0||n!==void 0&&!n(g))continue;let v=Up(e,g._getInverseWorldTransform());if(o){let S=ks(Fr,_,Qt,a*v);if(S<0)continue;a=S/v,Fc(t[0]??=pt(),g,e,a,Rc(g,b)),m=1;continue}let x=Ol(Fr,_,Ac,a*v);if(x===0)continue;let C=Rc(g,b);for(let S=0;S<x;S++)Gl(Fr,_,Ac,S,Qt),Fc(t[m]??=pt(),g,e,Qt.distance/v,C),m++}return o||Vp(t,m),m}function Up(r,e){r.origin.applyAffineMatrix4(e,Fr.origin);let t=r.direction,s=e.elements,o=s[0]*t.x+s[4]*t.y+s[8]*t.z,i=s[1]*t.x+s[5]*t.y+s[9]*t.z,n=s[2]*t.x+s[6]*t.y+s[10]*t.z,a=Math.sqrt(o*o+i*i+n*n)||1;return Fr.direction.set(o/a,i/a,n/a),a}function Rc(r,e){let t=r._getInverseWorldTransform().transpose(Gp);return e<0?t.multiplyScalar(-1):t}function Fc(r,e,t,s,o){r.target=e,r.node=e,r.distance=s,t.at(s,r.point),r.localPoint.copyFrom(Qt.point),Qt.normal.transformDirection(o,r.normal),r.uv.copyFrom(Qt.uv),r.triangleIndex=Qt.triangleIndex}function Vp(r,e){for(let t=1;t<e;t++){let s=r[t],o=t-1;for(;o>=0&&r[o].distance>s.distance;)r[o+1]=r[o],o--;r[o+1]=s}}var Lc={containsPoint(r){return this.events._containsPoint(r.x,r.y)},get cursor(){return this.events._cursor},set cursor(r){this.events._cursor=r},get hitArea(){return this.events._hitAreaShape!==null?this.events._hitAreaProxy:null},set hitArea(r){r!==this.events._hitAreaProxy&&(this.events._hitAreaShape=r??null)},raycast(r,e){return this.events._raycast(r,e)},raycastAll(r,e,t){return Ec(this,r,e,t,!1)}};var zc={name:"particleAlphaOverLife",attributes:{aAlphaEnd:"float32"},gpu:{vertex:{beforeTransform:`
  particleColor.a = mix(particleColor.a, input.aAlphaEnd, particleProgress);
`}},gl:{vertex:{beforeTransform:`
  particleColor.a = mix(particleColor.a, aAlphaEnd, particleProgress);
`}}};var Oc={name:"particleColorOverLife",attributes:{aColorEnd:"unorm8x4"},gpu:{vertex:{beforeTransform:`
  particleColor = vec4<f32>(mix(particleColor.rgb, input.aColorEnd.rgb, particleProgress), particleColor.a);
`}},gl:{vertex:{beforeTransform:`
  particleColor.rgb = mix(particleColor.rgb, aColorEnd.rgb, particleProgress);
`}}};var Gc={uFlipbookGrid:"vec3<f32>"},Uc=`
    let cols = material.uFlipbookGrid.x;
    let rows = material.uFlipbookGrid.y;
    let col = frame % cols;
    let row = floor(frame / cols);
    let window = vec4<f32>(col / cols, row / rows, 1.0 / cols, 1.0 / rows);
    uv = window.xy + uv * window.zw;`,Vc=`
    float cols = material.uFlipbookGrid.x;
    float rows = material.uFlipbookGrid.y;
    float col = mod(frame, cols);
    float row = floor(frame / cols);
    vec4 window = vec4(col / cols, row / rows, 1.0 / cols, 1.0 / rows);
    uv = window.xy + uv * window.zw;`,Nc={name:"particleFlipbookOverLife",bindings:{material:Gc},gpu:{vertex:{beforeTransform:`
  {
    let count = material.uFlipbookGrid.z;
    let frame = min(floor(particleProgress * count), count - 1.0);
${Uc}
  }
`}},gl:{vertex:{beforeTransform:`
  {
    float count = material.uFlipbookGrid.z;
    float frame = min(floor(particleProgress * count), count - 1.0);
${Vc}
  }
`}}},Hc={name:"particleFlipbookRate",bindings:{material:{...Gc,uFrameRate:"f32"}},gpu:{vertex:{beforeTransform:`
  {
    let count = material.uFlipbookGrid.z;
    let frame = floor(particleAge * material.uFrameRate) % count;
${Uc}
  }
`}},gl:{vertex:{beforeTransform:`
  {
    float count = material.uFlipbookGrid.z;
    float frame = mod(floor(particleAge * material.uFrameRate), count);
${Vc}
  }
`}}};var $c={name:"particleLifetime",attributes:{aBirth:"float32",aLife:"float32"},bindings:{material:{uParticleTime:"f32"}},gpu:{vertex:{beforeTransform:`
  let particleAge = material.uParticleTime - input.aBirth;
  let particleProgress = clamp(particleAge / max(input.aLife, 1e-6), 0.0, 1.0);
`,afterTransform:`
  if (particleAge < 0.0 || particleAge > input.aLife) {
    clipPosition = vec4<f32>(0.0, 0.0, 2.0, 1.0);
  }
`}},gl:{vertex:{beforeTransform:`
  float particleAge = material.uParticleTime - aBirth;
  float particleProgress = clamp(particleAge / max(aLife, 1e-6), 0.0, 1.0);
`,afterTransform:`
  if (particleAge < 0.0 || particleAge > aLife) {
    gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
  }
`}}};var qc={name:"particleMotion",attributes:{aVel:"float32x3"},bindings:{material:{uGravity:"vec3<f32>",uDrag:"f32"}},gpu:{vertex:{beforeTransform:`
  {
    let k = material.uDrag;
    let t = particleAge;
    var a = t;
    var b = t * t * 0.5;

    if (k > 1e-4) {
      a = (1.0 - exp(-k * t)) / k;
      b = (t - a) / k;
    }

    position = vec4<f32>(position.xyz + input.aVel * a + material.uGravity * b, 1.0);
  }
`}},gl:{vertex:{beforeTransform:`
  {
    float k = material.uDrag;
    float t = particleAge;
    float a = t;
    float b = t * t * 0.5;

    if (k > 1e-4) {
      a = (1.0 - exp(-k * t)) / k;
      b = (t - a) / k;
    }

    position = vec4(position.xyz + aVel * a + material.uGravity * b, 1.0);
  }
`}}};var Wc={name:"particleSizeOverLife",attributes:{aSizeEnd:"float32"},gpu:{vertex:{beforeTransform:`
  particleSize = mix(particleSize, input.aSizeEnd, particleProgress);
`}},gl:{vertex:{beforeTransform:`
  particleSize = mix(particleSize, aSizeEnd, particleProgress);
`}}};var jc={name:"particleSpin",attributes:{aSpin:"float32"},gpu:{vertex:{beforeTransform:`
  particleRotation += input.aSpin * particleAge;
`}},gl:{vertex:{beforeTransform:`
  particleRotation += aSpin * particleAge;
`}}};function Kc(){xr.push({type:"mat4x4<f32>",test:r=>r.value.elements?.length===16,uniform:`
        gl.uniformMatrix4fv(ud[name].location, false, uv[name].elements);
        `,ubo:`
        var v = uv[name].elements;
        for(var i=0;i<16;i++)
        {
            data[offset + i] = v[i];
        }
    `}),xr.push({type:"mat3x3<f32>",test:r=>r.value.elements?.length===9,uniform:`
        gl.uniformMatrix3fv(ud[name].location, false, uv[name].elements);
        `,ubo:`
        var v = uv[name].elements;
        data[offset] = v[0];
        data[offset + 1] = v[1];
        data[offset + 2] = v[2];
        data[offset + 4] = v[3];
        data[offset + 5] = v[4];
        data[offset + 6] = v[5];
        data[offset + 8] = v[6];
        data[offset + 9] = v[7];
        data[offset + 10] = v[8];
    `}),xr.push({type:"vec3<f32>",test:r=>r.type==="vec3<f32>"&&r.size===1&&r.value.x!==void 0,uniform:`
        cv = ud[name].value;
        v = uv[name];

        if(cv[0] !== v.x || cv[1] !== v.y || cv[2] !== v.z)
        {
            cv[0] = v.x;
            cv[1] = v.y;
            cv[2] = v.z;
            gl.uniform3f(ud[name].location, v.x, v.y, v.z);
        }
        `,ubo:`
        v = uv[name];
        data[offset] = v.x;
        data[offset + 1] = v.y;
        data[offset + 2] = v.z;
    `}),xr.push({type:"vec3<f32>",test:r=>r.type==="vec3<f32>"&&r.value.r!==void 0&&r.value.g!==void 0&&r.value.b!==void 0,uniform:`
        cv = ud[name].value;
        v = uv[name];

        if(cv[0] !== v.r || cv[1] !== v.g || cv[2] !== v.b)
        {
            cv[0] = v.r;
            cv[1] = v.g;
            cv[2] = v.b;
            gl.uniform3f(ud[name].location, v.r, v.g, v.b);
        }
        `,ubo:`
        v = uv[name];
        data[offset] = v.r;
        data[offset + 1] = v.g;
        data[offset + 2] = v.b;
    `})}Kt.add(Tc,Sc,ec,Bc);Kt.mixin(de,Zl);Kt.mixin(Ko,Lc);var Np=[{extension:{type:rt.WebGLLoader,name:"pixijs-3d"},load:()=>import("./ZDOF7RJN.js")},{extension:{type:rt.WebGPULoader,name:"pixijs-3d"},load:()=>import("./3BNSYKPJ.js")}];Kc();Kt.add(...Np);var Gs=new R,Yc=new he,Xc=new he,Hp=new R(0,1,0),$p=new R(1,0,0),qp=class Zc extends or{static defaultOptions={yaw:0,pitch:0,enabled:!0,autoUpdate:!0,pointerLock:!1,preventContextMenu:!0,keyboard:!0,moveSpeed:5,lookSpeed:.002,maxPitch:Math.PI*.49};view;enabled;pointerLock;preventContextMenu;moveSpeed=0;lookSpeed=0;maxPitch=0;move=new R;_yaw=0;_pitch=0;_orientation=new he;_autoUpdate=!1;_keyboard=!1;_keys=new Set;_lockTarget=null;_locked=!1;_dragPointer=null;_lastX=0;_lastY=0;constructor(e){super();let t={...Zc.defaultOptions,...$(e)};this.view=e.view,this.enabled=t.enabled,this.pointerLock=t.pointerLock,this.preventContextMenu=t.preventContextMenu,this.moveSpeed=t.moveSpeed,this.lookSpeed=t.lookSpeed,this.maxPitch=t.maxPitch,this._yaw=t.yaw,this._pitch=Fe(t.pitch,-this.maxPitch,this.maxPitch),t.position&&this.camera.position.copyFrom(t.position);let s=this.view;s.on("pointerdown",this._onPointerDown),s.on("globalpointermove",this._onPointerMove),s.on("pointerup",this._onPointerUp),s.on("pointerupoutside",this._onPointerUp),s.on("pointercancel",this._onPointerUp),s.on("contextmenu",this._onContextMenu),document.addEventListener("pointerlockchange",this._onLockChange),this.keyboard=t.keyboard,this.autoUpdate=t.autoUpdate,this._applyOrientation()}get camera(){return this.view.camera}get yaw(){return this._yaw}set yaw(e){this._yaw=e,this._applyOrientation()}get pitch(){return this._pitch}set pitch(e){this._pitch=Fe(e,-this.maxPitch,this.maxPitch),this._applyOrientation()}get locked(){return this._locked}get keyboard(){return this._keyboard}set keyboard(e){e!==this._keyboard&&(this._keyboard=e,e?(window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp),window.addEventListener("blur",this._onBlur)):(window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp),window.removeEventListener("blur",this._onBlur),this._keys.clear()))}get autoUpdate(){return this._autoUpdate}set autoUpdate(e){e!==this._autoUpdate&&(this._autoUpdate=e,e?Pe.shared.add(this._onTick,void 0,Xe.HIGH):Pe.shared.remove(this._onTick))}destroy(){this.autoUpdate=!1,this.keyboard=!1;let e=this.view;e.off("pointerdown",this._onPointerDown),e.off("globalpointermove",this._onPointerMove),e.off("pointerup",this._onPointerUp),e.off("pointerupoutside",this._onPointerUp),e.off("pointercancel",this._onPointerUp),e.off("contextmenu",this._onContextMenu),document.removeEventListener("pointerlockchange",this._onLockChange),this._locked&&document.exitPointerLock(),this._lockTarget=null,this._dragPointer=null,this.removeAllListeners()}update(e){if(!this.enabled)return!1;let t=this._keys,s=this.move.x,o=this.move.y,i=this.move.z;if((t.has("KeyW")||t.has("ArrowUp"))&&(i+=1),(t.has("KeyS")||t.has("ArrowDown"))&&(i-=1),(t.has("KeyD")||t.has("ArrowRight"))&&(s+=1),(t.has("KeyA")||t.has("ArrowLeft"))&&(s-=1),t.has("Space")&&(o+=1),(t.has("ShiftLeft")||t.has("ShiftRight"))&&(o-=1),s===0&&o===0&&i===0)return!1;let n=this.moveSpeed*(e?e.deltaMS/1e3:1/60),a=this.camera.position;return Gs.set(s,0,-i).applyQuaternion(this._orientation),a.set(a.x+Gs.x*n,a.y+(Gs.y+o)*n,a.z+Gs.z*n),this.emit("change"),!0}_onTick=e=>{this.update(e)};_look(e,t){e===0&&t===0||(this._yaw-=e*this.lookSpeed,this._pitch=Fe(this._pitch-t*this.lookSpeed,-this.maxPitch,this.maxPitch),this._applyOrientation())}_applyOrientation(){Yc.setFromAxisAngle(Hp,this._yaw),Xc.setFromAxisAngle($p,this._pitch),this._orientation.copyFrom(Yc).multiply(Xc).normalize(),this.camera.quaternion.copyFrom(this._orientation),this.emit("change")}_onPointerDown=e=>{if(this.enabled){if(this.pointerLock&&!this._locked&&e.pointerType==="mouse"){let t=e.nativeEvent.target;t instanceof Element&&(this._lockTarget=t,t.requestPointerLock());return}this._dragPointer===null&&(this._dragPointer=e.pointerId,this._lastX=e.global.x,this._lastY=e.global.y)}};_onPointerMove=e=>{if(!this.enabled)return;if(this._locked){this._look(e.movement.x,e.movement.y);return}if(e.pointerId!==this._dragPointer)return;let t=e.global.x,s=e.global.y;this._look(t-this._lastX,s-this._lastY),this._lastX=t,this._lastY=s};_onPointerUp=e=>{e.pointerId===this._dragPointer&&(this._dragPointer=null)};_onContextMenu=e=>{this.enabled&&this.preventContextMenu&&e.preventDefault()};_onLockChange=()=>{let e=this._lockTarget!==null&&document.pointerLockElement===this._lockTarget;e!==this._locked&&(this._locked=e,e?(this._dragPointer=null,this.emit("lock")):(this._keys.clear(),this.emit("unlock")))};_onKeyDown=e=>{this._keys.add(e.code)};_onKeyUp=e=>{this._keys.delete(e.code)};_onBlur=()=>{this._keys.clear()}};var Us=1e-6,Jt=2*Math.PI,Wp=Math.cos(70*(Math.PI/180)),Qc=new R(0,1,0),Ce=new R,Vs=new yt,Er=new Ve,oi=new R,Lr=new R,Ns=new R,jp=class Hs extends or{static defaultOptions={enabled:!0,autoUpdate:!0,minDistance:0,maxDistance:1/0,minZoom:0,maxZoom:1/0,minPolarAngle:0,maxPolarAngle:Math.PI,minAzimuthAngle:-1/0,maxAzimuthAngle:1/0,enableDamping:!1,dampingFactor:.05,enableZoom:!0,zoomSpeed:1,enableRotate:!0,rotateSpeed:1,enablePan:!0,panSpeed:1,screenSpacePanning:!0,zoomToCursor:!1,autoRotate:!1,autoRotateSpeed:2,mouseButtons:{left:"rotate",middle:"zoom",right:"pan"},touches:{one:"rotate",two:"zoom-pan"},preventContextMenu:!0};view;enabled;target=new R;minDistance=0;maxDistance=0;minZoom=0;maxZoom=0;minPolarAngle=0;maxPolarAngle=0;minAzimuthAngle=0;maxAzimuthAngle=0;enableDamping;dampingFactor=0;enableZoom;zoomSpeed=0;enableRotate;rotateSpeed=0;enablePan;panSpeed=0;screenSpacePanning;zoomToCursor;autoRotate;autoRotateSpeed=0;mouseButtons;touches;preventContextMenu;_up=new R(0,1,0);_quat=new he;_quatInverse=new he;_autoUpdate=!1;_gesture="none";_savedTarget=new R;_savedPosition=new R;_savedZoom=1;_lastPosition=new R;_lastQuaternion=new he;_lastTarget=new R;_emittingChange=!1;_spherical=new bs;_sphericalDelta=new bs;_scale=1;_panOffset=new R;_rotateStart=new Re;_rotateEnd=new Re;_rotateDelta=new Re;_panStart=new Re;_panEnd=new Re;_panDelta=new Re;_pinchStart=0;_pinchCenter=new Re;_zoomStartY=0;_zoomDirection=new R;_zoomCursorGlobal=new Re;_performCursorZoom=!1;_pointers=[];_pointerPositions=new Map;_local=new Re;constructor(e){super();let t={...Hs.defaultOptions,...$(e)};this.view=e.view,this.enabled=t.enabled,this.minDistance=t.minDistance,this.maxDistance=t.maxDistance,this.minZoom=t.minZoom,this.maxZoom=t.maxZoom,this.minPolarAngle=t.minPolarAngle,this.maxPolarAngle=t.maxPolarAngle,this.minAzimuthAngle=t.minAzimuthAngle,this.maxAzimuthAngle=t.maxAzimuthAngle,this.enableDamping=t.enableDamping,this.dampingFactor=t.dampingFactor,this.enableZoom=t.enableZoom,this.zoomSpeed=t.zoomSpeed,this.enableRotate=t.enableRotate,this.rotateSpeed=t.rotateSpeed,this.enablePan=t.enablePan,this.panSpeed=t.panSpeed,this.screenSpacePanning=t.screenSpacePanning,this.zoomToCursor=t.zoomToCursor,this.autoRotate=t.autoRotate,this.autoRotateSpeed=t.autoRotateSpeed,this.mouseButtons={...Hs.defaultOptions.mouseButtons,...e.mouseButtons},this.touches={...Hs.defaultOptions.touches,...e.touches},this.preventContextMenu=t.preventContextMenu,t.target&&this.target.copyFrom(t.target),this.up=t.up??Qc,this.saveState();let s=this.view;s.on("pointerdown",this._onPointerDown),s.on("globalpointermove",this._onPointerMove),s.on("pointerup",this._onPointerUp),s.on("pointerupoutside",this._onPointerUp),s.on("pointercancel",this._onPointerUp),s.on("wheel",this._onWheel),s.on("contextmenu",this._onContextMenu),this.autoUpdate=t.autoUpdate,this.update()}get camera(){return this.view.camera}get up(){return this._up}set up(e){this._up.copyFrom(e).normalize(),this._quat.setFromUnitVectors(this._up,Qc),this._quatInverse.copyFrom(this._quat).inverse()}get autoUpdate(){return this._autoUpdate}set autoUpdate(e){e!==this._autoUpdate&&(this._autoUpdate=e,e?Pe.shared.add(this._onTick,void 0,Xe.HIGH):Pe.shared.remove(this._onTick))}get polarAngle(){return this._spherical.phi}get azimuthAngle(){return this._spherical.theta}get distance(){return Ce.copyFrom(this.camera.position).distanceTo(this.target)}destroy(){this.autoUpdate=!1;let e=this.view;e.off("pointerdown",this._onPointerDown),e.off("globalpointermove",this._onPointerMove),e.off("pointerup",this._onPointerUp),e.off("pointerupoutside",this._onPointerUp),e.off("pointercancel",this._onPointerUp),e.off("wheel",this._onWheel),e.off("contextmenu",this._onContextMenu),this._pointers=null,this._pointerPositions=null,this._gesture="none",this.removeAllListeners()}saveState(){this._savedTarget.copyFrom(this.target),this._savedPosition.copyFrom(this.camera.position),this._savedZoom=this.camera.zoom}reset(){this.target.copyFrom(this._savedTarget),this.camera.position.copyFrom(this._savedPosition),this.camera.zoom=this._savedZoom,this._emitChange(),this.update(),this._gesture="none"}rotate(e,t){this._sphericalDelta.theta-=e,this._sphericalDelta.phi-=t,this.update()}pan(e,t){this._pan(e,t),this.update()}zoom(e){this._scale/=e,this.update()}update(e){let t=this.camera;if(Ce.copyFrom(t.position).subtract(this.target),Ce.applyQuaternion(this._quat),this._spherical.setFromPoint3D(Ce),this.autoRotate&&this._gesture==="none"){let n=e?e.deltaTime:1;this._sphericalDelta.theta-=Jt/3600*this.autoRotateSpeed*n}this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(s)&&isFinite(o)&&(s<-Math.PI?s+=Jt:s>Math.PI&&(s-=Jt),o<-Math.PI?o+=Jt:o>Math.PI&&(o-=Jt),s<=o?this._spherical.theta=Fe(this._spherical.theta,s,o):this._spherical.theta=this._spherical.theta>(s+o)/2?Math.max(s,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Fe(this._spherical.phi,this.minPolarAngle,this.maxPolarAngle),this._spherical.makeSafe(),this.enableDamping?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||t.mode==="orthographic")this._spherical.radius=this._clampDistance(this._spherical.radius);else{let n=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=n!==this._spherical.radius}if(Ce.setFromSpherical(this._spherical),Ce.applyQuaternion(this._quatInverse),t.position.set(this.target.x+Ce.x,this.target.y+Ce.y,this.target.z+Ce.z),t.lookAt(this.target),this.enableDamping?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let n;if(t.mode==="perspective"){let a=Ce.magnitude();n=this._clampDistance(a*this._scale);let l=a-n;t.position.set(t.position.x+this._zoomDirection.x*l,t.position.y+this._zoomDirection.y*l,t.position.z+this._zoomDirection.z*l),t.lookAt(this.target),i=!!l}else{let a=t.zoom;Lr.copyFrom(this.view.screenToRay(this._zoomCursorGlobal,Er).origin),t.zoom=Fe(t.zoom/this._scale,this.minZoom,this.maxZoom),i=a!==t.zoom,this.view.screenToRay(this._zoomCursorGlobal,Er),t.position.add(Lr).subtract(Er.origin),n=Ce.magnitude()}if(oi.copyFrom(t.position),this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(t.worldTransform).multiplyScalar(n).add(oi);else if(Lr.copyFrom(oi),Ns.set(0,0,-1).transformDirection(t.worldTransform),Math.abs(this._up.dot(Ns))<Wp)t.lookAt(this.target);else{Vs.setFromNormalAndCoplanarPoint(this._up,this.target);let a=Ns.dot(Vs.normal);if(Math.abs(a)>Us){let l=-(Lr.dot(Vs.normal)+Vs.constant)/a;l>=0&&this.target.copyFrom(Lr).addScaledVector(Ns,l)}}}else if(t.mode==="orthographic"){let n=t.zoom;t.zoom=Fe(t.zoom/this._scale,this.minZoom,this.maxZoom),i=n!==t.zoom}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(t.position)>Us||8*(1-this._lastQuaternion.dot(t.quaternion))>Us||this._lastTarget.distanceToSquared(this.target)>Us?(this._lastPosition.copyFrom(t.position),this._lastQuaternion.copyFrom(t.quaternion),this._lastTarget.copyFrom(this.target),this._emitChange(),!0):!1}_emitChange(){if(!this._emittingChange){this._emittingChange=!0;try{this.emit("change")}finally{this._emittingChange=!1}}}_onTick=e=>{this.update(e)};_viewportHeight(){return this.view.height*this.camera.viewport.height}_viewportWidth(){return this.view.width*this.camera.viewport.width}_zoomScale(e){return Math.pow(.95,this.zoomSpeed*Math.abs(e*.01))}_rotateBy(e,t){let s=this._viewportHeight();this._sphericalDelta.theta-=Jt*e/s,this._sphericalDelta.phi-=Jt*t/s}_panLeft(e,t){Ce.setFromMatrixColumn(t,0),Ce.multiplyScalar(-e),this._panOffset.add(Ce)}_panUp(e,t){this.screenSpacePanning?Ce.setFromMatrixColumn(t,1):(Ce.setFromMatrixColumn(t,0),this._up.cross(Ce,Ce)),Ce.multiplyScalar(e),this._panOffset.add(Ce)}_pan(e,t){let s=this.camera,o=this._viewportHeight();if(s.mode==="perspective"){Ce.copyFrom(s.position).subtract(this.target);let i=Ce.magnitude()*s._tanHalfFovY();this._panLeft(2*e*i/o,s.worldTransform),this._panUp(2*t*i/o,s.worldTransform)}else{let i=this._viewportWidth(),n=2*s.orthographicSize/s.zoom;this._panLeft(e*n/i,s.worldTransform),this._panUp(t*n*(o/i)/o,s.worldTransform)}}_clampDistance(e){return Fe(e,this.minDistance,this.maxDistance)}_setZoomCursor(e){this.zoomToCursor&&(this._performCursorZoom=!0,this._zoomCursorGlobal.copyFrom(e),this.view.screenToRay(e,Er),this._zoomDirection.copyFrom(Er.direction))}_toLocal(e){return this.view.toLocal(e.global,void 0,this._local,!0),this._local}_trackPointer(e,t){let s=this._pointerPositions.get(e);s===void 0&&(s=new Re,this._pointerPositions.set(e,s)),s.copyFrom(t)}_otherPointer(e){let t=e===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions.get(t)}_touchCenter(e,t,s){if(this._pointers.length===1)return s.copyFrom(t);let o=this._otherPointer(e);return s.set(.5*(t.x+o.x),.5*(t.y+o.y))}_touchSpread(e,t){let s=this._otherPointer(e),o=t.x-s.x,i=t.y-s.y;return Math.sqrt(o*o+i*i)}_onPointerDown=e=>{if(!this.enabled||this._pointers.includes(e.pointerId))return;this._pointers.push(e.pointerId);let t=this._toLocal(e);e.pointerType==="touch"?this._startTouch(e.pointerId,t):this._startMouse(e,t)};_onPointerMove=e=>{if(!this.enabled||!this._pointers.includes(e.pointerId))return;let t=this._toLocal(e);e.pointerType==="touch"?this._moveTouch(e.pointerId,t):this._moveMouse(t)};_onPointerUp=e=>{let t=this._pointers.indexOf(e.pointerId);if(t!==-1){if(this._pointers.splice(t,1),this._pointerPositions.delete(e.pointerId),this._pointers.length===0)this._gesture="none",this.emit("end");else if(this._pointers.length===1){let s=this._pointers[0];this._startTouch(s,this._pointerPositions.get(s))}}};_onWheel=e=>{if(!this.enabled||!this.enableZoom||this._gesture!=="none")return;let t=e.deltaY;e.deltaMode===1?t*=16:e.deltaMode===2&&(t*=100),e.ctrlKey&&(t*=10),this.emit("start"),this._setZoomCursor(e.global),t<0?this._scale*=this._zoomScale(t):t>0&&(this._scale/=this._zoomScale(t)),this.update(),this.emit("end")};_onContextMenu=e=>{this.enabled&&this.preventContextMenu&&e.preventDefault()};_startMouse(e,t){let s;switch(e.button){case 0:s=this.mouseButtons.left;break;case 1:s=this.mouseButtons.middle;break;case 2:s=this.mouseButtons.right;break;default:s="none"}let o=e.ctrlKey||e.metaKey||e.shiftKey;switch(o&&s==="rotate"?s="pan":o&&s==="pan"&&(s="rotate"),s){case"rotate":if(!this.enableRotate)return;this._rotateStart.copyFrom(t),this._gesture="rotate";break;case"zoom":if(!this.enableZoom)return;this._setZoomCursor(e.global),this._zoomStartY=t.y,this._gesture="zoom";break;case"pan":if(!this.enablePan)return;this._panStart.copyFrom(t),this._gesture="pan";break;default:this._gesture="none";return}this.emit("start")}_moveMouse(e){switch(this._gesture){case"rotate":if(!this.enableRotate)return;this._rotateEnd.copyFrom(e),this._rotateDelta.copyFrom(this._rotateEnd).subtract(this._rotateStart).multiplyScalar(this.rotateSpeed),this._rotateBy(this._rotateDelta.x,this._rotateDelta.y),this._rotateStart.copyFrom(this._rotateEnd);break;case"zoom":{if(!this.enableZoom)return;let t=e.y-this._zoomStartY;t>0?this._scale/=this._zoomScale(t):t<0&&(this._scale*=this._zoomScale(t)),this._zoomStartY=e.y;break}case"pan":if(!this.enablePan)return;this._panEnd.copyFrom(e),this._panDelta.copyFrom(this._panEnd).subtract(this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copyFrom(this._panEnd);break;default:return}this.update()}_startTouch(e,t){this._trackPointer(e,t);let s=this._pointers.length;switch(s===1?this.touches.one:s===2?this.touches.two:"none"){case"rotate":if(!this.enableRotate)return;this._touchCenter(e,t,this._rotateStart),this._gesture="touch-rotate";break;case"pan":if(!this.enablePan)return;this._touchCenter(e,t,this._panStart),this._gesture="touch-pan";break;case"zoom-pan":if(!this.enableZoom&&!this.enablePan)return;this.enableZoom&&(this._pinchStart=this._touchSpread(e,t)),this.enablePan&&this._touchCenter(e,t,this._panStart),this._gesture="touch-zoom-pan";break;case"zoom-rotate":if(!this.enableZoom&&!this.enableRotate)return;this.enableZoom&&(this._pinchStart=this._touchSpread(e,t)),this.enableRotate&&this._touchCenter(e,t,this._rotateStart),this._gesture="touch-zoom-rotate";break;default:this._gesture="none";return}this.emit("start")}_moveTouch(e,t){switch(this._trackPointer(e,t),this._gesture){case"touch-rotate":if(!this.enableRotate)return;this._touchRotate(e,t);break;case"touch-pan":if(!this.enablePan)return;this._touchPan(e,t);break;case"touch-zoom-pan":if(!this.enableZoom&&!this.enablePan)return;this.enableZoom&&this._touchPinch(e,t),this.enablePan&&this._touchPan(e,t);break;case"touch-zoom-rotate":if(!this.enableZoom&&!this.enableRotate)return;this.enableZoom&&this._touchPinch(e,t),this.enableRotate&&this._touchRotate(e,t);break;default:this._gesture="none";return}this.update()}_touchRotate(e,t){this._touchCenter(e,t,this._rotateEnd),this._rotateDelta.copyFrom(this._rotateEnd).subtract(this._rotateStart).multiplyScalar(this.rotateSpeed),this._rotateBy(this._rotateDelta.x,this._rotateDelta.y),this._rotateStart.copyFrom(this._rotateEnd)}_touchPan(e,t){this._touchCenter(e,t,this._panEnd),this._panDelta.copyFrom(this._panEnd).subtract(this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copyFrom(this._panEnd)}_touchPinch(e,t){let s=this._touchSpread(e,t);this._scale/=Math.pow(s/this._pinchStart,this.zoomSpeed),this._pinchStart=s;let o=this._touchCenter(e,t,this._pinchCenter);this._setZoomCursor(this.view.toGlobal(o,o,!0))}};var Kp=64,Yp=2e4,Jc=-Math.PI/5,ed=Math.PI/7,ii={r:105,g:151,b:181},ni={x:-.33,y:.58,z:.74},ai=class td{static defaultOptions={size:64};_size=0;_cache=new Map;constructor(e={}){let{size:t}={...td.defaultOptions,...$(e)};this._size=Math.max(1,Math.floor(t))}getThumbnail(e){let t=this._cache.get(e.uid);if(t)return t;let s=this._generate(e);return this._cache.set(e.uid,s),s}getThumbnailById(e){return this._cache.get(e)}prune(e){for(let t of this._cache.keys())e.has(t)||this._cache.delete(t)}clear(){this._cache.clear()}_generate(e){if(e.dynamic)return Ke(e.uid,"dynamic");if(e.topology!=="triangle-list")return Ke(e.uid,"unsupported-topology");let t=e.attributes.aPosition;if(!t)return Ke(e.uid,"missing-positions");if(t.format!=="float32x3")return Ke(e.uid,"unsupported-position-format");let s=t.buffer.data;if(!ArrayBuffer.isView(s))return Ke(e.uid,"invalid-positions");let o=e.indexBuffer?.data;if(!o)return Ke(e.uid,"missing-indices");if(!(o instanceof Uint16Array)&&!(o instanceof Uint32Array))return Ke(e.uid,"unsupported-index-buffer");let i=Math.floor(o.length/3);if(e.vertexCount===0||i===0)return Ke(e.uid,"empty");if(i>Yp)return Ke(e.uid,"too-many-triangles");let n=Xp(s,e.vertexCount,t.stride,t.offset);if(!n)return Ke(e.uid,"invalid-positions");let a=Zp(n);if(!a)return Ke(e.uid,"invalid-positions");let l=Qp(a.positions,o,a.scale,this._size);if(l.length===0)return Ke(e.uid,"empty");l.sort((h,u)=>h.depth-u.depth);let c=st.get().createCanvas(this._size,this._size),d=c.getContext("2d");if(!d)return Ke(e.uid,"empty");for(let h=0;h<l.length;h++){let u=l[h];d.beginPath(),d.moveTo(u.ax,u.ay),d.lineTo(u.bx,u.by),d.lineTo(u.cx,u.cy),d.closePath(),d.fillStyle=Jp(u.brightness),d.fill()}return{status:"ready",geometryId:e.uid,canvas:c}}};function Ke(r,e){return{status:"unsupported",geometryId:r,reason:e}}function Xp(r,e,t,s){let o=t??12,i=s??0,n=i+(e-1)*o+12;if(o<12||i<0||n>r.byteLength)return null;let a=new DataView(r.buffer,r.byteOffset,r.byteLength),l=new Float32Array(e*3);for(let c=0;c<e;c++){let d=i+c*o,h=c*3,u=a.getFloat32(d,!0),p=a.getFloat32(d+4,!0),f=a.getFloat32(d+8,!0);if(!Number.isFinite(u)||!Number.isFinite(p)||!Number.isFinite(f))return null;l[h]=u,l[h+1]=p,l[h+2]=f}return l}function Zp(r){let e=1/0,t=1/0,s=1/0,o=-1/0,i=-1/0,n=-1/0;for(let x=0;x<r.length;x+=3)e=Math.min(e,r[x]),t=Math.min(t,r[x+1]),s=Math.min(s,r[x+2]),o=Math.max(o,r[x]),i=Math.max(i,r[x+1]),n=Math.max(n,r[x+2]);if(!Number.isFinite(e)||o===e&&i===t&&n===s)return null;let a=(e+o)*.5,l=(t+i)*.5,c=(s+n)*.5,d=Math.sin(Jc),h=Math.cos(Jc),u=Math.sin(ed),p=Math.cos(ed),f=new Float32Array(r.length),m=1/0,y=1/0,g=-1/0,_=-1/0;for(let x=0;x<r.length;x+=3){let C=r[x]-a,S=r[x+1]-l,T=r[x+2]-c,M=C*h-T*d,D=C*d+T*h,P=S*p-D*u,I=S*u+D*p;f[x]=M,f[x+1]=P,f[x+2]=I,m=Math.min(m,M),y=Math.min(y,P),g=Math.max(g,M),_=Math.max(_,P)}let w=Math.max(g-m,_-y);if(!Number.isFinite(w)||w<=0)return null;let b=(m+g)*.5,v=(y+_)*.5;for(let x=0;x<f.length;x+=3)f[x]-=b,f[x+1]-=v;return{positions:f,scale:54/w}}function Qp(r,e,t,s){let o=t*(s/Kp),i=s*.5,n=[];for(let a=0;a+2<e.length;a+=3){let l=e[a]*3,c=e[a+1]*3,d=e[a+2]*3;if(l+2>=r.length||c+2>=r.length||d+2>=r.length)continue;let h=r[c]-r[l],u=r[c+1]-r[l+1],p=r[c+2]-r[l+2],f=r[d]-r[l],m=r[d+1]-r[l+1],y=r[d+2]-r[l+2],g=u*y-p*m,_=p*f-h*y,w=h*m-u*f,b=Math.hypot(g,_,w);if(b===0||w<=0)continue;let v=Math.max(0,(g*ni.x+_*ni.y+w*ni.z)/b);n.push({ax:i+r[l]*o,ay:i-r[l+1]*o,bx:i+r[c]*o,by:i-r[c+1]*o,cx:i+r[d]*o,cy:i-r[d+1]*o,depth:(r[l+2]+r[c+2]+r[d+2])/3,brightness:.45+v*.55})}return n}function Jp(r){return`rgb(${Math.round(ii.r*r)}, ${Math.round(ii.g*r)}, ${Math.round(ii.b*r)})`}function nd(r){let e=r,t=new Map;for(let n=0;n<e._activePasses.length;n++)t.set(e._activePasses[n],n);let s=Object.create(null),o=Object.create(null);for(let n=0;n<e._acquireAt.length;n++){let a=e._acquireAt[n];for(let l=0;l<a.length;l++)s[a[l]]=n}for(let n=0;n<e._releaseAt.length;n++){let a=e._releaseAt[n];for(let l=0;l<a.length;l++)o[a[l]]=n}let i=new Map;for(let n=0;n<e._passes.length;n++)i.set(e._passes[n],n);return{passes:e._passes.map(n=>{let a=t.get(n)??null;return{name:n.pass.name,description:n.pass.description??null,sceneWorkload:em(n.pass),active:a!==null,passIdx:a,isAnchored:n.isAnchored,finishedColors:n.finishedColors.map(l=>l._id),dependsOn:n.dependsOn.map(l=>i.get(l)),accesses:n.record.accesses.map(l=>({mode:l.mode,handleId:l.handle._id,handleKind:l.handle._kind,slot:l.binding?.slot,globalGroup:l.binding?l.binding.group===r.globalTextureBindings.opaqueColor.group:void 0,effectiveLoadOp:l.mode==="write_attachment"&&a!==null?e._effectiveLoadOp(l,a):null})),acquires:a!==null?e._acquireAt[a].slice():[],releases:a!==null?e._releaseAt[a].slice():[]}}),resources:e._resources.map((n,a)=>({id:a,kind:n.kind,type:n.type,isDefaultColor:a===r.defaultColor._id,isDefaultDepth:a===r.defaultDepth._id,firstUse:s[a]??null,lastUse:o[a]??null}))}}function em(r){return ad(r)?"shaded":r.bit===Y.SHADOW?"shadow":null}function tm(r,e,t,s){let o=nd(r._graph),i=new Set(o.passes.filter(g=>g.active&&g.sceneWorkload!==null).map(g=>g.name)),n=new Map,a=new Map,l=new Map,c=new Map,d=new Map,h=[],u=new Map,p=r._graph.passes;for(let g=0;g<p.length;g++){let _=p[g];_.bit!==void 0&&i.has(_.name)&&u.set(_.bit,_)}let f=r._meshPipe.batches;for(let g=0;g<f.length;g++){let _=f[g],w=new Set,b=new Set,v=new Set,x=new Set,C=[],S=0,T=0,M=0,D=0;for(let[P,I]of u){let A=_.drawLists[P];if(!A||A.view.count===0)continue;let B=rm(_,I,A,e,r);C.push(B.snapshot),d.set(B.state.key,B.state),S+=B.snapshot.renderableCount,T+=B.snapshot.drawCallCount,M+=B.snapshot.sourceInstanceCount,D=di(D,B.snapshot.drawnInstanceCount);for(let E=0;E<B.state.meshIds.length;E++){let G=A.view.items[A.view.renderableIndices[E]];am(G,n,a,l,c,s),w.add(G.uid),b.add(G.geometry.uid),v.add(G.material.uid);for(let V=0;V<G.material._textures.length;V++)x.add($s(G.material._textures[V]))}}h.push({id:_.uid,label:g===0?"scene":_.renderData.label||`batch ${g}`,slotCount:_.items.length,meshCount:w.size,submittedMeshCount:S,geometryCount:b.size,materialCount:v.size,textureCount:x.size,drawCallCount:T,sourceInstanceCount:M,drawnInstanceCount:D,passes:C})}let m=h.reduce((g,_)=>(g.meshCount+=_.meshCount,g.submittedMeshCount+=_.submittedMeshCount,g.drawCallCount+=_.drawCallCount,g.sourceInstanceCount+=_.sourceInstanceCount,g.drawnInstanceCount=di(g.drawnInstanceCount,_.drawnInstanceCount),g),{batchCount:h.length,meshCount:0,submittedMeshCount:0,geometryCount:0,materialCount:0,textureCount:0,drawCallCount:0,sourceInstanceCount:0,drawnInstanceCount:0});m.geometryCount=a.size,m.materialCount=l.size,m.textureCount=c.size;let y=r._pipes;for(let g=0;g<y.length;g++)m.drawCallCount+=y[g].drawCallCount?.()??0;return{snapshot:{version:5,captureId:t,graph:o,summary:m,batches:h,meshes:[...n.values()],geometries:[...a.values()],materials:[...l.values()],textures:[...c.values()]},states:d}}function rm(r,e,t,s,o){let i=e.bit,n=`${r.uid}:${i}`,a=new Map;for(let B=0;B<t.view.count;B++){let E=t.view.items[t.view.renderableIndices[B]];a.set(E.uid,cm(E,E._passCache[i]))}let l=im(t),c=l.flatMap(B=>B?[B.uid]:[]),d=t.commandList.bodyCount,h=d<t.commandList.count?t.drawData.drawCalls[d*5+4]:l.length,u=l.slice(h).flatMap(B=>B?[B.uid]:[]),p=e.pipe.renderer.type===He.WEBGPU,f=p?o._meshPipe.adaptor:null,m=ad(e),y=(m&&f?.cullResultFor(m.passUid,r))??(f&&i===Y.SHADOW?sm(f,o.lights,r):void 0),g=y?y.indirectDrawData.drawCalls:t.drawData.drawCalls,_=null,w=null,b=null;p&&i===Y.SHADOW?(_=f&&rd(f,o.lights,r,t,!0),w=f&&rd(f,o.lights,r,t,!1),b=f&&om(f,o.lights,r)):p&&m?.cacheable&&(_=y?.lastBundleDirtyId??-1,w=_,y?.direct&&(b=y.lastBundleCountsDirtyId));let v=_!==null,x={key:n,commandListDirtyId:t.commandList.dirtyId,rangesDirtyId:t.rangesDirtyId,bufferVersion:r.storeBuffer.bufferVersion,alwaysRebuild:hm(m),usesBundle:v,bundleDirtyId:v?t.gpuData.bundleDirtyId:null,lastBundleDirtyId:_,lastBundleCountsDirtyId:b,scheduledBundleDirtyId:w,pendingBundleCause:null,meshIds:c,tailMeshIds:u,meshes:a},C=s.get(n),S=dm(C,x),T=um(C,x,S),M=Dn(r,p&&m?.sort!=="distance"&&!y?.direct),D=null;M==="gpu"&&m?D=sd(t,r,l,o.camera.cullFrustum.planesData):M==="off"&&p&&(D=sd(t,r,l,null));let P=nm(t,l,g,D,M==="gpu"),I=0,A=0;for(let B=0;B<P.length;B++)I+=P[B].sourceInstanceCount,A=di(A,P[B].drawnInstanceCount);return{snapshot:{name:e.name,bit:i,renderableCount:t.view.count,drawCallCount:P.length,sourceInstanceCount:I,drawnInstanceCount:A,drawBuild:S,bundle:T,draws:P},state:x}}function sm(r,e,t){let s;for(let o=0;o<e.length;o++){let i=e[o];if(!ao(i))continue;let n=i._gpuShadowData.cascades,a=lr(i);for(let l=0;l<a;l++){let c=n?.[l];c?.needsRender&&(s=r.cullResultFor(c.uid,t))}}return s}function rd(r,e,t,s,o){let i=s.commandList.dirtyId,n=null;for(let a=0;a<e.length;a++){let l=e[a];if(!ao(l))continue;let c=l._gpuShadowData.cascades,d=lr(l);for(let h=0;h<d;h++){let u=c?.[h],p=u&&r.cullResultFor(u.uid,t);if(!p||!o&&!u.needsRender&&yn(l.shadow.update,h)===0)continue;let f=p.lastCommandListDirtyId===i?p.lastBundleDirtyId:-1;(n===null||f<n)&&(n=f)}}return n}function om(r,e,t){let s=null;for(let o=0;o<e.length;o++){let i=e[o],n=i._gpuShadowData?.cascades;if(!n)continue;let a=lr(i);for(let l=0;l<a;l++){let c=n[l],d=c&&r.cullResultFor(c.uid,t);d?.direct&&(s=(s??0)+d.lastBundleCountsDirtyId)}}return s}function im(r){let e=r.view,t=new Map;for(let i=0;i<e.count;i++){let n=e.items[e.renderableIndices[i]];t.set(n._storeIndex,n)}let s=r.records,o=[];for(let i=0;i<e.count;i++)o.push(t.get(s[i])??null);return o}function nm(r,e,t,s,o){let i=[],n=r.commandList.commands,a=r.commandList.count;for(let l=0;l<a;l++){let c=l*5,d=t[c+4],h=l+1<a?t[(l+1)*5+4]:r.view.count,u=Math.max(0,h-d),p=e.slice(d,d+u).flatMap(x=>x?[x]:[]),f=ci(p.map(x=>x.geometry.uid)),m=ci(p.map(x=>x.material.uid)),y=ci(p.flatMap(x=>x.material._textures.map(C=>$s(C)))),g=t[c],_=s?s[l]:o?null:t[c+1],w="exact";o&&(w=s?"cpu-mirror":"gpu-readback-required");let b=String(n[l].topology),v=mm(g,b);i.push({index:l,sourceMeshIds:p.map(x=>x.uid),geometryIds:f,materialIds:m,textureIds:y,renderGeometryId:pm(n[l].geometry),topology:b,batchKey:n[l].batchKey,form:n[l].merged?"merged":n[l].batchBindGroup?"direct":"no-material",indexCount:g,firstIndex:t[c+2],baseVertex:t[c+3],firstInstance:d,sourceInstanceCount:u,drawnInstanceCount:_,drawnInstanceCountStatus:w,sourceTriangleCount:v===null?null:v*u,drawnTriangleCount:v===null||_===null?null:v*_})}return i}function sd(r,e,t,s){let o=r.commandList.count,i=new Uint32Array(o),n=r.drawData.drawCalls,a=r.gpuData.instanceBuffer.data,l=e.storeBuffer.u32Data,c=e.storeBuffer.stride,d=s&&Mn(s,e.storeBuffer.data);for(let h=0;h<o;h++){let u=n[h*5+4],p=h+1<o?n[(h+1)*5+4]:r.view.count,f=0;for(let m=u;m<p;m++){if(l[a[m]*c+19]===0)continue;if(!d){f++;continue}let y=t[m];if(!y)continue;let g=y.boundingSphere,_=g.radius,w=!0;if(_>=0){let b=g.center;for(let v=0;v<24;v+=4)if(d[v]*b.x+d[v+1]*b.y+d[v+2]*b.z+d[v+3]<-_){w=!1;break}}w&&f++}i[h]=f}return i}function am(r,e,t,s,o,i){if(e.has(r.uid)||e.set(r.uid,{id:r.uid,label:ld(r),type:li(r),geometryId:r.geometry.uid,materialId:r.material.uid,visible:r._worldVisible!==0}),t.has(r.geometry.uid)||(i?.(r.geometry),t.set(r.geometry.uid,{id:r.geometry.uid,type:li(r.geometry),vertexCount:r.geometry.vertexCount,indexCount:r.geometry.indexBuffer?.data.length??0,topology:String(r.geometry.topology),dynamic:r.geometry.dynamic})),!s.has(r.material.uid)){let n=new Map;for(let a in r.material._slotByName)n.set(r.material._slotByName[a],a);s.set(r.material.uid,{id:r.material.uid,type:li(r.material),textures:r.material._textures.map((a,l)=>(lm(a,o),{slot:l,name:n.get(l)??null,textureId:$s(a)}))})}}function lm(r,e){let t=$s(r);if(e.has(t))return;let s=r.source;e.set(t,{id:t,sourceId:s.uid,label:ld(r)??s.label??null,width:s.width??0,height:s.height??0,format:s.format??null,mipLevelCount:s.mipLevelCount??1})}function cm(r,e){return{geometryId:r.geometry.uid,materialId:r.material.uid,textureSourceIds:r.material._textures.map(t=>t.source.uid),shader:e.shader,batchKey:e.batchKey}}function od(r,e,t){let s=new Set(e.meshIds),o=new Set(t.meshIds),i=t.meshIds.filter(a=>!s.has(a)),n=e.meshIds.filter(a=>!o.has(a));i.length>0&&r.push({code:"mesh-added",meshIds:i}),n.length>0&&r.push({code:"mesh-removed",meshIds:n})}function dm(r,e){if(e.alwaysRebuild)return{status:"dynamic",commandListDirtyId:e.commandListDirtyId,causes:[]};if(!r)return{status:"first-capture",commandListDirtyId:e.commandListDirtyId,causes:[{code:"first-capture"}]};if(r.commandListDirtyId===e.commandListDirtyId){if(r.rangesDirtyId===e.rangesDirtyId)return{status:"reused",commandListDirtyId:e.commandListDirtyId,causes:[]};let l=[];return od(l,r,e),e.tailMeshIds.length>0&&l.push({code:"tail",meshIds:e.tailMeshIds}),{status:"repacked",commandListDirtyId:e.commandListDirtyId,causes:l}}let t=[];r.bufferVersion!==e.bufferVersion&&t.push({code:"batch-buffer-grew",previous:r.bufferVersion,current:e.bufferVersion}),od(t,r,e);let s=[],o=[],i=[],n=[],a=[];for(let[l,c]of e.meshes){let d=r.meshes.get(l);d&&(d.geometryId!==c.geometryId&&s.push(l),d.materialId!==c.materialId&&o.push(l),id(d.textureSourceIds,c.textureSourceIds)||i.push(l),d.shader!==c.shader&&n.push(l),d.batchKey!==c.batchKey&&a.push(l))}return s.length>0&&t.push({code:"geometry-changed",meshIds:s}),o.length>0&&t.push({code:"material-changed",meshIds:o}),i.length>0&&t.push({code:"texture-changed",meshIds:i}),n.length>0&&t.push({code:"shader-changed",meshIds:n}),a.length>0&&t.push({code:"pipeline-changed",meshIds:a}),t.length===0&&!id(r.meshIds,e.meshIds)&&t.push({code:"order-changed"}),t.length===0&&t.push({code:"unknown"}),{status:"rebuilt",commandListDirtyId:e.commandListDirtyId,causes:t}}function um(r,e,t){if(!e.usesBundle)return{status:"not-used",bundleDirtyId:null,lastBundleDirtyId:null,causes:[]};let s={bundleDirtyId:e.bundleDirtyId,lastBundleDirtyId:e.lastBundleDirtyId};if(!r?.usesBundle)return{...s,status:"first-capture",causes:[{code:"first-capture"}]};let o=t.status==="rebuilt"?"draws-rebuilt":r.pendingBundleCause??"bundle-only-change";e.bundleDirtyId!==e.lastBundleDirtyId&&(e.pendingBundleCause=o);let i=e.scheduledBundleDirtyId;return i===null?{...s,status:"reused",causes:[]}:e.bundleDirtyId!==i?{...s,status:"invalidated",causes:[{code:o}]}:t.status==="rebuilt"||r.scheduledBundleDirtyId!==null&&i!==r.scheduledBundleDirtyId||e.lastBundleDirtyId>r.lastBundleDirtyId?{...s,status:"recorded",causes:[{code:o}]}:e.lastBundleCountsDirtyId!==null&&e.lastBundleCountsDirtyId!==r.lastBundleCountsDirtyId?{...s,status:"recorded",causes:[{code:"counts-changed"}]}:{...s,status:"reused",causes:[]}}function ad(r){let e=r._drawOptions;return e?.mode===Oe.SHADED?e:void 0}function hm(r){return r!==void 0&&r.sort==="key"&&!r.cacheable}function $s(r){return r.uid??r.source.uid}function pm(r){return r?r.uid??null:null}function ld(r){let e=r.label;return typeof e=="string"&&e.length>0?e:null}function li(r){return r.constructor?.name||"Object"}function mm(r,e){return e==="triangle-list"?Math.floor(r/3):e==="triangle-strip"?Math.max(0,r-2):null}function ci(r){return[...new Set(r)]}function id(r,e){if(r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t]!==e[t])return!1;return!0}function di(r,e){return r===null||e===null?null:r+e}var ui=class{_getView;_previous=new Map;_captureId=0;constructor(r){let{view:e}=r;this._getView=typeof e=="function"?e:()=>e}capture(r){let e=this._getView();if(!e?._graph)return null;let t=tm(e,this._previous,++this._captureId,r);return this._previous=t.states,t.snapshot}reset(){this._previous.clear(),this._captureId=0}};var cd=class hi{static defaultOptions={maxFrames:3600};_maxFrames=0;_frames=[];_active=!1;_startedAt=0;_stoppedAt=0;_stopReason=null;constructor(e={}){let t=hi.defaultOptions.maxFrames,{maxFrames:s}={...hi.defaultOptions,...$(e)};this._maxFrames=Math.max(1,Math.floor(Number.isFinite(s)?s:t))}get active(){return this._active}get frames(){return this._frames}get maxFrames(){return this._maxFrames}start(e=performance.now()){this._frames.length=0,this._active=!0,this._startedAt=e,this._stoppedAt=e,this._stopReason=null}record(e,t=performance.now()){if(!this._active)return"inactive";let s=fm(e);return this._frames.push({index:this._frames.length,elapsedMs:Math.max(0,t-this._startedAt),drawRebuiltBatchPassCount:s.drawRebuilt,dynamicDrawBatchPassCount:s.dynamicDraw,bundleRecordedBatchPassCount:s.bundleRecorded,bundleInvalidatedBatchPassCount:s.bundleInvalidated,firstCaptureBatchPassCount:s.firstCapture,snapshot:e}),this._stoppedAt=t,this._frames.length<this._maxFrames?"recorded":(this.stop(t,"frame-limit"),"frame-limit")}stop(e=performance.now(),t="manual"){this._active&&(this._active=!1,this._stoppedAt=e,this._stopReason=t)}toJSON(){return{version:2,frameCount:this._frames.length,durationMs:Math.max(0,this._stoppedAt-this._startedAt),stopReason:this._stopReason,frames:this._frames.slice()}}};function fm(r){let e=0,t=0,s=0,o=0,i=0;for(let n of r.batches)for(let a of n.passes)a.drawBuild.status==="rebuilt"?s++:a.drawBuild.status==="dynamic"?o++:a.drawBuild.status==="first-capture"&&i++,a.bundle.status==="recorded"?t++:a.bundle.status==="invalidated"&&e++;return{bundleInvalidated:e,bundleRecorded:t,drawRebuilt:s,dynamicDraw:o,firstCapture:i}}var gm={active:"active",dynamic:"draws dynamic","first-capture":"baseline","no-draws":"no draws",rebuilt:"draws rebuilt",repacked:"draws repacked",reused:"draws reused",skipped:"skipped"},_m={"first-capture":"bundle baseline",invalidated:"bundle pending","not-used":"no bundle",recorded:"bundle recorded",reused:"bundle reused"},xm={"bundle-only-change":"Draw data was reused; bundle-only GPU state changed.","counts-changed":"A visibility or culling change moved the instance counts baked into the direct draws.","draws-rebuilt":"The draw rebuild required a fresh bundle recording.","first-capture":"Baseline captured; prior bundle activity is unknown."},bm=`
.p3d-debug__toolbar{display:flex;align-items:center;gap:5px;margin-bottom:8px}
.p3d-debug__title{color:#9fd9ff;font-weight:700;flex:1;white-space:nowrap}
.p3d-debug__button{font:inherit;color:#dceeff;background:#263747;border:1px solid #46647d;border-radius:4px;padding:2px 7px;cursor:pointer}
.p3d-debug__button:hover{background:#30485c}.p3d-debug__button--active{color:#17191d;background:#9fd9ff;border-color:#9fd9ff}.p3d-debug__button--active:disabled{opacity:1;cursor:default}
.p3d-debug__button--recording{color:#fff;background:#8e2d3b;border-color:#e45d70}.p3d-debug__button--recording:hover{background:#a63849}
.p3d-debug__button:disabled{opacity:.35;cursor:default}
.p3d-debug__tabs{display:flex;gap:4px;flex:0 0 auto;margin-bottom:8px}.p3d-debug__tab{min-width:100px;text-align:center}
.p3d-debug__summary{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;margin-bottom:8px}
.p3d-debug__metric{background:rgba(255,255,255,.055);border-radius:4px;padding:5px 6px;min-width:0}
.p3d-debug__metric-value{display:block;color:#fff;font-size:12px;font-weight:700;overflow:hidden;text-overflow:ellipsis}
.p3d-debug__metric-label{display:block;color:#8796a3;font-size:8px;text-transform:uppercase;letter-spacing:.05em}
.p3d-debug__row{display:flex;align-items:center;gap:6px}.p3d-debug__row--spread{justify-content:space-between}
.p3d-debug__pass-name{font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.p3d-debug__status{font-size:8px;font-weight:700;text-transform:uppercase;padding:1px 4px;border-radius:3px;white-space:nowrap}
.p3d-debug__status-group{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:3px}
.p3d-debug__status--rebuilt{color:#251a05;background:#ffbf5b}.p3d-debug__status--repacked{color:#0d2514;background:#b5e48c}.p3d-debug__status--reused{color:#0d2514;background:#7ad27a}
.p3d-debug__status--dynamic{color:#c9bfd9;background:#3a3344}.p3d-debug__status--first-capture{color:#102434;background:#9fd9ff}.p3d-debug__status--active{color:#0d2514;background:#7ad27a}.p3d-debug__status--no-draws{color:#aaa;background:#444}.p3d-debug__status--skipped{color:#788691;background:#2b3035}
.p3d-debug__status--bundle-recorded{color:#21142f;background:#c79aff}.p3d-debug__status--bundle-reused{color:#a9b3bd;background:#343b43}.p3d-debug__status--bundle-invalidated{color:#30131e;background:#ff91b5}.p3d-debug__status--bundle-first-capture{color:#102434;background:#9fd9ff}.p3d-debug__status--bundle-not-used{color:#788691;background:#2b3035}
.p3d-debug__subtle{color:#8796a3;font-size:9px}
.p3d-debug__access{font-size:9px;margin-top:1px}
.p3d-debug__timeline{flex:0 0 auto;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.08);border-radius:5px;padding:6px 8px;margin-bottom:8px}
.p3d-debug__timeline-head{display:flex;align-items:center;gap:6px}.p3d-debug__timeline-label{flex:1;text-align:center;color:#dceeff}
.p3d-debug__timeline-range{display:block;width:100%;margin:5px 0 2px;accent-color:#9fd9ff;cursor:ew-resize}
.p3d-debug__timeline-range:disabled{cursor:default;opacity:.7}.p3d-debug__timeline-markers{position:relative;height:4px;background:#303943;border-radius:2px;margin:0 2px}
.p3d-debug__timeline-marker{position:absolute;top:0;width:2px;height:4px;background:#ffbf5b}.p3d-debug__timeline-marker--bundle{background:#c79aff}.p3d-debug__timeline-marker--first{background:#9fd9ff}
.p3d-debug__recording-dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:#e45d70;box-shadow:0 0 7px #e45d70;margin-right:5px}
.p3d-debug__workspace{display:grid;grid-template-columns:210px minmax(390px,1.2fr) minmax(330px,1fr);gap:8px;flex:1;min-height:0}
.p3d-debug__panel{background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.08);border-radius:5px;overflow:auto;min-height:0}
.p3d-debug__panel-title{position:sticky;top:0;z-index:1;background:#181a20;color:#9fd9ff;font-weight:700;padding:7px 8px;border-bottom:1px solid rgba(255,255,255,.09)}
.p3d-debug__pass-button{display:block;width:100%;font:inherit;text-align:left;color:#ddd;background:transparent;border:0;border-bottom:1px solid rgba(255,255,255,.055);padding:7px 8px;cursor:pointer}
.p3d-debug__pass-button:hover{background:rgba(255,255,255,.06)}.p3d-debug__pass-button--selected{background:rgba(80,160,220,.18);box-shadow:inset 2px 0 #9fd9ff}
.p3d-debug__pass-button--inactive{opacity:.4}.p3d-debug__pass-stats{display:block;color:#8796a3;font-size:9px;margin-top:2px}
.p3d-debug__pass-description{display:block;color:#aebbc6;font-size:9px;line-height:1.3;margin-top:4px}.p3d-debug__pass-button .p3d-debug__pass-description{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.p3d-debug__batch-head,.p3d-debug__batch-row{display:grid;grid-template-columns:minmax(76px,1.4fr) 76px 76px 48px 44px 40px 40px 40px 58px;gap:4px;align-items:center;padding:6px 8px}
.p3d-debug__batch-head{position:sticky;top:32px;z-index:1;color:#8796a3;background:#181a20;font-size:8px;text-transform:uppercase;border-bottom:1px solid rgba(255,255,255,.09)}
.p3d-debug__batch-row{color:#ddd;border:0;border-bottom:1px solid rgba(255,255,255,.055);background:transparent;font:inherit;text-align:left;width:100%;cursor:pointer}
.p3d-debug__batch-row:hover{background:rgba(255,255,255,.055)}.p3d-debug__batch-row--selected{background:rgba(80,160,220,.15)}
.p3d-debug__cell-number{text-align:right;color:#dfefff}.p3d-debug__section{padding:8px;border-bottom:1px solid rgba(255,255,255,.08)}
.p3d-debug__section-title{color:#9fd9ff;font-weight:700;margin-bottom:5px}.p3d-debug__facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px}
.p3d-debug__cause{padding:4px 6px;margin:3px 0;border-left:2px solid #ffbf5b;background:rgba(255,191,91,.08);color:#f2d49c}
.p3d-debug__cause--bundle{border-left-color:#c79aff;background:rgba(199,154,255,.08);color:#dcc7f7}
.p3d-debug__draw-row{display:grid;grid-template-columns:28px 78px 82px 45px 45px 1fr;gap:4px;align-items:center;width:100%;font:inherit;color:#ddd;background:transparent;border:0;border-bottom:1px solid rgba(255,255,255,.055);padding:5px 2px;cursor:pointer;text-align:left}
.p3d-debug__draw-row:hover{background:rgba(255,255,255,.055)}.p3d-debug__draw-row--selected{background:rgba(80,160,220,.15)}
.p3d-debug__count-source{color:#8796a3}.p3d-debug__count-arrow{color:#66737f;padding:0 3px}.p3d-debug__count-drawn{color:#dfefff}
.p3d-debug__draw-details{padding:8px 8px 10px 12px;background:rgba(80,160,220,.055);border-left:2px solid #6fb5e3;border-bottom:1px solid rgba(255,255,255,.08)}
.p3d-debug__geometry-cell{display:flex;align-items:center;gap:3px;min-height:24px}.p3d-debug__geometry-mini{display:flex;align-items:center;justify-content:center;width:24px;height:24px;flex:0 0 24px;background:#141820;border:1px solid rgba(255,255,255,.08);border-radius:3px;overflow:hidden}.p3d-debug__geometry-mini canvas{display:block;width:24px;height:24px}.p3d-debug__geometry-more{color:#8796a3;font-size:9px}
.p3d-debug__resource{padding:4px 0;border-bottom:1px solid rgba(255,255,255,.045)}.p3d-debug__resource:last-child{border-bottom:0}
.p3d-debug__geometry-card{display:flex;align-items:center;gap:8px;min-height:58px}.p3d-debug__geometry-thumbnail{display:flex;align-items:center;justify-content:center;width:56px;height:56px;flex:0 0 56px;background:#141820;border:1px solid rgba(255,255,255,.08);border-radius:4px;overflow:hidden}
.p3d-debug__geometry-thumbnail canvas{display:block;width:56px;height:56px}.p3d-debug__geometry-placeholder{color:#697783;font-size:9px;text-align:center;padding:4px}.p3d-debug__geometry-details{min-width:0}
.p3d-debug__resource-title{color:#e7f3ff}.p3d-debug__empty{color:#8796a3;padding:10px}.p3d-debug__copy-status{color:#7ad27a;font-size:9px}
.p3d-debug__idle{display:flex;flex-direction:column;gap:6px}.p3d-debug__idle .p3d-debug__toolbar{margin-bottom:0}
.p3d-debug__graph-view{display:flex;flex-direction:column;flex:1;min-height:0}.p3d-debug__graph-layout{display:grid;grid-template-columns:minmax(420px,1.35fr) minmax(360px,1fr);gap:8px;flex:1;min-height:0}
.p3d-debug__graph-pass{padding:8px;border-bottom:1px solid rgba(255,255,255,.065)}.p3d-debug__graph-pass:last-child{border-bottom:0}.p3d-debug__graph-pass--skipped{opacity:.45}
.p3d-debug__graph-pass-index{color:#66737f;min-width:24px}.p3d-debug__graph-kind{color:#8796a3;font-size:8px;text-transform:uppercase;letter-spacing:.05em}
.p3d-debug__graph-links{display:flex;flex-wrap:wrap;gap:4px;margin-top:5px}.p3d-debug__graph-link{color:#b9c7d2;background:rgba(255,255,255,.055);border-radius:3px;padding:2px 5px;font-size:9px}.p3d-debug__graph-link--skipped{color:#788691;text-decoration:line-through}.p3d-debug__graph-anchor{color:#ffcc66;background:rgba(255,204,102,.1);border-radius:3px;padding:1px 4px;font-size:8px;text-transform:uppercase}
.p3d-debug__graph-events{color:#8796a3;font-size:9px;margin-top:4px}.p3d-debug__resource-head,.p3d-debug__resource-row{display:grid;grid-template-columns:minmax(100px,1fr) 62px 58px minmax(120px,1.4fr);gap:6px;align-items:center;padding:6px 8px}
.p3d-debug__resource-head{position:sticky;top:32px;z-index:1;color:#8796a3;background:#181a20;font-size:8px;text-transform:uppercase;border-bottom:1px solid rgba(255,255,255,.09)}.p3d-debug__resource-row{border-bottom:1px solid rgba(255,255,255,.055)}
.p3d-debug__lifetime{position:relative;height:8px;background:#2d343d;border-radius:4px;overflow:hidden}.p3d-debug__lifetime-bar{position:absolute;top:0;height:100%;min-width:2px;background:#6fb5e3;border-radius:4px}.p3d-debug__lifetime-external{color:#8796a3;font-size:9px}
`,vm=class hd{static defaultOptions={autoUpdate:!0};_getView;_container;_style=document.createElement("style");_debugger;_geometryThumbnails=new ai;_captureGeometry=e=>{this._geometryThumbnails.getThumbnail(e)};_recording;_snapshot=null;_collapsed=!1;_reviewView="workload";_selectedPass=null;_selectedBatch=null;_selectedDraw=null;_selectedFrame=null;_copyStatus="";_autoUpdate=!1;_renderer=null;_hooked=!1;_destroyed=!1;_postrenderListener={postrender:e=>{e.target===this._renderer.view.renderTarget&&this.refresh()}};constructor(e){let{view:t,parent:s,maxRecordedFrames:o,autoUpdate:i,renderer:n}={...hd.defaultOptions,...$(e)};this._getView=typeof t=="function"?t:()=>t,this._debugger=new ui({view:this._getView}),this._recording=new cd({maxFrames:o}),this._container=document.createElement("div"),this._style.textContent=bm,this._applyContainerStyle(),(s??document.body).appendChild(this._container),this._renderIdle(!!this._getView()?._graph),this._autoUpdate=i,this.renderer=n??null}get autoUpdate(){return this._autoUpdate}set autoUpdate(e){this._autoUpdate=e,this._syncHook()}get renderer(){return this._renderer}set renderer(e){this._destroyed||e===this._renderer||(this._renderer?.runners.postrender.remove(this._postrenderListener),this._hooked=!1,this._renderer=e,this._syncHook())}refresh(){if(!this._recording.active){this._snapshot||this._renderIdle(!!this._getView()?._graph);return}if(!(!this._getView()||!this._captureRecordingFrame())){if(this._recording.active){let e=this._container.querySelector(".p3d-debug__button--recording");e&&(e.textContent=`Stop \xB7 ${ye(this._recording.frames.length)}`);return}this._renderCurrent()}}destroy(){this._destroyed||(this._destroyed=!0,this._syncHook(),this._renderer=null,this._debugger.reset(),this._geometryThumbnails=null,this._container.remove())}_syncHook(){let e=!!this._renderer&&this._autoUpdate&&!this._destroyed;e!==this._hooked&&(this._hooked=e,e?this._renderer.runners.postrender.add(this._postrenderListener):this._renderer?.runners.postrender.remove(this._postrenderListener))}_applyContainerStyle(){let e=this._container.style;e.position="fixed",e.top="8px",e.right="8px",e.boxSizing="border-box",e.overflow="hidden",e.background="rgba(20, 20, 25, 0.96)",e.color="#e6e6e6",e.font="11px / 1.4 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",e.padding="8px 10px",e.border="1px solid rgba(255,255,255,0.12)",e.borderRadius="6px",e.zIndex="9999",e.userSelect="text",e.boxShadow="0 8px 32px rgba(0,0,0,.35)",this._applyModeStyle(!1)}_applyModeStyle(e){let t=this._container.style;e?(t.display="flex",t.flexDirection="column",t.left="12px",t.right="12px",t.bottom="12px",t.width="auto",t.minWidth="0",t.maxWidth="none",t.maxHeight="none",t.overflowY="hidden"):(t.display="block",t.flexDirection="",t.left="auto",t.bottom="auto",t.width="230px",t.minWidth="0",t.maxWidth="calc(100vw - 16px)",t.maxHeight="calc(100vh - 16px)",t.overflowY="auto")}_renderIdle(e){let t=e?"idle":"not-ready";if(this._container.dataset.debugState===t)return;let{shell:s,toolbar:o}=this._beginShell(t);o.appendChild(k("div","p3d-debug__title","RenderGraph Debugger"));let i=this._button("Record",()=>this._startRecording());i.disabled=!e,o.appendChild(i),s.appendChild(k("div","p3d-debug__subtle",e?"Ready. No render data is captured until recording starts.":"RenderGraph \u2014 not yet initialised"))}_renderCurrent(){if(this._recording.active){this._renderRecording();return}if(!this._snapshot){this._renderIdle(!!this._getView()?._graph);return}if(this._collapsed){this._renderCollapsed();return}this._applyModeStyle(!0),this._clear(),this._container.dataset.debugState="snapshot",this._container.appendChild(this._renderToolbar(this._snapshot)),this._container.appendChild(this._renderReviewTabs());let e=this._reviewView==="render-graph"?this._graphMetrics(this._snapshot.graph):void 0;this._recording.frames.length>0&&this._container.appendChild(this._renderTimeline(e)),this._reviewView==="workload"?(this._container.appendChild(this._renderSummary(this._snapshot)),this._container.appendChild(this._renderWorkspace(this._snapshot))):this._container.appendChild(this._renderGraphView(this._snapshot,e))}_renderCollapsed(){let{toolbar:e}=this._beginShell("collapsed");this._container.style.width="auto",e.appendChild(this._button("Open Debugger",()=>{this._collapsed=!1}))}_renderRecording(){let{shell:e,toolbar:t}=this._beginShell("recording"),s=k("div","p3d-debug__title");s.appendChild(k("span","p3d-debug__recording-dot")),s.appendChild(document.createTextNode("Recording")),t.appendChild(s);let o=this._button(`Stop \xB7 ${ye(this._recording.frames.length)}`,()=>this._stopRecording());o.classList.add("p3d-debug__button--recording"),t.appendChild(o),e.appendChild(k("div","p3d-debug__subtle","Capturing every frame. Stop to review the recording."))}_beginShell(e){this._applyModeStyle(!1),this._clear(),this._container.dataset.debugState=e;let t=k("div","p3d-debug__idle"),s=k("div","p3d-debug__toolbar");return t.appendChild(s),this._container.appendChild(t),{shell:t,toolbar:s}}_clear(){this._container.replaceChildren(this._style)}_renderToolbar(e){let t=k("div","p3d-debug__toolbar");return t.appendChild(k("div","p3d-debug__title",`${this._reviewView==="workload"?"Workload":"Render Graph"} \xB7 Capture ${e.captureId}`)),this._copyStatus&&t.appendChild(k("span","p3d-debug__copy-status",this._copyStatus)),this._recording.frames.length>0&&t.appendChild(this._button("Copy Recording",()=>this._copyJSON(this._recording.toJSON(),"Recording copied"))),t.appendChild(this._button("Copy Frame",()=>this._copyJSON(e,"Frame copied"))),t.appendChild(this._button("Record",()=>this._startRecording())),t.appendChild(this._button("Hide",()=>{this._collapsed=!0})),t}_renderReviewTabs(){let e=k("div","p3d-debug__tabs");e.setAttribute("role","tablist");for(let[t,s]of[["workload","Workload"],["render-graph","Render Graph"]]){let o=this._button(s,()=>{this._reviewView=t,this._copyStatus="",t==="workload"&&this._normalizeSelection()});o.classList.add("p3d-debug__tab"),o.setAttribute("role","tab"),o.setAttribute("aria-selected",String(this._reviewView===t)),this._reviewView===t&&(o.classList.add("p3d-debug__button--active"),o.disabled=!0),e.appendChild(o)}return e}_renderSummary(e){let t=k("div","p3d-debug__summary");return t.appendChild(this._metric("Batches",e.summary.batchCount)),t.appendChild(this._metric("Draws",e.summary.drawCallCount)),t.appendChild(this._metric("Meshes",e.summary.meshCount)),t.appendChild(this._metric("Instances",e.summary.drawnInstanceCount??`${ye(e.summary.sourceInstanceCount)} src`)),t.appendChild(this._metric("Triangles",this._snapshotTriangles(e))),t}_renderTimeline(e){let t=this._recording.frames,s=t.length-1,o=this._selectedFrame??s,i=t[o],n=k("div","p3d-debug__timeline"),a=k("div","p3d-debug__timeline-head"),l=this._reviewView==="workload",c=l?this._findWorkChangeFrame(o,-1):o-1,d=-1;l?d=this._findWorkChangeFrame(o,1):o<s&&(d=o+1);let h=this._button(l?"\u2039 Change":"\u2039 Frame",()=>this._selectRecordedFrame(c)),u=this._button(l?"Change \u203A":"Frame \u203A",()=>this._selectRecordedFrame(d));h.disabled=c<0,u.disabled=d<0,a.appendChild(h);let p=k("div","p3d-debug__timeline-label"),f=o===0?`Baseline \xB7 Frame 1/${t.length}`:`Frame ${o+1}/${t.length}`,m=l?this._workloadFrameDetail(i):`${e.activePasses.length}/${i.snapshot.graph.passes.length} active \xB7 ${i.snapshot.graph.resources.length} resources`;p.appendChild(document.createTextNode(`${f} \xB7 ${ym(i.elapsedMs)} \xB7 ${m}`)),a.appendChild(p),a.appendChild(u),n.appendChild(a);let y=k("input","p3d-debug__timeline-range");if(y.type="range",y.min="0",y.max=String(s),y.step="1",y.value=String(o),y.disabled=t.length<2,y.setAttribute("aria-label","Recorded frame"),y.onchange=()=>{this._selectRecordedFrame(Number(y.value)),this._renderCurrent()},y.onwheel=g=>{if(t.length<2)return;g.preventDefault(),g.stopPropagation();let _=g.deltaY>0||g.deltaX>0?1:-1;this._selectRecordedFrame(Math.max(0,Math.min(s,o+_))),this._renderCurrent()},n.appendChild(y),l){let g=k("div","p3d-debug__timeline-markers"),_=Math.max(1,s);for(let w=0;w<t.length;w++){let b=t[w],v=b.drawRebuiltBatchPassCount>0,x=b.bundleRecordedBatchPassCount>0||b.bundleInvalidatedBatchPassCount>0;if(!v&&!x&&b.firstCaptureBatchPassCount===0)continue;let C=k("span",`p3d-debug__timeline-marker${v?"":x?" p3d-debug__timeline-marker--bundle":" p3d-debug__timeline-marker--first"}`);C.style.left=`${w/_*100}%`;let S=[];v&&S.push(_t(b.drawRebuiltBatchPassCount,"draw rebuild")),b.bundleRecordedBatchPassCount>0&&S.push(_t(b.bundleRecordedBatchPassCount,"bundle recording")),b.bundleInvalidatedBatchPassCount>0&&S.push(_t(b.bundleInvalidatedBatchPassCount,"pending bundle")),C.title=`Frame ${w+1}: ${S.length>0?S.join(" \xB7 "):"first capture"}`,g.appendChild(C)}n.appendChild(g)}return n}_renderGraphView(e,t){let s=k("div","p3d-debug__graph-view");s.appendChild(this._renderGraphSummary(e.graph,t));let o=k("div","p3d-debug__graph-layout");return o.appendChild(this._renderGraphPasses(e.graph)),o.appendChild(this._renderGraphResources(e.graph,t.activePasses)),s.appendChild(o),s}_renderGraphSummary(e,t){let s=k("div","p3d-debug__summary");return s.appendChild(this._metric("Active passes",t.activePasses.length)),s.appendChild(this._metric("Skipped passes",t.skippedPasses)),s.appendChild(this._metric("Resources",e.resources.length)),s.appendChild(this._metric("Transient",t.transientResources)),s.appendChild(this._metric("Imported",t.importedResources)),s}_graphMetrics(e){let t=e.passes.filter(o=>o.active),s=e.resources.filter(o=>o.kind==="transient").length;return{activePasses:t,importedResources:e.resources.length-s,skippedPasses:e.passes.length-t.length,transientResources:s}}_renderGraphPasses(e){let t=k("div","p3d-debug__panel");t.appendChild(k("div","p3d-debug__panel-title","Declared Passes & Dependencies"));for(let s=0;s<e.passes.length;s++){let o=e.passes[s],i=k("div",`p3d-debug__graph-pass${o.active?"":" p3d-debug__graph-pass--skipped"}`),n=k("div","p3d-debug__row p3d-debug__row--spread"),a=k("div","p3d-debug__row"),l=k("span","p3d-debug__graph-pass-index",`D${s}`);l.title="Declaration order",a.appendChild(l);let c=k("span","p3d-debug__graph-pass-index",`E${o.passIdx??"\u2014"}`);c.title="Active execution order",a.appendChild(c),a.appendChild(k("span","p3d-debug__pass-name",o.name)),a.appendChild(k("span","p3d-debug__graph-kind",o.sceneWorkload===null?"graph operation":`${o.sceneWorkload} scene`)),o.isAnchored&&a.appendChild(k("span","p3d-debug__graph-anchor","anchored output")),o.finishedColors.length>0&&a.appendChild(k("span","p3d-debug__graph-anchor","finishes a colour")),n.appendChild(a),n.appendChild(this._status(o.active?"active":"skipped")),i.appendChild(n),o.description&&i.appendChild(k("div","p3d-debug__pass-description",o.description));let d=k("div","p3d-debug__graph-links");if(o.dependsOn.length===0)d.appendChild(k("span","p3d-debug__graph-link","no dependencies"));else for(let h=0;h<o.dependsOn.length;h++){let u=e.passes[o.dependsOn[h]],p=u?.active?"active":"skipped";d.appendChild(k("span",`p3d-debug__graph-link${p==="skipped"?" p3d-debug__graph-link--skipped":""}`,`\u2190 ${u?.name??"?"} \xB7 ${p}`))}i.appendChild(d);for(let h=0;h<o.accesses.length;h++)i.appendChild(this._renderAccessLine(e,o.accesses[h]));for(let[h,u]of[["Acquire",o.acquires],["Release",o.releases]])u.length>0&&i.appendChild(k("div","p3d-debug__graph-events",`${h}: ${u.map(p=>this._resourceName(e,p)).join(", ")}`));t.appendChild(i)}return t}_renderGraphResources(e,t){let s=k("div","p3d-debug__panel");s.appendChild(k("div","p3d-debug__panel-title","Resource Lifetimes"));let o=k("div","p3d-debug__resource-head");for(let n of["Resource","Kind","Type","Lifetime"])o.appendChild(k("span","",n));s.appendChild(o);let i=Math.max(1,t.length);for(let n=0;n<e.resources.length;n++){let a=e.resources[n],l=k("div","p3d-debug__resource-row");if(l.appendChild(k("span","p3d-debug__resource-title",this._resourceName(e,a.id))),l.appendChild(k("span","p3d-debug__subtle",a.kind)),l.appendChild(k("span","p3d-debug__subtle",a.type)),a.firstUse===null||a.lastUse===null)l.appendChild(k("span","p3d-debug__lifetime-external",a.kind==="imported"?"external":"unused this frame"));else{let c=k("span","p3d-debug__lifetime");c.title=`${t[a.firstUse]?.name??`active pass ${a.firstUse}`} \u2192 ${t[a.lastUse]?.name??`active pass ${a.lastUse}`}`;let d=k("span","p3d-debug__lifetime-bar");d.style.left=`${a.firstUse/i*100}%`,d.style.width=`${(a.lastUse-a.firstUse+1)/i*100}%`,c.appendChild(d),l.appendChild(c)}s.appendChild(l)}return s}_renderWorkspace(e){let t=k("div","p3d-debug__workspace");return t.appendChild(this._renderPassList(e)),t.appendChild(this._renderBatchTable(e)),t.appendChild(this._renderInspector(e)),t}_renderPassList(e){let t=k("div","p3d-debug__panel");t.appendChild(k("div","p3d-debug__panel-title","Scene Passes"));let s=this._workloadPasses(e);if(s.length===0)return t.appendChild(k("div","p3d-debug__empty","No shaded or shadow scene passes in this frame.")),t;for(let o=0;o<s.length;o++){let i=s[o],n=this._passMetrics(e,i.name),a=k("button",`p3d-debug__pass-button${i.name===this._selectedPass?" p3d-debug__pass-button--selected":""}${i.active?"":" p3d-debug__pass-button--inactive"}`);a.type="button",a.appendChild(k("span","p3d-debug__row p3d-debug__row--spread"));let l=a.firstElementChild;l.appendChild(k("span","p3d-debug__pass-name",i.name));let c=k("span","p3d-debug__status-group");if(c.appendChild(this._drawBuildStatus(this._workloadStatus(i,n))),n.bundle!=="empty"&&n.bundle!=="not-used"&&c.appendChild(this._bundleStatus(n.bundle)),l.appendChild(c),i.description){let d=k("span","p3d-debug__pass-description",i.description);d.title=i.description,a.appendChild(d)}a.appendChild(k("span","p3d-debug__pass-stats",`${_t(n.batches,"batch","batches")} \xB7 ${_t(n.draws,"draw")} \xB7 ${ye(n.triangles)} tris`)),a.onpointerdown=d=>{d.button===0&&(this._selectedPass=i.name,this._selectedBatch=null,this._selectedDraw=null,this._normalizeSelection(),this._renderCurrent())},t.appendChild(a)}return t}_renderBatchTable(e){let t=k("div","p3d-debug__panel"),s=e.graph.passes.find(n=>n.name===this._selectedPass);t.appendChild(k("div","p3d-debug__panel-title",s?`${s.name} batches`:"Batches"));let o=this._selectedPass?this._batchPasses(e,this._selectedPass):[];if(o.length===0)return t.appendChild(k("div","p3d-debug__empty","No retained mesh batches for this pass.")),t;let i=k("div","p3d-debug__batch-head");for(let n of["Batch","Draw cache","Bundle","Mesh","Draw","Geo","Mat","Tex","Tris"])i.appendChild(k("span",n==="Batch"||n==="Draw cache"||n==="Bundle"?"":"p3d-debug__cell-number",n));t.appendChild(i);for(let n=0;n<o.length;n++){let a=o[n],l=k("button",`p3d-debug__batch-row${a.batch.id===this._selectedBatch?" p3d-debug__batch-row--selected":""}`);l.type="button",l.appendChild(k("span","",a.batch.label)),l.appendChild(this._drawBuildStatus(a.pass.drawBuild.status)),l.appendChild(a.pass.bundle.status==="not-used"?k("span","p3d-debug__subtle","\u2014"):this._bundleStatus(a.pass.bundle.status)),l.appendChild(k("span","p3d-debug__cell-number",ye(a.pass.renderableCount))),l.appendChild(k("span","p3d-debug__cell-number",ye(a.pass.drawCallCount)));let c=this._passResourceCounts(a.pass);l.appendChild(k("span","p3d-debug__cell-number",ye(c.geometries))),l.appendChild(k("span","p3d-debug__cell-number",ye(c.materials))),l.appendChild(k("span","p3d-debug__cell-number",ye(c.textures))),l.appendChild(k("span","p3d-debug__cell-number",ye(this._passTriangles(a.pass)))),l.onpointerdown=d=>{d.button===0&&(this._selectedBatch=a.batch.id,this._selectedDraw=null,this._renderCurrent())},t.appendChild(l)}return t}_renderInspector(e){let t=k("div","p3d-debug__panel");t.appendChild(k("div","p3d-debug__panel-title","Inspector"));let s=this._selectedPass?this._batchPasses(e,this._selectedPass).find(o=>o.batch.id===this._selectedBatch):void 0;if(!s){let o=e.graph.passes.find(i=>i.name===this._selectedPass)?.active?"No scene draws were submitted for this pass.":"Pass skipped this frame.";return t.appendChild(k("div","p3d-debug__empty",this._selectedPass?o:"Select a draw pass.")),t}return t.appendChild(this._renderBatchSummary(e,s)),t.appendChild(this._renderDrawBuildCauses(s.pass.drawBuild)),t.appendChild(this._renderBundleDetails(s.pass.bundle)),t.appendChild(this._renderDrawList(e,s.pass)),t}_renderBatchSummary(e,t){let s=k("div","p3d-debug__section"),o=k("div","p3d-debug__row p3d-debug__row--spread");o.appendChild(k("div","p3d-debug__section-title",`${t.batch.label} \xB7 ${t.pass.name}`));let i=k("div","p3d-debug__status-group");i.appendChild(this._drawBuildStatus(t.pass.drawBuild.status)),t.pass.bundle.status!=="not-used"&&i.appendChild(this._bundleStatus(t.pass.bundle.status)),o.appendChild(i),s.appendChild(o);let n=e.graph.passes.find(c=>c.name===t.pass.name);n?.description&&s.appendChild(k("div","p3d-debug__pass-description",n.description));let a=k("div","p3d-debug__facts"),l=this._passResourceCounts(t.pass);return a.appendChild(this._metric("Meshes",t.pass.renderableCount)),a.appendChild(this._metric("Draws",t.pass.drawCallCount)),a.appendChild(this._metric("Instances",t.pass.drawnInstanceCount??`${ye(t.pass.sourceInstanceCount)} src`)),a.appendChild(this._metric("Geometries",l.geometries)),a.appendChild(this._metric("Materials",l.materials)),a.appendChild(this._metric("Textures",l.textures)),s.appendChild(a),s}_renderDrawBuildCauses(e){let t=k("div","p3d-debug__section");if(t.appendChild(k("div","p3d-debug__section-title","Draw rebuild causes")),e.status==="dynamic")return t.appendChild(k("div","p3d-debug__subtle","Regenerated every frame by pass policy.")),t;if(e.status==="repacked"&&t.appendChild(k("div","p3d-debug__subtle","Kept the built commands; only their instance ranges moved.")),e.causes.length===0)return e.status!=="repacked"&&t.appendChild(k("div","p3d-debug__subtle","Draw command list reused without rebuilding.")),t;for(let s=0;s<e.causes.length;s++){let o=e.causes[s],i=qs(o.code);o.meshIds?.length&&(i+=` \xB7 meshes ${wm(o.meshIds)}`),o.previous!==void 0&&o.current!==void 0&&(i+=` \xB7 ${o.previous} \u2192 ${o.current}`),t.appendChild(k("div","p3d-debug__cause",i))}return t}_renderBundleDetails(e){let t=k("div","p3d-debug__section");if(t.appendChild(k("div","p3d-debug__section-title","WebGPU bundle")),e.status==="not-used")return t.appendChild(k("div","p3d-debug__subtle","No WebGPU render bundle is used by this pass.")),t;if(e.status==="first-capture")return t.appendChild(k("div","p3d-debug__subtle","Baseline captured; prior bundle activity is unknown.")),t;if(e.status==="reused")return t.appendChild(k("div","p3d-debug__subtle","Recorded bundle reused without re-encoding.")),t;let s=xm[e.causes[0].code];return e.status==="invalidated"&&(s+=" The bundle was still pending when this snapshot was captured."),t.appendChild(k("div","p3d-debug__cause p3d-debug__cause--bundle",s)),t}_renderDrawList(e,t){let s=k("div","p3d-debug__section");if(s.appendChild(k("div","p3d-debug__section-title",`Draw calls \xB7 ${t.draws.length}`)),t.draws.length===0)return s.appendChild(k("div","p3d-debug__subtle","No retained draw commands.")),s;let o=k("div","p3d-debug__draw-row p3d-debug__subtle");for(let i of["#","Inst","Tris","Mat","Tex","Geometry"]){let n=k("span","",i);i==="Inst"&&(n.title="Source instances \u2192 drawn instances when culling changes the count"),i==="Tris"&&(n.title="Source triangles \u2192 drawn triangles when culling changes the count"),o.appendChild(n)}s.appendChild(o);for(let i=0;i<t.draws.length;i++){let n=t.draws[i],a=n.index===this._selectedDraw,l=k("button",`p3d-debug__draw-row${a?" p3d-debug__draw-row--selected":""}`);l.type="button",l.setAttribute("aria-expanded",String(a)),l.appendChild(k("span","",`${a?"\u25BE":"\u25B8"} ${n.index}`));let c=k("span");n.drawnInstanceCount===null?c.textContent=`${ye(n.sourceInstanceCount)}*`:n.drawnInstanceCount!==n.sourceInstanceCount?(c.title="Source instances \u2192 drawn instances",c.appendChild(k("span","p3d-debug__count-source",ye(n.sourceInstanceCount))),c.appendChild(k("span","p3d-debug__count-arrow","\u2192")),c.appendChild(k("span","p3d-debug__count-drawn",ye(n.drawnInstanceCount)))):c.textContent=ye(n.drawnInstanceCount),l.appendChild(c);let d=k("span");n.sourceTriangleCount!==null&&n.drawnTriangleCount!==null&&n.drawnTriangleCount!==n.sourceTriangleCount?(d.title="Source triangles \u2192 drawn triangles",d.appendChild(k("span","p3d-debug__count-source",ye(n.sourceTriangleCount))),d.appendChild(k("span","p3d-debug__count-arrow","\u2192")),d.appendChild(k("span","p3d-debug__count-drawn",ye(n.drawnTriangleCount)))):d.textContent=ye(n.drawnTriangleCount??n.sourceTriangleCount??0),l.appendChild(d),l.appendChild(k("span","",String(n.materialIds.length))),l.appendChild(k("span","",String(n.textureIds.length)));let h=n.geometryIds.map(f=>e.geometries.find(m=>m.id===f)).filter(dd),u=k("span","p3d-debug__geometry-cell"),p=h.slice(0,3);for(let f=0;f<p.length;f++)u.appendChild(this._renderGeometryThumbnail(p[f],!0));h.length>p.length&&u.appendChild(k("span","p3d-debug__geometry-more",`+${h.length-p.length}`)),l.appendChild(u),l.onpointerdown=f=>{if(f.button!==0)return;let m=l.closest(".p3d-debug__panel")?.scrollTop??0;this._selectedDraw=a?null:n.index,this._renderCurrent();let y=this._container.querySelectorAll(".p3d-debug__panel")[2];y&&(y.scrollTop=m)},s.appendChild(l),a&&s.appendChild(this._renderDrawInspector(e,n))}return t.draws.some(i=>i.drawnInstanceCount===null)&&s.appendChild(k("div","p3d-debug__subtle","* GPU-cull survivor count requires readback.")),t.draws.some(i=>i.drawnInstanceCountStatus==="cpu-mirror")&&s.appendChild(k("div","p3d-debug__subtle","GPU-cull survivor counts mirrored on CPU.")),s}_renderDrawInspector(e,t){let s=k("div","p3d-debug__draw-details");s.appendChild(k("div","p3d-debug__subtle",`${t.form} \xB7 pipeline ${Math.floor(t.batchKey/2**32)} \xB7 geometry ${t.batchKey%2**32}`)),s.appendChild(k("div","p3d-debug__subtle",`${t.topology} \xB7 ${t.indexCount} indices \xB7 first ${t.firstIndex} \xB7 base vertex ${t.baseVertex}`));let o=t.sourceMeshIds.slice(0,50),i=o.map(n=>e.meshes.find(a=>a.id===n)).filter(dd);if(i.length>0){s.appendChild(k("div","p3d-debug__resource-title",`Meshes \xB7 ${t.sourceMeshIds.length}`));for(let n of i)s.appendChild(k("div","p3d-debug__resource",`${n.label??n.type} #${n.id}`));t.sourceMeshIds.length>o.length&&s.appendChild(k("div","p3d-debug__subtle",`\u2026and ${t.sourceMeshIds.length-o.length} more meshes`))}for(let n of t.materialIds){let a=e.materials.find(c=>c.id===n);if(!a)continue;let l=k("div","p3d-debug__resource");l.appendChild(k("div","p3d-debug__resource-title",`${a.type} #${a.id}`));for(let c of a.textures){let d=e.textures.find(h=>h.id===c.textureId);l.appendChild(k("div","p3d-debug__subtle",`${c.name??`slot ${c.slot}`} \u2192 ${d?.label??`texture ${c.textureId}`}${d?` \xB7 ${d.width}\xD7${d.height} ${d.format??""} \xB7 ${d.mipLevelCount} mips`:""}`))}s.appendChild(l)}for(let n of t.geometryIds){let a=e.geometries.find(l=>l.id===n);a&&s.appendChild(this._renderGeometryCard(a))}return s}_renderGeometryCard(e){let t=k("div","p3d-debug__resource p3d-debug__geometry-card");t.appendChild(this._renderGeometryThumbnail(e,!1));let s=k("div","p3d-debug__geometry-details");return s.appendChild(k("div","p3d-debug__resource-title",`${e.type} #${e.id}`)),s.appendChild(k("div","p3d-debug__subtle",`${ye(e.vertexCount)} vertices \xB7 ${ye(e.indexCount)} indices`)),s.appendChild(k("div","p3d-debug__subtle",`${qs(e.topology)}${e.dynamic?" \xB7 dynamic":""}`)),t.appendChild(s),t}_renderGeometryThumbnail(e,t){let s=k("div",t?"p3d-debug__geometry-mini":"p3d-debug__geometry-thumbnail");s.title=e.type;let o=this._geometryThumbnails.getThumbnailById(e.id);if(o)if(o.status==="ready"){let i=Cm(o.canvas);i.setAttribute("role","img"),i.setAttribute("aria-label",`${e.type} thumbnail`),s.appendChild(i)}else{let i=k("div","p3d-debug__geometry-placeholder",t?"\u2014":"No preview");i.title=qs(o.reason),s.appendChild(i)}else s.appendChild(k("div","p3d-debug__geometry-placeholder",t?"\u2014":"Unavailable"));return s}_resourceName(e,t){let s=e.resources[t];return s?s.isDefaultColor?"defaultColor":s.isDefaultDepth?"defaultDepth":`${s.kind==="transient"?"T":"I"}${s.id}:${s.type}`:`resource ${t}`}_renderAccessLine(e,t){let s=this._resourceName(e,t.handleId),o="\u25C7",i=`${s} [read]`,n="#9adfd5";t.mode==="write_attachment"?(o="\u2192",i=`${s} [${t.effectiveLoadOp??"?"}]`,n=t.effectiveLoadOp==="clear"?"#ff9eb4":"#9ed1ff"):t.mode==="read_attachment"?(o="\u21BA",i=`${s} (depthRead)`,n="#c9b0ff"):t.mode==="produce"?(o="\u2295",i=`${s} [produce]`,n="#ffcc66"):t.mode==="sample"&&(o="\u2299",i=`${s} as ${t.slot}${t.globalGroup===!1?" (own group)":""}`,n="#b0e6b0");let a=k("div","p3d-debug__access",`${o} ${i}`);return a.style.color=n,a}_metric(e,t){let s=k("div","p3d-debug__metric");return s.appendChild(k("span","p3d-debug__metric-value",typeof t=="number"?ye(t):t)),s.appendChild(k("span","p3d-debug__metric-label",e)),s}_status(e){return k("span",`p3d-debug__status p3d-debug__status--${e}`,qs(e))}_drawBuildStatus(e){return k("span",`p3d-debug__status p3d-debug__status--${e}`,gm[e])}_bundleStatus(e){return k("span",`p3d-debug__status p3d-debug__status--bundle-${e}`,_m[e])}_button(e,t){let s=k("button","p3d-debug__button",e);return s.type="button",s.onpointerdown=o=>{o.preventDefault(),o.stopPropagation(),o.button===0&&(t(),this._renderCurrent())},s}_startRecording(){if(!this._getView()?._graph)return;this._debugger.reset();let e=[],t=this._debugger.capture(s=>e.push(s));if(t){this._recording.start(),this._snapshot=t,this._selectedFrame=null,this._copyStatus="",this._geometryThumbnails.clear();for(let s=0;s<e.length;s++)this._captureGeometry(e[s]);this._recordSnapshot(t)}}_captureRecordingFrame(){let e=this._debugger.capture(this._captureGeometry);return e?(this._snapshot=e,this._recordSnapshot(e),e):null}_stopRecording(){this._recording.stop(),this._finishRecording()}_recordSnapshot(e){this._recording.record(e)==="frame-limit"&&this._finishRecording(`Stopped at ${ye(this._recording.maxFrames)} frame limit`)}_finishRecording(e=""){this._copyStatus="",this._reviewView==="workload"?this._selectLatestWorkChangeFrame():this._selectRecordedFrame(this._recording.frames.length-1),this._copyStatus=e}_selectLatestWorkChangeFrame(){let e=this._recording.frames;if(e.length===0)return;let t=this._findWorkChangeFrame(e.length,-1),s=t<0?e.length-1:t;this._selectRecordedFrame(s)}_selectRecordedFrame(e){let t=this._recording.frames[e];t&&(this._selectedFrame=e,this._snapshot=t.snapshot,this._copyStatus="",this._reviewView==="workload"&&this._normalizeSelection())}_findWorkChangeFrame(e,t){let s=this._recording.frames;for(let o=e+t;o>=0&&o<s.length;o+=t){let i=s[o];if(i.drawRebuiltBatchPassCount>0||i.bundleRecordedBatchPassCount>0||i.bundleInvalidatedBatchPassCount>0)return o}return-1}_workloadFrameDetail(e){let t=[_t(e.drawRebuiltBatchPassCount,"draw rebuild"),_t(e.bundleRecordedBatchPassCount,"bundle recording")];return e.bundleInvalidatedBatchPassCount>0&&t.push(_t(e.bundleInvalidatedBatchPassCount,"pending bundle")),t.push(_t(e.dynamicDrawBatchPassCount,"dynamic pass","dynamic passes")),t.push(_t(e.snapshot.summary.drawCallCount,"draw")),t.join(" \xB7 ")}_copyJSON(e,t){let s=JSON.stringify(e,null,2);if(!navigator.clipboard){this._copyStatus=ud(s)?t:"Copy failed";return}navigator.clipboard.writeText(s).then(()=>{this._copyStatus=t,this._renderCurrent()},()=>{this._copyStatus=ud(s)?t:"Copy failed",this._renderCurrent()})}_normalizeSelection(){let e=this._snapshot;if(!e)return;let t=this._workloadPasses(e);if((!this._selectedPass||!t.some(o=>o.name===this._selectedPass))&&(this._selectedPass=t.find(o=>o.active)?.name??t[0]?.name??null),!this._selectedPass)return;let s=this._batchPasses(e,this._selectedPass);s.some(o=>o.batch.id===this._selectedBatch)||(this._selectedBatch=s[0]?.batch.id??null),s.find(o=>o.batch.id===this._selectedBatch)?.pass.draws.some(o=>o.index===this._selectedDraw)||(this._selectedDraw=null)}_batchPasses(e,t){let s=[];for(let o=0;o<e.batches.length;o++){let i=e.batches[o].passes.find(n=>n.name===t);i&&s.push({batch:e.batches[o],pass:i})}return s}_workloadPasses(e){return e.graph.passes.filter(t=>t.sceneWorkload!==null)}_workloadStatus(e,t){return e.active?t.drawBuild==="empty"?"no-draws":t.drawBuild:"skipped"}_passMetrics(e,t){let s=this._batchPasses(e,t),o=0,i=0,n=new Set,a=new Set;for(let d=0;d<s.length;d++){let h=s[d].pass;o+=h.drawCallCount,i+=this._passTriangles(h),n.add(h.drawBuild.status),a.add(h.bundle.status)}let l="empty";n.has("rebuilt")?l="rebuilt":n.has("dynamic")?l="dynamic":n.has("first-capture")?l="first-capture":n.has("repacked")?l="repacked":n.has("reused")&&(l="reused");let c="empty";return a.has("invalidated")?c="invalidated":a.has("recorded")?c="recorded":a.has("first-capture")?c="first-capture":a.has("reused")?c="reused":a.has("not-used")&&(c="not-used"),{batches:s.length,draws:o,triangles:i,drawBuild:l,bundle:c}}_snapshotTriangles(e){let t=0;for(let s of e.batches)for(let o of s.passes)t+=this._passTriangles(o);return t}_passTriangles(e){let t=0;for(let s of e.draws)t+=s.drawnTriangleCount??s.sourceTriangleCount??0;return t}_passResourceCounts(e){let t=new Set,s=new Set,o=new Set;for(let i of e.draws){for(let n of i.geometryIds)t.add(n);for(let n of i.materialIds)s.add(n);for(let n of i.textureIds)o.add(n)}return{geometries:t.size,materials:s.size,textures:o.size}}};function k(r,e="",t){let s=document.createElement(r);return e&&(s.className=e),t!==void 0&&(s.textContent=t),s}function ye(r){return r>=1e6?`${(r/1e6).toFixed(r>=1e7?0:1)}m`:r>=1e3?`${(r/1e3).toFixed(r>=1e5?0:1)}k`:r.toLocaleString()}function ym(r){return r<1e3?`${Math.round(r)}ms`:`${(r/1e3).toFixed(r<1e4?1:0)}s`}function _t(r,e,t=`${e}s`){return`${ye(r)} ${r===1?e:t}`}function qs(r){return r.replaceAll("-"," ")}function dd(r){return r!==void 0}function wm(r){let e=r.slice(0,20).join(", ");return r.length>20?`${e}, \u2026 +${r.length-20}`:e}function ud(r){let e=document.createElement("textarea");e.value=r,e.readOnly=!0,e.style.position="fixed",e.style.opacity="0",e.style.pointerEvents="none",document.body.appendChild(e),e.select(),e.setSelectionRange(0,r.length);try{return document.execCommand("copy")}catch{return!1}finally{e.remove()}}function Cm(r){let e=document.createElement("canvas");return e.width=r.width,e.height=r.height,e.getContext("2d")?.drawImage(r,0,0),e}var pd={name:"velocity",outputs:{velocity:"vec2<f32>"},interStage:{vCurrentClip:"vec3<f32>",vPreviousClip:"vec3<f32>"},gpu:{vertex:{end:`
  output.vCurrentClip = clipPosition.xyw;
  output.vPreviousClip = (camera.uPreviousViewProjectionMatrix * worldPosition).xyw;`},fragment:{end:`
  {
    let currentNdc = input.vCurrentClip.xy / input.vCurrentClip.z;
    let previousNdc = input.vPreviousClip.xy / input.vPreviousClip.z;
    outputs.velocity = clamp((currentNdc - previousNdc) * vec2<f32>(0.5, -0.5), vec2<f32>(-1.0), vec2<f32>(1.0));
  }`}},gl:{vertex:{end:`
  vCurrentClip = gl_Position.xyw;
  vPreviousClip = (uPreviousViewProjectionMatrix * worldPosition).xyw;`},fragment:{end:`
  {
    vec2 currentNdc = vCurrentClip.xy / vCurrentClip.z;
    vec2 previousNdc = vPreviousClip.xy / vPreviousClip.z;
    outputs.velocity = clamp((currentNdc - previousNdc) * 0.5, -1.0, 1.0);
  }`}}};var mr={name:"velocity",format:"rg16float",bits:{opaque:pd}};var Sm={gpu:`
fn effect(uv: vec2<f32>) -> vec4<f32> {
  let velocity = sampleColor(uv).xy;
  let up = sign(projectionScale().y);
  let pixels = vec2<f32>(velocity.x, velocity.y * up) / texel();
  let speed = length(pixels);
  let direction = select(pixels, vec2<f32>(1.0, 0.0), speed <= 1e-6);
  let hue = atan2(direction.y, direction.x) * 0.15915494;
  let rgb = clamp(abs(fract(hue + vec3<f32>(0.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0) - 1.0, vec3<f32>(0.0), vec3<f32>(1.0));
  return vec4<f32>(rgb * min(speed * fx.uVelocityScale, 1.0), 1.0);
}
`,gl:`
vec4 effect(vec2 uv) {
  vec2 velocity = sampleColor(uv).xy;
  float up = sign(projectionScale().y);
  vec2 pixels = vec2(velocity.x, velocity.y * up) / texel();
  float speed = length(pixels);
  vec2 direction = mix(pixels, vec2(1.0, 0.0), step(speed, 1e-6));
  float hue = atan(direction.y, direction.x) * 0.15915494;
  vec3 rgb = clamp(abs(fract(hue + vec3(0.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0) - 1.0, 0.0, 1.0);
  return vec4(rgb * min(speed * uVelocityScale, 1.0), 1.0);
}
`},Tm=class md extends Me{static defaultOptions={stage:"afterToneMapping",scale:.25};requiredOutputs=[mr];uniforms=new me({uVelocityScale:{value:0,type:"f32"}});constructor(e={}){let{scale:t,...s}={...md.defaultOptions,...$(e)};super(s),this.scale=t}get scale(){return this.uniforms.uniforms.uVelocityScale}set scale(e){this.uniforms.uniforms.uVelocityScale=e,this.uniforms.update()}build(e,t){e.addPass(new ve({renderer:t.renderer,label:"VelocityViewer",fragment:Sm,uniforms:this.uniforms,reads:{color:e.getSceneOutput(mr)},writes:t.output}))}};var Pm={world:"let rbHalf = input.aRibbon.w * 0.5 / length((rbSide * modelMatrix3) * normalScale);",pixels:`
  let rbClipSide = camera.uViewProjectionMatrix * vec4<f32>(rbSide, 0.0);
  let rbW = max(abs(clipPosition.w), 1e-6);
  let rbPixels = (rbClipSide.xy * rbW - clipPosition.xy * rbClipSide.w) / (rbW * rbW) * camera.uFrameSize * 0.5;
  let rbHalf = input.aRibbon.w * 0.5 / max(length(rbPixels), 1e-6);`},Dm={world:"float rbHalf = aRibbon.w * 0.5 / length((rbSide * modelMatrix3) * normalScale);",pixels:`
  vec4 rbClipSide = uViewProjectionMatrix * vec4(rbSide, 0.0);
  float rbW = max(abs(gl_Position.w), 1e-6);
  vec2 rbPixels = (rbClipSide.xy * rbW - gl_Position.xy * rbClipSide.w) / (rbW * rbW) * uFrameSize * 0.5;
  float rbHalf = aRibbon.w * 0.5 / max(length(rbPixels), 1e-6);`};function Mm(r){return`{
  let rbTangent = modelMatrix3 * input.aRibbon.xyz;
  let rbBack = vec3<f32>(camera.uViewMatrix[0][2], camera.uViewMatrix[1][2], camera.uViewMatrix[2][2]);
  let rbRight = vec3<f32>(camera.uViewMatrix[0][0], camera.uViewMatrix[1][0], camera.uViewMatrix[2][0]);
  let rbToCamera = mix(camera.uCameraPosition - worldPosition.xyz, rbBack, camera.uProjectionMatrix[3][3]);
  let rbCross = cross(rbTangent, rbToCamera);
  let rbCrossSq = dot(rbCross, rbCross);
  let rbSide = select(
    rbRight,
    rbCross * inverseSqrt(max(rbCrossSq, 1e-30)),
    rbCrossSq > 1e-12 * dot(rbTangent, rbTangent) * dot(rbToCamera, rbToCamera)
  );
  ${Pm[r]}
  worldPosition = vec4<f32>(worldPosition.xyz + rbSide * rbHalf, 1.0);
  clipPosition = camera.uViewProjectionMatrix * worldPosition;
  let rbView = normalize(rbToCamera);
  let rbAlong = rbTangent * inverseSqrt(max(dot(rbTangent, rbTangent), 1e-30));
  let rbAcross = rbView - rbAlong * dot(rbAlong, rbView);
  worldNormal = normalize(rbAcross + rbView * (1.0 - length(rbAcross))) + rbSide * sign(input.aRibbon.w);
}`}function km(r){return`{
  vec3 rbTangent = modelMatrix3 * aRibbon.xyz;
  vec3 rbBack = vec3(uViewMatrix[0][2], uViewMatrix[1][2], uViewMatrix[2][2]);
  vec3 rbRight = vec3(uViewMatrix[0][0], uViewMatrix[1][0], uViewMatrix[2][0]);
  vec3 rbToCamera = mix(uCameraPosition - worldPosition.xyz, rbBack, uProjectionMatrix[3][3]);
  vec3 rbCross = cross(rbTangent, rbToCamera);
  float rbCrossSq = dot(rbCross, rbCross);
  vec3 rbSide = rbCrossSq > 1e-12 * dot(rbTangent, rbTangent) * dot(rbToCamera, rbToCamera)
    ? rbCross * inversesqrt(max(rbCrossSq, 1e-30))
    : rbRight;
  ${Dm[r]}
  worldPosition = vec4(worldPosition.xyz + rbSide * rbHalf, 1.0);
  gl_Position = uViewProjectionMatrix * worldPosition;
  vec3 rbView = normalize(rbToCamera);
  vec3 rbAlong = rbTangent * inversesqrt(max(dot(rbTangent, rbTangent), 1e-30));
  vec3 rbAcross = rbView - rbAlong * dot(rbAlong, rbView);
  worldNormal = normalize(rbAcross + rbView * (1.0 - length(rbAcross))) + rbSide * sign(aRibbon.w);
}`}function fd(r,e){return{name:r,level:"shape",attributes:{aRibbon:"float32x4"},gpu:{vertex:{afterTransform:Mm(e)}},gl:{vertex:{afterTransform:km(e)}}}}var gd={world:fd("ribbonWorld","world"),pixels:fd("ribbonPixels","pixels")};function _d(r){return new De({data:r,usage:ce.VERTEX|ce.COPY_DST})}function xd(r,e){let t=new r.constructor(r.length*2);for(let s=0,o=r.length/e;s<o;s++)for(let i=0;i<e;i++){let n=r[s*e+i];t[s*2*e+i]=n,t[(s*2+1)*e+i]=n}return t}function bd(r,e,t,s,o){let i=0,n=0,a=0,l=0;for(let c=0;c<e.length;c++){let d=e[c];if(d===0)continue;let h=i+(d-1)*3,u=0,p=r[i],f=r[i+1],m=r[i+2],y=p,g=f,_=m;for(;i<=h;i+=3){let w=i<h?i+3:i,b=r[w],v=r[w+1],x=r[w+2],C=y-p,S=g-f,T=_-m,M=b-p,D=v-f,P=x-m;u+=Math.sqrt(C*C+S*S+T*T),t[n]=y,t[n+1]=g,t[n+2]=_,t[n+3]=y,t[n+4]=g,t[n+5]=_,s[a]=M,s[a+1]=D,s[a+2]=P,s[a+4]=M,s[a+5]=D,s[a+6]=P,o[l]=u,o[l+1]=0,o[l+2]=u,o[l+3]=1,n+=6,a+=8,l+=4,p=y,f=g,m=_,y=b,g=v,_=x}}}function Bm(r,e){return e===void 0?[r]:typeof e!="number"?e:new Array(Math.floor(r/e)).fill(e)}var Im=class vd extends X{static defaultOptions={width:.1,widthUnits:"world",dynamic:!1};widthUnits;_lineSizes;constructor(e){let{points:t,pointsPerLine:s,width:o,widthUnits:i,colors:n,pointAttributes:a,dynamic:l}={...vd.defaultOptions,...$(e)},c=Math.floor(t.length/3),d=Bm(c,s),h=c*2,u=new Float32Array(h*3),p=new Float32Array(h*4),f=new Float32Array(h*2);bd(t,d,u,p,f);let m=0;for(let x=0;x<c;x++){let C=typeof o=="number"?o:o[x];p[x*8+3]=-C,p[x*8+7]=C,m=Math.max(m,C)}let y=0;for(let x=0;x<d.length;x++)y+=Math.max(d[x]-1,0);let g=h>65536?new Uint32Array(y*6):new Uint16Array(y*6),_=0,w=0;for(let x=0;x<d.length;x++){for(let C=0;C<d[x]-1;C++){let S=(w+C)*2;g[_++]=S,g[_++]=S+1,g[_++]=S+2,g[_++]=S+1,g[_++]=S+3,g[_++]=S+2}w+=d[x]}let b=Qr(u,6),v=i==="world"?m*.5:0;b.min.set(b.min.x-v,b.min.y-v,b.min.z-v),b.max.set(b.max.x+v,b.max.y+v,b.max.z+v),super({positions:u,uvs:f,colors:n&&xd(n,4),indices:g,dynamic:l,bounds3D:b,interleave:!1,topology:"triangle-list",extraBits:[gd[i]]}),this.addAttribute("aRibbon",{buffer:_d(p),format:"float32x4"});for(let x in a){let C=a[x],S=C.length/c;this.addAttribute(x,{buffer:_d(xd(C,S)),format:nn(C,S,!1)})}this.widthUnits=i,this._lineSizes=d,this.widthUnits==="pixels"&&this.boundsSphere.makeEmpty()}setPoints(e){let t=this.attributes;bd(e,this._lineSizes,t.aPosition.buffer.data,t.aRibbon.buffer.data,t.aUV.buffer.data),t.aPosition.buffer.update(),t.aRibbon.buffer.update(),t.aUV.buffer.update()}};var yd={name:"noExposure",gpu:{fragment:{end:"finalColor = albedo;"}},gl:{fragment:{end:"finalColor = albedo;"}}};var wd=.2,pi=1,Ws=.014,Id=.22,Am=.06,js=.11,Cd=.33,fi=.18,Ad=.085,Ks=.15,Rm=Ks*.7,Rd=1,Fd=1.22,Fm=.014,Em=.99,Lm=.2,zm=.8,Ed=16777215,Sd=.25,Td=.5,Pd=.25,Ld=.25,xi=["x","y","z"],Om=["yz","xz","xy"],bt=[new R(1,0,0),new R(0,1,0),new R(0,0,1)],zd=bt[1],Gm=bt[2],Dd=new J,Um=new he,Ye=new R,xt=new R,Od=class{_sets;constructor(r){let e=Nm();this._sets={translate:mi(r,[...Md(e.shaft,e.head,Id),...kd(e),Bd(e.sphere,Ad)]),rotate:mi(r,[...$m(e),qm(e)]),scale:mi(r,[...Md(e.scaleShaft,e.tip,js),...kd(e),Bd(e.cube,Rm)])}}handlesFor(r){return this._sets[r].handles}pose(r,e){this._sets.translate.node.visible=r==="translate",this._sets.rotate.node.visible=r==="rotate",this._sets.scale.node.visible=r==="scale";let t=this._sets[r].handles;for(let s=0;s<t.length;s++){let o=t[s],i=o.index>=0?_i(e,o.index):0;switch(o.kind){case"axis":o.node.visible=Math.abs(i)<Em;break;case"plane":o.node.visible=Math.abs(i)>Lm,Wm(o,e);break;case"ring":Vm(o,e,i);break;case"viewRing":jm(o,e)}}}paint(r,e,t){let s=this._sets[r].handles;for(let o=0;o<s.length;o++){let i=s[o],n=e!==null&&(i.axis===e||i.axis.length===1&&e.includes(i.axis)),a=n?t.active:Hm(i,t);i.material.baseColor=a,i.material.alpha=n?1:i.restAlpha,i.back&&(i.back.node.material.baseColor=a)}}};function Vm(r,e,t){let s=r.shape,o=r.back,i=bt[r.index];Ye.copyFrom(i).multiplyScalar(-t).add(e),Ye.magnitudeSquared()<1e-12&&Ye.copyFrom(bt[(r.index+1)%3]),Ye.normalize(),i.cross(Ye,xt),gi(r.node,xt,i,Ye),s.u.copyFrom(xt),s.v.copyFrom(Ye),xt.negate(),Ye.negate(),gi(o.node,xt,i,Ye),o.shape.u.copyFrom(xt),o.shape.v.copyFrom(Ye);let n=Math.min(Math.max((Math.abs(t)-zm)/.19999999999999996,0),1);o.node.material.alpha=Ld+.75*n}function Nm(){let r=.5800000000000001,e=.69,t={tube:Fm,radialSegments:6,tubularSegments:64};return{shaft:new gs({radiusTop:Ws,radiusBottom:Ws,height:r}),scaleShaft:new gs({radiusTop:Ws,radiusBottom:Ws,height:e}),head:new Mo({radius:Am,height:Id,radialSegments:24}),tip:new fs({width:js,height:js,depth:js}),square:new Dr({width:fi,height:fi}),sphere:new ko({radius:Ad,widthSegments:20,heightSegments:12}),cube:new fs({width:Ks,height:Ks,depth:Ks}),halfRing:new xs({radius:Rd,arc:Math.PI,...t}),viewRing:new xs({radius:Fd,...t,tubularSegments:128})}}function fr(r,e,t=!1){let s=new Yt({baseColor:r,alpha:e,alphaMode:"blend",doubleSided:t,fog:!1,extraBits:[yd]});return s._skipsToneCurve=!0,s.state.depthTest=!1,s.state.depthMask=!1,s}function Hm(r,e){return r.kind==="center"?Ed:r.kind==="viewRing"?e.active:e[xi[r.index]]}function er(r,e,t){return new qe({geometry:r,material:e,castShadow:!1,receiveShadow:!1,parent:t})}function mi(r,e){let t=new de({visible:!1,parent:r});for(let s of e)s.back&&t.addChild(s.back.node);for(let s of e)t.addChild(s.node);return{node:t,handles:e}}function Md(r,e,t){let s=pi-t;return bt.map((o,i)=>{let n=fr(0,1),a=new de,l=new he().setFromUnitVectors(zd,o);er(r,n,a).position.copyFrom(o).multiplyScalar((wd+s)/2),er(e,n,a).position.copyFrom(o).multiplyScalar(pi-t/2);for(let c of a.children)c.quaternion.copyFrom(l);return{axis:xi[i],kind:"axis",index:i,axes:[i],node:a,material:n,restAlpha:1,shape:{kind:"segment",start:o.clone().multiplyScalar(wd),end:o.clone().multiplyScalar(pi)},back:null}})}function kd(r){return bt.map((e,t)=>{let s=bt[(t+1)%3],o=bt[(t+2)%3],i=fr(0,Td,!0),n=er(r.square,i);return n.quaternion.setFromUnitVectors(Gm,e),{axis:Om[t],kind:"plane",index:t,axes:[(t+1)%3,(t+2)%3],node:n,material:i,restAlpha:Td,shape:{kind:"square",center:new R,u:s.clone(),v:o.clone(),halfSize:fi/2},back:null}})}function Bd(r,e){let t=fr(Ed,Sd);return{axis:"xyz",kind:"center",index:-1,axes:[0,1,2],node:er(r,t),material:t,restAlpha:Sd,shape:{kind:"sphere",center:new R,radius:e},back:null}}function $m(r){return bt.map((e,t)=>{let s=fr(0,1),o=()=>({kind:"arc",u:new R,v:new R,radius:Rd,arc:Math.PI});return{axis:xi[t],kind:"ring",index:t,axes:[t],node:er(r.halfRing,s),material:s,restAlpha:1,shape:o(),back:{node:er(r.halfRing,fr(0,Ld)),shape:o()}}})}function qm(r){let e=fr(0,Pd);return{axis:"view",kind:"viewRing",index:-1,axes:[],node:er(r.viewRing,e),material:e,restAlpha:Pd,shape:{kind:"arc",u:new R,v:new R,radius:Fd,arc:Math.PI*2},back:null}}function Wm(r,e){let t=r.shape,s=_i(e,(r.index+1)%3)<0?-.33:Cd,o=_i(e,(r.index+2)%3)<0?-.33:Cd;t.center.copyFrom(t.u).multiplyScalar(s).addScaledVector(t.v,o),r.node.position.copyFrom(t.center)}function jm(r,e){let t=r.shape,s=Math.abs(e.y)<.9?zd:bt[0];e.cross(s,xt).normalize(),xt.cross(e,Ye),gi(r.node,xt,e,Ye),t.u.copyFrom(xt),t.v.copyFrom(Ye)}function gi(r,e,t,s){Dd.makeBasis(e,t,s),r.quaternion.copyFrom(Um.setFromRotationMatrix(Dd))}function _i(r,e){return e===0?r.x:e===1?r.y:r.z}var Km=48,Ys=1e-6,Gd=new R,bi=new R,vi=new R,Ym=new R,Ud=new R,Xm=new R,zr=new R,tr=0;function Hd(r,e,t,s){return Vd(r,e,t,s,!1)??Vd(r,e,t,s,!0)}function Vd(r,e,t,s,o){let i=null,n=t,a=1/0;for(let l=0;l<e.length;l++){let c=e[l],d=o?c.back?.shape:c.shape;if(!d||!c.node.visible)continue;let h=Zm(r,d,Gd);(h<n-Ys||h<=n+Ys&&tr<a)&&(i=c,n=h,a=tr,s.copyFrom(Gd))}return i}function Zm(r,e,t){switch(e.kind){case"segment":return $d(r,e.start,e.end,t);case"square":return Qm(r,e.center,e.u,e.v,e.halfSize,t);case"sphere":return Jm(r,e.center,e.radius,t);case"arc":return ef(r,e.u,e.v,e.radius,e.arc,t)}}function $d(r,e,t,s){let o=r.origin,i=r.direction,n=t.x-e.x,a=t.y-e.y,l=t.z-e.z,c=o.x-e.x,d=o.y-e.y,h=o.z-e.z,u=i.x*n+i.y*a+i.z*l,p=n*n+a*a+l*l,f=i.x*c+i.y*d+i.z*h,m=n*c+a*d+l*h,y=p-u*u,g=y>Ys?(m-u*f)/y:0;g=Math.min(Math.max(g,0),1);let _=Math.max(0,g*u-f);return g=Math.min(Math.max((m+_*u)/p,0),1),s.set(e.x+g*n,e.y+g*a,e.z+g*l),tr=_,r.at(_,Ym).distanceTo(s)}function Qm(r,e,t,s,o,i){let n=t.cross(s,Xm),a=n.dot(r.direction);if(Math.abs(a)<Ys)return 1/0;let l=zr.copyFrom(e).subtract(r.origin).dot(n)/a;if(l<0)return 1/0;r.at(l,i),zr.copyFrom(i).subtract(e);let c=Math.max(0,Math.abs(zr.dot(t))-o),d=Math.max(0,Math.abs(zr.dot(s))-o);return tr=l,Math.hypot(c,d)}function Jm(r,e,t,s){let o=Math.max(0,zr.copyFrom(e).subtract(r.origin).dot(r.direction));return r.at(o,s),tr=o,Math.max(0,s.distanceTo(e)-t)}function ef(r,e,t,s,o,i){let n=Math.max(1,Math.ceil(Km*o/(Math.PI*2))),a=1/0,l=0;Nd(e,t,s,0,bi);for(let c=1;c<=n;c++){Nd(e,t,s,o*c/n,vi);let d=$d(r,bi,vi,Ud);d<a&&(a=d,l=tr,i.copyFrom(Ud)),bi.copyFrom(vi)}return tr=l,a}function Nd(r,e,t,s,o){let i=Math.cos(s)*t,n=Math.sin(s)*t;return o.set(r.x*i+e.x*n,r.y*i+e.y*n,r.z*i+e.z*n)}var tf=8,rf=.2,sf=2,of=["x","y","z"],qd=["mousedowncapture","touchstartcapture"],Wd=["mouseupcapture","touchendcapture","pointertapcapture","clickcapture","tapcapture"],nf=new Ve,Xs=new J,Nt=new J,af=new he,Or=new he,jd=new R,at=new R,rr=new R,yi=new R,wi=new R,Zs=new R,Kd=new lt,Yd=new lt,lf=class Ci extends or{static defaultOptions={target:null,mode:"translate",space:"world",size:100,fixedSize:!0,translationSnap:null,rotationSnap:null,scaleSnap:null,enabled:!0,autoUpdate:!0,colors:{x:16711680,y:65280,z:255,active:16776960}};view;root;target;mode;space;size=0;fixedSize;translationSnap;rotationSnap;scaleSnap;enabled;_autoUpdate=!1;_axis=null;_paintedMode=null;_colors={x:0,y:0,z:0,active:0};_handles;_center=new R;_rotation=new he;_scale=0;_unitPixels=0;_toCamera=new R;_world=new J;_worldInverse=new J;_grabPoint=new R;_dragPointerId=-1;_dragPointerType="";_dragHandle=null;_dragMode="translate";_claimedEvent=null;_pressGlobal=new lt;_dragPlane=new yt;_dragStart=new R;_dragAxes=[new R,new R,new R];_turnAxis=new R;_parentTurnAxis=new R;_startCenter=new R;_startPosition=new R;_startQuaternion=new he;_startScale=new R;_angle=0;_lastArm=new R;_turnAlongTangent=!1;_tangent=new lt;_tangentRadius=0;constructor(e){super();let t={...Ci.defaultOptions,...$(e)};this.view=e.view,this.target=t.target,this.mode=t.mode,this.space=t.space,this.size=t.size,this.fixedSize=t.fixedSize,this.translationSnap=t.translationSnap,this.rotationSnap=t.rotationSnap,this.scaleSnap=t.scaleSnap,this.enabled=t.enabled,this.root=new de({label:"TransformGizmo",visible:!1,eventMode:"none",parent:this.view.root}),this._handles=new Od(this.root),this.colors={...Ci.defaultOptions.colors,...e.colors};let s=this.view;s.on("pointerdowncapture",this._onPointerDown),s.on("globalpointermove",this._onPointerMove),s.on("pointerupcapture",this._onPointerUp),s.on("pointerupoutside",this._onPointerUp);for(let o of qd)s.on(o,this._onClaimedEvent);for(let o of Wd)s.on(o,this._onClaimedEvent);this.autoUpdate=t.autoUpdate,this.update()}get axis(){return this._axis}get colors(){return this._colors}set colors(e){Object.assign(this._colors,$(e)),this._paint()}get dragging(){return this._dragHandle!==null}get autoUpdate(){return this._autoUpdate}set autoUpdate(e){e!==this._autoUpdate&&(this._autoUpdate=e,e?Pe.shared.add(this._onTick,void 0,Xe.NORMAL):Pe.shared.remove(this._onTick))}update(){let e=this.target;this.root.visible=e!==null&&this._place(e)}cancel(){if(!this._dragHandle)return;let e=this.target,t=this._startPosition,s=this._startQuaternion,o=this._startScale;e&&!(e.position.equals(t)&&e.quaternion.equals(s)&&e.scale.equals(o))&&(e.position.copyFrom(t),e.quaternion.copyFrom(s),e.scale.copyFrom(o),this.emit("change")),this._stopDrag()}destroy(){this.autoUpdate=!1;let e=this.view;e.off("pointerdowncapture",this._onPointerDown),e.off("globalpointermove",this._onPointerMove),e.off("pointerupcapture",this._onPointerUp),e.off("pointerupoutside",this._onPointerUp);for(let t of qd)e.off(t,this._onClaimedEvent);for(let t of Wd)e.off(t,this._onClaimedEvent);this.root.destroy({children:!0,geometry:!0,material:!0}),this._handles=null,this.target=null,this._axis=null,this._dragHandle=null,this._claimedEvent=null,this._dragPointerId=-1,this.removeAllListeners()}_place(e){let t=this.view,s=this._center.copyFrom(e.position);e._origin!==null&&s.add(e._origin),e.parent&&e.parent.toGlobal(s,s),t.camera.getGlobalTransform(Xs);let o=t.worldToScreen(s,Kd);if(!o)return!1;at.setFromMatrixColumn(Xs,0).normalize().add(s);let i=t.worldToScreen(at,Yd),n=Math.hypot(i.x-o.x,i.y-o.y);if(!(n>0))return!1;let a=this.mode;if(this._scale=this.fixedSize?this.size/n:this.size,this._unitPixels=this._scale*n,t.camera.mode==="perspective"){let l=Xs.elements;this._toCamera.set(l[12]-s.x,l[13]-s.y,l[14]-s.z).normalize()}else this._toCamera.setFromMatrixColumn(Xs,2).normalize();return this.space==="local"||a==="scale"?e.getGlobalTransform(Nt).decompose(at,this._rotation,Zs):this._rotation.identity(),this._world.compose(s,this._rotation,Zs.set(this._scale)),this._worldInverse.getInverse(this._world),this._placeRoot(),this._toCamera.applyQuaternion(af.copyFrom(this._rotation).inverse(),jd),this._handles.pose(a,jd),a!==this._paintedMode&&this._paint(),!0}_placeRoot(){let e=this.root,t=e.parent;t?t.getGlobalTransform(Nt).getInverse(Nt).multiply(this._world):Nt.copyFrom(this._world),Nt.decompose(at,Or,Zs),e.position.copyFrom(at),e.quaternion.copyFrom(Or),e.scale.copyFrom(Zs)}_pick(e){if(this.update(),!this.root.visible)return null;let t=this.view.screenToRay(e,nf).applyMatrix4(this._worldInverse);return Hd(t,this._handles.handlesFor(this.mode),tf/this._unitPixels,this._grabPoint)}_setAxis(e){e!==this._axis&&(this._axis=e,this._paint())}_paint(){this._paintedMode=this.mode,this._handles.paint(this.mode,this._axis,this._colors)}_claim(e){this._claimedEvent=e.nativeEvent,e.stopPropagation()}_onTick=()=>{this.update()};_onPointerDown=e=>{if(this._dragPointerId!==-1){if(!e.isPrimary||e.pointerType!==this._dragPointerType)return;this._endDrag()}if(!this.enabled||e.button!==0)return;let t=this._pick(e.global);t&&this._startDrag(t,e)&&this._claim(e)};_onClaimedEvent=e=>{e.nativeEvent===this._claimedEvent&&e.stopPropagation()};_onPointerMove=e=>{if(e.pointerId===this._dragPointerId){this._dragHandle&&this._drag(e.global);return}if(this._dragPointerId!==-1||e.pointerType==="touch")return;let t=this.enabled&&e.buttons===0&&e.target===this.view;this._setAxis(t?this._pick(e.global)?.axis??null:null)};_onPointerUp=e=>{e.pointerId===this._dragPointerId&&(this._claim(e),this._endDrag())};_endDrag(){this._dragPointerId=-1,this._stopDrag()}_stopDrag(){this._dragHandle&&(this._dragHandle=null,this.emit("end"),this._dragPointerType==="touch"&&this._setAxis(null))}_startDrag(e,t){let s=this.target,o=this._center,i=this._toCamera,n=this._dragAxes;Nt.makeRotationFromQuaternion(this._rotation);for(let a=0;a<3;a++)n[a].setFromMatrixColumn(Nt,a);switch(this._turnAlongTangent=!1,e.kind){case"axis":{let a=n[e.index];at.copyFrom(a).multiplyScalar(-i.dot(a)).add(i).normalize();break}case"plane":at.copyFrom(n[e.index]);break;case"center":at.copyFrom(i);break;case"ring":this._turnAxis.copyFrom(n[e.index]),at.copyFrom(this._turnAxis),this._turnAlongTangent=Math.abs(this._turnAxis.dot(i))<rf;break;case"viewRing":this._turnAxis.copyFrom(i),at.copyFrom(i)}if(this._turnAlongTangent){if(!this._measureTangent())return!1}else{if(this._dragPlane.setFromNormalAndCoplanarPoint(at,o),!this.view.screenToWorld(t.global,this._dragPlane,this._dragStart))return!1;this._lastArm.copyFrom(this._dragStart).subtract(o)}if(s.updateLocalTransform(),this._startCenter.copyFrom(o),this._startPosition.copyFrom(s.position),this._startQuaternion.copyFrom(s.quaternion),this._startScale.copyFrom(s.scale),this._parentTurnAxis.copyFrom(this._turnAxis),s.parent){let a=s.parent.getGlobalTransform(Nt);a.determinant()<0&&this._parentTurnAxis.negate(),this._parentTurnAxis.transformDirection(a.getInverse(a))}return this._pressGlobal.copyFrom(t.global),this._angle=0,this._dragPointerId=t.pointerId,this._dragPointerType=t.pointerType,this._dragHandle=e,this._dragMode=this.mode,this._setAxis(e.axis),this.emit("start"),!0}_measureTangent(){let e=this._center,t=rr.copyFrom(this._grabPoint).applyAffineMatrix4(this._world),s=this._turnAxis.cross(yi.copyFrom(t).subtract(e),wi).normalize(),o=this.view.worldToScreen(t,Kd),i=this.view.worldToScreen(t.addScaledVector(s,this._scale),Yd);if(!o||!i)return!1;let n=i.x-o.x,a=i.y-o.y,l=Math.hypot(n,a);return l>0?(this._tangent.set(n/l,a/l),this._tangentRadius=l,!0):!1}_drag(e){let t=this.target;if(t)switch(this._dragMode){case"translate":this._translate(t,e);break;case"rotate":this._rotate(t,e);break;case"scale":this._resize(t,e)}}_translate(e,t){if(!this.view.screenToWorld(t,this._dragPlane,rr))return;let s=this._dragHandle,o=rr.subtract(this._dragStart);if(s.kind==="axis"){let a=this._dragAxes[s.index],l=o.dot(a);o.copyFrom(a).multiplyScalar(l)}let i=wi.copyFrom(this._startCenter).add(o),n=this.translationSnap;if(n)for(let a of s.axes){let l=this._dragAxes[a],c=i.dot(l);i.addScaledVector(l,Math.round(c/n)*n-c)}e.parent&&e.parent.toLocal(i,void 0,i),e._origin!==null&&i.subtract(e._origin),!e.position.equals(i)&&(e.position.copyFrom(i),this.emit("change"))}_rotate(e,t){let s;if(this._turnAlongTangent){let i=t.x-this._pressGlobal.x,n=t.y-this._pressGlobal.y;s=(i*this._tangent.x+n*this._tangent.y)/this._tangentRadius}else{if(!this.view.screenToWorld(t,this._dragPlane,rr))return;let i=rr.subtract(this._startCenter),n=this._lastArm;this._angle+=Math.atan2(yi.copyFrom(n).cross(i).dot(this._turnAxis),n.dot(i)),n.copyFrom(i),s=this._angle}let o=this.rotationSnap;o&&(s=Math.round(s/o)*o),Or.setFromAxisAngle(this._parentTurnAxis,s).multiply(this._startQuaternion),!e.quaternion.equals(Or)&&(e.quaternion=Or,this.emit("change"))}_resize(e,t){let s=this._dragHandle,o;if(s.kind==="center"){let a=t.x-this._pressGlobal.x-(t.y-this._pressGlobal.y);o=sf**(a/this._unitPixels)}else{if(!this.view.screenToWorld(t,this._dragPlane,rr))return;let a=rr.subtract(this._startCenter),l=yi.copyFrom(this._dragStart).subtract(this._startCenter);if(s.kind==="axis"){let c=this._dragAxes[s.index];o=a.dot(c)/l.dot(c)}else o=Math.sign(a.dot(l))*a.magnitude()/l.magnitude();if(!Number.isFinite(o))return}let i=wi.copyFrom(this._startScale),n=this.scaleSnap;for(let a of s.axes){let l=of[a],c=i[l]*o;i[l]=n?Math.round(c/n)*n||n:c}e.scale.equals(i)||(e.scale.copyFrom(i),this.emit("change"))}};var cf=4,df=32,Si=4,uf=.7,sr=4096;function Xd(r,e,t){let s=Math.max(1,Math.round(r/cf)),o=r/s,i=Math.max(1,Math.round(e*o*o)),n=Math.ceil(i/df),a=s*s;return{patchesPerSide:s,patchCount:a,patchSize:o,bladesPerPatch:i,bladesPerChunk:n,chunksPerPatch:Math.ceil(i/n),bladeCount:a*i,firstPatchX:(o-r)/2,firstPatchZ:(o-r)/2,bladeHeight:t}}function Zd(r){let{patchesPerSide:e,patchSize:t,bladesPerPatch:s,bladeHeight:o}=r,i=Math.ceil(r.bladeCount/sr)*sr,n=new Float32Array(i*4),a=49723857,l=()=>{a=a+1831565813|0;let c=Math.imul(a^a>>>15,1|a);return c=c+Math.imul(c^c>>>7,61|c)^c,((c^c>>>14)>>>0)/4294967296};for(let c=0,d=0;c<r.patchCount;c++){let h=r.firstPatchX+(c%e-.5)*t,u=r.firstPatchZ+(Math.floor(c/e)-.5)*t;for(let p=0;p<s;p++,d+=4)n[d]=h+l()*t,n[d+1]=u+l()*t,n[d+2]=l()*Math.PI*2,n[d+3]=o*(uf+.30000000000000004*l())}return n}function Qd(r){let e=new Float32Array(30),t=new Float32Array(20),s=new Uint16Array(24);for(let o=0;o<=Si;o++){let i=o/Si,n=r/2*(1-.65*i),a=o*6,l=o*4;e.set([-n,i,0,n,i,0],a),t.set([0,1-i,1,1-i],l)}for(let o=0;o<Si;o++){let i=o*2;s.set([i,i+1,i+2,i+1,i+3,i+2],o*6)}return new ar({attributes:{aPosition:{buffer:e,format:"float32x3"},aUV:{buffer:t,format:"float32x2"}},indexBuffer:s})}var Qs=.25,Js=.5,gr=1.5,eo=2.5/2,Jd=1.5,hf=`
const GRASS_LEAN: f32 = ${Qs.toFixed(3)};
const GRASS_GUST: f32 = ${Js.toFixed(3)};
const GRASS_NORMAL_RISE: f32 = ${Jd.toFixed(3)};
const GRASS_FADE_END: f32 = ${gr.toFixed(3)};
const GRASS_COVERAGE: f32 = ${eo.toFixed(3)};
const GRASS_CULL_EYE: u32 = 6u;

fn grassSway(blade: vec4<f32>, facing: vec2<f32>) -> vec2<f32> {
  let wind = pipe.uGrassWind;
  let gust = 1.0 + GRASS_GUST * sin(wind.w * 1.9 + dot(blade.xy, wind.xy) * 0.4 + blade.z * 0.3);
  return wind.xy * (wind.z * gust) + facing * GRASS_LEAN;
}

fn grassThin(root: vec2<f32>, rank: f32, eye: vec3<f32>) -> vec2<f32> {
  let thinDistance = pipe.uGrassLayout.w;
  let toEye = distance(eye, vec3<f32>(root.x, 0.0, root.y));
  let cutoff = thinDistance / rank;
  let keep = select(0.0, 1.0 - smoothstep(cutoff, cutoff * GRASS_FADE_END, toEye), rank < 1.0);
  return vec2<f32>(keep * max(1.0, toEye / (thinDistance * GRASS_COVERAGE)), keep);
}
`,pf=`
const float GRASS_LEAN = ${Qs.toFixed(3)};
const float GRASS_GUST = ${Js.toFixed(3)};
const float GRASS_NORMAL_RISE = ${Jd.toFixed(3)};
const float GRASS_FADE_END = ${gr.toFixed(3)};
const float GRASS_COVERAGE = ${eo.toFixed(3)};
const int GRASS_BLADE_TEXTURE_WIDTH = ${sr};
const int GRASS_CHUNK_TEXTURE_WIDTH = 256;

vec2 grassSway(vec4 blade, vec2 facing) {
  float gust = 1.0 + GRASS_GUST * sin(uGrassWind.w * 1.9 + dot(blade.xy, uGrassWind.xy) * 0.4 + blade.z * 0.3);
  return uGrassWind.xy * (uGrassWind.z * gust) + facing * GRASS_LEAN;
}

vec2 grassThin(vec2 root, float rank, vec3 eye) {
  float toEye = distance(eye, vec3(root.x, 0.0, root.y));
  float cutoff = uGrassLayout.w / rank;
  float keep = rank < 1.0 ? 1.0 - smoothstep(cutoff, cutoff * GRASS_FADE_END, toEye) : 0.0;
  return vec2(keep * max(1.0, toEye / (uGrassLayout.w * GRASS_COVERAGE)), keep);
}
`,eu={uGrassWind:"vec4<f32>",uGrassLayout:"vec4<f32>"},mf={name:"grassPipe",attributes:{aPosition:"float32x3"},bindings:{pipe:{...eu,uGrassBlades:{type:"storage<vec4<f32>>",visibility:"vertex"},uGrassVisibleChunks:{type:"storage<u32>",visibility:"vertex"},uGrassCull:{type:"storage<vec4<f32>>",visibility:"vertex"}}},gpu:{vertex:{header:hf,fetch:`let bladesPerPatch = u32(pipe.uGrassLayout.x);
  let bladesPerChunk = u32(pipe.uGrassLayout.y);
  let chunksPerPatch = u32(pipe.uGrassLayout.z);
  let chunk = uGrassVisibleChunks[instanceIndex / bladesPerChunk];
  let bladeInPatch = (chunk % chunksPerPatch) * bladesPerChunk + instanceIndex % bladesPerChunk;
  let blade = uGrassBlades[(chunk / chunksPerPatch) * bladesPerPatch + min(bladeInPatch, bladesPerPatch - 1u)];
  let size = grassThin(blade.xy, (f32(bladeInPatch) + 0.5) / pipe.uGrassLayout.x, uGrassCull[GRASS_CULL_EYE].xyz);
  let height = blade.w * size.y;
  let facing = vec2<f32>(sin(blade.z), cos(blade.z));
  let sway = grassSway(blade, facing);
  let rise = input.aPosition.y;
  let shorten = inverseSqrt(1.0 + dot(sway, sway) * rise * rise);
  let lean = sway * (rise * rise * height * shorten);
  let across = input.aPosition.x * size.x;

  position = vec4<f32>(
    facing.y * across + lean.x,
    rise * height * shorten,
    -facing.x * across + lean.y,
    1.0
  );
  let bentFace = vec3<f32>(facing.x, -2.0 * rise * dot(facing, sway), facing.y);
  let toCamera = camera.uCameraPosition.xyz - vec3<f32>(blade.x + position.x, position.y, blade.y + position.z);
  let cameraSide = select(-1.0, 1.0, dot(bentFace, toCamera) >= 0.0);
  normal = normalize(vec3<f32>(facing.x, cameraSide * GRASS_NORMAL_RISE, facing.y));
  modelMatrix[3] = vec4<f32>(blade.x, 0.0, blade.y, 1.0);`}}},ff={name:"grassPipeGl",attributes:{aPosition:"float32x3"},bindings:{pipe:{...eu,uGrassEye:"vec4<f32>",uGrassBlades:"texture_2d<f32>",uGrassVisibleChunks:"texture_2d<u32>"}},gl:{vertex:{header:pf,fetch:`int bladesPerPatch = int(uGrassLayout.x);
  int bladesPerChunk = int(uGrassLayout.y);
  int chunksPerPatch = int(uGrassLayout.z);
  int visibleSlot = gl_InstanceID / bladesPerChunk;
  ivec2 chunkTexel = ivec2(visibleSlot % GRASS_CHUNK_TEXTURE_WIDTH, visibleSlot / GRASS_CHUNK_TEXTURE_WIDTH);
  int chunk = int(texelFetch(uGrassVisibleChunks, chunkTexel, 0).r);
  int bladeInPatch = (chunk % chunksPerPatch) * bladesPerChunk + gl_InstanceID % bladesPerChunk;
  int bladeIndex = (chunk / chunksPerPatch) * bladesPerPatch + min(bladeInPatch, bladesPerPatch - 1);
  ivec2 bladeTexel = ivec2(bladeIndex % GRASS_BLADE_TEXTURE_WIDTH, bladeIndex / GRASS_BLADE_TEXTURE_WIDTH);
  vec4 blade = texelFetch(uGrassBlades, bladeTexel, 0);
  vec2 size = grassThin(blade.xy, (float(bladeInPatch) + 0.5) / uGrassLayout.x, uGrassEye.xyz);
  float height = blade.w * size.y;
  vec2 facing = vec2(sin(blade.z), cos(blade.z));
  vec2 sway = grassSway(blade, facing);
  float rise = aPosition.y;
  float shorten = inversesqrt(1.0 + dot(sway, sway) * rise * rise);
  vec2 lean = sway * (rise * rise * height * shorten);
  float across = aPosition.x * size.x;

  position = vec4(
    facing.y * across + lean.x,
    rise * height * shorten,
    -facing.x * across + lean.y,
    1.0
  );
  vec3 bentFace = vec3(facing.x, -2.0 * rise * dot(facing, sway), facing.y);
  vec3 toCamera = uCameraPosition.xyz - vec3(blade.x + position.x, position.y, blade.y + position.z);
  float cameraSide = dot(bentFace, toCamera) >= 0.0 ? 1.0 : -1.0;
  normal = normalize(vec3(facing.x, cameraSide * GRASS_NORMAL_RISE, facing.y));
  modelMatrix[3] = vec4(blade.x, 0.0, blade.y, 1.0);`}}},tu=[mf],ru=[ff],su={uv:"float32x2"};var Ht={geometry:null,shader:null,state:null,instanceCount:0},ou=class{bits=ru;_renderer;_field;_geometry;_bladeTexture;_chunkTexture;_visible;_eye;_bindGroup;constructor(r,e,t,s,o){let i=Math.ceil(e.patchCount*e.chunksPerPatch/256);this._renderer=r,this._field=e,this._geometry=o,this._visible=new Uint32Array(256*i),this._bladeTexture=new ee({source:new _r({resource:t,width:sr,height:t.length/4/sr,format:"rgba32float",scaleMode:"nearest",alphaMode:"no-premultiply-alpha",label:"grass_blades"})}),this._chunkTexture=new ee({source:new _r({resource:this._visible,width:256,height:i,format:"r32uint",scaleMode:"nearest",alphaMode:"no-premultiply-alpha",label:"grass_visible_chunks"})}),this._eye=new me({uGrassEye:{value:new Float32Array(4),type:"vec4<f32>"}}),this._bindGroup=new ct({pipe:s,uGrassBlades:this._bladeTexture.source,uGrassVisibleChunks:this._chunkTexture.source,grassEye:this._eye})}draw(r,e,t,s){let o=this._cull(r.cullFrustum.planesData,e);if(o===0)return!1;let i=this._eye.uniforms.uGrassEye;return i[0]=e.eyeX,i[1]=e.eyeY,i[2]=e.eyeZ,this._eye.update(),this._chunkTexture.source.update(),t.groups[2]=this._bindGroup,Ht.geometry=this._geometry,Ht.shader=t,Ht.state=s,Ht.instanceCount=o*this._field.bladesPerChunk,this._renderer.encoder.draw(Ht),Ht.geometry=null,Ht.shader=null,Ht.state=null,!0}destroy(){this._bindGroup.destroy(),this._bladeTexture.destroy(!0),this._chunkTexture.destroy(!0)}_cull(r,e){let t=this._field,s=this._visible,o=t.patchesPerSide,{bladesPerPatch:i,bladesPerChunk:n,chunksPerPatch:a}=t,l=e.patchRadius,c=e.drawDistance+l,d=e.thinDistance*gr,h=t.bladeHeight/2,u=0;for(let p=0;p<t.patchCount;p++){let f=t.firstPatchX+p%o*t.patchSize,m=t.firstPatchZ+Math.floor(p/o)*t.patchSize,y=!0;for(let C=0;C<24&&y;C+=4)y=r[C]*f+r[C+1]*h+r[C+2]*m+r[C+3]>=-l;if(!y)continue;let g=f-e.eyeX,_=h-e.eyeY,w=m-e.eyeZ,b=Math.sqrt(g*g+_*_+w*w);if(b>c)continue;let v=Math.min(1,d/Math.max(b-l,1e-4)),x=Math.min(a,Math.ceil(i*v/n));for(let C=0;C<x;C++)s[u++]=p*a+C}return u}};var iu=class{args;visibleChunks;cullUniforms;bindGroup;_computeBindGroup=null;_computeCull=null;_computeArgs=null;_computeVisible=null;constructor(r,e,t,s){this.args=new De({data:new Uint32Array([s,0,0,0,0]),usage:ce.STORAGE|ce.INDIRECT|ce.COPY_DST,label:"grass_draw_args"}),this.visibleChunks=new De({size:t*4,usage:ce.STORAGE|ce.COPY_DST,label:"grass_visible_chunks"}),this.cullUniforms=new De({size:160,usage:ce.UNIFORM|ce.STORAGE|ce.COPY_DST,label:"grass_cull"}),this.bindGroup=new ct({pipe:r,uGrassBlades:e,uGrassVisibleChunks:this.visibleChunks,uGrassCull:this.cullUniforms})}computeBindGroup(r,e){let t=r.buffer.getGPUBuffer(this.cullUniforms),s=r.buffer.getGPUBuffer(this.args),o=r.buffer.getGPUBuffer(this.visibleChunks);return(!this._computeBindGroup||t!==this._computeCull||s!==this._computeArgs||o!==this._computeVisible)&&(this._computeCull=t,this._computeArgs=s,this._computeVisible=o,this._computeBindGroup=r.gpu.device.createBindGroup({layout:e,entries:[{binding:0,resource:{buffer:t}},{binding:1,resource:{buffer:s}},{binding:2,resource:{buffer:o}}],label:"grass_cull"})),this._computeBindGroup}destroy(){this.bindGroup.destroy(),this.args.destroy(),this.visibleChunks.destroy(),this.cullUniforms.destroy(),this._computeBindGroup=null,this._computeCull=null,this._computeArgs=null,this._computeVisible=null}};var nu=64,gf=`
struct GrassDrawArgs {
  indexCount: u32,
  instanceCount: atomic<u32>,
  firstIndex: u32,
  baseVertex: u32,
  firstInstance: u32,
};

struct GrassCull {
  planes: array<vec4<f32>, 6>,
  eye: vec4<f32>,
  origin: vec4<f32>,
  distances: vec4<f32>,
  grid: vec4<u32>,
};

@group(0) @binding(0) var<uniform> cull: GrassCull;
@group(0) @binding(1) var<storage, read_write> drawArgs: GrassDrawArgs;
@group(0) @binding(2) var<storage, read_write> visibleChunks: array<u32>;

const GRASS_FADE_END: f32 = ${gr.toFixed(3)};

@compute @workgroup_size(${nu})
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
  let patchIndex = id.x;
  if (patchIndex >= cull.grid.z) { return; }

  let side = cull.grid.x;
  let centre = vec3<f32>(
    cull.origin.x + f32(patchIndex % side) * cull.origin.w,
    cull.origin.y,
    cull.origin.z + f32(patchIndex / side) * cull.origin.w
  );
  let radius = cull.distances.x;

  for (var p = 0u; p < 6u; p = p + 1u) {
    let plane = cull.planes[p];
    if (dot(plane.xyz, centre) + plane.w < -radius) { return; }
  }
  let toEye = distance(centre, cull.eye.xyz);
  if (toEye > cull.eye.w + radius) { return; }

  let bladesPerPatch = cull.grid.y;
  let bladesPerChunk = cull.grid.w;
  let chunksPerPatch = (bladesPerPatch + bladesPerChunk - 1u) / bladesPerChunk;
  let share = min(1.0, cull.distances.y * GRASS_FADE_END / max(toEye - radius, 1e-4));
  let chunks = min(chunksPerPatch, u32(ceil(f32(bladesPerPatch) * share / f32(bladesPerChunk))));
  let first = atomicAdd(&drawArgs.instanceCount, chunks * bladesPerChunk) / bladesPerChunk;

  for (var c = 0u; c < chunks; c = c + 1u) {
    visibleChunks[first + c] = patchIndex * chunksPerPatch + c;
  }
}
`,_f=new Uint32Array(1),Ti=[],Dt={geometry:null,shader:null,state:null,indirectBuffer:null,indirectOffset:0},au=class{bits=tu;_renderer;_field;_uniforms;_geometry;_blades;_indexCount=0;_culls=Object.create(null);_pipeline=null;_layout=null;_cullData=new Float32Array(40);_cullGrid=new Uint32Array(this._cullData.buffer,144,4);constructor(r,e,t,s,o,i){this._renderer=r,this._field=e,this._uniforms=s,this._geometry=o,this._blades=new De({data:t,usage:ce.STORAGE|ce.COPY_DST,label:"grass_blades"}),this._indexCount=i,this._cullGrid.set([e.patchesPerSide,e.bladesPerPatch,e.patchCount,e.bladesPerChunk])}prepare(r,e){let t=this._field,s=this._culls[r.passUid]??=new iu(this._uniforms,this._blades,t.patchCount*t.chunksPerPatch,this._indexCount),o=this._renderer,i=o.gpu.device,n=this._cullData;n.set(r.cullFrustum.planesData),n[24]=e.eyeX,n[25]=e.eyeY,n[26]=e.eyeZ,n[27]=e.drawDistance,n[28]=t.firstPatchX,n[29]=t.bladeHeight/2,n[30]=t.firstPatchZ,n[31]=t.patchSize,n[32]=e.patchRadius,n[33]=e.thinDistance,i.queue.writeBuffer(o.buffer.getGPUBuffer(s.cullUniforms),0,n),i.queue.writeBuffer(o.buffer.getGPUBuffer(s.args),4,_f),this._pipeline||this._buildPipeline(i);let a=this._pipeline,l=i.createCommandEncoder({label:"grass_cull"}),c=l.beginComputePass();c.setPipeline(a),c.setBindGroup(0,s.computeBindGroup(o,this._layout)),c.dispatchWorkgroups(Math.ceil(t.patchCount/nu)),c.end(),Ti[0]=l.finish(),i.queue.submit(Ti),Ti[0]=null}draw(r,e,t){let s=this._culls[r.passUid];if(!s)return;let o=this._renderer;e.groups[2]=s.bindGroup,Dt.geometry=this._geometry,Dt.shader=e,Dt.state=t,Dt.indirectBuffer=o.buffer.getGPUBuffer(s.args),o.encoder.drawIndirect(Dt),Dt.geometry=null,Dt.shader=null,Dt.state=null,Dt.indirectBuffer=null}releasePass(r){this._culls[r]?.destroy(),delete this._culls[r]}destroy(){for(let r in this._culls)this._culls[r].destroy();this._culls=null,this._blades.destroy(),this._pipeline=null,this._layout=null}_buildPipeline(r){let e=r.createComputePipeline({layout:"auto",compute:{module:r.createShaderModule({code:gf,label:"grass_cull"}),entryPoint:"main"},label:"grass_cull"});this._pipeline=e,this._layout=e.getBindGroupLayout(0)}};var xf=class lu{static defaultOptions={size:20,density:30,bladeHeight:.6,bladeWidth:.06,drawDistance:60,thinDistance:10,castShadow:!1};material;wind;drawDistance=0;thinDistance=0;time=0;castShadow;modes=0;_field;_blades;_geometry;_indexCount=0;_bladeWidth=0;_uniforms;_shadowState;_bounds;_cull={eyeX:0,eyeY:0,eyeZ:0,drawDistance:0,thinDistance:0,patchRadius:0};_gpu=null;_gl=null;_shaders={};_drawCallCount=0;constructor(e){let{material:t,size:s,density:o,bladeHeight:i,bladeWidth:n,drawDistance:a,thinDistance:l,castShadow:c}={...lu.defaultOptions,...$(e)};if(t.alphaMode==="blend")throw new Error("[GrassPipe] The material's alphaMode is 'blend', which grass can't draw: its blades aren't sorted back to front. Use 'mask' to cut a blade's shape from its texture.");this.material=t,this.wind=e.wind??{direction:[1,0,0],strength:.3},this.drawDistance=a,this.thinDistance=l,this.castShadow=c,this.modes=c?Oe.SHADED|Oe.DEPTH:Oe.SHADED,this._field=Xd(s,o,i),this._blades=Zd(this._field),this._geometry=Qd(n),this._indexCount=this._geometry.indexBuffer.data.length,this._bladeWidth=n,this._uniforms=new me({uGrassWind:{value:new Float32Array(4),type:"vec4<f32>"},uGrassLayout:{value:new Float32Array([this._field.bladesPerPatch,this._field.bladesPerChunk,this._field.chunksPerPatch,0]),type:"vec4<f32>"}}),this._shadowState=no(),this._shadowState.culling=!1,this._shadowState.depthMask=!0,this._bounds=new fe().set({x:-s/2-i,y:0,z:-s/2-i},{x:s/2+i,y:i,z:s/2+i})}get bladeCount(){return this._field.bladeCount}init(e){let t=this._blades;this.material.users.add(this),e.material3d.materialStoreBuffer.register(this.material),e.type===He.WEBGPU?this._gpu=new au(e,this._field,t,this._uniforms,this._geometry,this._indexCount):this._gl=new ou(e,this._field,t,this._uniforms,this._geometry)}update(){let e=this.wind.direction,t=Math.hypot(e[0],e[2])||1,s=this._uniforms.uniforms.uGrassWind;s[0]=e[0]/t,s[1]=e[2]/t,s[2]=this.wind.strength,s[3]=this.time,this._uniforms.uniforms.uGrassLayout[3]=this._clampedThinDistance(),this._uniforms.update(),this._drawCallCount=0}hasDraws(e){return e===Y.OPAQUE||this.castShadow&&e===Y.SHADOW}prepare(e,t){!this._gpu||!this.hasDraws(e.passBit)||this._gpu.prepare(e,this._fillCull(e,t))}draw(e,t){if(!this.hasDraws(e.passBit))return;let s=t.renderer.material3d,o=t.view3d,i=this._shaders[e.passBit]??=s.compilePassShader(this.material,o.passByBit[e.passBit],o,this._gpu?this._gpu.bits:this._gl.bits,{inputs:su}).shader,n=e.passBit===Y.SHADOW?this._shadowState:this.material.state;s.bindMaterial(i,this.material),i.groups[0]=t.globalBindGroup,i.groups[1]=e.cameraData.bindGroup,this._gpu?(this._gpu.draw(e,i,n),this._drawCallCount++):this._gl.draw(e,this._fillCull(e,t),i,n)&&this._drawCallCount++}releasePass(e){this._gpu?.releasePass(e)}drawCallCount(){return this._drawCallCount}onMaterialShaderChanged(){this.onShaderSettingsChanged()}onMaterialPassesChanged(){}onShaderSettingsChanged(){this._shaders={}}renderableCount(e){return e===Y.SHADOW?1:0}renderableBounds(e,t){e===Y.SHADOW&&t.union(this._bounds)}unload(){this.material.users.delete(this),this._shaders={},this._gpu?.destroy(),this._gl?.destroy(),this._gpu=null,this._gl=null,this._geometry.unload(),this._uniforms.buffer?.unload()}destroy(){this._blades&&(this.unload(),this._geometry.destroy(!0),this._uniforms.buffer?.destroy(),this._blades=null)}_clampedThinDistance(){return Math.min(Math.max(this.thinDistance,.001),1e9)}_fillCull(e,t){let s=this._cull,o=this._field;if(e.mode===Oe.DEPTH){let d=t.view3d.camera.worldTransform.elements;s.eyeX=d[12],s.eyeY=d[13],s.eyeZ=d[14]}else{let d=e.cameraData.position;s.eyeX=d.x,s.eyeY=d.y,s.eyeZ=d.z}let i=this._clampedThinDistance(),n=Math.max(1,this.drawDistance/(i*eo)),a=o.bladeHeight*(Qs+this.wind.strength*(1+Js))+this._bladeWidth/2*n,l=o.patchSize/2+a,c=o.bladeHeight/2;return s.drawDistance=this.drawDistance,s.thinDistance=i,s.patchRadius=Math.sqrt(2*l*l+c*c),s}};var bf={name:"dissolve",level:"cutout",interStage:{vDissolvePos:"vec3<f32>"},bindings:{material:{dissolveEdgeColor:"vec3<f32>",dissolve:"f32",dissolveHoleSize:"f32"}},gpu:{header:`
const DISSOLVE_HOLE_SIZE: f32 = 0.25;
const DISSOLVE_EDGE: f32 = 0.05;

fn dissolveHash(cell: vec3<f32>) -> f32 {
  var p = fract(cell * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}

fn dissolveNoise(p: vec3<f32>) -> f32 {
  let i = floor(p);
  let f = fract(p);
  let u = f * f * (3.0 - 2.0 * f);
  let x00 = mix(dissolveHash(i), dissolveHash(i + vec3<f32>(1.0, 0.0, 0.0)), u.x);
  let x10 = mix(dissolveHash(i + vec3<f32>(0.0, 1.0, 0.0)), dissolveHash(i + vec3<f32>(1.0, 1.0, 0.0)), u.x);
  let x01 = mix(dissolveHash(i + vec3<f32>(0.0, 0.0, 1.0)), dissolveHash(i + vec3<f32>(1.0, 0.0, 1.0)), u.x);
  let x11 = mix(dissolveHash(i + vec3<f32>(0.0, 1.0, 1.0)), dissolveHash(i + vec3<f32>(1.0, 1.0, 1.0)), u.x);
  return mix(mix(x00, x10, u.y), mix(x01, x11, u.y), u.z);
}
`,vertex:{end:"output.vDissolvePos = vec3<f32>(input.aPosition.xyz);"},fragment:{material:`
  let dissolveHoleSize = select(DISSOLVE_HOLE_SIZE, material.dissolveHoleSize, material.dissolveHoleSize > 0.0);
  let dissolveN = dissolveNoise(input.vDissolvePos / dissolveHoleSize);
  if (dissolveN < material.dissolve) {
    discard;
  }
  let dissolveGlow = material.dissolveEdgeColor
    * (1.0 - smoothstep(0.0, DISSOLVE_EDGE, dissolveN - material.dissolve))
    * step(0.001, material.dissolve);
`,end:`
  let dissolveEdgeOut = inputTint(
    vec4<f32>(dissolveGlow, 1.0),
    vec4<f32>(pow(dissolveGlow, vec3<f32>(1.0 / 2.2)), 1.0)
  ).rgb;
  finalColor += dissolveEdgeOut * inputExposure(global.uExposure, global.uDisplayExposure);
`}},gl:{vertex:{end:"vDissolvePos = vec3(aPosition.xyz);"},fragment:{header:`
#define DISSOLVE_HOLE_SIZE 0.25
#define DISSOLVE_EDGE 0.05

float dissolveHash(vec3 cell) {
  vec3 p = fract(cell * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}

float dissolveNoise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);
  float x00 = mix(dissolveHash(i), dissolveHash(i + vec3(1.0, 0.0, 0.0)), u.x);
  float x10 = mix(dissolveHash(i + vec3(0.0, 1.0, 0.0)), dissolveHash(i + vec3(1.0, 1.0, 0.0)), u.x);
  float x01 = mix(dissolveHash(i + vec3(0.0, 0.0, 1.0)), dissolveHash(i + vec3(1.0, 0.0, 1.0)), u.x);
  float x11 = mix(dissolveHash(i + vec3(0.0, 1.0, 1.0)), dissolveHash(i + vec3(1.0, 1.0, 1.0)), u.x);
  return mix(mix(x00, x10, u.y), mix(x01, x11, u.y), u.z);
}
`,material:`
  float dissolveHoleSize = material.dissolveHoleSize > 0.0 ? material.dissolveHoleSize : DISSOLVE_HOLE_SIZE;
  float dissolveN = dissolveNoise(vDissolvePos / dissolveHoleSize);
  if (dissolveN < material.dissolve) discard;
  vec3 dissolveGlow = material.dissolveEdgeColor
    * (1.0 - smoothstep(0.0, DISSOLVE_EDGE, dissolveN - material.dissolve))
    * step(0.001, material.dissolve);
`,end:`
  vec3 dissolveEdgeOut = inputTint(
    vec4(dissolveGlow, 1.0),
    vec4(pow(dissolveGlow, vec3(1.0 / 2.2)), 1.0)
  ).rgb;
  finalColor += dissolveEdgeOut * inputExposure(uExposure, uDisplayExposure);
`}}};var Pi={name:"portal",textures:["portal"],bindings:{material:{baseColor:"vec4<f32>",displayBaseColor:"vec4<f32>"}},gpu:{header:`
fn portalScreenUV(worldPos: vec3<f32>) -> vec2<f32> {
  let clip = camera.uViewProjectionMatrix * vec4<f32>(worldPos, 1.0);
  let ndc = clip.xy / clip.w;
  return vec2<f32>(ndc.x * 0.5 + 0.5, 1.0 - (ndc.y * 0.5 + 0.5));
}
`,fragment:{material:`
  let portalFeed = samplePortal(portalScreenUV(input.vPosition));
  let portalTint = inputTint(material.baseColor, material.displayBaseColor);

  albedo *= decodeFrame(portalFeed.rgb) * portalTint.rgb;
  alpha *= portalTint.a;
`}},gl:{header:`
vec2 portalScreenUV(vec3 worldPos) {
  vec4 clip = uViewProjectionMatrix * vec4(worldPos, 1.0);
  vec2 ndc = clip.xy / clip.w;
  return vec2(ndc.x * 0.5 + 0.5, 1.0 - (ndc.y * 0.5 + 0.5));
}
`,fragment:{material:`
  vec4 portalFeed = samplePortal(portalScreenUV(vPosition));
  vec4 portalTint = inputTint(material.baseColor, material.displayBaseColor);

  albedo *= decodeFrame(portalFeed.rgb) * portalTint.rgb;
  alpha *= portalTint.a;
`}}};var vf=class extends Le{_skipsToneCurve=!0;colorSpace="display";lit=!1;constructor(r={}){super({...r,descriptor:{bitsGpu:[Pi],bitsGl:[Pi]},textures:{portal:r.texture,...r.textures}})}_toOptions(){return{...super._toOptions(),texture:this.textures.portal}}};var Di={name:"toonMaterial",requires:[ge,_e],bindings:{material:{baseColor:"vec4<f32>",bands:"f32",specularSize:"f32",rimPower:"f32",rimIntensity:"f32",alphaCutoff:"f32"}},gpu:{fragment:{material:`
  var baseColor = material.baseColor;

  baseColor *= vec4<f32>(baseTex.rgb / max(baseTex.a, 0.001), baseTex.a);

  albedo *= baseColor.rgb;

  var viewDir = normalize(camera.uCameraPosition.xyz - input.vPosition);
  let bands = max(material.bands, 1.0);
  let specularSize = material.specularSize;
  let rimPower = material.rimPower;
  let rimIntensity = material.rimIntensity;
`}},gl:{fragment:{material:`
  vec4 baseColor = material.baseColor;

  baseColor *= vec4(baseTex.rgb / max(baseTex.a, 0.001), baseTex.a);

  albedo *= baseColor.rgb;

  vec3 viewDir = normalize(uCameraPosition.xyz - vPosition);
  float bands = max(material.bands, 1.0);
  float specularSize = material.specularSize;
  float rimPower = material.rimPower;
  float rimIntensity = material.rimIntensity;
`}}},Mi=Xt({name:"toonLighting",preLighting:{gpu:`
  var diffuseLight = vec3<f32>(0.0);
  var specLight = vec3<f32>(0.0);

  let ambientColor = global.uGlobalLightParams.xyz;
  diffuseLight += ambientColor * 0.4;
`,gl:`
  vec3 diffuseLight = vec3(0.0);
  vec3 specLight = vec3(0.0);

  diffuseLight += uGlobalLightParams.xyz * 0.4;
`},perLight:{gpu:`
    let litAmount = nDotL * attenuation * shadow;

    let quantized = floor(litAmount * bands + 0.5) / bands;
    diffuseLight += light.color * quantized;

    let halfVector = normalize(viewDir + lightDir);
    let nDotH = max(dot(normal, halfVector), 0.0);
    let specStep = smoothstep(1.0 - specularSize - 0.02, 1.0 - specularSize, nDotH);
    specLight += light.color * specStep * shadow * step(0.01, litAmount);
`,gl:`
    float litAmount = nDotL * attenuation * shadow;

    float quantized = floor(litAmount * bands + 0.5) / bands;
    diffuseLight += light.color * quantized;

    vec3 halfVector = normalize(viewDir + lightDir);
    float nDotH = max(dot(normal, halfVector), 0.0);
    float specStep = smoothstep(1.0 - specularSize - 0.02, 1.0 - specularSize, nDotH);
    specLight += light.color * specStep * shadow * step(0.01, litAmount);
`},postLighting:{gpu:`
  let nDotV = max(dot(normal, viewDir), 0.0);
  let rimFactor = pow(1.0 - nDotV, rimPower) * rimIntensity;

  finalColor = albedo * diffuseLight + specLight * 0.5 + vec3<f32>(rimFactor);
`,gl:`
  float nDotV = max(dot(normal, viewDir), 0.0);
  float rimFactor = pow(1.0 - nDotV, rimPower) * rimIntensity;

  finalColor = albedo * diffuseLight + specLight * 0.5 + vec3(rimFactor);
`}});var yf=class cu extends Le{static defaultOptions={bands:3,specularSize:.15,rimPower:3,rimIntensity:.4,outline:!0};constructor(e={}){let{bands:t,specularSize:s,rimPower:o,rimIntensity:i,outline:n,...a}={...cu.defaultOptions,...$(e)},l=[Ae,ge,_e,Di,Mi],c=[Ae,ge,_e,Di,Mi];a.alphaMode==="mask"&&(l.push(Qe),c.push(Qe)),super({...a,descriptor:{bitsGpu:l,bitsGl:c},passes:{outline:n,...a.passes}}),this.data.bands=t,this.data.specularSize=s,this.data.rimPower=o,this.data.rimIntensity=i}_toOptions(){let e=super._toOptions(),{outline:t,...s}=e.passes??{},{bands:o,specularSize:i,rimPower:n,rimIntensity:a}=this.data;return{...e,passes:s,outline:!!t,bands:o,specularSize:i,rimPower:n,rimIntensity:a}}};var wf=class du{width=0;height=0;depth=0;static defaultOptions={width:1,height:1,depth:1};constructor(e={}){let{width:t,height:s,depth:o}={...du.defaultOptions,...$(e)};this.width=t,this.height=s,this.depth=o}sample(e,t,s){t.set((e()-.5)*this.width,(e()-.5)*this.height,(e()-.5)*this.depth),s.set(0,1,0)}};var Cf=class uu{angle=0;radius=0;static defaultOptions={angle:25,radius:0};constructor(e={}){let{angle:t,radius:s}={...uu.defaultOptions,...$(e)};this.angle=t,this.radius=s}sample(e,t,s){let o=e()*Math.PI*2,i=this.radius*Math.sqrt(e());t.set(Math.cos(o)*i,0,Math.sin(o)*i);let n=1-e()*(1-Math.cos(this.angle*ir)),a=Math.sqrt(Math.max(0,1-n*n)),l=e()*Math.PI*2;s.set(Math.cos(l)*a,n,Math.sin(l)*a)}};var ki=class{sample(r,e,t){e.set(0,0,0),t.set(0,1,0)}};var Sf=class hu{radius=0;shell;static defaultOptions={radius:1,shell:!1};constructor(e={}){let{radius:t,shell:s}={...hu.defaultOptions,...$(e)};this.radius=t,this.shell=s}sample(e,t,s){Tf(e,s);let o=this.shell?this.radius:this.radius*Math.cbrt(e());t.set(s.x*o,s.y*o,s.z*o)}};function Tf(r,e){let t=r()*2-1,s=Math.sqrt(Math.max(0,1-t*t)),o=r()*Math.PI*2;e.set(Math.cos(o)*s,t,Math.sin(o)*s)}function Mt(r,e,t,s){t===void 0?(r[e]=s,r[e+1]=s):typeof t=="number"?(r[e]=t,r[e+1]=t):(r[e]=t[0],r[e+1]=t[1])}function Bi(r,e,t){let s=r[e],o=r[e+1];return s===o?s:s+(o-s)*t()}function pu(r){let e=[$c,qc];r.spin!==void 0&&e.push(jc),r.sizeEnd!==void 0&&e.push(Wc),r.alphaEnd!==void 0&&e.push(zc),r.colorEnd!==void 0&&e.push(Oc);let t=Array.isArray(r.texture)?r.texture:null;if(!t||t.length<=1||r.frameMode==="random")return{bits:e,texture:r.texture,grid:null,ownsTexture:!1};e.push(r.frameMode==="animate"?Hc:Nc);let s=t[0].source;for(let n=1;n<t.length;n++)if(t[n].source!==s)throw new Error(`[ParticleSystem3D] frameMode '${r.frameMode}' needs every frame on one sheet; frame ${n} is on another source.`);let o=Math.max(1,Math.round(s.width/t[0].width)),i=Math.max(1,Math.round(s.height/t[0].height));return{bits:e,texture:new ee({source:s}),grid:[o,i,t.length],ownsTexture:!0}}function to(r){return r===void 0?0:typeof r=="function"?3:Array.isArray(r)?2:1}var Pf=3;var Ii={x:0,y:0,z:0};function mu(r){let e=/x(\d)$/.exec(r);return e?Number(e[1]):1}function fu(r){return r.startsWith("float32")?0:r==="unorm8x4"?2:r==="unorm16x4"?Pf:-1}function _u(r,e,t,s){let{floatStride:o,world:i,randomFrames:n}=s,a=[],l=c=>{a.push(c)};l("const rng = ctx.rng, spreads = ctx.spreads, shape = ctx.shape, pos = ctx.pos, dir = ctx.dir, origin3 = ctx.origin3;"),l("const wt = ctx.worldTransform, pf = ctx.packedFrames, f32 = ctx.f32, u32 = ctx.u32, u16 = ctx.u16;"),l("const capacity = ctx.capacity, frameCount = ctx.frameCount, packed = ctx.packed;"),l("const packedColor = plan.packedColor;");for(let c=0;c<r.length;c++){let d=e[c];(d===1||d===3)&&l(`const raw${c} = plan.raw[${c}];`),d===2&&l(`const lo${c} = plan.lo[${c}], hi${c} = plan.hi[${c}];`),r[c].store===5&&l(`const pk${c} = packed[${c}];`)}(t===1||t===3)&&l("const posRaw = plan.positionRaw;"),t===2&&l("const posLo = plan.positionLo, posHi = plan.positionHi;"),l("let index = first;"),l("for (let n = 0; n < count; n++) {"),l(`  const o0 = index * ${Df*o}, o1 = o0 + ${o}, o2 = o1 + ${o}, o3 = o2 + ${o};`),l("  shape.sample(rng, pos, dir);"),t===0?i&&l("  pos.applyMatrix4(wt);"):t===1?l("  pos.set(posRaw.x + pos.x, posRaw.y + pos.y, posRaw.z + pos.z);"):t===2?(l("  origin3.set(posLo.x + (posHi.x - posLo.x) * rng(), posLo.y + (posHi.y - posLo.y) * rng(), posLo.z + (posHi.z - posLo.z) * rng());"),l("  pos.set(origin3.x + pos.x, origin3.y + pos.y, origin3.z + pos.z);")):l("  { const q = posRaw(rng, n); pos.set(q.x + pos.x, q.y + pos.y, q.z + pos.z); }"),i&&l("  dir.transformDirection(wt);"),l($t("f32",0,"pos.x")+$t("f32",1,"pos.y")+$t("f32",2,"pos.z"));for(let c=0;c<r.length;c++){let d=r[c],h=e[c],u=d.index+d.offset;if(d.store===4){l(`  { const h0 = (o0 + ${u}) * 2, h1 = (o1 + ${u}) * 2, h2 = (o2 + ${u}) * 2, h3 = (o3 + ${u}) * 2;`),l(n?"    const w = (Math.floor(rng() * frameCount) % frameCount) * 4;":"    const w = 0;");for(let m=0;m<4;m++)l(`    u16[h0 + ${m}] = pf[w + ${m}]; u16[h1 + ${m}] = pf[w + ${m}]; u16[h2 + ${m}] = pf[w + ${m}]; u16[h3 + ${m}] = pf[w + ${m}];`);l("  }");continue}if(d.store===5){l($t("u32",u,`pk${c}`));continue}if(d.components===1){let m=Mf(c,h,d);d.store===1?(l(`  { const v = ${m}; const a8 = v <= 0 ? 0 : v >= 1 ? 255 : (v * 255 + 0.5) | 0;`),l(`    const c = ((packedColor & 0xffffff) | (a8 << 24)) >>> 0;${$t("u32",u,"c")} }`)):l(`  { const v = ${m};${$t("f32",u,"v")} }`);continue}let p=d.components,f=["x","y","z","w"].slice(0,p);if(l("  {"),h===0?d.source===3?(l(`    const mn = spreads[${gu}], mx = spreads[${gu+1}];`),l("    const speed = mn === mx ? mn : mn + (mx - mn) * rng();"),l("    const x = dir.x * speed, y = dir.y * speed, z = dir.z * speed;")):l(`    const ${f.map(m=>`${m} = 0`).join(", ")};`):l(h===1?`    const ${f.map(m=>`${m} = raw${c}.${m}`).join(", ")};`:h===2?`    const ${f.map(m=>`${m} = lo${c}.${m} + (hi${c}.${m} - lo${c}.${m}) * rng()`).join(", ")};`:`    const q = raw${c}(rng, n); const ${f.map(m=>`${m} = q.${m}`).join(", ")};`),d.store===0)for(let m=0;m<p;m++)l("  "+$t("f32",u+m,f[m]));else if(d.store===2){for(let m of f)l(`    const ${m}8 = ${m} <= 0 ? 0 : ${m} >= 1 ? 255 : (${m} * 255 + 0.5) | 0;`);l("    const c = (x8 | (y8 << 8) | (z8 << 16) | (w8 << 24)) >>> 0;"),l("  "+$t("u32",u,"c"))}else{l(`    const h0 = (o0 + ${u}) * 2, h1 = (o1 + ${u}) * 2, h2 = (o2 + ${u}) * 2, h3 = (o3 + ${u}) * 2;`);for(let m=0;m<4;m++){let y=f[m];l(`    { const s = ${y} <= 0 ? 0 : ${y} >= 1 ? 65535 : (${y} * 65535 + 0.5) | 0; u16[h0 + ${m}] = s; u16[h1 + ${m}] = s; u16[h2 + ${m}] = s; u16[h3 + ${m}] = s; }`)}}l("  }")}return l("  index = index + 1 === capacity ? 0 : index + 1;"),l("}"),l("return index;"),new Function("ctx","plan","clock","first","count",a.join(`
`))}var Df=4,gu=2;function $t(r,e,t){return` ${r}[o0 + ${e}] = ${t}; ${r}[o1 + ${e}] = ${t}; ${r}[o2 + ${e}] = ${t}; ${r}[o3 + ${e}] = ${t};`}function Mf(r,e,t){return e===1?`raw${r}`:e===2?`lo${r} + (hi${r} - lo${r}) * rng()`:e!==0?`raw${r}(rng, n)`:t.source===1?`(spreads[${t.spread}] === spreads[${t.spread+1}] ? spreads[${t.spread}] : spreads[${t.spread}] + (spreads[${t.spread+1}] - spreads[${t.spread}]) * rng())`:t.source===2?"clock":"0"}var xu=4;function qt(r,e,t){return r+(e-r)*t}var kf=2;function bu(r,e,t,s){let{floatStride:o,world:i,randomFrames:n}=s,a=r.length,l=new Int32Array(a*5),c=Int32Array.from(e),d=r.map(()=>({x:0,y:0,z:0,w:0})),h=new Uint32Array(o),u=new Float32Array(h.buffer),p=new Uint16Array(h.buffer);for(let f=0;f<a;f++){let m=r[f];l.set([m.index+m.offset,m.components,m.source,m.store,m.spread],f*5)}return(f,m,y,g,_)=>{let{rng:w,spreads:b,shape:v,pos:x,dir:C,origin3:S,worldTransform:T,packedFrames:M,frameCount:D,packed:P,capacity:I}=f,A=f.u32,B=m.raw,E=m.lo,G=m.hi,V=m.packedColor,W=g;for(let N=0;N<_;N++){if(v.sample(w,x,C),t!==0){let L;if(t===1)L=m.positionRaw;else if(t===2){let z=m.positionLo,F=m.positionHi;L=S.set(qt(z.x,F.x,w()),qt(z.y,F.y,w()),qt(z.z,F.z,w()))}else L=m.positionRaw(w,N);x.set(L.x+x.x,L.y+x.y,L.z+x.z)}else i&&x.applyMatrix4(T);i&&C.transformDirection(T),u[0]=x.x,u[1]=x.y,u[2]=x.z;for(let L=0,z=0;L<a;L++,z+=5){let F=c[L],H=l[z],q=l[z+1],j=l[z+2],Z=l[z+3];if(Z===4){let O=(n?Math.floor(w()*D):0)%D*4,K=H*2;p[K]=M[O],p[K+1]=M[O+1],p[K+2]=M[O+2],p[K+3]=M[O+3];continue}if(Z===5){h[H]=P[L];continue}if(q===1){let O;if(F===0?O=j===1?Bi(b,l[z+4],w):j===2?y:0:F===1?O=B[L]:F===2?O=qt(E[L],G[L],w()):O=B[L](w,N),Z===1){let K=O<=0?0:O>=1?255:O*255+.5|0;h[H]=(V&16777215|K<<24)>>>0}else u[H]=O;continue}let U=d[L];if(F===0)if(j===3){let O=Bi(b,kf,w);U.x=C.x*O,U.y=C.y*O,U.z=C.z*O}else U.x=U.y=U.z=U.w=0;else if(F===1){let O=B[L];U.x=O.x,U.y=O.y,U.z=O.z,U.w=O.w}else if(F===2){let O=E[L],K=G[L];U.x=qt(O.x,K.x,w()),U.y=qt(O.y,K.y,w()),q>2&&(U.z=qt(O.z,K.z,w())),q>3&&(U.w=qt(O.w,K.w,w()))}else{let O=B[L](w,N);U.x=O.x,U.y=O.y,U.z=O.z,U.w=O.w}if(Z===0)u[H]=U.x,u[H+1]=U.y,q>2&&(u[H+2]=U.z),q>3&&(u[H+3]=U.w);else if(Z===2)h[H]=(mt(U.x)|mt(U.y)<<8|mt(U.z)<<16|mt(U.w)<<24)>>>0;else{let O=H*2;p[O]=ft(U.x),p[O+1]=ft(U.y),p[O+2]=ft(U.z),p[O+3]=ft(U.w)}}for(let L=0,z=W*xu*o;L<xu;L++,z+=o)for(let F=0;F<o;F++)A[z+F]=h[F];W=W+1===I?0:W+1}return W}}var Bf=Ni(),vu=new Map;function yu(r,e){let t=`${e.floatStride}${e.world?"w":"l"}${e.randomFrames?"r":"f"}`;for(let s of r)t+=`|${s.index+s.offset}.${s.components}.${s.source}.${s.store}.${s.spread}`;return t}function wu(r,e,t,s,o){let i=`${r}|${t.join("")}${s}`,n=vu.get(i);return n===void 0&&(n=(Bf?_u:bu)(e,t,s,o),vu.set(i,n)),n}var Ue={life:0,speed:2,size:4,sizeEnd:6,alpha:8,alphaEnd:10,startRotation:12,spin:14},If=16,Af=1/10,Rf=new R,Ff=new R,Ef=new R,Cu=new J,Lf=class Su extends Ds{shape;onUpdate=null;_bursts;_burstNext;_createRandom;_gravity=null;_drag=null;_frameMode;_frameRate=0;_hasShaderFlipbook;_gridSheet;_colorStart=0;_spawnAttributes;_plan;_spawnContext;_spawnShape;_spawnSignature;_spawns=new Map;_spawnTransform=new J;_cursor=0;_emitRate=0;_playing;_accumulator=0;_time=0;_clock=0;_autoUpdate=!1;static defaultOptions={...Ds.defaultOptions,shape:new ki,emitRate:10,autoPlay:!0,autoUpdate:!0,life:1,speed:0,size:1,alpha:1,startRotation:0,color:16777215,frameMode:"random",frameRate:12,createRandom:()=>Io(Math.random().toString(36))};constructor(e={}){let t={...Su.defaultOptions,...$(e)},s=pu(t),{emitRate:o,bursts:i,shape:n,life:a,speed:l,size:c,startRotation:d,spin:h,alpha:u,color:p,sizeEnd:f,alphaEnd:m,colorEnd:y,gravity:g,drag:_,frameMode:w,frameRate:b,createRandom:v,autoUpdate:x,autoPlay:C,onUpdate:S,extraBits:T,parent:M,...D}=t;super({label:"ParticleSystem3D",...D,texture:s.texture,extraBits:[...s.bits,...T??[]]}),this.shape=n,this._bursts=[...i??[]],this._gridSheet=s.ownsTexture?s.texture:null,this._burstNext=new Float64Array(this._bursts.length),this._createRandom=v,this.onUpdate=S??null,this._emitRate=o,this._playing=C,this._frameMode=w,this._frameRate=b,this._hasShaderFlipbook=s.grid!==null,this._colorStart=ro(p);let P=new Float32Array(If);Mt(P,Ue.life,a,1),Mt(P,Ue.speed,l,0),Mt(P,Ue.size,c,1),Mt(P,Ue.sizeEnd,f,1),Mt(P,Ue.alpha,u,1),Mt(P,Ue.alphaEnd,m,1),Mt(P,Ue.startRotation,d,0),Mt(P,Ue.spin,h,0);let I=zf(this.data.offsets,{sizeEnd:f,alphaEnd:m,spin:h,colorEnd:y,extraBits:T});this._spawnAttributes=I,this._plan={kind:I.map(()=>0),raw:I.map(()=>{}),lo:I.map(()=>{}),hi:I.map(()=>{}),position:0,positionRaw:void 0,positionLo:Ii,positionHi:Ii,packedColor:this._colorStart};let A=this.textures.length;this._spawnShape={floatStride:this.data.floatStride,world:this.space==="world",randomFrames:A>1&&this._frameMode==="random"},this._spawnSignature=yu(I,this._spawnShape),this._spawnContext={rng:Math.random,spreads:P,shape:this.shape,pos:Rf,dir:Ff,origin3:Ef,worldTransform:this._spawnTransform,packedFrames:this._packedFrames,frameCount:A,packed:Uint32Array.from(I,B=>B.packed),capacity:this.capacity,f32:this.data.f32,u32:this.data.u32,u16:this.data.u16},this._seek(0),this.gravity=g??null,this.drag=_??null,s.grid&&(this.uniforms.uFlipbookGrid=s.grid,this._frameMode==="animate"&&(this.uniforms.uFrameRate=this._frameRate)),this.autoUpdate=x,M?.addChild(this)}get time(){return this._clock}set time(e){this._clock=e,this.uniforms.uParticleTime=e}get emitRate(){return this._emitRate}set emitRate(e){this._emitRate=e}get playing(){return this._playing}get gravity(){return this._gravity}set gravity(e){e===null?this._gravity=null:typeof e=="number"?this._gravity=(this._gravity??new R).set(0,-e,0):this._gravity=(this._gravity??new R).set(e.x,e.y,e.z);let t=this._gravity;this.uniforms.uGravity=t?[t.x,t.y,t.z]:[0,0,0]}get drag(){return this._drag}set drag(e){this._drag=e,this.uniforms.uDrag=e??0}get frameRate(){return this._frameRate}set frameRate(e){this._frameRate=e,this._hasShaderFlipbook&&this._frameMode==="animate"&&(this.uniforms.uFrameRate=e)}get autoUpdate(){return this._autoUpdate}set autoUpdate(e){e!==this._autoUpdate&&(this._autoUpdate=e,e?Pe.shared.add(this._onTick,void 0,Xe.LOW+1):Pe.shared.remove(this._onTick))}play(){this._playing=!0}stop(){this._playing=!1}gotoAndPlay(e){this._seek(e),this.play()}gotoAndStop(e){this._seek(e),this.stop()}spawn(e,t){let s=this._plan,o=t;o!==void 0&&this._checkOverrides(o);let i=this._spawnAttributes,n=this._spawnContext.packed,a=-1;for(let l=0;l<i.length;l++){let c=i[l].key,d=c===""?void 0:o?.[c];d!==void 0&&i[l].source===4&&(n[l]=ro(d),a=l,d=void 0);let h=to(d);s.raw[l]=d,s.kind[l]=h,s.lo[l]=h===2?d[0]:void 0,s.hi[l]=h===2?d[1]:void 0}if(s.positionRaw=o?.position,s.position=to(s.positionRaw),s.position===2){let l=s.positionRaw;s.positionLo=l[0],s.positionHi=l[1]}s.packedColor=o?.color===void 0?this._colorStart:ro(o.color),this._spawnBatch(Math.min(e,this.capacity)),a>=0&&(n[a]=i[a].packed)}setParticle(e,t){super.setParticle(e,t)}update(e){let t=e?Math.min(e.deltaMS/1e3,Af):.016666666666666666;if(t>0){if(this._clock+=t,this.uniforms.uParticleTime=this._clock,this._playing){this._time+=t,this._emitBursts(),this._accumulator+=this._emitRate*t;let s=this._accumulator|0;s>0&&(this._accumulator-=s,s>this.capacity&&(s=this.capacity),this._resetPlan(),this._spawnBatch(s))}this.onUpdate?.(t,this),this.upload()}}clear(){this._cursor=0,this._accumulator=0,super.clear()}_onTick=e=>{this.update(e)};destroy(e){this.destroyed||(this.autoUpdate=!1,this.onUpdate=null,this._createRandom=null,super.destroy(e),this._gridSheet?.destroy(!1))}_seek(e){if(!Number.isFinite(e))throw new RangeError(`[ParticleSystem3D] time must be a finite number of seconds, got ${e}`);this._time=e,this._accumulator=0,this._spawnContext.rng=this._createRandom();for(let t=0;t<this._bursts.length;t++){let{time:s,repeatEvery:o}=this._bursts[t],i=s;e>s&&(i=o!==void 0&&o>0?s+Math.ceil((e-s)/o)*o:1/0),this._burstNext[t]=i}}_emitBursts(){let e=this._bursts;for(let t=0;t<e.length;t++){let s=e[t],o=this._burstNext[t],i=s.repeatEvery!==void 0&&s.repeatEvery>0?s.repeatEvery:0,n=Math.ceil(this.capacity/Math.max(1,s.count)),a=0;for(;this._time>=o;){if(this.spawn(s.count),i===0){o=1/0;break}o+=i,++a>=n&&this._time>=o&&(o+=(Math.floor((this._time-o)/i)+1)*i)}this._burstNext[t]=o}}_resetPlan(){let e=this._plan;e.kind.fill(0),e.raw.fill(void 0),e.lo.fill(void 0),e.hi.fill(void 0),e.position=0,e.positionRaw=void 0,e.packedColor=this._colorStart}_spawnBatch(e){let t=this._plan,s=t.kind.join("")+t.position,o=this._spawns.get(s);o===void 0&&(o=wu(this._spawnSignature,this._spawnAttributes,t.kind,t.position,this._spawnShape),this._spawns.set(s,o));let i=this._spawnContext;i.shape=this.shape,this._spawnShape.world&&this._refreshSpawnTransform();let n=this._cursor,a=this.capacity,l=n+e-1;this._cursor=o(i,t,this._clock,n,e),l<a?this.markDirty(n,l):(this.markDirty(n,a-1),this.markDirty(0,l-a))}_checkOverrides(e){let t=this._spawnAttributes;for(let s in e){let o=e[s];if(s==="color"||o===void 0)continue;let i=s==="position"?3:0;if(i===0){for(let a=0;a<t.length;a++)if(t[a].key===s){i=t[a].components;break}if(i===0)throw new Error(`[ParticleSystem3D] spawn(): nothing takes '${s}'.`);if(s==="colorEnd")continue}let n=to(o);if(n===1)Ot(s,o,i);else if(n===2){let a=o;Ot(s,a[0],i),Ot(s,a[1],i)}}}_refreshSpawnTransform(){Zi(this,Cu.identity()),this._localTransformDirty&&(this.updateLocalTransform(),this._localTransformDirty=!1),Cu.multiply(this.localTransform,this._spawnTransform)}};function ro(r){return cr(typeof r=="number"?r:be.shared.setValue(r).toNumber(),1)}function zf(r,e){let{sizeEnd:t,alphaEnd:s,spin:o,colorEnd:i,extraBits:n}=e,a=h=>r[h]/4,l=new Set(["aPosition","aUV"]),c=(h,u,p,f,m,y,g,_=0)=>(l.add(u),{key:h,index:a(u),offset:p,components:f,source:m,spread:y,packed:_,store:g}),d=[c("velocity","aVel",0,3,3,0,0),c("life","aLife",0,1,1,Ue.life,0),c("size","aParticleSizeRot",0,1,1,Ue.size,0),c("alpha","aParticleColor",0,1,1,Ue.alpha,1),c("startRotation","aParticleSizeRot",1,1,1,Ue.startRotation,0)];r.aParticleUVFrame!==void 0&&d.push(c("","aParticleUVFrame",0,4,5,0,4)),d.push(c("","aBirth",0,1,2,0,0)),t!==void 0&&d.push(c("sizeEnd","aSizeEnd",0,1,1,Ue.sizeEnd,0)),s!==void 0&&d.push(c("alphaEnd","aAlphaEnd",0,1,1,Ue.alphaEnd,0)),o!==void 0&&d.push(c("spin","aSpin",0,1,1,Ue.spin,0)),i!==void 0&&d.push(c("colorEnd","aColorEnd",0,4,4,0,5,ro(i)));for(let[h,u]of Object.entries(rs([...n??[]]))){if(l.has(h)||r[h]===void 0)continue;let p=fu(u);if(p<0)throw new Error(`[ParticleSystem3D] cannot spawn into '${h}': no packer for the format '${u}'.`);d.push(c(h,h,0,mu(u),0,0,p))}return d}var Of={gpu:`
fn effect(uv: vec2<f32>) -> vec4<f32> {
  let t = inputTexel();
  let c = 0.25 * (sampleColor(uv + vec2<f32>(-t.x, -t.y)) + sampleColor(uv + vec2<f32>(t.x, -t.y))
    + sampleColor(uv + vec2<f32>(-t.x, t.y)) + sampleColor(uv + vec2<f32>(t.x, t.y)));
  let threshold = fx.uBloom.x;
  let knee = fx.uBloom.y;
  let brightness = max(c.r, max(c.g, c.b));
  var soft = clamp(brightness - threshold + knee, 0.0, 2.0 * knee);
  soft = soft * soft / (4.0 * knee + 0.00001);
  let contribution = max(soft, brightness - threshold) / max(brightness, 0.00001);
  return vec4<f32>(c.rgb * contribution, 1.0);
}
`,gl:`
vec4 effect(vec2 uv) {
  vec2 t = inputTexel();
  vec4 c = 0.25 * (sampleColor(uv + vec2(-t.x, -t.y)) + sampleColor(uv + vec2(t.x, -t.y))
    + sampleColor(uv + vec2(-t.x, t.y)) + sampleColor(uv + vec2(t.x, t.y)));
  float threshold = uBloom.x;
  float knee = uBloom.y;
  float brightness = max(c.r, max(c.g, c.b));
  float soft = clamp(brightness - threshold + knee, 0.0, 2.0 * knee);
  soft = soft * soft / (4.0 * knee + 0.00001);
  float contribution = max(soft, brightness - threshold) / max(brightness, 0.00001);
  return vec4(c.rgb * contribution, 1.0);
}
`},Gf={gpu:`
fn effect(uv: vec2<f32>) -> vec4<f32> {
  let t = inputTexel();
  let a = sampleColor(uv + vec2<f32>(-2.0, 2.0) * t).rgb;
  let b = sampleColor(uv + vec2<f32>(0.0, 2.0) * t).rgb;
  let c = sampleColor(uv + vec2<f32>(2.0, 2.0) * t).rgb;
  let d = sampleColor(uv + vec2<f32>(-2.0, 0.0) * t).rgb;
  let e = sampleColor(uv).rgb;
  let f = sampleColor(uv + vec2<f32>(2.0, 0.0) * t).rgb;
  let g = sampleColor(uv + vec2<f32>(-2.0, -2.0) * t).rgb;
  let h = sampleColor(uv + vec2<f32>(0.0, -2.0) * t).rgb;
  let i = sampleColor(uv + vec2<f32>(2.0, -2.0) * t).rgb;
  let j = sampleColor(uv + vec2<f32>(-1.0, 1.0) * t).rgb;
  let k = sampleColor(uv + vec2<f32>(1.0, 1.0) * t).rgb;
  let l = sampleColor(uv + vec2<f32>(-1.0, -1.0) * t).rgb;
  let m = sampleColor(uv + vec2<f32>(1.0, -1.0) * t).rgb;
  let color = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  return vec4<f32>(color, 1.0);
}
`,gl:`
vec4 effect(vec2 uv) {
  vec2 t = inputTexel();
  vec3 a = sampleColor(uv + vec2(-2.0, 2.0) * t).rgb;
  vec3 b = sampleColor(uv + vec2(0.0, 2.0) * t).rgb;
  vec3 c = sampleColor(uv + vec2(2.0, 2.0) * t).rgb;
  vec3 d = sampleColor(uv + vec2(-2.0, 0.0) * t).rgb;
  vec3 e = sampleColor(uv).rgb;
  vec3 f = sampleColor(uv + vec2(2.0, 0.0) * t).rgb;
  vec3 g = sampleColor(uv + vec2(-2.0, -2.0) * t).rgb;
  vec3 h = sampleColor(uv + vec2(0.0, -2.0) * t).rgb;
  vec3 i = sampleColor(uv + vec2(2.0, -2.0) * t).rgb;
  vec3 j = sampleColor(uv + vec2(-1.0, 1.0) * t).rgb;
  vec3 k = sampleColor(uv + vec2(1.0, 1.0) * t).rgb;
  vec3 l = sampleColor(uv + vec2(-1.0, -1.0) * t).rgb;
  vec3 m = sampleColor(uv + vec2(1.0, -1.0) * t).rgb;
  vec3 color = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  return vec4(color, 1.0);
}
`},Uf={gpu:`
fn effect(uv: vec2<f32>) -> vec4<f32> {
  let o = 0.5 * inputTexel();
  let tent = 0.25 * (sampleColor(uv + vec2<f32>(-o.x, -o.y)) + sampleColor(uv + vec2<f32>(o.x, -o.y))
    + sampleColor(uv + vec2<f32>(-o.x, o.y)) + sampleColor(uv + vec2<f32>(o.x, o.y)));
  let radius = fx.uBloomUp.x;
  return vec4<f32>(tent.rgb * radius, radius);
}
`,gl:`
vec4 effect(vec2 uv) {
  vec2 o = 0.5 * inputTexel();
  vec4 tent = 0.25 * (sampleColor(uv + vec2(-o.x, -o.y)) + sampleColor(uv + vec2(o.x, -o.y))
    + sampleColor(uv + vec2(-o.x, o.y)) + sampleColor(uv + vec2(o.x, o.y)));
  float radius = uBloomUp.x;
  return vec4(tent.rgb * radius, radius);
}
`},Vf={gpu:`
fn effect(uv: vec2<f32>) -> vec4<f32> {
  let base = sampleColor(uv);
  return vec4<f32>(base.rgb + sampleColor2(uv).rgb * fx.uBloomCombine.x, base.a);
}
`,gl:`
vec4 effect(vec2 uv) {
  vec4 base = sampleColor(uv);
  return vec4(base.rgb + sampleColor2(uv).rgb * uBloomCombine.x, base.a);
}
`},Nf=class Tu extends Me{static defaultOptions={threshold:1,intensity:1,radius:.6,levels:5,resolution:.5};levels=0;resolution=0;_brightUniforms=new me({uBloom:{value:new Float32Array(4),type:"vec4<f32>"}});_upUniforms=new me({uBloomUp:{value:new Float32Array(4),type:"vec4<f32>"}});_combineUniforms=new me({uBloomCombine:{value:new Float32Array(4),type:"vec4<f32>"}});constructor(e={}){let{threshold:t,intensity:s,radius:o,levels:i,resolution:n,...a}={...Tu.defaultOptions,...$(e)};super(a),this.levels=Math.max(1,Math.round(i)),this.resolution=n,this.threshold=t,this.intensity=s,this.radius=o}build(e,t){let s=e.sceneIsLinear?_n(t.renderer):void 0,o=[];for(let i=0;i<this.levels;i++)o.push(e.createColor({resolution:this.resolution/2**i,format:s,label:`bloomLevel${i}`}));e.addPass(new ve({renderer:t.renderer,label:"bloom:bright",fragment:Of,uniforms:this._brightUniforms,reads:{color:t.input},writes:o[0]}));for(let i=1;i<this.levels;i++)e.addPass(new ve({renderer:t.renderer,label:`bloom:down${i}`,fragment:Gf,reads:{color:o[i-1]},writes:o[i]}));for(let i=this.levels-2;i>=0;i--)e.addPass(new ve({renderer:t.renderer,label:`bloom:up${i}`,fragment:Uf,uniforms:this._upUniforms,reads:{color:o[i+1]},writes:o[i],blendMode:"normal"}));e.addPass(new ve({renderer:t.renderer,label:"bloom:combine",fragment:Vf,uniforms:this._combineUniforms,reads:{color:t.input,color2:o[0]},writes:t.output}))}get threshold(){return this._brightUniforms.uniforms.uBloom[0]}set threshold(e){this.writeLane(this._brightUniforms,"uBloom",0,e),this.writeLane(this._brightUniforms,"uBloom",1,e*.5)}get intensity(){return this._combineUniforms.uniforms.uBloomCombine[0]}set intensity(e){this.writeLane(this._combineUniforms,"uBloomCombine",0,e)}get radius(){return this._upUniforms.uniforms.uBloomUp[0]}set radius(e){this.writeLane(this._upUniforms,"uBloomUp",0,e)}};var so={gpu:`
fn dofAmount(lz: f32) -> f32 {
  let range = fx.uDof.y;
  let t = clamp((abs(lz - fx.uDof.x) - range) / max(fx.uDof.z, 0.0001), 0.0, 1.0);
  return t * t * (3.0 - 2.0 * t);
}

fn dofCentreUv(cell: vec2<i32>, cells: vec2<i32>, sceneTexel: vec2<f32>) -> vec2<f32> {
  let sceneSize = vec2<i32>(round(1.0 / sceneTexel));
  return (vec2<f32>(((2 * cell + 1) * sceneSize) / (2 * cells)) + 0.5) * sceneTexel;
}

fn dofDebug(uv: vec2<f32>, base: vec3<f32>) -> vec4<f32> {
  let lz = linearDepth(sampleDepth(uv));
  let s = lz - fx.uDof.x;
  let grey = dot(base, vec3<f32>(0.299, 0.587, 0.114));
  let blurred = select(vec3<f32>(0.3, 0.55, 1.0), vec3<f32>(1.0, 0.45, 0.2), s < 0.0);
  let zone = mix(vec3<f32>(0.25, 1.0, 0.45), blurred, dofAmount(lz));
  let line = 1.0 - smoothstep(0.0, (fx.uDof.y + fx.uDof.z) * 0.02 + 0.02, abs(s));
  return vec4<f32>(mix(mix(vec3<f32>(grey * 0.4), zone, 0.55), vec3<f32>(1.0), line * 0.9), 1.0);
}
`,gl:`
float dofAmount(float lz) {
  float range = uDof.y;
  float t = clamp((abs(lz - uDof.x) - range) / max(uDof.z, 0.0001), 0.0, 1.0);
  return t * t * (3.0 - 2.0 * t);
}

vec2 dofCentreUv(ivec2 cell, ivec2 cells, vec2 sceneTexel) {
  ivec2 sceneSize = ivec2(round(1.0 / sceneTexel));
  return (vec2(((2 * cell + 1) * sceneSize) / (2 * cells)) + 0.5) * sceneTexel;
}

vec4 dofDebug(vec2 uv, vec3 base) {
  float lz = linearDepth(sampleDepth(uv));
  float s = lz - uDof.x;
  float grey = dot(base, vec3(0.299, 0.587, 0.114));
  vec3 blurred = s < 0.0 ? vec3(1.0, 0.45, 0.2) : vec3(0.3, 0.55, 1.0);
  vec3 zone = mix(vec3(0.25, 1.0, 0.45), blurred, dofAmount(lz));
  float line = 1.0 - smoothstep(0.0, (uDof.y + uDof.z) * 0.02 + 0.02, abs(s));
  return vec4(mix(mix(vec3(grey * 0.4), zone, 0.55), vec3(1.0), line * 0.9), 1.0);
}
`};function Pu(r){return{gpu:`${so.gpu}
const DOF_TAPS: i32 = ${r};
const DOF_GOLDEN: vec2<f32> = vec2<f32>(-0.7373688, 0.6754903);

fn effect(uv: vec2<f32>) -> vec4<f32> {
  let snap = inputTexel();
  let cell = floor(uv / texel());
  let cuv = dofCentreUv(vec2<i32>(cell), vec2<i32>(round(1.0 / texel())), snap);
  if (fx.uDofView.x > 0.5) { return dofDebug(cuv, sampleColor(cuv).rgb); }
  let px = viewTexel();
  let reach = fx.uDof.w;
  let cz = linearDepth(sampleDepth(cuv));
  let cr = dofAmount(cz) * reach;
  let cw = 1.0 / max(3.14159265 * cr * cr, 1.0);
  var sum = sampleColor(cuv) * cw;
  var wsum = cw;
  let turn = fract(52.9829189 * fract(dot(cell, vec2<f32>(0.06711056, 0.00583715)))) * 6.2831853;
  var dir = vec2<f32>(cos(turn), sin(turn));
  let area = 2.0 * reach / f32(DOF_TAPS);
  for (var i = 0; i < DOF_TAPS; i = i + 1) {
    let d = (f32(i) + 0.5) / f32(DOF_TAPS) * reach;
    let tuv = (floor((cuv + dir * d * px) / snap) + 0.5) * snap;
    let tz = linearDepth(sampleDepth(tuv));
    let tr = select(dofAmount(tz) * reach, cr, tz > cz);
    let w = clamp(tr - d + 0.5, 0.0, 1.0) * area * d / max(3.14159265 * tr * tr, 1.0);
    sum = sum + sampleColor(tuv) * w;
    wsum = wsum + w;
    dir = vec2<f32>(dir.x * DOF_GOLDEN.x - dir.y * DOF_GOLDEN.y, dir.x * DOF_GOLDEN.y + dir.y * DOF_GOLDEN.x);
  }
  return sum / wsum;
}
`,gl:`${so.gl}
const int DOF_TAPS = ${r};
const vec2 DOF_GOLDEN = vec2(-0.7373688, 0.6754903);

vec4 effect(vec2 uv) {
  vec2 snap = inputTexel();
  vec2 cell = floor(uv / texel());
  vec2 cuv = dofCentreUv(ivec2(cell), ivec2(round(1.0 / texel())), snap);
  if (uDofView.x > 0.5) { return dofDebug(cuv, sampleColor(cuv).rgb); }
  vec2 px = viewTexel();
  float reach = uDof.w;
  float cz = linearDepth(sampleDepth(cuv));
  float cr = dofAmount(cz) * reach;
  float cw = 1.0 / max(3.14159265 * cr * cr, 1.0);
  vec4 sum = sampleColor(cuv) * cw;
  float wsum = cw;
  float turn = fract(52.9829189 * fract(dot(cell, vec2(0.06711056, 0.00583715)))) * 6.2831853;
  vec2 dir = vec2(cos(turn), sin(turn));
  float area = 2.0 * reach / float(DOF_TAPS);
  for (int i = 0; i < DOF_TAPS; i++) {
    float d = (float(i) + 0.5) / float(DOF_TAPS) * reach;
    vec2 tuv = (floor((cuv + dir * d * px) / snap) + 0.5) * snap;
    float tz = linearDepth(sampleDepth(tuv));
    float tr = tz > cz ? cr : dofAmount(tz) * reach;
    float w = clamp(tr - d + 0.5, 0.0, 1.0) * area * d / max(3.14159265 * tr * tr, 1.0);
    sum += sampleColor(tuv) * w;
    wsum += w;
    dir = vec2(dir.x * DOF_GOLDEN.x - dir.y * DOF_GOLDEN.y, dir.x * DOF_GOLDEN.y + dir.y * DOF_GOLDEN.x);
  }
  return sum / wsum;
}
`}}var Hf={gpu:`${so.gpu}
fn effect(uv: vec2<f32>) -> vec4<f32> {
  let frame = sampleColor2(uv);
  if (fx.uDofView.x > 0.5) { return dofDebug(uv, frame.rgb); }
  let lowTexel = inputTexel();
  let sceneTexel = depthTexel();
  let z = linearDepth(sampleDepth(uv));
  let p = uv / lowTexel - 0.5;
  let corner = floor(p);
  let f = p - corner;
  let blurSize = vec2<i32>(round(1.0 / lowTexel));
  let c0 = clamp(vec2<i32>(corner), vec2<i32>(0), blurSize - 1);
  let c1 = clamp(vec2<i32>(corner) + 1, vec2<i32>(0), blurSize - 1);
  let b0 = (vec2<f32>(c0) + 0.5) * lowTexel;
  let b1 = (vec2<f32>(c1) + 0.5) * lowTexel;
  let s0 = dofCentreUv(c0, blurSize, sceneTexel);
  let s1 = dofCentreUv(c1, blurSize, sceneTexel);
  var blurSum = vec4<f32>(0.0);
  var frameSum = vec4<f32>(0.0);
  var wsum = 0.0;
  for (var k = 0; k < 4; k = k + 1) {
    let o = vec2<f32>(f32(k & 1), f32(k >> 1u));
    let hi = o > vec2<f32>(0.5);
    let c = select(b0, b1, hi);
    let s = select(s0, s1, hi);
    let near = clamp(1.0 - abs(linearDepth(sampleDepth(s)) - z) / z * 20.0, 0.001, 1.0);
    let w = mix(1.0 - f.x, f.x, o.x) * mix(1.0 - f.y, f.y, o.y) * near;
    blurSum = blurSum + sampleColor(c) * w;
    frameSum = frameSum + sampleColor2(s) * w;
    wsum = wsum + w;
  }
  let blurred = blurSum / wsum;
  let blurAmount = clamp(dofAmount(z) * fx.uDof.w - 0.5, 0.0, 1.0);
  return mix(max(frame + blurred - frameSum / wsum, vec4<f32>(0.0)), blurred, blurAmount);
}
`,gl:`${so.gl}
vec4 effect(vec2 uv) {
  vec4 frame = sampleColor2(uv);
  if (uDofView.x > 0.5) { return dofDebug(uv, frame.rgb); }
  vec2 lowTexel = inputTexel();
  vec2 sceneTexel = depthTexel();
  float z = linearDepth(sampleDepth(uv));
  vec2 p = uv / lowTexel - 0.5;
  vec2 corner = floor(p);
  vec2 f = p - corner;
  ivec2 blurSize = ivec2(round(1.0 / lowTexel));
  ivec2 c0 = clamp(ivec2(corner), ivec2(0), blurSize - 1);
  ivec2 c1 = clamp(ivec2(corner) + 1, ivec2(0), blurSize - 1);
  vec2 b0 = (vec2(c0) + 0.5) * lowTexel;
  vec2 b1 = (vec2(c1) + 0.5) * lowTexel;
  vec2 s0 = dofCentreUv(c0, blurSize, sceneTexel);
  vec2 s1 = dofCentreUv(c1, blurSize, sceneTexel);
  vec4 blurSum = vec4(0.0);
  vec4 frameSum = vec4(0.0);
  float wsum = 0.0;
  for (int k = 0; k < 4; k++) {
    vec2 o = vec2(float(k & 1), float(k >> 1));
    bvec2 hi = greaterThan(o, vec2(0.5));
    vec2 c = mix(b0, b1, hi);
    vec2 s = mix(s0, s1, hi);
    float near = clamp(1.0 - abs(linearDepth(sampleDepth(s)) - z) / z * 20.0, 0.001, 1.0);
    float w = mix(1.0 - f.x, f.x, o.x) * mix(1.0 - f.y, f.y, o.y) * near;
    blurSum += sampleColor(c) * w;
    frameSum += sampleColor2(s) * w;
    wsum += w;
  }
  vec4 blurred = blurSum / wsum;
  float blurAmount = clamp(dofAmount(z) * uDof.w - 0.5, 0.0, 1.0);
  return mix(max(frame + blurred - frameSum / wsum, vec4(0.0)), blurred, blurAmount);
}
`},$f={high:Pu(48),low:Pu(16)},qf=class Du extends Me{static defaultOptions={focusDistance:10,focusRange:1,focusFalloff:3,maxBlur:12,quality:"auto",debug:!1};quality;uniforms=new me({uDof:{value:new Float32Array(4),type:"vec4<f32>"},uDofView:{value:new Float32Array(4),type:"vec4<f32>"}});fragment;constructor(e={}){let{focusDistance:t,focusRange:s,focusFalloff:o,maxBlur:i,quality:n,debug:a,...l}={...Du.defaultOptions,...$(e)};super(l),this.quality=n==="auto"?Oi.any?"low":"high":n,this.fragment=$f[this.quality],this.focusDistance=t,this.focusRange=s,this.focusFalloff=o,this.maxBlur=i,this.debug=a}build(e,t){if(this.quality==="high"){super.build(e,t);return}let s=e.createColor({resolutionScale:.5,label:"depthOfFieldBlur"});e.addPass(new ve({renderer:t.renderer,label:"depthOfField:blur",fragment:this.fragment,uniforms:this.uniforms,reads:{color:t.input,depth:e.sceneDepth},writes:s})),e.addPass(new ve({renderer:t.renderer,label:"depthOfField:merge",fragment:Hf,uniforms:this.uniforms,reads:{color:s,color2:t.input,depth:e.sceneDepth},writes:t.output}))}get focusDistance(){return this.uniforms.uniforms.uDof[0]}set focusDistance(e){this.writeLane(this.uniforms,"uDof",0,e)}get focusRange(){return this.uniforms.uniforms.uDof[1]}set focusRange(e){this.writeLane(this.uniforms,"uDof",1,e)}get focusFalloff(){return this.uniforms.uniforms.uDof[2]}set focusFalloff(e){this.writeLane(this.uniforms,"uDof",2,e)}get maxBlur(){return this.uniforms.uniforms.uDof[3]}set maxBlur(e){this.writeLane(this.uniforms,"uDof",3,e)}get debug(){return this.uniforms.uniforms.uDofView[0]>.5}set debug(e){this.writeLane(this.uniforms,"uDofView",0,e?1:0)}};var Wf={gpu:`
fn fxaaLuma(color: vec4<f32>) -> f32 {
  return dot(color.rgb, vec3<f32>(0.299, 0.587, 0.114));
}
fn effect(uv: vec2<f32>) -> vec4<f32> {
  let px = inputTexel();
  let halfTexel = px * 0.5;
  let colorNw = sampleColor(uv + vec2<f32>(-halfTexel.x, -halfTexel.y));
  let colorSw = sampleColor(uv + vec2<f32>(-halfTexel.x, halfTexel.y));
  let colorNe = sampleColor(uv + vec2<f32>(halfTexel.x, -halfTexel.y));
  let colorSe = sampleColor(uv + vec2<f32>(halfTexel.x, halfTexel.y));
  let center = sampleColor(uv);
  let lumaNw = fxaaLuma(colorNw);
  let lumaSw = fxaaLuma(colorSw);
  let lumaNe = fxaaLuma(colorNe) + 1.0 / 384.0;
  let lumaSe = fxaaLuma(colorSe);
  let lumaM = fxaaLuma(center);

  let lumaMax = max(max(lumaNe, lumaSe), max(lumaNw, lumaSw));
  let lumaMin = min(min(lumaNe, lumaSe), min(lumaNw, lumaSw));
  let lumaRange = max(lumaMax, lumaM) - min(lumaMin, lumaM);
  let alphaMax = max(max(colorNe.a, colorSe.a), max(colorNw.a, colorSw.a));
  let alphaMin = min(min(colorNe.a, colorSe.a), min(colorNw.a, colorSw.a));
  let alphaRange = max(alphaMax, center.a) - min(alphaMin, center.a);
  if (max(lumaRange, alphaRange) < max(fx.uFxaa.y, lumaMax * fx.uFxaa.x)) {
    return center;
  }

  let byAlpha = alphaRange > lumaRange;
  let dirSwMinusNe = select(lumaSw - lumaNe, colorSw.a - colorNe.a - 1.0 / 384.0, byAlpha);
  let dirSeMinusNw = select(lumaSe - lumaNw, colorSe.a - colorNw.a, byAlpha);
  let dir1 = normalize(vec2<f32>(dirSwMinusNe + dirSeMinusNw, dirSwMinusNe - dirSeMinusNw));
  let colorN1 = sampleColor(uv - dir1 * halfTexel);
  let colorP1 = sampleColor(uv + dir1 * halfTexel);

  let dirAbsMinTimesC = max(min(abs(dir1.x), abs(dir1.y)) * fx.uFxaa.z, 1e-6);
  let dir2 = clamp(dir1 / dirAbsMinTimesC, vec2<f32>(-2.0), vec2<f32>(2.0));
  let colorN2 = sampleColor(uv - dir2 * px * 2.0);
  let colorP2 = sampleColor(uv + dir2 * px * 2.0);

  let colorA = colorN1 + colorP1;
  let colorB = (colorN2 + colorP2) * 0.25 + colorA * 0.25;
  let edgeB = select(fxaaLuma(colorB), colorB.a, byAlpha);
  let edgeMin = select(lumaMin, alphaMin, byAlpha);
  let edgeMax = select(lumaMax, alphaMax, byAlpha);
  return select(colorB, colorA * 0.5, edgeB < edgeMin || edgeB > edgeMax);
}
`,gl:`
float fxaaLuma(vec4 color) {
  return dot(color.rgb, vec3(0.299, 0.587, 0.114));
}
vec4 effect(vec2 uv) {
  vec2 px = inputTexel();
  vec2 halfTexel = px * 0.5;
  vec4 colorNw = sampleColor(uv + vec2(-halfTexel.x, -halfTexel.y));
  vec4 colorSw = sampleColor(uv + vec2(-halfTexel.x, halfTexel.y));
  vec4 colorNe = sampleColor(uv + vec2(halfTexel.x, -halfTexel.y));
  vec4 colorSe = sampleColor(uv + vec2(halfTexel.x, halfTexel.y));
  vec4 center = sampleColor(uv);
  float lumaNw = fxaaLuma(colorNw);
  float lumaSw = fxaaLuma(colorSw);
  float lumaNe = fxaaLuma(colorNe) + 1.0 / 384.0;
  float lumaSe = fxaaLuma(colorSe);
  float lumaM = fxaaLuma(center);

  float lumaMax = max(max(lumaNe, lumaSe), max(lumaNw, lumaSw));
  float lumaMin = min(min(lumaNe, lumaSe), min(lumaNw, lumaSw));
  float lumaRange = max(lumaMax, lumaM) - min(lumaMin, lumaM);
  float alphaMax = max(max(colorNe.a, colorSe.a), max(colorNw.a, colorSw.a));
  float alphaMin = min(min(colorNe.a, colorSe.a), min(colorNw.a, colorSw.a));
  float alphaRange = max(alphaMax, center.a) - min(alphaMin, center.a);
  if (max(lumaRange, alphaRange) < max(uFxaa.y, lumaMax * uFxaa.x)) {
    return center;
  }

  bool byAlpha = alphaRange > lumaRange;
  float dirSwMinusNe = byAlpha ? colorSw.a - colorNe.a - 1.0 / 384.0 : lumaSw - lumaNe;
  float dirSeMinusNw = byAlpha ? colorSe.a - colorNw.a : lumaSe - lumaNw;
  vec2 dir1 = normalize(vec2(dirSwMinusNe + dirSeMinusNw, dirSwMinusNe - dirSeMinusNw));
  vec4 colorN1 = sampleColor(uv - dir1 * halfTexel);
  vec4 colorP1 = sampleColor(uv + dir1 * halfTexel);

  float dirAbsMinTimesC = max(min(abs(dir1.x), abs(dir1.y)) * uFxaa.z, 1e-6);
  vec2 dir2 = clamp(dir1 / dirAbsMinTimesC, -2.0, 2.0);
  vec4 colorN2 = sampleColor(uv - dir2 * px * 2.0);
  vec4 colorP2 = sampleColor(uv + dir2 * px * 2.0);

  vec4 colorA = colorN1 + colorP1;
  vec4 colorB = (colorN2 + colorP2) * 0.25 + colorA * 0.25;
  float edgeB = byAlpha ? colorB.a : fxaaLuma(colorB);
  float edgeMin = byAlpha ? alphaMin : lumaMin;
  float edgeMax = byAlpha ? alphaMax : lumaMax;
  return (edgeB < edgeMin || edgeB > edgeMax) ? colorA * 0.5 : colorB;
}
`},jf=class Mu extends Me{static defaultOptions={stage:"afterToneMapping",edgeThreshold:.125,edgeThresholdMin:.05,edgeSharpness:8};uniforms=new me({uFxaa:{value:new Float32Array(4),type:"vec4<f32>"}});fragment=Wf;constructor(e={}){let{edgeThreshold:t,edgeThresholdMin:s,edgeSharpness:o,...i}={...Mu.defaultOptions,...$(e)};super(i),this.edgeThreshold=t,this.edgeThresholdMin=s,this.edgeSharpness=o}get edgeThreshold(){return this.uniforms.uniforms.uFxaa[0]}set edgeThreshold(e){this.writeLane(this.uniforms,"uFxaa",0,e)}get edgeThresholdMin(){return this.uniforms.uniforms.uFxaa[1]}set edgeThresholdMin(e){this.writeLane(this.uniforms,"uFxaa",1,e)}get edgeSharpness(){return this.uniforms.uniforms.uFxaa[2]}set edgeSharpness(e){this.writeLane(this.uniforms,"uFxaa",2,e)}};var Kf={gpu:`
fn effect(uv: vec2<f32>) -> vec4<f32> {
  var velocity = sampleColor2(uv).xy * fx.uBlur.x;
  let pixels = length(velocity / viewTexel());
  if (pixels < 0.5) { return sampleColor(uv); }
  velocity = velocity * min(1.0, fx.uBlur.z / pixels);

  let fc = uv / texel();
  let offset = fract(52.9829189 * fract(dot(fc, vec2<f32>(0.06711056, 0.00583715))));
  let count = i32(fx.uBlur.y);
  var sum = vec4<f32>(0.0);
  for (var i = 0; i < count; i = i + 1) {
    let t = (f32(i) + offset) / fx.uBlur.y - 0.5;
    sum += sampleColor(uv - velocity * t);
  }
  return sum / fx.uBlur.y;
}
`,gl:`
vec4 effect(vec2 uv) {
  vec2 velocity = sampleColor2(uv).xy * uBlur.x;
  float pixels = length(velocity / viewTexel());
  if (pixels < 0.5) { return sampleColor(uv); }
  velocity *= min(1.0, uBlur.z / pixels);

  vec2 fc = uv / texel();
  float offset = fract(52.9829189 * fract(dot(fc, vec2(0.06711056, 0.00583715))));
  vec4 sum = vec4(0.0);
  for (int i = 0; i < int(uBlur.y); i++) {
    float t = (float(i) + offset) / uBlur.y - 0.5;
    sum += sampleColor(uv - velocity * t);
  }
  return sum / uBlur.y;
}
`},Yf=class ku extends Me{static defaultOptions={intensity:.5,samples:12,maxLength:48};requiredOutputs=[mr];uniforms=new me({uBlur:{value:new Float32Array(4),type:"vec4<f32>"}});constructor(e={}){let{intensity:t,samples:s,maxLength:o,...i}={...ku.defaultOptions,...$(e)};super(i),this.intensity=t,this.samples=s,this.maxLength=o}build(e,t){e.addPass(new ve({renderer:t.renderer,label:"MotionBlurEffect",fragment:Kf,uniforms:this.uniforms,reads:{color:t.input,color2:e.getSceneOutput(mr)},writes:t.output}))}get intensity(){return this.uniforms.uniforms.uBlur[0]}set intensity(e){this.writeLane(this.uniforms,"uBlur",0,e)}get samples(){return this.uniforms.uniforms.uBlur[1]}set samples(e){this.writeLane(this.uniforms,"uBlur",1,Math.max(1,Math.round(e)))}get maxLength(){return this.uniforms.uniforms.uBlur[2]}set maxLength(e){this.writeLane(this.uniforms,"uBlur",2,e)}};var Ai={name:"normalOutput",outputs:{normal:"vec4<f32>"},gpu:{fragment:{end:`
  outputs.normal = vec4<f32>(normalize((camera.uViewMatrix * vec4<f32>(normal, 0.0)).xyz) * 0.5 + 0.5, 1.0);`}},gl:{fragment:{end:`
  outputs.normal = vec4(normalize((uViewMatrix * vec4(normal, 0.0)).xyz) * 0.5 + 0.5, 1.0);`}}};var Gr={name:"normal",format:"rgba8unorm",bits:{opaque:Ai,transmission:Ai}};var Xf={gpu:`
  let dt = max(t, depthTexel());
  let pl = viewPos(uv - vec2<f32>(dt.x, 0.0));
  let pr = viewPos(uv + vec2<f32>(dt.x, 0.0));
  let pd = viewPos(uv - vec2<f32>(0.0, dt.y));
  let pu = viewPos(uv + vec2<f32>(0.0, dt.y));
  let ddx = select(pr - P, P - pl, abs(pl.z - P.z) < abs(pr.z - P.z));
  let ddy = select(pu - P, P - pd, abs(pd.z - P.z) < abs(pu.z - P.z));
  var N = normalize(cross(ddx, ddy));`,gl:`
  vec2 dt = max(t, depthTexel());
  vec3 pl = viewPos(uv - vec2(dt.x, 0.0));
  vec3 pr = viewPos(uv + vec2(dt.x, 0.0));
  vec3 pd = viewPos(uv - vec2(0.0, dt.y));
  vec3 pu = viewPos(uv + vec2(0.0, dt.y));
  vec3 ddx = abs(pl.z - P.z) < abs(pr.z - P.z) ? (P - pl) : (pr - P);
  vec3 ddy = abs(pd.z - P.z) < abs(pu.z - P.z) ? (P - pd) : (pu - P);
  vec3 N = normalize(cross(ddx, ddy));`},Zf={gpu:`
  var N = normalize(sampleColor(uv).xyz * 2.0 - 1.0);`,gl:`
  vec3 N = normalize(sampleColor(uv).xyz * 2.0 - 1.0);`};function Bu(r){return{gpu:`
fn packDepth(ao: f32, z: f32) -> vec4<f32> {
  let v = clamp(log(z / camera.uNearFar.x) / log(camera.uNearFar.y / camera.uNearFar.x), 0.0, 1.0) * 255.0;
  return vec4<f32>(ao, floor(v) / 255.0, fract(v), 1.0);
}
fn effect(uv: vec2<f32>) -> vec4<f32> {
  let d = sampleDepth(uv);
  if (d >= 1.0) { return vec4<f32>(1.0, 1.0, 0.0, 1.0); }

  let P = viewPos(uv);
  let fade = select(1.0, 1.0 - smoothstep(fx.uRange.z, fx.uRange.w, -P.z), fx.uRange.w > 0.0);
  if (fade <= 0.0) { return packDepth(1.0, -P.z); }
  let t = texel();
${r.gpu}
  if (dot(N, -P) < 0.0) { N = -N; }

  let fc = uv / t;
  let ign = fract(52.9829189 * fract(dot(fc, vec2<f32>(0.06711056, 0.00583715))));
  let rc = cos(ign * 6.2831853);
  let rs = sin(ign * 6.2831853);

  var up = vec3<f32>(0.0, 1.0, 0.0);
  if (abs(N.y) > 0.95) { up = vec3<f32>(1.0, 0.0, 0.0); }
  let tangent = normalize(cross(up, N));
  let bitangent = cross(N, tangent);

  let radius = fx.uParams.x;
  let bias = fx.uParams.y;
  let count = i32(fx.uRange.y);
  let scale = projectionScale();
  let axisUv = 0.5 - 0.5 * projectionShift();
  var occ = 0.0;
  for (var i = 0; i < count; i = i + 1) {
    let fi = f32(i);
    let ang = fi * 2.3999632;
    let r = sqrt((fi + 0.5) / fx.uRange.y);
    let cx = cos(ang) * r;
    let cy = sin(ang) * r;
    let dir = tangent * (cx * rc - cy * rs) + bitangent * (cx * rs + cy * rc) + N * sqrt(max(1.0 - r * r, 0.0));
    let samplePos = P + dir * (radius * (0.2 + 0.8 * fi / fx.uRange.y));

    let sUv = samplePos.xy * scale / (-samplePos.z) * 0.5 + axisUv;
    let sceneZ = -linearDepth(sampleDepth(sUv));
    let rangeCheck = 1.0 - smoothstep(0.0, fx.uRange.x, abs(P.z - sceneZ));
    occ += select(0.0, rangeCheck, sceneZ >= samplePos.z + bias);
  }
  occ = occ / fx.uRange.y;

  let ao = clamp(1.0 - occ * fx.uParams.z * fade, 0.0, 1.0);
  return packDepth(pow(ao, fx.uParams.w), -P.z);
}
`,gl:`
vec4 packDepth(float ao, float z) {
  float v = clamp(log(z / uNearFar.x) / log(uNearFar.y / uNearFar.x), 0.0, 1.0) * 255.0;
  return vec4(ao, floor(v) / 255.0, fract(v), 1.0);
}
vec4 effect(vec2 uv) {
  float d = sampleDepth(uv);
  if (d >= 1.0) { return vec4(1.0, 1.0, 0.0, 1.0); }

  vec3 P = viewPos(uv);
  float fade = uRange.w > 0.0 ? 1.0 - smoothstep(uRange.z, uRange.w, -P.z) : 1.0;
  if (fade <= 0.0) { return packDepth(1.0, -P.z); }
  vec2 t = texel();
${r.gl}
  if (dot(N, -P) < 0.0) { N = -N; }

  vec2 fc = uv / t;
  float ign = fract(52.9829189 * fract(dot(fc, vec2(0.06711056, 0.00583715))));
  float rc = cos(ign * 6.2831853);
  float rs = sin(ign * 6.2831853);

  vec3 up = abs(N.y) > 0.95 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
  vec3 tangent = normalize(cross(up, N));
  vec3 bitangent = cross(N, tangent);

  float radius = uParams.x;
  float bias = uParams.y;
  vec2 scale = projectionScale();
  vec2 axisUv = 0.5 - 0.5 * projectionShift();
  float occ = 0.0;
  for (int i = 0; i < int(uRange.y); i++) {
    float fi = float(i);
    float ang = fi * 2.3999632;
    float r = sqrt((fi + 0.5) / uRange.y);
    float cx = cos(ang) * r;
    float cy = sin(ang) * r;
    vec3 dir = tangent * (cx * rc - cy * rs) + bitangent * (cx * rs + cy * rc) + N * sqrt(max(1.0 - r * r, 0.0));
    vec3 samplePos = P + dir * (radius * (0.2 + 0.8 * fi / uRange.y));

    vec2 sUv = samplePos.xy * scale / (-samplePos.z) * 0.5 + axisUv;
    float sceneZ = -linearDepth(sampleDepth(sUv));
    float rangeCheck = 1.0 - smoothstep(0.0, uRange.x, abs(P.z - sceneZ));
    occ += sceneZ >= samplePos.z + bias ? rangeCheck : 0.0;
  }
  occ /= uRange.y;

  float ao = clamp(1.0 - occ * uParams.z * fade, 0.0, 1.0);
  return packDepth(pow(ao, uParams.w), -P.z);
}
`}}var Qf=Bu(Xf),Jf=Bu(Zf);function Iu(r){let e=r==="x"?"1.0, 0.0":"0.0, 1.0";return{gpu:`
fn effect(uv: vec2<f32>) -> vec4<f32> {
  let c = sampleColor(uv);
  let zc = c.g + c.b / 255.0;
  let sharpness = 10.0 * log(camera.uNearFar.y / camera.uNearFar.x);
  let stride = vec2<f32>(${e}) * texel() * fx.uBlur.x;
  var sum = c.r;
  var weight = 1.0;
  for (var i = -2; i <= 2; i = i + 1) {
    if (i == 0) { continue; }
    let s = sampleColor(uv + stride * f32(i));
    let w = max(1.0 - abs(s.g + s.b / 255.0 - zc) * sharpness, 0.0);
    sum += s.r * w;
    weight += w;
  }
  return vec4<f32>(sum / weight, c.g, c.b, 1.0);
}
`,gl:`
vec4 effect(vec2 uv) {
  vec4 c = sampleColor(uv);
  float zc = c.g + c.b / 255.0;
  float sharpness = 10.0 * log(uNearFar.y / uNearFar.x);
  vec2 stride = vec2(${e}) * texel() * uBlur.x;
  float sum = c.r;
  float weight = 1.0;
  for (int i = -2; i <= 2; i++) {
    if (i == 0) { continue; }
    vec4 s = sampleColor(uv + stride * float(i));
    float w = max(1.0 - abs(s.g + s.b / 255.0 - zc) * sharpness, 0.0);
    sum += s.r * w;
    weight += w;
  }
  return vec4(sum / weight, c.g, c.b, 1.0);
}
`}}var eg=Iu("x"),tg=Iu("y"),rg={gpu:`
fn effect(uv: vec2<f32>) -> vec4<f32> {
  let base = sampleColor(uv);
  return vec4<f32>(base.rgb * sampleColor2(uv).r, base.a);
}
`,gl:`
vec4 effect(vec2 uv) {
  vec4 base = sampleColor(uv);
  return vec4(base.rgb * sampleColor2(uv).r, base.a);
}
`},sg=class Au extends Me{static defaultOptions={radius:.35,intensity:.9,bias:.025,power:1.5,samples:16,blurStep:1.5,fadeDistance:null,resolution:"inherit",sceneNormals:!1};requiredOutputs;_computeUniforms=new me({uParams:{value:new Float32Array(4),type:"vec4<f32>"},uRange:{value:new Float32Array(4),type:"vec4<f32>"}});_blurUniforms=new me({uBlur:{value:new Float32Array(4),type:"vec4<f32>"}});_resolution;constructor(e={}){let{radius:t,maxDistance:s,intensity:o,bias:i,power:n,samples:a,blurStep:l,fadeDistance:c,resolution:d,sceneNormals:h,...u}={...Au.defaultOptions,...$(e)};super(u),this._resolution=d,this.requiredOutputs=h?[Gr]:void 0,this.radius=t,this.maxDistance=s??t*.65,this.intensity=o,this.bias=i,this.power=n,this.samples=a,this.blurStep=l,this.fadeDistance=c}build(e,t){let s=e.hasSceneOutput(Gr),o=e.createColor({resolution:this._resolution,format:"rgba8unorm",label:"ssaoAO"});e.addPass(new ve({renderer:t.renderer,label:"ssao:compute",fragment:s?Jf:Qf,uniforms:this._computeUniforms,reads:{depth:e.sceneDepth,color:s?e.getSceneOutput(Gr):void 0},writes:o}));let i=e.createColor({resolution:this._resolution,format:"rgba8unorm",label:"ssaoBlurX"});e.addPass(new ve({renderer:t.renderer,label:"ssao:blurX",fragment:eg,uniforms:this._blurUniforms,reads:{color:o},writes:i}));let n=e.createColor({resolution:this._resolution,format:"rgba8unorm",label:"ssaoBlur"});e.addPass(new ve({renderer:t.renderer,label:"ssao:blurY",fragment:tg,uniforms:this._blurUniforms,reads:{color:i},writes:n})),e.addPass(new ve({renderer:t.renderer,label:"ssao:merge",fragment:rg,reads:{color:t.input,color2:n},writes:t.output}))}get radius(){return this._computeUniforms.uniforms.uParams[0]}set radius(e){this.writeLane(this._computeUniforms,"uParams",0,e)}get bias(){return this._computeUniforms.uniforms.uParams[1]}set bias(e){this.writeLane(this._computeUniforms,"uParams",1,e)}get intensity(){return this._computeUniforms.uniforms.uParams[2]}set intensity(e){this.writeLane(this._computeUniforms,"uParams",2,e)}get power(){return this._computeUniforms.uniforms.uParams[3]}set power(e){this.writeLane(this._computeUniforms,"uParams",3,e)}get maxDistance(){return this._computeUniforms.uniforms.uRange[0]}set maxDistance(e){this.writeLane(this._computeUniforms,"uRange",0,e)}get samples(){return this._computeUniforms.uniforms.uRange[1]}set samples(e){this.writeLane(this._computeUniforms,"uRange",1,e)}get blurStep(){return this._blurUniforms.uniforms.uBlur[0]}set blurStep(e){this.writeLane(this._blurUniforms,"uBlur",0,e)}get fadeDistance(){let e=this._computeUniforms.uniforms.uRange;return e[3]>0?[e[2],e[3]]:null}set fadeDistance(e){this.writeLane(this._computeUniforms,"uRange",2,e?.[0]??0),this.writeLane(this._computeUniforms,"uRange",3,e?.[1]??0)}};var og=class Ru extends Me{static defaultOptions={stage:"afterToneMapping",tint:16777215};uniforms=new me({uTint:{value:new Float32Array([1,1,1,1]),type:"vec4<f32>"}});fragment={gpu:`
fn effect(uv: vec2<f32>) -> vec4<f32> {
  return sampleColor(uv) * fx.uTint;
}
`,gl:`
vec4 effect(vec2 uv) {
  return sampleColor(uv) * uTint;
}
`};_tint=0;constructor(e={}){let{tint:t,...s}={...Ru.defaultOptions,...$(e)};super(s),this.tint=t}get tint(){return this._tint}set tint(e){let t=be.shared.setValue(e);this._tint=t.toNumber();let s=this.uniforms.uniforms.uTint;s[0]=t.red,s[1]=t.green,s[2]=t.blue,this.uniforms.update()}};var Fu={name:"solidMesh",overrideDefs:{SOLID_EXTRUDE:{type:"f32",default:0},SOLID_R:{type:"f32",default:0},SOLID_G:{type:"f32",default:0},SOLID_B:{type:"f32",default:0}},gpu:{vertex:{beforeTransform:"position = vec4<f32>(position.xyz + normalize(normal) * SOLID_EXTRUDE, 1.0);"},fragment:{end:"finalColor = vec3<f32>(SOLID_R, SOLID_G, SOLID_B); alpha = 1.0;"}},gl:{vertex:{beforeTransform:"position.xyz += normalize(normal) * SOLID_EXTRUDE;"},fragment:{end:"finalColor = vec3(SOLID_R, SOLID_G, SOLID_B); alpha = 1.0;"}}};function Ur(r={}){let e=be.shared.setValue(r.color??0);return{bitsGpu:[Fu],bitsGl:[Fu],overrides:{SOLID_EXTRUDE:r.extrude??0,SOLID_R:e.red,SOLID_G:e.green,SOLID_B:e.blue}}}var ig=class Eu extends Mr{static defaultOptions={width:.03,color:0,stage:"afterOpaque",description:"Draws expanded back faces around opted-in meshes as an ink outline."};constructor(e={}){let{width:t,color:s,...o}={...Eu.defaultOptions,...$(e)},i=new It;i.depthTest=!0,i.culling=!0,i.clockwiseFrontFace=!0,i.blend=!1,super({...o,name:"outline",level:"shape",descriptor:{shaderDescriptor:Ur({color:s,extrude:t}),state:i}})}};var ng=new J().set(-1,0,0,0,0,1,0,0,0,0,-1,0,0,0,0,1),Lu=new J,zu=new J,Ou=new J,Gu=new J,Uu=new R,Vu=new R;function Nu(r,e,t,s=new J){return Lu.getInverse(r),zu.multiplyMatrices(Lu,t),Ou.multiplyMatrices(ng,zu),s.multiplyMatrices(e,Ou)}function Hu(r,e,t=new yt,s=.001){return Uu.setFromMatrixColumn(r,2).normalize(),r.extractPosition(Vu),t.setFromNormalAndCoplanarPoint(Uu,Vu),Gu.getInverse(e),t.applyMatrix4(Gu),t.constant-=s,t}var Ri=class extends We{_shouldDraw;constructor(r){super(r),this._shouldDraw=r.shouldDraw}condition(r){return this._shouldDraw(r)&&super.condition(r)}};var ag=class extends wt{stage="beforeOpaque";camera;entry;exit;texture;_clipPlane=new yt;_decidedFor=null;_drawThisFrame=!1;constructor(r){super(r),this.entry=r.entry,this.exit=r.exit,this.texture=r.texture,this.camera=new Zt({renderTexture:r.texture}),this.camera.clippingPlane=this._clipPlane,r.entry.addChild(this.camera)}build(r,e){let{renderer:t}=e,s=this.camera,o=i=>this._shouldDraw(i);r.addPass(new Ri({renderer:t,name:"opaque",sort:"key",camera:s,shouldDraw:o})),r.addPass(new Ri({renderer:t,name:"transparent",sort:"distance",camera:s,shouldDraw:o}))}_shouldDraw(r){if(this._decidedFor===r)return this._drawThisFrame;this._decidedFor=r;let e=this.entry,t=r.view3d.camera,s=e.worldTransform.elements,o=t.worldTransform.elements,i=s[8]*(o[12]-s[12])+s[9]*(o[13]-s[13])+s[10]*(o[14]-s[14])>0;return this._drawThisFrame=e.worldVisible!==0&&i&&t.frustum.intersectsSphere(e.boundingSphere),this._drawThisFrame&&this._poseCamera(r),this._drawThisFrame}_poseCamera(r){let e=r.view3d.camera,t=this.camera;t.mode=e.mode,t.fov=e.fov,t.zoom=e.zoom,t.near=e.near,t.far=e.far,t.orthographicSize=e.orthographicSize,t.viewOffset.copyFrom(e.viewOffset),Nu(this.entry.worldTransform,this.exit.worldTransform,e.worldTransform,t.worldTransform),Hu(this.exit.worldTransform,t.worldTransform,this._clipPlane)}destroy(){this.camera.destroy()}};var lg=class $u extends Mr{static defaultOptions={color:65280,stage:"afterTransparent",description:"Draws opted-in geometry as lines for wireframe inspection."};constructor(e={}){let{color:t,...s}={...$u.defaultOptions,...$(e)},o=new It;o.depthTest=!1,o.culling=!1,o.blend=!1,super({...s,name:"wireframe",level:"shape",descriptor:{shaderDescriptor:Ur({color:t}),state:o,topology:"line-list"}})}};var cg=new Bt,dg=class extends wt{stage="afterTransparent";requiredOutputs;texture;output;constructor(r){super(r);let{output:e}=r;if(e.format.includes("int"))throw new Error(`ExtractPass: '${e.name}' is ${e.format}, and the copy samples it as floats. Copy an integer output in a pass of your own, with a fragment that loads it.`);this.output=e,this.requiredOutputs=[e],this.texture=Hi.create({width:1,height:1,format:e.format,label:`extract:${e.name}`,dynamic:!0})}build(r,e){r.addPass(new ve({renderer:e.renderer,label:`extract:${this.output.name}`,fragment:Br,reads:{color:r.getSceneOutput(this.output)},writes:r.importColor(t=>this._fit(r,t))}))}destroy(){this.texture.destroy(!0)}_fit(r,e){let{width:t,height:s}=r.sceneViewport(e,cg),o=r.resolution,i=this.texture.source;return(i.pixelWidth!==t||i.pixelHeight!==s||i.resolution!==o)&&(i.resize(t/o,s/o,o),this.texture.update()),this.texture}};export{co as a,X as b,qe as c,fo as d,Xu as e,go as f,Cr as g,Zu as h,Yt as i,Xt as j,us as k,Co as l,To as m,We as n,dh as o,uh as p,Ve as q,pt as r,hh as s,Mo as t,fs as u,gs as v,mh as w,Dr as x,ko as y,xs as z,fh as A,gh as B,bs as C,Io as D,ve as E,wt as F,Me as G,Mr as H,Zt as I,Je as J,bh as K,kr as L,Ao as M,Ro as N,ws as O,Lo as P,cr as Q,Ds as R,Mh as S,Oo as T,Ko as U,qp as V,jp as W,ai as X,ui as Y,vm as Z,Tm as _,Im as $,lf as aa,xf as ba,bf as ca,vf as da,yf as ea,wf as fa,Cf as ga,ki as ha,Sf as ia,Lf as ja,Nf as ka,qf as la,jf as ma,Yf as na,Gr as oa,sg as pa,og as qa,Ur as ra,ig as sa,ag as ta,lg as ua,dg as va};
