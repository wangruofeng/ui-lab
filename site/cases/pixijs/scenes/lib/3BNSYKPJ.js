import{a as wr,b as Lr}from"./NFCCJVOO.js";import{$ as Ut,$a as cr,Ab as Pr,Bb as Ir,Db as Mr,Ea as fe,Eb as Tr,Fa as Jt,Fb as $r,Ga as Xt,Gb as Rr,Ha as Zt,Hb as Ee,I as Bt,Ib as Ve,J as Dt,Ja as me,Jb as X,K as le,Ka as Qt,Kb as Ae,L as Y,La as er,M as Gt,Mb as Or,N as Ct,Nb as Er,O as Pt,P as It,Q as Mt,Qa as tr,Qb as ye,R as Tt,Ra as rr,S as $t,Sb as Vr,T as Rt,Tb as Ar,U as Ot,Ua as or,Ub as Fr,V as Lt,Va as sr,Vb as Ur,W as Et,Wa as nr,X as Vt,Xa as he,Y as At,Ya as ir,Z as Ft,Za as ar,_a as ur,aa as Nt,ab as lr,ba as de,bb as dr,ca as kt,cb as pr,db as fr,eb as mr,fb as ge,gb as hr,ha as zt,hb as be,ia as jt,ib as gr,la as Wt,lb as br,m as ce,mb as vr,n as vt,nb as xr,o as $e,ob as yr,p as xt,pb as Sr,q as yt,qb as _r,r as St,ra as Ht,rb as Re,sa as Yt,sb as ve,ta as qt,tb as xe,ub as Br,v as _t,vb as Oe,w as wt,wb as Dr,xb as Le,ya as pe,yb as Gr,za as Kt,zb as Cr}from"./DK7R2BHZ.js";import"./DA5CQGC6.js";import"./DUFLWIOM.js";import"./FY4XYE3D.js";import"./2DFODSIV.js";import"./HWHWLYR3.js";import"./OPSF3WJY.js";import"./4HYP57XZ.js";import"./JAVEKFWP.js";import"./4LKKINSL.js";import"./GG2JKEJJ.js";import{k as bt}from"./NYTJNVD3.js";import"./V5AUCAYP.js";import"./7OWVYCJA.js";import"./SSCCAM56.js";import{x as gt}from"./6YQL43ZV.js";import{E as Te,M as ft,N as W,O as mt,Q as ue,S as ht,U as H,V,a as T,b as lt,d as dt,n as P,o as pt,p as ie,q as Me,x as ae}from"./AZHMHI4A.js";import"./S4RLP4M2.js";var Nr=`
struct DrawArgs {
  indexCount: u32,
  instanceCount: atomic<u32>,
  firstIndex: u32,
  baseVertex: u32,
  firstInstance: u32,
};
`,no=`
${Nr}
@group(0) @binding(0) var<storage, read_write> drawCalls: array<DrawArgs>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let k = gid.x;
  if (k >= arrayLength(&drawCalls)) { return; }
  atomicStore(&drawCalls[k].instanceCount, 0u);
}
`,io=`
${Nr}
struct Frustum { planes: array<vec4<f32>, 6> };

@group(0) @binding(0) var<storage, read>       srcInstances: array<u32>;
@group(0) @binding(1) var<storage, read_write> dstInstances: array<u32>;
@group(0) @binding(2) var<storage, read_write> drawCalls:    array<DrawArgs>;
@group(0) @binding(3) var<storage, read>       store:        array<u32>;
@group(0) @binding(4) var<storage, read>       geomBounds:   array<vec4<f32>>;
@group(0) @binding(5) var<uniform>             frustum:      Frustum;

const STRIDE: u32 = 24u;
const GEOM_LANE: u32 = 18u;
const VIS_LANE: u32 = 19u;
const NO_BOUNDS: u32 = 0xffffffffu;

fn loadMatrix(base: u32) -> mat4x4<f32> {
  return mat4x4<f32>(
    bitcast<f32>(store[base + 0u]),  bitcast<f32>(store[base + 1u]),  bitcast<f32>(store[base + 2u]),  bitcast<f32>(store[base + 3u]),
    bitcast<f32>(store[base + 4u]),  bitcast<f32>(store[base + 5u]),  bitcast<f32>(store[base + 6u]),  bitcast<f32>(store[base + 7u]),
    bitcast<f32>(store[base + 8u]),  bitcast<f32>(store[base + 9u]),  bitcast<f32>(store[base + 10u]), bitcast<f32>(store[base + 11u]),
    bitcast<f32>(store[base + 12u]), bitcast<f32>(store[base + 13u]), bitcast<f32>(store[base + 14u]), bitcast<f32>(store[base + 15u]),
  );
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let i = gid.x;
  let instanceCount = arrayLength(&srcInstances);
  if (i >= instanceCount) { return; }

  let id = srcInstances[i];
  if (store[id * STRIDE + VIS_LANE] == 0u) { return; }

  var lo = 0u;
  var hi = arrayLength(&drawCalls) - 1u;
  while (lo < hi) {
    let mid = (lo + hi + 1u) >> 1u;
    if (drawCalls[mid].firstInstance <= i) { lo = mid; } else { hi = mid - 1u; }
  }

  let boundsSlot = store[id * STRIDE + GEOM_LANE];
  if (boundsSlot != NO_BOUNDS) {
    let sphere = geomBounds[boundsSlot * 2u];
    if (sphere.w >= 0.0) {
      let local = loadMatrix(id * STRIDE);
      let center = local * vec4<f32>(sphere.xyz, 1.0);
      let sx = dot(local[0].xyz, local[0].xyz);
      let sy = dot(local[1].xyz, local[1].xyz);
      let sz = dot(local[2].xyz, local[2].xyz);
      let radius = sphere.w * sqrt(max(sx, max(sy, sz)));
      for (var p = 0u; p < 6u; p = p + 1u) {
        let plane = frustum.planes[p];
        if (dot(plane.xyz, center.xyz) + plane.w < -radius) { return; }
      }
    }
  }

  let slot = atomicAdd(&drawCalls[lo].instanceCount, 1u);
  dstInstances[drawCalls[lo].firstInstance + slot] = id;
}
`,kr=class{static extension={type:[T.WebGPUSystem],name:"compute3d"};_renderer;_zeroPipeline=null;_compactPipeline=null;_zeroBinds=new WeakMap;_compactBinds=new WeakMap;_jobs=[];_jobCount=0;_destroyed=!1;constructor(e){this._renderer=e}contextChange(){this._zeroPipeline=null,this._compactPipeline=null,this._zeroBinds=new WeakMap,this._compactBinds=new WeakMap}renderStart(){this._jobCount=0}dispatch(e,t,r,o,s,n,u,a){if(u===0||a===0)return;let i=this._jobs[this._jobCount];if(!i){let l=new Float32Array(24);i=this._jobs[this._jobCount]={drawCalls:null,src:null,dst:null,store:null,bounds:null,params:new pe({data:l,usage:V.UNIFORM|V.COPY_DST,label:"mesh3d_cull_frustum",shrinkToFit:!1}),paramsF32:l,commandCount:0,instanceCount:0}}i.drawCalls=e,i.src=t,i.dst=r,i.store=o,i.bounds=s,i.paramsF32.set(n),i.params.update(),i.commandCount=u,i.instanceCount=a,this._jobCount++}renderEnd(){let e=this._jobCount;if(this._jobCount=0,e===0)return;let t=this._renderer.gpu.device,r=this._renderer.buffer,o=this._zeroPipeline||this._buildPipeline(t,no,"_zeroPipeline"),s=this._compactPipeline||this._buildPipeline(t,io,"_compactPipeline"),n=t.createCommandEncoder(),u=this._jobs,a=n.beginComputePass();a.setPipeline(o);for(let l=0;l<e;l++){let c=u[l],d=r.getGPUBuffer(c.drawCalls);a.setBindGroup(0,this._zeroBindGroup(t,o,d,c.commandCount)),a.dispatchWorkgroups(Math.ceil(c.commandCount/64))}a.end();let i=n.beginComputePass();i.setPipeline(s);for(let l=0;l<e;l++){let c=u[l];i.setBindGroup(0,this._compactBindGroup(t,s,c,r)),i.dispatchWorkgroups(Math.ceil(c.instanceCount/64))}i.end(),t.queue.submit([n.finish()]);for(let l=0;l<e;l++)u[l].drawCalls=null,u[l].src=null,u[l].dst=null,u[l].store=null,u[l].bounds=null}_zeroBindGroup(e,t,r,o){let s=this._zeroBinds.get(r);if(s&&s.commandCount===o)return s.bindGroup;let n=e.createBindGroup({layout:t.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:r,offset:0,size:o*20}}]});return this._zeroBinds.set(r,{bindGroup:n,commandCount:o}),n}_compactBindGroup(e,t,r,o){let s=o.getGPUBuffer(r.src),n=o.getGPUBuffer(r.dst),u=o.getGPUBuffer(r.drawCalls),a=o.getGPUBuffer(r.store),i=o.getGPUBuffer(r.bounds),l=o.getGPUBuffer(r.params),c=this._compactBinds.get(u);if(c&&c.src===s&&c.dst===n&&c.drawCalls===u&&c.store===a&&c.bounds===i&&c.params===l&&c.commandCount===r.commandCount&&c.instanceCount===r.instanceCount)return c.bindGroup;let d=e.createBindGroup({layout:t.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:s,offset:0,size:r.instanceCount*4}},{binding:1,resource:{buffer:n,offset:0,size:r.instanceCount*4}},{binding:2,resource:{buffer:u,offset:0,size:r.commandCount*20}},{binding:3,resource:{buffer:a}},{binding:4,resource:{buffer:i}},{binding:5,resource:{buffer:l}}]});return this._compactBinds.set(u,{bindGroup:d,src:s,dst:n,drawCalls:u,store:a,bounds:i,params:l,commandCount:r.commandCount,instanceCount:r.instanceCount}),d}_buildPipeline(e,t,r){let o=e.createShaderModule({code:t}),s=e.createComputePipeline({layout:"auto",compute:{module:o,entryPoint:"main"}});return this[r]=s,s}destroy(){if(!this._destroyed){this._destroyed=!0;for(let e of this._jobs)e.params?.destroy();this._jobs=null,this._zeroPipeline=null,this._compactPipeline=null,this._zeroBinds=new WeakMap,this._compactBinds=new WeakMap,this._jobCount=0}}};var $=new bt({buffer:new pe({data:new Int32Array(1),usage:V.STORAGE|V.COPY_DST|V.COPY_SRC,label:"EmptyBufferResource",shrinkToFit:!1})});function ao(e,t){if(e.type==="mat2x2<f32>")return`mat2x2<f32>(bitcast<vec2<f32>>(${t}.xy), bitcast<vec2<f32>>(${t}.zw))`;let r=`${t}${e.swizzle}`;return e.scalar==="u32"?r:`bitcast<${e.type}>(${r})`}function Z(e){let t=[];t.push(`fn ${e.name}(index: u32) -> ${e.struct} {`),t.push(`  let base = ${e.base};`),t.push(`  var m: ${e.struct};`);for(let[r,o]of Gr(e.fields,e.read)){t.push(`  let t${r} = ${e.load(`base + ${r}`)};`);for(let s of o)t.push(`  m.${s.name} = ${ao(s,`t${r}`)};`)}return t.push("  return m;"),t.push("}"),t.join(`
`)}function uo(e){let{layout:t,loaded:r,varyings:o}=e,s={},n=["let instance = getInstance(inst.id);"],u=["var instance: Instance;"];for(let a of o){let i=t.struct[a],l=Br(a),c=i==="vec4<u32>"?`instance.${a}`:`bitcast<vec4<u32>>(instance.${a})`,d=i==="vec4<u32>"?`input.${l}`:`bitcast<${i}>(input.${l})`;s[l]="vec4<u32>",n.push(`output.${l} = ${c};`),u.push(`instance.${a} = ${d};`)}return{name:`instanceAccess:${t.key}`,interStage:s,bindings:{pipe:{uInstanceStorage:{type:"storage<vec4<u32>>",visibility:"vertex"}}},gpu:{vertex:{header:Z({name:"getInstance",struct:"Instance",fields:t.struct,read:r,base:`index * ${t.stride/4}u`,load:a=>`uInstanceStorage[${a}]`}),storeAccess:n.join(`
  `)},fragment:o.length?{storeAccess:u.join(`
  `)}:void 0}}}var Fe={collectData(e){if(!xe(e.bits))return;let t=Dr(e.bits,"gpu",e.inputs.instanceLayout,e.template);e.bits=[...e.bits,uo(t)]}};var A={name:"meshPipeVertex",gpu:{vertex:{fetch:`let inst = uRenderableInstanceStorage[instanceIndex];
  let renderable = uRenderableStorage[inst.id];
  vMaterialIndex = renderable.materialIndex;
  modelMatrix = uRenderableStorage[0].transform * renderable.transform;`}}};function zr(e){let t=e?8:4;return{name:e?"morphTargetNormal":"morphTarget",requires:[A],structs:{GeometryData:ge},bindings:{pipe:{uMorphStorage:"storage<f32>",uGeometryStorage:"storage<GeometryData>"}},gpu:{vertex:{deform:`
        if (renderable.morphWeightIndex != 0u) {
          let geometryData = uGeometryStorage[renderable.geometryDataIndex];
          let vidLocal = vertexIndex - geometryData.baseVertex;
          let morphDeltaBase = geometryData.morphDeltaBase + vidLocal * geometryData.morphTargetCount * ${t}u;
          var morphedPosition = position.xyz;${e?`
          var morphedNormal = normal;`:""}
          for (var morphIndex = 0u; morphIndex < geometryData.morphTargetCount; morphIndex = morphIndex + 1u) {
            let weight = uMorphStorage[renderable.morphWeightIndex + morphIndex];
            if (weight != 0.0) {
              let deltaOffset = morphDeltaBase + morphIndex * ${t}u;
              morphedPosition += vec3<f32>(
                uMorphStorage[deltaOffset],
                uMorphStorage[deltaOffset + 1u],
                uMorphStorage[deltaOffset + 2u],
              ) * weight;${e?`
              morphedNormal += vec3<f32>(
                uMorphStorage[deltaOffset + 4u],
                uMorphStorage[deltaOffset + 5u],
                uMorphStorage[deltaOffset + 6u],
              ) * weight;`:""}
            }
          }
          position = vec4<f32>(morphedPosition, position.w);${e?`
          normal = normalize(morphedNormal);`:""}
        }
      `}}}}var Ue=zr(!1),Ne=zr(!0);var ke={name:"skinning",requires:[A],attributes:{aJoints:"uint8x4",aWeights:"float32x4"},structs:{BoneMatrix:be},bindings:{pipe:{uBonePitStorage:"storage<BoneMatrix>"}},gpu:{vertex:{header:`
        fn getBoneRows(idx: u32, bonePitIndex: u32) -> mat3x4<f32> {
            return uBonePitStorage[(bonePitIndex) + idx].rows;
        }
      `,deform:`
        var skinRows =
            getBoneRows(input.aJoints.x, renderable.bonePitIndex) * input.aWeights.x +
            getBoneRows(input.aJoints.y, renderable.bonePitIndex) * input.aWeights.y +
            getBoneRows(input.aJoints.z, renderable.bonePitIndex) * input.aWeights.z +
            getBoneRows(input.aJoints.w, renderable.bonePitIndex) * input.aWeights.w;

        position = vec4<f32>(dot(skinRows[0], position), dot(skinRows[1], position), dot(skinRows[2], position), position.w);
        normal = vec3<f32>(dot(skinRows[0].xyz, normal), dot(skinRows[1].xyz, normal), dot(skinRows[2].xyz, normal));
        tangent = vec3<f32>(dot(skinRows[0].xyz, tangent), dot(skinRows[1].xyz, tangent), dot(skinRows[2].xyz, tangent));
      `}}};var Q=[],co={name:"meshPipe",structs:{Renderable:mr,RenderableInstance:hr,BoneMatrix:be,GeometryData:ge},bindings:{pipe:{uRenderableStorage:{type:"storage<Renderable>",visibility:"vertex"},uRenderableInstanceStorage:{type:"storage<RenderableInstance>",visibility:"vertex"},uBonePitStorage:{type:"storage<BoneMatrix>",visibility:"vertex"},uMorphStorage:{type:"storage<f32>",visibility:"vertex"},uGeometryStorage:{type:"storage<GeometryData>",visibility:"vertex"}}}};function ee(e){let t=e.geometry;return Q.length=0,Q.push(co,A,fr(t.attributes.aPosition.format)),e._morph&&Q.push(t.hasMorphNormals?Ne:Ue),e.skeleton&&Q.push(ke),Q}var te=[Fe];function ze(e){return new ue({uRenderableStorage:$,uRenderableInstanceStorage:$,uBonePitStorage:e.bonePit.bufferResource,uMorphStorage:$,uGeometryStorage:$,uInstanceStorage:$})}var jr={atlas:null,indexCount:void 0,firstIndex:void 0,baseVertex:void 0},je=class{_materialSystem;constructor(e){this._materialSystem=e}build(e){let{renderables:t,globalBindGroup:r,commandList:o,drawData:s,passBit:n,batch:u,view3d:a}=e,i=t.count;if(i===0)return;o.clear();let l=t.indices,c=t.items,d=c[l[0]],p=d._passCache[n],m=d.geometry._geometryAtlasAllocation||jr,f=p.batchKey,h=m.atlas?m.atlas.geometry:d.geometry,B=p.shader,x=Ae(f,p.state),b=p.topology,S=d.material,g=p.bindsMaterial,y=0,C=0,G=0,v=S,w=!1;g&&o.captureMaterialTextures(S);for(let _=1;_<i;_++){d=c[l[_]],p=d._passCache[n];let I=p.batchKey,D=d.material,U=I!==f;if(!U&&(!g||D===S))continue;let J=!U&&S._textureSetId===D._textureSetId;if(J){if(w){S=D;continue}if(o.count-G+2>16){o.count=G,y=C,w=!0;let N=c[l[C]];B=N._passCache[n].mergedShader??=this._materialSystem.compilePassShader(N.material,a.passByBit[n],a,ee(N),{inputs:ye(N),form:"merged",bind:!1,plugins:te,instanceLayout:u.instanceStoreBuffer?.layout}).shader,S=D;continue}}let M=o.next();M.geometry=h,M.shader=B,M.globalBindGroup=r,M.batchBindGroup=g?w?v._getMergedBindGroup():S._getBindGroup():void 0,M.state=x,M.topology=b,M.batchKey=f,M.textureSetId=g?v._textureSetId:0,M.merged=g&&w,o.captureGeometry(h);let R=(o.count-1)*5,O=s.ensureCapacity(o.count);O[R]=m.indexCount??(h.indexCount||h.indexBuffer.data.length),O[R+1]=_-y,O[R+2]=m.firstIndex||0,O[R+3]=m.baseVertex||0,O[R+4]=y,y=_;let Ge=D!==S;S=D,J||(U&&(m=d.geometry._geometryAtlasAllocation||jr,f=I,h=m.atlas?m.atlas.geometry:d.geometry,x=Ae(I,p.state),b=p.topology,g=p.bindsMaterial),B=p.shader,C=_,G=o.count,v=D,w=!1),g&&(Ge||U)&&(J?o.refreshMaterialBindings(D):o.captureMaterialTextures(D))}{let _=o.next();_.geometry=h,_.shader=B,_.globalBindGroup=r,_.batchBindGroup=g?w?v._getMergedBindGroup():S._getBindGroup():void 0,_.state=x,_.topology=b,_.batchKey=f,_.textureSetId=g?v._textureSetId:0,_.merged=g&&w,o.captureGeometry(h);let I=(o.count-1)*5,D=s.ensureCapacity(o.count);D[I]=m.indexCount??(h.indexCount||h.indexBuffer.data.length),D[I+1]=i-y,D[I+2]=m.firstIndex||0,D[I+3]=m.baseVertex||0,D[I+4]=y}o.endBuild()}};var Wr=new Float32Array(24),lo=4e3;function We(e,t,r,o,s){if(s.lastVisibilityDirtyId!==r._visibilityDirtyId){if(s.lastVisibilityDirtyId=r._visibilityDirtyId,s.direct||t.view.count<4e3){re(t,r,null,s);return}e.dispatch(s.indirectDrawData.drawCallsBuffer,t.gpuData.instanceBuffer.buffer,s.survivors.buffer,r.storeBuffer.buffer,o,Wr,t.commandList.count,t.view.count)}}function re(e,t,r,o){let s=e.gpuData.instanceBuffer.data,n=o.survivors,u=o.indirectDrawData,a=n.data,i=u.drawCalls,l=e.commandList.count,c=e.view.count,d=t.storeBuffer.visible;r!==null&&t._ensureSpheres();let p=t.storeBuffer.boundingSpheres,m=r!==null,f=m?X(r,t.storeBuffer.data):Wr,h=f[0],B=f[1],x=f[2],b=f[3],S=f[4],g=f[5],y=f[6],C=f[7],G=f[8],v=f[9],w=f[10],_=f[11],I=f[12],D=f[13],U=f[14],J=f[15],M=f[16],R=f[17],O=f[18],Ge=f[19],N=f[20],to=f[21],ro=f[22],oo=f[23],at=!1;for(let L=0;L<l;L++){let Ce=i[L*5+4],so=L+1<l?i[(L+1)*5+4]:c,ut=Ce;for(let Pe=Ce;Pe<so;Pe++){let Ie=s[Pe];if(d[Ie]!==0){if(m){let ne=Ie*4,E=p[ne+3];if(E>=0){let k=p[ne],z=p[ne+1],j=p[ne+2];if(h*k+B*z+x*j+b<-E||S*k+g*z+y*j+C<-E||G*k+v*z+w*j+_<-E||I*k+D*z+U*j+J<-E||M*k+R*z+O*j+Ge<-E||N*k+to*z+ro*j+oo<-E)continue}}a[ut++]=Ie}}let ct=ut-Ce;i[L*5+1]!==ct&&(i[L*5+1]=ct,at=!0)}at&&o.countsDirtyId++,n.upload(c),o.direct||u.upload(l)}var He=class{survivors=new Or("survivors");indirectDrawData=new Lr("survivorDrawCalls");bundle=null;direct=!1;countsDirtyId=0;lastBundleCountsDirtyId=-1;lastCommandListDirtyId=-1;lastRangesDirtyId=-1;lastBundleDirtyId=-1;lastCameraBindGroup=null;lastVisibilityDirtyId=-1;sync(e,t){this.direct!==t&&(this.direct=t,this.bundle=null,this.lastVisibilityDirtyId=-1);let r=e.commandList.dirtyId,o=e.rangesDirtyId;if(this.lastCommandListDirtyId===r&&this.lastRangesDirtyId===o)return!1;let s=this.lastCommandListDirtyId===r,n=this.indirectDrawData.drawCalls,u=this.survivors.data;return this.indirectDrawData.copyCommandsFrom(e.drawData,e.commandList.count),this.survivors.ensureSize(e.view.count),(!s||this.direct||n!==this.indirectDrawData.drawCalls||u!==this.survivors.data)&&(this.bundle=null),this.lastCommandListDirtyId=r,this.lastRangesDirtyId=o,this.lastVisibilityDirtyId=-1,!0}isBundleStale(e,t){return this.lastBundleDirtyId!==e.gpuData.bundleDirtyId||this.lastCameraBindGroup!==t||this.direct&&this.lastBundleCountsDirtyId!==this.countsDirtyId}claimBundleRecorded(e,t){this.lastBundleDirtyId=e.gpuData.bundleDirtyId,this.lastCameraBindGroup=t,this.lastBundleCountsDirtyId=this.countsDirtyId}unload(){this.bundle=null,this.lastCommandListDirtyId=-1,this.lastRangesDirtyId=-1,this.lastBundleDirtyId=-1,this.lastCameraBindGroup=null,this.lastBundleCountsDirtyId=-1,this.lastVisibilityDirtyId=-1,this.survivors.unload(),this.indirectDrawData.unload()}reset(){this.unload()}destroy(){this.bundle=null,this.survivors.destroy(),this.indirectDrawData.destroy()}};var Se=class{_byBatch=Object.create(null);ensure(e){return this._byBatch[e.uid]??=ie.get(He)}get(e){return this._byBatch[e.uid]}removeDetached(e){for(let t in this._byBatch){let r=+t,o=!1;for(let s=0;s<e.length;s++)if(e[s].uid===r){o=!0;break}o||(ie.return(this._byBatch[r]),delete this._byBatch[r])}}release(){for(let e in this._byBatch)ie.return(this._byBatch[e]),delete this._byBatch[e]}};var po=new ht({}),qe=class{bindGroup;_meshPipe;_view3d;_renderer;_indirectFirstInstance;_lastAtlasBufferVersion=-1;_lastMorphStoreBufferVersion=-1;_lastGeometryStoreBufferVersion=-1;_lastBatchesDirtyId=-1;_culls=Object.create(null);constructor(e,t){this._meshPipe=e,this._view3d=e.view3d,this._renderer=t,this._indirectFirstInstance=t.gpu.device.features.has("indirect-first-instance"),this.bindGroup=ze(e)}computeBatchKey(e,t){let r=e._passCache[t];return this._renderer.pipeline.getPipelineKey(e.geometry,r.shader.gpuProgram,r.state,r.topology,r.shader._overrides??po)}compilePassShader(e,t,r){return this._renderer.material3d.compilePassShader(e.material,r,this._view3d,ee(e),{inputs:ye(e),bind:!1,plugins:te,instanceLayout:t.instanceStoreBuffer?.layout})}update(){let{atlasPool:e,geometryDataStoreBuffer:t,morphStoreBuffer:r}=this._renderer.mesh3d;t.update(),e.update(),(this._lastAtlasBufferVersion!==e.bufferVersion||this._lastMorphStoreBufferVersion!==r.bufferVersion||this._lastGeometryStoreBufferVersion!==t.bufferVersion)&&(this._lastAtlasBufferVersion=e.bufferVersion,this._lastMorphStoreBufferVersion=r.bufferVersion,this._lastGeometryStoreBufferVersion=t.bufferVersion,this._meshPipe.invalidateDrawCaches());let o=this.bindGroup;o.setResource(this._meshPipe.bonePit.bufferResource,"uBonePitStorage"),o.setResource(r.bufferResource,"uMorphStorage"),o.setResource(t.bufferResource,"uGeometryStorage");let s=this._meshPipe.batchesDirtyId;if(this._lastBatchesDirtyId!==s){this._lastBatchesDirtyId=s;let n=this._meshPipe.batches,u=this._culls;for(let a in u)u[a].removeDetached(n)}}cullResultFor(e,t){return this._culls[e]?.get(t)}releasePass(e){this._culls[e]?.release(),delete this._culls[e]}prepare(e,t){if(!e.cacheable)return;let r=this._view3d,o=this._renderer,s=this._renderer.mesh3d.batcher,n=e.passBit,u=this._culls[e.passUid]??=new Se,a=Ve(e.mode===fe.DEPTH?"shadow":"shaded"),i=this._renderer.mesh3d.geometryDataStoreBuffer.buffer,l=e.cullFrustum.planesData;for(let c of this._meshPipe.batches){if(!c.renderData._worldVisible)continue;let d=c.drawLists[n];if(!d)continue;let p=d.view;if(p.count===0)continue;if(d.nextBuild(r._updateTick)){let x=d.gpuData;x.instanceBuffer.populateIds(p),s.build({renderables:p,globalBindGroup:t.globalBindGroup,commandList:d.commandList,drawData:d.drawData,passBit:n,batch:c,view3d:r}),x.instanceBuffer.upload(p.count)}d.claimDrawBuilt();let m=p.count<=a;this._checkIndirect(m);let f=u.ensure(c);f.sync(d,m);let h=Ee(c,!m);if(h==="off"){We(o.compute3d,d,c,i,f);continue}if(h==="cpu"){re(d,c,l,f);continue}let B=X(l,c.storeBuffer.data);o.compute3d.dispatch(f.indirectDrawData.drawCallsBuffer,d.gpuData.instanceBuffer.buffer,f.survivors.buffer,c.storeBuffer.buffer,i,B,d.commandList.count,p.count)}}draw(e,t){let r=this._view3d,o=this._renderer,s=o.encoder,n=this._renderer.mesh3d.batcher,u=o.gc.now,{passBit:a,cameraData:i,cacheable:l}=e,c=this._culls[e.passUid]??=new Se,d=e.sort==="distance",p=e.cullFrustum.planesData,m=this._renderer.mesh3d.geometryDataStoreBuffer.buffer,f=Ve(e.mode===fe.DEPTH?"shadow":"shaded"),h=this.bindGroup,B=0;for(let x of this._meshPipe.batches){if(!x.renderData._worldVisible)continue;let b=x.drawLists[a];if(!b)continue;let S=b.view;if(S.count===0){if(b.claimDrawEmpty(),l){let y=c.get(x);y&&(y.bundle=null,y.claimBundleRecorded(b,i.bindGroup))}continue}let g=c.ensure(x);if(l){let y=g.bundle;(!y||g.isBundleStale(b,i.bindGroup)||!s.isBundleValid(y))&&(Ye(h,x,g),s.beginBundle(e.mode===fe.DEPTH?`shadow cascade batch ${x.uid}`:`view3d pass ${a} batch ${x.uid}`),g.direct?b.commandList.replayDirect(s,g.indirectDrawData,i,h):b.commandList.replay(s,o.buffer,g.indirectDrawData,i,h,0,b.commandList.bodyCount),g.bundle=s.endBundle(),g.claimBundleRecorded(b,i.bindGroup))}else{let y=!0;d?(Er(S,x.storeBuffer.data,i.position),y=b.isDrawStale()||b.isOrderStale()):b.nextBuild(r._updateTick,!0);let C=b.gpuData;y&&(C.instanceBuffer.populateIds(S),n.build({renderables:S,globalBindGroup:t.globalBindGroup,commandList:b.commandList,drawData:b.drawData,passBit:a,batch:x,view3d:r}),C.instanceBuffer.upload(S.count));let G=S.count<=f;this._checkIndirect(G),g.sync(b,G),Ye(h,x,g);let v=Ee(x,!d&&!G);if(v==="gpu"){let w=X(p,x.storeBuffer.data);o.compute3d.dispatch(g.indirectDrawData.drawCallsBuffer,C.instanceBuffer.buffer,g.survivors.buffer,x.storeBuffer.buffer,m,w,b.commandList.count,b.view.count)}else re(b,x,v==="cpu"?p:null,g)}if(b.claimDrawBuilt(),l){let y=b.commandList;y.touch(u),_e[B++]=g.bundle,!g.direct&&y.count>y.bodyCount&&(Ye(h,x,g),y.replay(s,o.buffer,g.indirectDrawData,i,h,y.bodyCount))}else g.direct?b.commandList.replayDirect(s,g.indirectDrawData,i,h):b.commandList.replay(s,o.buffer,g.indirectDrawData,i,h)}B>0&&(s.executeBundle(_e),_e.length=0)}destroy(){this.bindGroup.destroy();for(let e in this._culls)this._culls[e].release();this._culls=null}_checkIndirect(e){if(!(e||this._indirectFirstInstance))throw new Error("@pixi/3d draws meshes with the WebGPU 'indirect-first-instance' feature, which this device doesn't have.")}};function Ye(e,t,r){e.setResource(t.storeBuffer.bufferResource,"uRenderableStorage"),e.setResource(r.survivors.bufferResource,"uRenderableInstanceStorage"),e.setResource(t.instanceStoreBuffer?.bufferResource??$,"uInstanceStorage")}var _e=[];pt.register({clear:()=>{_e.length=0}});var Hr=class{static extension={type:[T.WebGPUSystem],name:"mesh3d"};_morphStoreBuffer=null;_geometryDataStoreBuffer=null;_atlasPool=null;_batcher=null;_renderer;constructor(e){this._renderer=e}createMeshAdaptor(e){return new qe(e,this._renderer)}get morphStoreBuffer(){return this._morphStoreBuffer??=new Ar}get geometryDataStoreBuffer(){return this._geometryDataStoreBuffer??=new Vr}get atlasPool(){return this._atlasPool??=Rr.from({rebaseIndices:!1})}get batcher(){return this._batcher??=new je(this._renderer.material3d)}destroy(){this._morphStoreBuffer?.destroy(),this._morphStoreBuffer=null,this._geometryDataStoreBuffer?.destroy(),this._geometryDataStoreBuffer=null,this._atlasPool=null,this._batcher=null}};var fo=`
  var<private> pos: array<vec2<f32>, 3> = array<vec2<f32>, 3>(
    vec2<f32>(-1.0, -1.0), vec2<f32>(-1.0, 3.0), vec2<f32>(3.0, -1.0));

  struct VertexOutput {
    @builtin(position) position: vec4<f32>,
    @location(0) texCoord: vec2<f32>,
  };

  @vertex
  fn vertexMain(@builtin(vertex_index) vertexIndex: u32) -> VertexOutput {
    var output: VertexOutput;
    output.texCoord = pos[vertexIndex] * vec2<f32>(0.5, -0.5) + vec2<f32>(0.5);
    output.position = vec4<f32>(pos[vertexIndex], 0.0, 1.0);
    return output;
  }

  @group(0) @binding(0) var imgSampler: sampler;
  @group(0) @binding(1) var img: texture_2d<f32>;

  @fragment
  fn fragmentMain(@location(0) texCoord: vec2<f32>) -> @location(0) vec4<f32> {
    return textureSample(img, imgSampler, texCoord);
  }
`,Yr=class{static extension={type:[T.WebGPUSystem],name:"mipChain3d"};_renderer;_shaderModule=null;_sampler=null;_pipelines=Object.create(null);_cache=Object.create(null);constructor(e){this._renderer=e}contextChange(){this.destroy()}generate(e){if(e.mipLevelCount<=1)return;let t=this._renderer.gpu.device,r=this._renderer.encoder.commandEncoder,o=this._pipeline(t,e.format),{bindGroups:s,dstViews:n}=this._cache[e.uid]||this._buildCacheEntry(e);for(let u=0;u<n.length;u++){let a=r.beginRenderPass({colorAttachments:[{view:n[u],loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});a.setPipeline(o),a.setBindGroup(0,s[u]),a.draw(3),a.end()}}_buildCacheEntry(e){let t=this._renderer.gpu.device,r=this._pipeline(t,e.format),o=this._renderer.texture.getGpuSource(e),s=[],n=[],u=r.getBindGroupLayout(0);for(let i=1;i<e.mipLevelCount;i++)n.push(o.createView({baseMipLevel:i,mipLevelCount:1,dimension:"2d"})),s.push(t.createBindGroup({layout:u,entries:[{binding:0,resource:this._sampler},{binding:1,resource:o.createView({baseMipLevel:i-1,mipLevelCount:1,dimension:"2d"})}]}));let a={bindGroups:s,dstViews:n};return this._cache[e.uid]=a,a}_pipeline(e,t){let r=this._pipelines[t];if(r)return r;this._shaderModule||=e.createShaderModule({code:fo}),this._sampler||=e.createSampler({minFilter:"linear"});let o=e.createRenderPipeline({layout:"auto",vertex:{module:this._shaderModule,entryPoint:"vertexMain"},fragment:{module:this._shaderModule,entryPoint:"fragmentMain",targets:[{format:t}]}});return this._pipelines[t]=o,o}destroy(){this._shaderModule=null,this._sampler=null,this._pipelines=Object.create(null),this._cache=Object.create(null)}};function we(e){return Number.isInteger(e)?`${e}.0`:`${e}`}function mo(e){let t=e.some(([o,s])=>o!==0||s!==0),r=[];return t&&r.push("      let texel = 1.0 / sp.z;"),e.forEach(([o,s],n)=>{let u=o===0&&s===0?"uv":`uv + vec2<f32>(${we(o)}, ${we(s)}) * texel`;r.push(`      ${n===0?"var s = ":"s += "}textureSampleCompareLevel(uShadowMap, uShadowSampler, ${u}, idx, d);`)}),r.push(e.length===1?"      return s;":`      return s / ${we(e.length)};`),r.join(`
`)}function ho(e){return e===0?"      return shadow;":`      if (cascadeIndex == last) {
        return shadow;
      }

      let hot = vec3<f32>(f32(cascadeIndex == 0), f32(cascadeIndex == 1), f32(cascadeIndex == 2));
      let splitFar = dot(splits, hot);
      let splitNear = dot(splits, vec3<f32>(hot.y, hot.z, 0.0));

      let band = max((splitFar - splitNear) * ${we(e)}, 1e-4);
      let blend = saturate((viewDepth - splitFar + band) / band);

      if (blend <= 0.0) {
        return shadow;
      }

      let next = sampleShadowAtIndex(baseIndex + cascadeIndex + 1, worldPos, normal, NdotL);

      return mix(shadow, next, blend);`}function Ke(e){return{name:`shadow:${e}`,bindings:{global:{uShadowMap:"texture_depth_2d_array",uShadowSampler:"sampler_comparison",uShadowData:`array<vec4<f32>, ${me*6}>`}},gpu:{header:`
    fn sampleShadowAtIndex(
      idx: i32,
      worldPos: vec3<f32>,
      normal: vec3<f32>,
      NdotL: f32,
    ) -> f32 {
      let slot = idx * 6;
      let lightSpaceMatrix = mat4x4<f32>(
        global.uShadowData[slot],
        global.uShadowData[slot + 1],
        global.uShadowData[slot + 2],
        global.uShadowData[slot + 3],
      );
      let sp = global.uShadowData[slot + 4];

      let biasedPos = worldPos + normal * (sp.y * (1.0 - NdotL));
      let lsp = lightSpaceMatrix * vec4<f32>(biasedPos, 1.0);
      let proj = lsp.xyz / lsp.w;

      let uv = proj.xy * vec2<f32>(0.5, -0.5) + vec2<f32>(0.5);

      if (any(uv < vec2<f32>(0.0)) || any(uv > vec2<f32>(1.0)) || proj.z < 0.0 || proj.z > 1.0) {
        return 1.0;
      }

      let d = proj.z - sp.x / lsp.w;

${mo(vr[e])}
    }

    fn calculateShadow(
      shadowDataIndex: f32,
      cascadeCount: f32,
      worldPos: vec3<f32>,
      normal: vec3<f32>,
      NdotL: f32
    ) -> f32 {
      let baseIndex = i32(shadowDataIndex);

      if (baseIndex == -1) {
        return 1.0;
      }

      let last = i32(cascadeCount) - 1;

      if (last < 1) {
        return sampleShadowAtIndex(baseIndex, worldPos, normal, NdotL);
      }

      let viewDepth = -(camera.uViewMatrix * vec4<f32>(worldPos, 1.0)).z;
      let splits = global.uShadowData[baseIndex * 6 + 5].xyz;

      let crossed = step(splits, vec3<f32>(viewDepth));
      let cascadeIndex = i32(min(dot(crossed, vec3<f32>(1.0)), f32(last)));

      let shadow = sampleShadowAtIndex(baseIndex + cascadeIndex, worldPos, normal, NdotL);

${ho(Xt[e])}
    }
  `}}}var Je={hard:Ke("hard"),pcf:Ke("pcf"),"pcf-high":Ke("pcf-high")};var go={float32:"f32",float32x2:"vec2<f32>",float32x3:"vec3<f32>",float32x4:"vec4<f32>",sint32:"i32",sint32x2:"vec2<i32>",sint32x3:"vec3<i32>",sint32x4:"vec4<i32>",uint32:"u32",uint32x2:"vec2<u32>",uint32x3:"vec3<u32>",uint32x4:"vec4<u32>",float16x2:"vec2<f32>",float16x4:"vec4<f32>",unorm8x2:"vec2<f32>",unorm8x4:"vec4<f32>",snorm8x2:"vec2<f32>",snorm8x4:"vec4<f32>",uint8x2:"vec2<u32>",uint8x4:"vec4<u32>",sint8x2:"vec2<i32>",sint8x4:"vec4<i32>",unorm16x2:"vec2<f32>",unorm16x4:"vec4<f32>",snorm16x2:"vec2<f32>",snorm16x4:"vec4<f32>",uint16x2:"vec2<u32>",uint16x4:"vec4<u32>",sint16x2:"vec2<i32>",sint16x4:"vec4<i32>"};function bo(e){let t=go[e];return t||(P(`[compileAttributesWgsl] Unknown vertex format: "${e}"`),"vec4<f32>")}function vo(e){let t=Object.keys(e);if(t.length===0)return"";let r=[];r.push("struct VertexInput {");let o=0;for(let s of t){let n=bo(e[s]);r.push(`  @location(${o++}) ${s}: ${n},`)}return r.push("}"),r.join(`
`)}var Xe={collectData(e){e.data.attributes=wr(e.bits)},injectCode(e){let t=vo(e.data.attributes);return{header:t,vertexAttributesParam:t&&"input: VertexInput,"}}};function xo(e){return{groupIndex:e,bindingIndex:0,resources:Object.create(null),storages:Object.create(null),uniformBuffers:Object.create(null),uniformGroups:Object.create(null)}}function Ze(e,t,r){P(`[collectBindings] Binding "${e}" redefined with different type: "${r}" \u2192 "${t}". Keeping original.`)}function yo(e,t,r){P(`[collectBindings] Bit "${e}" binding "${t}" has invalid storage type: "${r}". Expected format: storage<StructName>`)}function So(e,t,r){P(`[collectBindings] Bit "${e}" binding "${t}" has invalid uniform buffer type: "${r}". Expected format: uniform<StructName>`)}function qr(e,t){let r=Object.create(null);ce(t).forEach(({name:s},n)=>{r[s]=xo(n)});let o=Object.create(null);for(let s of e)if(s.structs)for(let[n,u]of Object.entries(s.structs))n in o||(o[n]=u);for(let s of e)if(s.bindings)for(let[n,u]of Object.entries(s.bindings)){if(!u)continue;let a=n in r;for(let{name:i,spec:l,uniformGroup:c}of le(u,n)){let d=Bt(l);if(Gt.has(d)){if(a){let p=r[n].resources;i in p?p[i]!==d&&Ze(i,d,p[i]):p[i]=d}}else if(Ct(d)){if(a){let p=Pt(d);if(!p){yo(s.name,i,d);continue}let m=r[n].storages;i in m||(m[i]=p)}}else if(It(d)){if(a){let p=Mt(d);if(!p){So(s.name,i,d);continue}let m=r[n].uniformBuffers;i in m?m[i]!==p&&Ze(i,p,m[i]):(m[i]=p,o[p]??={})}}else{let p=a?c:n,m=Y(p);m in o||(o[m]={});let f=o[m];f[i]&&f[i]!==d?Ze(i,d,f[i]):f[i]=d,a&&(r[n].uniformGroups[p]=!0)}}}return{structs:o,bindGroups:r}}function Kr(e){let{bindGroups:t}=e,r=Object.create(null);for(let o in t){let s=t[o],n=[],u=s.bindingIndex;s.uniformGroups[o]&&n.push({name:o,binding:u++,kind:"uniform",type:Y(o)});for(let a in s.resources)n.push({name:a,binding:u++,kind:"resource",type:s.resources[a]});for(let a in s.storages)n.push({name:a,binding:u++,kind:"storage",type:s.storages[a]});for(let a in s.uniformBuffers)n.push({name:a,binding:u++,kind:"uniform",type:s.uniformBuffers[a]});for(let a in s.uniformGroups)a!==o&&n.push({name:a,binding:u++,kind:"uniform",type:Y(a)});r[o]={groupIndex:s.groupIndex,entries:n}}return r}function Jr(e){let{structs:t,bindGroups:r}=e;for(let n in r){let{uniformBuffers:u}=r[n];for(let a in u){let i=u[a];if(Object.keys(t[i]??{}).length===0)throw new Error(`[emitBindingsWgsl] Binding "${a}" is "uniform<${i}>", but no bit declares fields for a "${i}" struct.`)}}let o=[];for(let n in t){let u=t[n];o.push(`struct ${n} {`);for(let[a,i]of Object.entries(u))o.push(`  ${a}: ${i},`);o.push("}")}let s=Kr(e);for(let n in s){let{groupIndex:u,entries:a}=s[n];for(let i of a){let l=`@group(${u}) @binding(${i.binding})`;i.kind==="uniform"?o.push(`${l} var<uniform> ${i.name}: ${i.type};`):i.kind==="resource"?o.push(`${l} var ${i.name}: ${i.type};`):o.push(`${l} var<storage, read> ${i.name}: array<${i.type}>;`)}}return o.join(`
`)}var Qe={collectData(e){e.data.bindings=qr(e.bits,e.template),e.data.structs=e.data.bindings.structs},injectCode(e){return{header:Jr(e.data.bindings)}}};var _o="{{fragmentWriteOutputs}}";function wo(e,t){let r=["struct Outputs {"];for(let o in e)r.push(`  ${o}: ${e[o]},`);r.push("}","","struct FragmentOutput {");for(let o=0;o<t.length;o++)e[t[o]]&&r.push(`  @location(${o}) ${t[o]}: ${e[t[o]]},`);return r.push("}"),r.join(`
`)}var et={collectData(e){e.templateString.includes(_o)&&(e.data.outputs=yt(e.bits))},injectCode(e){let t=e.data.outputs;if(!t)return{};let r=e.outputLocations;return{header:wo(t,r),fragmentDeclareOutputs:"var outputs: Outputs;",fragmentWriteOutputs:`return FragmentOutput(${r.filter(o=>t[o]).map(o=>`outputs.${o}`).join(", ")});`}}};function Bo(e){return e.charAt(0).toUpperCase()+e.slice(1)}function F(e,t){return`${e}${Bo(t)}`}function Do(e){let t=ve(e);for(let r of t)if(!(r==="header"||r==="textureGetters"||r.startsWith("vertex")||r.startsWith("fragment"))){let o=F("vertex",r),s=F("fragment",r);P(`[compileShader] Template slot {{${r}}} is not prefixed with "vertex" or "fragment". Did you mean {{${o}}} or {{${s}}}?`)}}var tt={collectData(e){Do(e.templateString),e.data.headers=e.bits.map(t=>t.gpu?.header).filter(t=>!!t?.trim())},injectCode(e){return{header:e.data.headers.join(`

`)}}};var Go=new Set(["position","frontFacing","sampleIndex","sampleMask"]);function Xr(e){return e==="i32"||e==="u32"||e.includes("<i32>")||e.includes("<u32>")}function Co(e,t,r){P(`[compileInterStageWgsl] Inter-stage variable "${e}" redefined with different type: "${r}" \u2192 "${t}". Keeping original.`)}function Po(e){let t=Object.create(null);for(let r of e)if(r.interStage)for(let[o,s]of Object.entries(r.interStage))Go.has(o)||(o in t?t[o]!==s&&Co(o,s,t[o]):t[o]=s);return t}function Io(e){let t=[],r=Object.keys(e);t.push("struct VertexOutput {"),t.push("  @builtin(position) position: vec4<f32>,");let o=0;for(let s of r){let n=e[s],u=Xr(n)?" @interpolate(flat)":"";t.push(`  @location(${o++})${u} ${s}: ${n},`)}t.push("}"),t.push(""),t.push("struct FragmentInput {"),t.push("  @builtin(position) position: vec4<f32>,"),t.push("  @builtin(front_facing) frontFacing: bool,"),o=0;for(let s of r){let n=e[s],u=Xr(n)?" @interpolate(flat)":"";t.push(`  @location(${o++})${u} ${s}: ${n},`)}return t.push("}"),t.join(`
`)}var rt={collectData(e){e.data.interStage=Po(e.bits)},injectCode(e){return{header:Io(e.data.interStage)}}};var ot={collectData(e){e.data.overrides=Cr(e.bits)},injectCode(e){return{header:Ir(e.data.overrides)}}};var Mo=/\{\{(.*?)\}\}/g;function To(e){let t=new Set;for(let r of e)if(r)for(let o of r.matchAll(Mo))t.add(o[1]);return t}function $o(e,t){let r=ve(e),o=To(Object.values(t));for(let[s,n]of Object.entries(t))n&&/\S/.test(n)&&!r.has(s)&&!o.has(s)&&P(`[compileShader] Generated code for slot {{${s}}} but template doesn't have it. Slot names are prefixed with stage: vertex.input \u2192 {{vertexInput}}, fragment.end \u2192 {{fragmentEnd}}.`)}var st={collectData(e){e.data.vertexSlots=Re(e.bits,"gpu","vertex"),e.data.fragmentSlots=Re(e.bits,"gpu","fragment")},injectCode(e){let t={};for(let[o,s]of Object.entries(e.data.vertexSlots))t[F("vertex",o)]=s.join(`
`);for(let[o,s]of Object.entries(e.data.fragmentSlots))t[F("fragment",o)]=s.join(`
`);$o(e.templateString,t);let r=t.fragmentFetch;return t.fragmentInputParam=r?"stageInput: FragmentInput":"input: FragmentInput",r&&(t.fragmentFetch=`var input = stageInput;
${r}`),t}};function Ro(e,t){let r=ft(e),o=mt(r),s=Object.create(null);for(let n of t)if(n.bindings){for(let[u,a]of Object.entries(n.bindings))if(a)for(let{name:i,spec:l}of le(a,u))i in s||(s[i]=Dt(l))}for(let n of r.groups){let u=s[n.name];if(!u||u==="both")continue;let a=o[n.group]?.find(i=>i.binding===n.binding);a&&(a.visibility=u==="vertex"?W.VERTEX:W.FRAGMENT)}return o}var Oo=`diagnostic(off, derivative_uniformity);
`;function oe(e){let{bits:t,template:r,extraPlugins:o=[],inputs:s={},outputLocations:n=xt}=e,u=[ot,Qe,Xe,rt,et,tt,st],a=[...o,...u],i={bits:Et(t),template:r,templateString:r.gpu,data:{},inputs:s,outputLocations:n},l=`${Oo}${Mr(i,a)}`;return{vertex:{source:l,entryPoint:"mainVertex"},fragment:{source:l,entryPoint:"mainFragment"},structs:i.data.structs||{},gpuLayout:Ro(l,i.bits),bits:i.bits}}function Lo(e){return Z({name:"getMaterial",struct:"Material",fields:e,base:"i32(index)",load:t=>`textureLoad(uMaterialStorage, ${zt(t)}, 0)`})}var nt={injectCode(e){let t=e.data.structs?.Material;if(!t)return{};let r="var material = getMaterial(vMaterialIndex);";return{textureGetters:Lo(t),vertexStoreAccess:r,fragmentStoreAccess:r}}};var q={name:"global",structs:{Light:gr},bindings:{global:{uGlobalLightParams:"vec4<f32>",uTime:"f32",uFogColor:"vec3<f32>",uDisplayExposure:"f32",uFogParams:"vec3<f32>",uExposure:"f32",uHemisphereSky:"vec3<f32>",uHemisphereGround:"vec3<f32>",uHemisphereUp:"vec3<f32>",uLightData:"array<vec4<f32>, 128>",uShadowData:`array<vec4<f32>, ${me*6}>`,uSampler:"sampler",uEnvironmentTexture:"texture_cube<f32>",uBrdfLutTexture:"texture_2d<f32>",uBrdfLutSampler:"sampler",uShadowMap:"texture_depth_2d_array",uShadowSampler:"sampler_comparison",uOpaqueDepthTexture:"texture_depth_2d",uOpaqueColorTexture:"texture_2d<f32>",uMaterialStorage:"texture_2d<u32>"}},gpu:{header:`
const LIGHT_DIRECTIONAL: f32 = 0.0;
const LIGHT_POINT: f32 = 1.0;
const LIGHT_SPOT: f32 = 2.0;
`}};function se(e,t){let r=e._gpuData[t.uid];if(!r){let o=er(e._lightDataList.data,e._shadowDataList.data);t.ubo.ensureUniformGroup(o),o.buffer.autoGarbageCollect=!1;let s=new ae;s.addressMode="repeat";let n=new ae;n.compare="less";let u=new ae;u.addressMode="clamp-to-edge";let a=new ue({global:o,uSampler:s,uEnvironmentTexture:Ut.source,uBrdfLutTexture:Te.EMPTY.source,uBrdfLutSampler:u,uShadowMap:de.source,uShadowSampler:n,uOpaqueDepthTexture:kt,uOpaqueColorTexture:Te.EMPTY.source,uMaterialStorage:Nt.source});r=new Ur(o,a,{opaqueColor:{group:a,slot:"uOpaqueColorTexture"},opaqueDepth:{group:a,slot:"uOpaqueDepthTexture"},shadowMap:{group:a,slot:"uShadowMap"}}),e._gpuData[t.uid]=r}return r}function Eo(e,t,r){let o=`uMaterialTexture${t}, uMaterialSampler${t}`,[s,n]=r?[", layer: i32",", layer"]:["",""];return[`fn ${e}Direct(uv: vec2<f32>${s}) -> vec4<f32> {`,`  return textureSampleGrad(${o}, uv${n}, vec2<f32>(0.0), vec2<f32>(0.0));`,"}",`fn ${e}Grad(uv: vec2<f32>${s}, ddx: vec2<f32>, ddy: vec2<f32>) -> vec4<f32> {`,`  return textureSampleGrad(${o}, uv${n}, ddx, ddy);`,"}",`fn ${e}(uv: vec2<f32>${s}) -> vec4<f32> {`,`  return textureSample(${o}, uv${n});`,"}"]}function Be(e){return{collectData(t){t.bits.some(r=>r.name.startsWith("materialBindings:"))||t.bits.unshift(Vt(t.bits,e))},injectCode(t){let r=Rt(t.bits),o=t.inputs.textureUvSets,s=new Set(t.bits.flatMap(a=>Object.keys(a.interStage??{}))),n=[],u=[];for(let a=0;a<r.length;a++){let{name:i,type:l}=r[a];n.push(...Eo(`sample${Y(i)}`,a,l==="texture_2d_array<f32>"));let c=o?.[a]===1?"vUV1":"vUV";s.has(c)&&u.push(`let ${i}UV = input.${c};`)}return{textureGetters:n.join(`
`),fragmentMaterial:u.join(`
  `)}}}}var Vo=new St({}),Ao={direct:[Le,Be("direct")],merged:[Le,nt,Be("merged")]},Fo=`


{{header}}
{{textureGetters}}
{{vertexHeader}}

@vertex
fn mainVertex(
  {{vertexAttributesParam}}
  @builtin(instance_index) instanceIndex: u32,
  @builtin(vertex_index) vertexIndex: u32
) -> VertexOutput {
  var output: VertexOutput;

  var vMaterialIndex: u32 = 0u;
  var position = vec4<f32>(0.0, 0.0, 0.0, 1.0);
  var normal = vec3<f32>(0.0, 0.0, 1.0);
  var tangent = vec3<f32>(0.0);
  var uv = vec2<f32>(0.0);
  var modelMatrix = mat4x4<f32>(
    vec4<f32>(1.0, 0.0, 0.0, 0.0),
    vec4<f32>(0.0, 1.0, 0.0, 0.0),
    vec4<f32>(0.0, 0.0, 1.0, 0.0),
    vec4<f32>(0.0, 0.0, 0.0, 1.0)
  );

  {{vertexFetch}}

  {{vertexInput}}

  {{vertexStoreAccess}}

  {{vertexDeform}}

  {{vertexBeforeTransform}}

  var worldPosition = modelMatrix * position;
  let modelMatrix3 = mat3x3<f32>(modelMatrix[0].xyz, modelMatrix[1].xyz, modelMatrix[2].xyz);
  let normalScale = 1.0 / vec3<f32>(
    dot(modelMatrix3[0], modelMatrix3[0]),
    dot(modelMatrix3[1], modelMatrix3[1]),
    dot(modelMatrix3[2], modelMatrix3[2])
  );
  var worldNormal = modelMatrix3 * (normal * normalScale);
  var clipPosition = camera.uViewProjectionMatrix * worldPosition;

  {{vertexAfterTransform}}

  {{vertexEnd}}

  output.position = clipPosition;
  output.vPosition = worldPosition.xyz;
  output.vNormal = worldNormal;
  output.vUV = uv;
  output.vMaterialIndex = vMaterialIndex;

  return output;
}

@fragment
fn mainFragment({{fragmentInputParam}}) -> FragmentOutput {
  {{fragmentFetch}}
  {{fragmentDeclareOutputs}}
  var normal = normalize(input.vNormal);
  var albedo: vec3<f32> = vec3<f32>(1.0);
  var finalColor: vec3<f32>;
  var alpha: f32 = 1.0;

  let vMaterialIndex = input.vMaterialIndex;
  {{fragmentStoreAccess}}

  {{fragmentMaterial}}

  finalColor = albedo;

  {{fragmentLighting}}

  finalColor *= inputExposure(global.uExposure, global.uDisplayExposure);

  {{fragmentEnd}}

  outputs.color = vec4<f32>(finalColor * alpha, alpha);

  {{fragmentWriteOutputs}}
}
`,Uo={name:"layout",outputs:{color:"vec4<f32>"},interStage:{vNormal:"vec3<f32>",vUV:"vec2<f32>",vPosition:"vec3<f32>",vMaterialIndex:"u32"}},No={bindGroups:[{name:"global",ubo:!0},"camera","pipe","batch"],gpu:Fo},ko=[[W.VERTEX,"vertex"],[W.FRAGMENT,"fragment"]];function zo(e,t,r,o,s){let{maxSamplersPerShaderStage:n,maxSampledTexturesPerShaderStage:u,maxStorageBuffersPerShaderStage:a}=r;for(let[i,l]of ko){let c=0,d=0,p=0,m=0,f=0;for(let v=0;v<e.length;v++){let w=e[v];if(w)for(let _ of w)_.visibility&i&&(_.texture&&(c++,v===t&&p++),_.sampler&&(d++,v===t&&m++),_.buffer&&_.buffer.type!=="uniform"&&f++)}if(f>a)throw new Error(`[MaterialSystemGpu] ${o.constructor.name}'s shader binds ${f} storage buffers in the ${l} stage, but this device allows ${a} (maxStorageBuffersPerShaderStage). Remove a storage binding from its bits, or tag one that a single stage reads with that stage's \`visibility\`.`);let h=d>n;if(!h&&c<=u)continue;let B=`${d} samplers`,x=`${n} (maxSamplersPerShaderStage)`,b=`${c} sampled textures`,S=`${u} (maxSampledTexturesPerShaderStage)`,[g,y,C]=h?[B,x,`Sampled textures: ${c} of ${S}`]:[b,S,`Samplers: ${d} of ${x}`],G=Ot(s);throw new Error(`[MaterialSystemGpu] ${o.constructor.name}'s shader binds ${g} in the ${l} stage, but this device allows ${y}. ${C}. The engine's globals take ${d-m} samplers and ${c-p} sampled textures, and the material's ${G.length} texture slots take ${m} samplers and ${p} sampled textures: ${G.join(", ")}. Turn off a feature group or remove a texture slot.`)}}var Zr=class{static extension={type:[T.WebGPUSystem],name:"material3d"};_destroyed=!1;_renderer;_shaderCache=new Map;_materialStoreBuffer=null;constructor(e){this._renderer=e}get materialStoreBuffer(){return this._materialStoreBuffer??=new Kt({alignment:this._renderer.limits.minUniformBufferOffsetAlignment,rendererType:this._renderer.type})}compileViewShader(e,t){let r=oe({bits:[q,he,...e],template:t});return $e(r.bits,t),H.from({gpu:r})}compilePassShader(e,t,r,o,s={}){let{inputs:n,form:u="direct",bind:a=!0,plugins:i,instanceLayout:l}=s,c=this._buildPassDescriptor(e,t,r,n);if(i||(Oe(o),Oe(c.bitsGpu)),a){let p=this.materialStoreBuffer;p.register(e),p.update()}let d=this.compileShader(o,c,e,i,l,u);return a&&d.bindsMaterial&&(d.shader.groups[3]=u==="merged"?e._getMergedBindGroup():e._getBindGroup()),d}bindMaterial(e,t){e.groups[3]&&(t._refreshTextureBindings(),e.groups[3]=t._getBindGroup())}compileIsolatedShader(e,t,r){return H.from({gpu:oe({bits:e,template:t}),groups:r})}compileShader(e,t,r,o=[],s,n="direct"){let u=[...e],a="";for(let h=0;h<e.length;h++)vt(e[h]),a+=`${e[h].name}|`;(t.includeGlobal??!0)&&(u.push(q),a+=`${q.name}|`),(t.includeCamera??!0)&&(u.push(he),a+=`${he.name}|`);let i=t.bitsGpu,l=r._materialLayoutBit,c=At(i),d=c>=0,p=!1;for(let h=0;h<i.length;h++)h===c&&u.push(l),u.push(i[h]),p||=i[h].interStage?.vUV1!==void 0;a+=t.keyGpu,s&&xe(u)&&(a+=`|inst:${s.key}`);let m=d&&p?r._textureUvSets:void 0;m&&(a+=`|uvSets:${m.join("")}`),d&&(a+=`|${l.name}|${n}`);let f=this._shaderCache.get(a);if(!f){let h=oe({bits:u,template:t.template,extraPlugins:[...d?Ao[n]:[],...o],inputs:{instanceLayout:s,textureUvSets:m},outputLocations:t.outputLocations});if($e(h.bits,t.template),zo(h.gpuLayout,ce(t.template).findIndex(B=>B.name==="batch"),this._renderer.gpu.device.limits,r,h.bits),d){let B=Tt(h.bits);Lt(B,r),$t(B,r)}f={shader:H.from({gpu:{...h,name:a},overrides:t.overrides}),bindsMaterial:d},this._shaderCache.set(a,f)}return f}_buildPassDescriptor(e,t,r,o){let s=e._passes[t.bit]?.shaderDescriptor||t.descriptor?.shaderDescriptor;if(s?.template)return s;if(s&&!t.level)throw new Error(`[MaterialSystemGpu] The '${t.name}' pass draws ${e.constructor.name} with a shader that has no template. Give the pass a \`level\`, such as 'shape', to draw it with the material's own bits, or give the shader a template of its own.`);let n=e.fog?r._fogBit:null,u=r._toneMappingBit,a=!!o?.color&&e.vertexColors,i=ar(e,u,!!n||a),l=e.getPrimaryDescriptor(r),c=[q,Uo,i],d=c.length;o?.normal&&c.push(lr);let p=e._textureUvSets;o?.uv&&c.push(yr(o.uv)),o?.uv1&&p.includes(1)&&c.push(Sr(o.uv1)),e.doubleSided&&c.push(ur),e.flatShading&&c.push(cr);let m=e.textures.normal,f=!!o?.tangent,h=!!o?.uv||!!o?.uv1&&p[e._slotByName.normal]===1;m&&m!==Ft&&h&&c.push(f?xr:dr),a&&c.push(_r);let B=e.lit;o?.billboardBit&&c.push(o.billboardBit);let x=o?.shapeBits;if(x)for(let v=0;v<x.length;v++)c.push(x[v]);for(let v=0;v<l.bitsGpu.length;v++){let w=l.bitsGpu[v];c.push(f?Ht(w):w)}e.alphaMode==="opaque"&&c.push(nr),n&&c.push(n),i!==ir&&u&&c.push(e._skipsToneCurve?rr:u),B&&c.push(o?.receiveShadow!==!1&&r._hasShadows?Je[r.shadowFilter]:pr,qt(u!==null));let b=t.level,S=b!==void 0&&b!=="color",g=S?void 0:l.template,y=_t(c,t,!!g),C=l.overrides;if(S){let v=d;for(let w=d;w<c.length;w++)Tr(c[w],b)&&(c[v++]=c[w]);c.length=v}if(s)for(let v=0;v<s.bitsGpu.length;v++)c.push(s.bitsGpu[v]);let G=e._passes[t.bit]?.extraBits;if(G)for(let v=0;v<G.length;v++)c.push(G[v]);return Vo.update({bitsGpu:c,template:g??No,overrides:{...S&&C?Pr(C,c):C,...s?.overrides},outputLocations:y,includeGlobal:!1})}destroy(){if(!this._destroyed){this._destroyed=!0;for(let{shader:e}of this._shaderCache.values())e.destroy();this._shaderCache=null,this._materialStoreBuffer?.destroy(),this._materialStoreBuffer=null}}};var it=class extends sr{constructor(e){let t=jt();t.depthTest=!0,t.depthMask=!0,t.culling=!0,t.clockwiseFrontFace=!1,t.blend=!1,super({renderer:e.renderer,name:"shadow",description:"Renders shadow-casting scene geometry into each light shadow map.",bit:wt.SHADOW,shadowMapHandle:e.shadowMapHandle,level:"cutout",descriptor:{state:t,shaderDescriptor:{bitsGpu:[br]}}})}_applyZRangeFix=!0;prepare(e){this._bindShadowSource(e.view3d,this.renderTarget.depthStencilTexture),super.prepare(e)}render(e){let{view3d:t,lights:r}=e,o=this.pipe.renderer,s=o.pipeline,n=t._pipesByMode[this._drawOptions.mode],u=this._drawOptions,{group:a,slot:i}=this._shadowMapBinding,l=a.layout[i];a.setResourceUnwatched(de.source,l),s.setColorMask(0);for(let c of r){if(!Zt(c))continue;let d=Qt(c);for(let p=0;p<d;p++){let m=this._cascadeSlot(c,p);if(m.needsRender){o.renderTarget.bind({target:this.renderTarget,clear:!0,layer:c._shadowDataIndex+p}),o.ubo.updateUniformGroup(m.cameraData.uniformGroup),m.cameraData.uniformGroup.buffer.autoGarbageCollect=!1,u.passUid=m.uid,u.cameraData=m.cameraData,u.cullFrustum=m.cameraData.frustum;for(let f=0;f<n.length;f++)n[f].draw(u,e)}}this._completeShadowUpdate(c)}s.setColorMask(15),a.setResourceUnwatched(this.renderTarget.depthStencilTexture,l),e.activeTarget=null}};var jo=13421772,Qr=new dt,De=new Me,K={x:0,y:0},eo=class{static extension={type:[T.WebGPUPipes],name:"view3d"};renderer;_viewport=new Me;_managedViews;_destroyed=!1;_colorOutputDraw=null;constructor(e){this.renderer=e,this._managedViews=new $r(e)}createShadowPass(e){return new it({renderer:this.renderer,shadowMapHandle:e.shadowMapHandle})}setViewport(e){this.renderer.encoder.setViewport(e)}_depthClearShader=null;_depthClearState=null;clearDepth(e){this._depthClearShader||this._buildDepthClear();let{encoder:t,pipeline:r}=this.renderer;r.setColorMask(0),t.draw({geometry:Yt(),shader:this._depthClearShader,state:this._depthClearState}),r.setColorMask(15)}_buildDepthClear(){let e=new gt;e.depthTest=!1,e.depthMask=!0,e.culling=!1,e.blend=!1,this._depthClearState=e,this._depthClearShader=H.from({gpu:{vertex:{entryPoint:"mainVertex",source:`
            struct VertexOutput { @builtin(position) position: vec4<f32> };

            @vertex
            fn mainVertex(@location(0) aPosition: vec2<f32>) -> VertexOutput {
              var output: VertexOutput;
              output.position = vec4<f32>(aPosition, 1.0, 1.0);
              return output;
            }
          `},fragment:{entryPoint:"mainFragment",source:`
            @fragment
            fn mainFragment() -> @location(0) vec4<f32> {
              return vec4<f32>(0.0, 0.0, 0.0, 1.0);
            }
          `}}})}copyColor(e,t,r){let{target:o,viewport:s}=e;if(!o.colorTexture)return;this.renderer.renderTarget.finishRenderPass();let n=t.frame,u=t.source.resolution;K.x=Math.round(n.x*u),K.y=Math.round(n.y*u),this.renderer.renderTarget.copyToTexture(o,t,De.copyFrom(s),De,K),r.activeTarget=null}outputColor(e,t,r,o){e.target.colorTexture&&(this.renderer.renderTarget.finishRenderPass(),(this._colorOutputDraw??=new or(this.renderer)).draw(this,e,t,o),r.activeTarget=null)}generateMips(e,t){let r=t.view3d._graph.getTexture(e,t).source;this.renderer.renderTarget.finishRenderPass(),t.activeTarget=null,this.renderer.mipChain3d.generate(r)}resolveColor(){}copyDepth(e,t,r){let{target:o,viewport:s}=e;o.depthStencilTexture&&(this.renderer.renderTarget.finishRenderPass(),K.x=0,K.y=0,this.renderer.renderTarget.copyDepthTexture(o,t,De.copyFrom(s),De,K),r.activeTarget=null)}validateRenderable(){return!1}addRenderable(e,t){this.renderer.renderPipes.batch.break(t),t.add(e)}updateRenderable(){}execute(e){if(!e.isRenderable)return;let t=se(e,this.renderer),r=this.renderer.renderTarget.renderTarget;e._ensureInitialized(this.renderer,t,r.colorTexture.source.resolution),this._managedViews.track(e);let o=e.environment;o&&t.globalBindGroup.setResource(this.renderer.environment3d.getBrdfLut().source,"uBrdfLutTexture");let s=this.renderer.environment3d.getPrefilteredEnvironment(o);t.globalBindGroup.getResource("uEnvironmentTexture")!==s&&(t.globalBindGroup.setResource(s,"uEnvironmentTexture"),e._invalidateBundleCaches());let n={view3d:e,lights:e.lights,defaultTarget:r,defaultFrontFaceInverted:!1,activeTarget:null,needsDepthClear:!0,viewport:this._viewport,activeViewport:this._viewport,globalBindGroup:t.globalBindGroup,renderer:this.renderer};if(!Fr(e,n))return;let u=e._pipes;for(let i=0;i<u.length;i++)u[i].update?.(n);let a=this.renderer.material3d._materialStoreBuffer;a&&(a.update(),t.lastMaterialStoreBufferVersion!==a.bufferVersion&&(t.lastMaterialStoreBufferVersion=a.bufferVersion,e._invalidateDrawCaches()),t.globalBindGroup.setResource(a.texture.source,"uMaterialStorage")),this.prepareView(n),e._graph.run(n)}destroy(){this._destroyed||(this._destroyed=!0,this._managedViews.destroy(),this._colorOutputDraw?.destroy(),this._colorOutputDraw=null,this._depthClearShader?.destroy(),this._depthClearShader=null,this._depthClearState=null)}prepareView(e){let{view3d:t,lights:r}=e;tr(t,r,se(t,this.renderer)),this._updateGlobalUniforms(t)}_updateGlobalUniforms(e){let{fog:t}=e,r=se(e,this.renderer).globalUniformGroup,o=r.uniforms;if(o.uTime=performance.now()/1e3,o.uExposure=e.exposure,o.uDisplayExposure=Math.pow(e.exposure,1/2.2),t){Qr.setValue(t.color??jo),Wt(o.uFogColor,0,Qr,e.exposure);let s=o.uFogParams;s[0]=t.near||0,s[1]=t.far||99999999,s[2]=t.density||0}r.update(),this.renderer.ubo.updateUniformGroup(r)}};lt.add(kr,Jt,Hr,Yr,Zr,eo);export{kr as ComputeSystemGpu,He as CullResult,Se as CullResults,$ as EMPTY_BUFFER_RESOURCE,lo as GPU_VISIBILITY_MIN,Zr as MaterialSystemGpu,je as Mesh3DBatcherGpu,qe as MeshAdaptorGpu,Hr as MeshSystemGpu,Yr as MipChainSystemGpu,it as ShadowRenderPassGpu,eo as View3DPipeGpu,Kr as buildWgslBindingMap,qr as collectBindings,oe as compileWgslSource,ze as createMeshPipeBindGroupGpu,Be as createTexturesPluginGpu,Jr as emitBindingsWgsl,Z as generateWgslStructAccessor,se as getGlobalGpuData,q as globalBitGpu,Fe as instanceAccessPlugin,nt as materialTextureAccessPlugin,te as meshPipePluginsGpu,A as meshPipeVertexBitGpu,ee as meshShaderBitsGpu,Ue as morphTargetBitGpu,Ne as morphTargetNormalBitGpu,F as prefixSlotName,re as produceCpuCompaction,We as produceVisibilityCompaction,Je as shadowBitsGpu,ke as skinningBitGpu,Xe as wgslAttributesPlugin,Qe as wgslBindingsPlugin,et as wgslFragmentOutputsPlugin,tt as wgslHeadersPlugin,rt as wgslInterStagePlugin,ot as wgslOverridesPlugin,st as wgslStageSlotsPlugin};
