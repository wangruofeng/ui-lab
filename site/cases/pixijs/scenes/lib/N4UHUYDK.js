import{a as Xt,b as ur}from"./J4EORU47.js";import{$ as St,$a as Ft,Ab as or,Cb as nr,Db as ve,Eb as sr,Fa as Gt,Fb as ar,Ga as Bt,Gb as ir,Ha as Mt,I as st,Ja as re,Jb as lr,K as at,Ka as Dt,Kb as Te,L as V,La as Pt,N as it,Nb as cr,Ob as mr,P as lt,Q as ut,Qa as $t,Qb as ae,R as ct,Ra as It,S as mt,Sb as dr,T as dt,Tb as pr,Ua as Lt,Ub as fr,V as pt,Va as Ct,Vb as hr,W as ft,Wa as Ot,X as ht,Xa as oe,Y as gt,Ya as At,Z as xt,Za as Rt,_a as Et,aa as C,ab as Nt,ba as bt,bb as kt,c as Xe,cb as jt,db as Ut,ga as $,ia as vt,jb as Vt,kb as ne,la as Tt,lb as Wt,m as Qe,mb as zt,n as Ze,nb as Yt,o as xe,ob as Ht,p as et,pb as Kt,q as tt,qb as qt,r as rt,ra as _t,rb as Jt,sb as Qt,ta as yt,tb as se,ub as Zt,v as ot,vb as Se,w as nt,wb as er,xb as be,yb as tr,za as wt,zb as rr}from"./DK7R2BHZ.js";import{b as ge}from"./V5AUCAYP.js";import{x as Je}from"./6YQL43ZV.js";import{E as R,Q as ee,T as qe,U as te,a as F,b as He,d as Ke,n as M,q as he}from"./AZHMHI4A.js";function Cr(e,t){if(e.type==="mat2x2<f32>")return`mat2(uintBitsToFloat(${t}.xy), uintBitsToFloat(${t}.zw))`;let r=`${t}${e.swizzle}`;return e.scalar==="u32"?r:e.scalar==="i32"?`${e.type==="vec4<i32>"?"ivec4":"int"}(${r})`:`uintBitsToFloat(${r})`}function W(e){let t=[];t.push(`${e.struct} ${e.name}(uint index) {`),t.push(`  int base = ${e.base};`),t.push(`  ${e.struct} m;`);for(let[r,o]of tr(e.fields,e.read)){t.push(`  uvec4 t${r} = ${e.load(`base + ${r}`)};`);for(let n of o)t.push(`  m.${n.name} = ${Cr(n,`t${r}`)};`)}return t.push("  return m;"),t.push("}"),t.join(`
`)}function Or(e){let{layout:t,loaded:r,varyings:o}=e,n={},a=["Instance instance = getInstance(renderInstance.x);"],i=["Instance instance;"];for(let s of o){let l=t.struct[s],u=Zt(s),c=l==="vec4<f32>"?`floatBitsToUint(instance.${s})`:l==="vec4<i32>"?`uvec4(instance.${s})`:`instance.${s}`,m=l==="vec4<f32>"?`uintBitsToFloat(${u})`:l==="vec4<i32>"?`ivec4(${u})`:u;n[u]="vec4<u32>",a.push(`${u} = ${c};`),i.push(`instance.${s} = ${m};`)}return{name:`instanceAccess:${t.key}`,interStage:n,bindings:{pipe:{uInstanceStoreTexture:"texture_2d<u32>"}},gl:{vertex:{header:W({name:"getInstance",struct:"Instance",fields:t.struct,read:r,base:`int(index) * ${t.stride/4}`,load:s=>`texelFetch(uInstanceStoreTexture, ${$(s)}, 0)`}),storeAccess:a.join(`
  `)},fragment:o.length?{storeAccess:i.join(`
  `)}:void 0}}}var _e={collectData(e){if(!se(e.bits))return;let t=er(e.bits,"gl",e.inputs.instanceLayout,e.template);e.bits=[...e.bits,Or(t)]}};var Ar=6,Rr=["x","y","z","w"],ie=e=>({texel:e>>2,component:Rr[e&3]}),gr=ie(16),Er=ie(18),xr=ie(20),Fr=ie(17),ye={name:"meshPipeVertexGl",gl:{vertex:{header:`
      uniform int uInstanceBase;

      uvec4 fetchStoreTexel(int texel) {
        return texelFetch(uMeshStoreTexture, ${$("texel")}, 0);
      }
      `,input:`
      int instanceSlot = uInstanceBase + gl_InstanceID;
      uvec4 renderInstance = texelFetch(uRenderInstanceTexture, ${$("instanceSlot")}, 0);

      int storeTexel = int(renderInstance.x) * ${Ar};

      modelMatrix = uBatchWorldMatrix * mat4(
        uintBitsToFloat(fetchStoreTexel(storeTexel)),
        uintBitsToFloat(fetchStoreTexel(storeTexel + 1)),
        uintBitsToFloat(fetchStoreTexel(storeTexel + 2)),
        uintBitsToFloat(fetchStoreTexel(storeTexel + 3)));

      uvec4 indexLanes = fetchStoreTexel(storeTexel + ${gr.texel});
      float bonePitIndex = float(indexLanes.${gr.component});
      vec2 morphData = vec2(
        float(fetchStoreTexel(storeTexel + ${xr.texel}).${xr.component}),
        float(int(indexLanes.${Er.component})));
      `}}},z={name:"materialRowGl",gl:{vertex:{input:`vMaterialIndex = indexLanes.${Fr.component};`}}};function Sr(e){let t=e?" * 2":"";return{name:e?"morphTargetNormalGl":"morphTargetGl",bindings:{pipe:{uMorphTexture:"texture_2d<f32>",uGeometryTexture:"texture_2d<u32>"}},gl:{vertex:{header:`
        vec4 fetchMorphTexel(int texel) {
          return texelFetch(uMorphTexture, ${$("texel")}, 0);
        }

        float fetchMorphWeight(int index) {
          return fetchMorphTexel(index >> 2)[index & 3];
        }

        uvec4 fetchGeometryMorphFacts(int geometryIndex) {
          int texel = geometryIndex * 2 + 1;
          return texelFetch(uGeometryTexture, ${$("texel")}, 0);
        }
      `,deform:`
        if (morphData.x != 0.0) {
          uvec4 morphFacts = fetchGeometryMorphFacts(int(morphData.y));
          int morphTargetCount = int(morphFacts.y);
          int vidLocal = gl_VertexID - int(morphFacts.z);
          int morphDeltaTexel = int(morphFacts.x) / 4 + vidLocal * morphTargetCount${t};
          int morphWeightIndex = int(morphData.x);
          vec3 morphedPosition = position.xyz;${e?`
          vec3 morphedNormal = normal;`:""}
          for (int morphIndex = 0; morphIndex < morphTargetCount; morphIndex++) {
            float morphWeight = fetchMorphWeight(morphWeightIndex + morphIndex);
            if (morphWeight != 0.0) {
              morphedPosition += fetchMorphTexel(morphDeltaTexel + morphIndex${t}).xyz * morphWeight;${e?`
              morphedNormal += fetchMorphTexel(morphDeltaTexel + morphIndex * 2 + 1).xyz * morphWeight;`:""}
            }
          }
          position = vec4(morphedPosition, position.w);${e?`
          normal = normalize(morphedNormal);`:""}
        }
      `}}}}var we=Sr(!1),Ge=Sr(!0);var Be={name:"skinningGl",attributes:{aJoints:"uint8x4",aWeights:"float32x4"},bindings:{pipe:{uBonePitTexture:"texture_2d<f32>"}},gl:{vertex:{header:`
        void getBoneRows(uint jointIndex, uint bonePitIndex, out vec4 r0, out vec4 r1, out vec4 r2) {
          int baseTexel = int(bonePitIndex + jointIndex) * 3;

          r0 = texelFetch(uBonePitTexture, ${$("baseTexel")}, 0);
          r1 = texelFetch(uBonePitTexture, ${$("baseTexel + 1")}, 0);
          r2 = texelFetch(uBonePitTexture, ${$("baseTexel + 2")}, 0);
        }
      `,deform:`
        vec4 skinRow0, skinRow1, skinRow2;
        vec4 b0, b1, b2;

        getBoneRows(uint(aJoints.x), uint(bonePitIndex), b0, b1, b2);
        skinRow0 = b0 * aWeights.x;
        skinRow1 = b1 * aWeights.x;
        skinRow2 = b2 * aWeights.x;

        getBoneRows(uint(aJoints.y), uint(bonePitIndex), b0, b1, b2);
        skinRow0 += b0 * aWeights.y;
        skinRow1 += b1 * aWeights.y;
        skinRow2 += b2 * aWeights.y;

        getBoneRows(uint(aJoints.z), uint(bonePitIndex), b0, b1, b2);
        skinRow0 += b0 * aWeights.z;
        skinRow1 += b1 * aWeights.z;
        skinRow2 += b2 * aWeights.z;

        getBoneRows(uint(aJoints.w), uint(bonePitIndex), b0, b1, b2);
        skinRow0 += b0 * aWeights.w;
        skinRow1 += b1 * aWeights.w;
        skinRow2 += b2 * aWeights.w;

        position = vec4(dot(skinRow0, position), dot(skinRow1, position), dot(skinRow2, position), position.w);
        normal = vec3(dot(skinRow0.xyz, normal), dot(skinRow1.xyz, normal), dot(skinRow2.xyz, normal));
        tangent = vec3(dot(skinRow0.xyz, tangent), dot(skinRow1.xyz, tangent), dot(skinRow2.xyz, tangent));
      `}}};var Y=[],Nr={name:"meshPipeGl",bindings:{pipe:{uMeshStoreTexture:"texture_2d<u32>",uRenderInstanceTexture:"texture_2d<u32>",uBonePitTexture:"texture_2d<f32>",uMorphTexture:"texture_2d<f32>",uGeometryTexture:"texture_2d<u32>",batchTransform:{uBatchWorldMatrix:"mat4x4<f32>"}}}};function H(e){let t=e.geometry;return Y.length=0,Y.push(Nr,ye,Ut(t.attributes.aPosition.format)),e._morph&&Y.push(t.hasMorphNormals?Ge:we),e.skeleton&&Y.push(Be),Y}var K=[_e];function Me(e){return new ee({uMeshStoreTexture:C.source,uRenderInstanceTexture:C.source,uBonePitTexture:R.EMPTY.source,uMorphTexture:R.EMPTY.source,uGeometryTexture:C.source,batchTransform:e.batchTransform,uInstanceStoreTexture:C.source})}var br={atlas:null,indexCount:void 0,firstIndex:void 0},kr=new Float32Array(24),De=class{batchTransform=new qe({uBatchWorldMatrix:{value:new Xe,type:"mat4x4<f32>"}},{isStatic:!0,ubo:!1});_materialSystem;constructor(e){this._materialSystem=e}build(e){let{renderables:t,list:r,globalBindGroup:o,passBit:n,batch:a,view3d:i}=e,{commandList:s,drawData:l}=r,u=t.count;if(u===0)return 0;s.clear(),this._ensureCapacity(r,u);let c=t.indices,m=t.items,h=r.glData.indexStaging,d=m[c[0]],f=d._passCache[n],p=d.geometry._geometryAtlasAllocation||br,g=f.batchKey,x=p.atlas?p.atlas.geometry:d.geometry,b=f.shader,v=Te(g,f.state),D=f.topology,_=d.material,w=f.bindsMaterial,y=0,P=0,S=0,T=_,A=!1;w&&s.captureMaterialTextures(_),h[0]=d._storeIndex;for(let G=1;G<u;G++){d=m[c[G]],f=d._passCache[n],h[G]=d._storeIndex;let I=f.batchKey,B=d.material,Q=I!==g;if(!Q&&(!w||B===_))continue;let fe=!Q&&_._textureSetId===B._textureSetId;if(fe){if(A){_=B;continue}if(s.count-S+2>16){s.count=S,y=P,A=!0;let Z=m[c[P]];b=Z._passCache[n].mergedShader??=this._materialSystem.compilePassShader(Z.material,i.passByBit[n],i,H(Z),{inputs:ae(Z),form:"merged",bind:!1,plugins:K,instanceLayout:a.instanceStoreBuffer?.layout,materialRowBitGl:z}).shader,_=B;continue}}let L=s.next();L.geometry=x,L.shader=b,L.globalBindGroup=o,L.batchBindGroup=w?A?T._getMergedBindGroup():_._getBindGroup():void 0,L.state=v,L.topology=D,L.batchKey=g,L.textureSetId=w?T._textureSetId:0,L.merged=w&&A,s.captureGeometry(x);let j=(s.count-1)*5,U=l.ensureCapacity(s.count);U[j]=p.indexCount??(x.indexCount||x.indexBuffer.data.length),U[j+1]=G-y,U[j+2]=p.firstIndex||0,U[j+3]=0,U[j+4]=y,y=G;let Lr=B!==_;_=B,fe||(Q&&(p=d.geometry._geometryAtlasAllocation||br,g=I,x=p.atlas?p.atlas.geometry:d.geometry,v=Te(I,f.state),D=f.topology,w=f.bindsMaterial),b=f.shader,P=G,S=s.count,T=B,A=!1),w&&(Lr||Q)&&(fe?s.refreshMaterialBindings(B):s.captureMaterialTextures(B))}{let G=s.next();G.geometry=x,G.shader=b,G.globalBindGroup=o,G.batchBindGroup=w?A?T._getMergedBindGroup():_._getBindGroup():void 0,G.state=v,G.topology=D,G.batchKey=g,G.textureSetId=w?T._textureSetId:0,G.merged=w&&A,s.captureGeometry(x);let I=(s.count-1)*5,B=l.ensureCapacity(s.count);B[I]=p.indexCount??(x.indexCount||x.indexBuffer.data.length),B[I+1]=u-y,B[I+2]=p.firstIndex||0,B[I+3]=0,B[I+4]=y}return s.endBuild(),r.glData.lastVisibilityDirtyId=-1,u}draw(e,t,r,o,n,a){let i=t.glData.indexTexture;if(!i)return;let s=o!==null&&r.cull!=="off";(s||t.glData.lastVisibilityDirtyId!==r._visibilityDirtyId)&&this._compact(t,r,s?o:null,i),this.batchTransform.uniforms.uBatchWorldMatrix=r.renderData.worldTransform,this.batchTransform.update();let l=e.gl,u=e.shader,c=e.geometry,m=e.state,h=t.commandList,d=h.count,f=t.drawData.drawCalls;for(let p=0;p<d;p++){let g=p*5;if(f[g+1]===0||f[g]===0)continue;let x=h.commands[p];x.shader.groups[0]=x.globalBindGroup,x.shader.groups[1]=n.bindGroup,x.shader.groups[2]=a,x.batchBindGroup&&(x.shader.groups[3]=x.batchBindGroup),u.bind(x.shader),c.bind(x.geometry,u._activeProgram),x.state&&m.set(x.state);let b=u._getProgramData(u._activeProgram).uniformData.uInstanceBase?.location;b!==void 0&&l.uniform1i(b,f[g+4]),c.draw(x.topology,f[g],f[g+2],f[g+1])}}_compact(e,t,r,o){let n=e.glData,a=e.commandList.count,i=e.drawData.drawCalls,s=e.view.count,l=t.storeBuffer.visible;r!==null&&t._ensureSpheres();let u=t.storeBuffer.boundingSpheres,c=n.indexStaging,m=o.data,h=r!==null?lr(r.planesData,t.storeBuffer.data):null,d=h??kr,f=s,p=0;for(let g=0;g<a;g++){let x=i[g*5+4],b=g+1<a?i[(g+1)*5+4]:s,v=x;for(let D=x;D<b;D++){let _=c[D];if(l[_]!==0){if(h!==null){let w=_*4,y=u[w+3];if(y>=0){let P=u[w],S=u[w+1],T=u[w+2];if(d[0]*P+d[1]*S+d[2]*T+d[3]<-y||d[4]*P+d[5]*S+d[6]*T+d[7]<-y||d[8]*P+d[9]*S+d[10]*T+d[11]<-y||d[12]*P+d[13]*S+d[14]*T+d[15]<-y||d[16]*P+d[17]*S+d[18]*T+d[19]<-y||d[20]*P+d[21]*S+d[22]*T+d[23]<-y)continue}}m[v]!==_&&(m[v]=_,v<f&&(f=v),p=v+1),v++}}i[g*5+1]=v-x}o.upload(f,p),e.glData.lastVisibilityDirtyId=t._visibilityDirtyId}_ensureCapacity(e,t){let r=e.glData,o=r.indexTexture??=new ur(Math.max(256,t));o.ensureCapacity(t),(!r.indexStaging||r.indexStaging.length<o.data.length)&&(r.indexStaging=new Uint32Array(o.data.length))}};var jr=16777216,Ur={"point-list":0,"line-list":1,"line-strip":2,"triangle-list":3,"triangle-strip":4},vr=new Map,Vr=0;function Wr(e){let t=vr.get(e);return t===void 0&&(t=Vr++,vr.set(e,t)),t}function Pe(e,t,r){let o=((t.data*32+t._blendModeId)*8+Ur[r])*256+Wr(t.polygonOffset);return e*16777216+o}var $e=class{bindGroup;_meshPipe;_view3d;_renderer;_lastAtlasBufferVersion=-1;_lastMorphStoreBufferVersion=-1;constructor(e,t){this._meshPipe=e,this._view3d=e.view3d,this._renderer=t,this.bindGroup=Me(t.mesh3d.batcher)}computeBatchKey(e,t){let r=e._passCache[t];return Pe(r.shader.uid,r.state,r.topology)}compilePassShader(e,t,r){return this._renderer.material3d.compilePassShader(e.material,r,this._view3d,H(e),{inputs:ae(e),bind:!1,plugins:K,instanceLayout:t.instanceStoreBuffer?.layout,materialRowBitGl:z})}update(){let{atlasPool:e,geometryDataStoreBuffer:t,morphStoreBuffer:r}=this._renderer.mesh3d;e.update(),t.update(),(this._lastAtlasBufferVersion!==e.bufferVersion||this._lastMorphStoreBufferVersion!==r.bufferVersion)&&(this._lastAtlasBufferVersion=e.bufferVersion,this._lastMorphStoreBufferVersion=r.bufferVersion,this._meshPipe.invalidateDrawCaches());let o=this.bindGroup;o.setResource(this._meshPipe.bonePit.texture.source,"uBonePitTexture"),o.setResource(r.texture.source,"uMorphTexture"),o.setResource(t.texture.source,"uGeometryTexture")}draw(e,t){let r=this._view3d,o=this._renderer,n=this._renderer.mesh3d.batcher,{passBit:a,cameraData:i,cullFrustum:s}=e,l=e.sort==="distance",u=this.bindGroup;for(let c of this._meshPipe.batches){if(!c.renderData._worldVisible)continue;let m=c.drawLists[a];if(!m)continue;let h=m.view;if(h.count===0)continue;let d;l?(c.isUserBatch?mr(h,i.position,c.storeBuffer.data,c.renderData.worldTransform):cr(h,c.storeBuffer.data,i.position),d=m.isDrawStale()||m.isOrderStale()):d=m.nextBuild(r._updateTick,!e.cacheable),d&&(m.claimDrawBuilt(),n.build({renderables:h,list:m,globalBindGroup:t.globalBindGroup,passBit:a,batch:c,view3d:r})),zr(u,c,m),n.draw(o,m,c,s,i,u)}}destroy(){this.bindGroup.destroy()}};function zr(e,t,r){e.setResource(t.storeBuffer.texture.source,"uMeshStoreTexture"),r.glData.indexTexture&&e.setResource(r.glData.indexTexture.texture.source,"uRenderInstanceTexture"),e.setResource(t.instanceStoreBuffer?.texture.source??C.source,"uInstanceStoreTexture")}var Tr=class{static extension={type:[F.WebGLSystem],name:"mesh3d"};_morphStoreBuffer=null;_geometryDataStoreBuffer=null;_atlasPool=null;_batcher=null;_renderer;constructor(e){this._renderer=e}createMeshAdaptor(e){return new $e(e,this._renderer)}get morphStoreBuffer(){return this._morphStoreBuffer??=new pr}get geometryDataStoreBuffer(){return this._geometryDataStoreBuffer??=new dr}get atlasPool(){return this._atlasPool??=ir.from({rebaseIndices:!0})}get batcher(){return this._batcher??=new De(this._renderer.material3d)}destroy(){this._morphStoreBuffer?.destroy(),this._morphStoreBuffer=null,this._geometryDataStoreBuffer?.destroy(),this._geometryDataStoreBuffer=null,this._atlasPool=null,this._batcher=null}};function le(e){return Number.isInteger(e)?`${e}.0`:`${e}`}function Yr(e){let t=e.some(([n,a])=>n!==0||a!==0),r=([n,a])=>n===0&&a===0?"uv":`uv + vec2(${le(n)}, ${le(a)}) * texelSize`,o=["      float currentDepth = depth - params.x / lightSpacePos.w;"];if(t&&o.push("      float texelSize = 1.0 / params.z;"),o.push("      float fl = float(layer);",""),e.length===1)o.push(`      return texture(uShadowMap, vec4(${r(e[0])}, fl, currentDepth));`);else{let n=e.map(a=>`        texture(uShadowMap, vec4(${r(a)}, fl, currentDepth))`).join(` +
`);o.push(`      float shadow =
${n};`,"",`      return shadow / ${le(e.length)};`)}return o.join(`
`)}function Hr(e){return e===0?"      return shadow;":`      if (cascadeIndex == last) {
        return shadow;
      }

      vec3 hot = vec3(float(cascadeIndex == 0), float(cascadeIndex == 1), float(cascadeIndex == 2));
      float splitFar = dot(splits, hot);
      float splitNear = dot(splits, vec3(hot.y, hot.z, 0.0));

      float band = max((splitFar - splitNear) * ${le(e)}, 1e-4);
      float blend = clamp((viewDepth - splitFar + band) / band, 0.0, 1.0);

      if (blend <= 0.0) {
        return shadow;
      }

      ShadowData nd = getShadowData(idx + 1);
      float next = sampleShadowLayer(idx + 1, nd.lightSpaceMatrix, worldPos, normal, nd.shadowParams.xyz, NdotL);

      return mix(shadow, next, blend);`}function Ie(e){return{name:`shadowGl:${e}`,structs:{ShadowData:ne},bindings:{global:{uShadowMap:"texture_depth_2d_array",uShadowData:`array<vec4<f32>, ${re*6}>`}},gl:{header:`

    ShadowData getShadowData(int index) {
      int offset = index * 6;
      ShadowData sd;
      sd.lightSpaceMatrix = mat4(
        uShadowData[offset + 0],
        uShadowData[offset + 1],
        uShadowData[offset + 2],
        uShadowData[offset + 3]
      );
      sd.shadowParams = uShadowData[offset + 4];
      sd.cascadeSplits = uShadowData[offset + 5];
      return sd;
    }

    float sampleShadowLayer(int layer, mat4 lightSpaceMatrix, vec3 worldPos, vec3 normal, vec3 params, float NdotL) {
      vec3 biasedPos = worldPos + normal * (params.y * (1.0 - NdotL));
      vec4 lightSpacePos = lightSpaceMatrix * vec4(biasedPos, 1.0);
      vec3 projPos = lightSpacePos.xyz / lightSpacePos.w;

      vec2 uv = projPos.xy * 0.5 + 0.5;
      float depth = projPos.z * 0.5 + 0.5;

      vec3 uvd = vec3(uv, depth);
      if (any(notEqual(clamp(uvd, 0.0, 1.0), uvd))) {
        return 1.0;
      }

${Yr(zt[e])}
    }

    float calculateShadow(
      Light light,
      vec3 worldPos,
      vec3 normal,
      float NdotL
    ) {
      int baseIndex = int(light.shadowDataIndex);

      if (baseIndex == -1) {
        return 1.0;
      }

      ShadowData base = getShadowData(baseIndex);
      int last = int(base.shadowParams.w) - 1;

      if (last < 1) {
        return sampleShadowLayer(baseIndex, base.lightSpaceMatrix, worldPos, normal, base.shadowParams.xyz, NdotL);
      }

      float viewDepth = -(uViewMatrix * vec4(worldPos, 1.0)).z;
      vec3 splits = base.cascadeSplits.xyz;

      vec3 crossed = step(splits, vec3(viewDepth));
      int cascadeIndex = int(min(dot(crossed, vec3(1.0)), float(last)));

      int idx = baseIndex + cascadeIndex;
      ShadowData sd = getShadowData(idx);
      float shadow = sampleShadowLayer(idx, sd.lightSpaceMatrix, worldPos, normal, sd.shadowParams.xyz, NdotL);

${Hr(Bt[e])}
    }
  `}}}var Le={hard:Ie("hard"),pcf:Ie("pcf"),"pcf-high":Ie("pcf-high")};var Kr={float32:"float",float32x2:"vec2",float32x3:"vec3",float32x4:"vec4",sint32:"int",sint32x2:"ivec2",sint32x3:"ivec3",sint32x4:"ivec4",uint32:"uint",uint32x2:"uvec2",uint32x3:"uvec3",uint32x4:"uvec4",float16x2:"vec2",float16x4:"vec4",unorm8x2:"vec2",unorm8x4:"vec4",snorm8x2:"vec2",snorm8x4:"vec4",uint8x2:"uvec2",uint8x4:"uvec4",sint8x2:"ivec2",sint8x4:"ivec4",unorm16x2:"vec2",unorm16x4:"vec4",snorm16x2:"vec2",snorm16x4:"vec4",uint16x2:"uvec2",uint16x4:"uvec4",sint16x2:"ivec2",sint16x4:"ivec4"};function qr(e){let t=Kr[e];return t||(M(`[compileAttributesGlsl] Unknown vertex format: "${e}"`),"vec4")}function Jr(e,t,r){M(`[compileAttributesGlsl] Attribute "${e}" redefined with different format: "${r}" \u2192 "${t}". Keeping original.`)}function Xr(e,t={}){let{useLocations:r=!0}=t,o=new Map;for(let i of e)if(i.attributes)for(let[s,l]of Object.entries(i.attributes))o.has(s)?o.get(s)!==l&&Jr(s,l,o.get(s)):o.set(s,l);let n=[],a=0;for(let[i,s]of o){let l=qr(s);r?n.push(`layout(location = ${a++}) in ${l} ${i};`):n.push(`in ${l} ${i};`)}return n.join(`
`)}var Ce={collectData(e){if(e.stage==="vertex"){let t=e.data.glsl??={};t.attributes??=Xr(e.bits,{useLocations:e.glslOptions?.useLocations})}},injectCode(e){return e.stage==="vertex"?{header:e.data.glsl.attributes}:{}}};var O={f32:"float",i32:"int",u32:"uint","vec2<f32>":"vec2","vec3<f32>":"vec3","vec4<f32>":"vec4","vec2<i32>":"ivec2","vec3<i32>":"ivec3","vec4<i32>":"ivec4","vec2<u32>":"uvec2","vec3<u32>":"uvec3","vec4<u32>":"uvec4"},q={...O,bool:"bool","mat2x2<f32>":"mat2","mat3x3<f32>":"mat3","mat4x4<f32>":"mat4","mat2x3<f32>":"mat2x3","mat2x4<f32>":"mat2x4","mat3x2<f32>":"mat3x2","mat3x4<f32>":"mat3x4","mat4x2<f32>":"mat4x2","mat4x3<f32>":"mat4x3","texture_2d<f32>":"sampler2D","texture_2d<u32>":"usampler2D","texture_2d<i32>":"isampler2D","texture_2d_array<f32>":"sampler2DArray","texture_3d<f32>":"sampler3D","texture_cube<f32>":"samplerCube",texture_depth_2d:"sampler2DShadow",texture_depth_2d_array:"sampler2DArrayShadow",texture_depth_cube:"samplerCubeShadow",texture_depth_cube_array:"samplerCubeArrayShadow",sampler:"",sampler_comparison:""};function _r(e){let t=e.match(/^array<(.+),\s*(\d+)>$/);return t?{baseType:t[1],size:t[2]}:null}function yr(e){let t=_r(e);if(t){let o=q[t.baseType]??t.baseType;return o?{glslType:o,arraySize:t.size}:null}let r=q[e];return r!==void 0?r||null:e}var Qr=new Set(["sampler2D","usampler2D","isampler2D","sampler2DArray","sampler3D","samplerCube","sampler2DShadow","sampler2DArrayShadow","samplerCubeShadow","samplerCubeArrayShadow"]);function ce(e){return`u${V(e)}`}function N(e,t){return`${e}_${t}`}function Zr(e){let t=_r(e),r=t?t.baseType:e;return/^mat[234]x2</.test(r)?!t&&r==="mat2x2<f32>":!t||r.startsWith("vec4")||r.startsWith("mat")}function eo(e){let t=q[e];return t!==void 0&&t||e}function Oe(e,t,r){M(`[collectBindingsGlsl] Binding "${e}" redefined with different type: "${r}" \u2192 "${t}". Keeping original.`)}function to(e,t){let r=Qe(t),o=Object.create(null);for(let{name:a}of r)o[a]={uniformGroups:Object.create(null),resources:Object.create(null),uniformBuffers:Object.create(null)};let n=Object.create(null);for(let a of e)if(a.structs)for(let[i,s]of Object.entries(a.structs))i in n||(n[i]=s);for(let a of e)if(a.bindings)for(let[i,s]of Object.entries(a.bindings)){if(!s)continue;let l=V(i),u=i in o;for(let{name:c,spec:m,uniformGroup:h}of at(s,i)){let d=st(m);if(it(d))continue;if(lt(d)){if(!u)continue;let b=ut(d);if(!b){M(`[collectBindingsGlsl] Bit "${a.name}" binding "${c}" has invalid uniform buffer type: "${d}". Expected format: uniform<StructName>`);continue}let v=o[i].uniformBuffers;c in v?v[c]!==b&&Oe(c,b,v[c]):(v[c]=b,n[b]??={});continue}let f=yr(d);if(!f)continue;let p=typeof f=="object",g=p?f.glslType:f,x=p?f.arraySize:void 0;if(Qr.has(g)){if(u){let b=o[i].resources;c in b?b[c]!==g&&Oe(c,g,b[c]):b[c]=g}}else{let b=u?h:i;if(u){let D=o[i].uniformGroups[b]??=Object.create(null);c in D||(D[c]={glslType:g,arraySize:x})}if(b!==i)continue;l in n||(n[l]={});let v=n[l];v[c]&&v[c]!==d?Oe(c,d,v[c]):v[c]=d}}}return{groups:r,bindGroups:o,structs:n}}function ro(e,t,r){if(!Zr(r))throw new Error(`[emitBindingsGlsl] Field "${t}" of uniform block "${e}" is "${r}", which std140 lays out differently from WGSL. A buffer-backed block takes scalars, vectors, mat2x2<f32>, matrices of vec3 or vec4 columns, and arrays of 16-byte elements.`);if(r==="mat2x2<f32>")return[`  vec2 ${N(t,0)};`,`  vec2 ${N(t,1)};`];let o=yr(r);return[`  ${ue(t,typeof o=="object"?o:{glslType:o})};`]}function ue(e,t){return t.arraySize?`${t.glslType} ${e}[${t.arraySize}]`:`${t.glslType} ${e}`}function oo(e,t){let{groups:r,bindGroups:o}=e;for(let a in o){let{uniformBuffers:i}=o[a];for(let s in i){let l=i[s];if(Object.keys(t[l]??{}).length===0)throw new Error(`[emitBindingsGlsl] Binding "${s}" is "uniform<${l}>", but no bit declares fields for a "${l}" struct.`)}}let n=[];for(let a in t){let i=a.charAt(0).toLowerCase()+a.slice(1);if(o[i]?.uniformGroups[i])continue;let s=t[a];n.push(`struct ${a} {`);for(let[l,u]of Object.entries(s))n.push(`  ${eo(u)} ${l};`);n.push("};")}for(let{name:a,ubo:i}of r){let s=o[a],l=s.uniformGroups[a];if(l&&i){n.push(`layout(std140) uniform ${a} {`);for(let u in l)n.push(`  ${ue(u,l[u])};`);n.push("};")}else if(l)for(let u in l)n.push(`uniform ${ue(u,l[u])};`);for(let u in s.resources)n.push(`uniform ${s.resources[u]} ${u};`);for(let u in s.uniformBuffers){let c=t[s.uniformBuffers[u]];n.push(`layout(std140) uniform ${u} {`);for(let m in c)n.push(...ro(u,m,c[m]));n.push(`} ${ce(u)};`)}for(let u in s.uniformGroups){if(u===a)continue;let c=s.uniformGroups[u];for(let m in c)n.push(`uniform ${ue(m,c[m])};`)}}return n.join(`
`)}var Ae={collectData(e){let t=e.data.glsl??={};t.bindingGroups===void 0&&(t.bindingGroups=to(e.bits,e.template),e.data.structs=t.bindingGroups.structs)},injectCode(e){let t=e.data.glsl;return t.bindings??=oo(t.bindingGroups,e.data.structs),{header:t.bindings}}};var no="{{writeOutputs}}";function wr(e){return`frag${e[0].toUpperCase()}${e.slice(1)}`}function so(e,t){let r=["struct Outputs {"];for(let o in e)r.push(`  ${O[e[o]]} ${o};`);r.push("};","");for(let o=0;o<t.length;o++)e[t[o]]&&r.push(`layout(location = ${o}) out ${O[e[t[o]]]} ${wr(t[o])};`);return r.join(`
`)}var Re={collectData(e){e.templateString.includes(no)&&(e.data.outputs=tt(e.bits))},injectCode(e){let t=e.data.outputs;if(!t)return{};let r=e.outputLocations,o=[],n=[];for(let a in t)o.push(`${O[t[a]]}(0)`);for(let a=0;a<r.length;a++)t[r[a]]&&n.push(`${wr(r[a])} = outputs.${r[a]};`);return{header:so(t,r),declareOutputs:`Outputs outputs = Outputs(${o.join(", ")});`,writeOutputs:n.join(`
`)}}};var Ee={collectData(e){e.data.groupMap||(e.data.groupMap=Xt(e.bits,e.template))}};var Fe={collectData(e){e.data.headers||(e.data.headers=e.bits.map(t=>t.gl?.header).filter(t=>!!(t&&/\S/.test(t))))},injectCode(e){return{header:e.data.headers.join(`
`)}}};var ao=new Set(["position","frontFacing","sampleIndex","sampleMask"]);function Gr(e){return e==="i32"||e==="u32"||e.includes("<i32>")||e.includes("<u32>")}function Br(e){let t=O[e];return t||(M(`[compileInterStageGlsl] Unknown inter-stage type: "${e}"`),"vec4")}function io(e,t,r){M(`[compileInterStageGlsl] Inter-stage variable "${e}" redefined with different type: "${r}" \u2192 "${t}". Keeping original.`)}function lo(e,t={}){let{useLocations:r=!0}=t,o=new Map;for(let s of e)if(s.interStage)for(let[l,u]of Object.entries(s.interStage))ao.has(l)||(o.has(l)?o.get(l)!==u&&io(l,u,o.get(l)):o.set(l,u));let n=[],a=0;for(let[s,l]of o){let u=Br(l),c=Gr(l)?"flat ":"";r?n.push(`layout(location = ${a++}) ${c}out ${u} ${s};`):n.push(`${c}out ${u} ${s};`)}let i=[];a=0;for(let[s,l]of o){let u=Br(l),c=Gr(l)?"flat ":"";r?i.push(`layout(location = ${a++}) ${c}in ${u} ${s};`):i.push(`${c}in ${u} ${s};`)}return{vertex:n.join(`
`),fragment:i.join(`
`)}}var Ne={collectData(e){let t=e.data.glsl??={};t.interStage??=lo(e.bits,{useLocations:e.glslOptions?.useLocations})},injectCode(e){let t=e.data.glsl.interStage;return{header:e.stage==="vertex"?t.vertex:t.fragment}}};var ke={collectData(e){e.data.overrides=rr(e.bits)},injectCode(e){let t=e.glslOptions?.overrides??{};return{header:nr(e.data.overrides,t)}}};var me="#version 300 es",uo=`precision highp float;
precision highp int;
precision highp sampler2D;
precision highp usampler2D;
precision highp isampler2D;
precision highp sampler3D;
precision highp samplerCube;
precision highp sampler2DArray;
precision highp sampler2DShadow;
precision highp samplerCubeShadow;
precision highp sampler2DArrayShadow;`,je={preCompile(e){let{templateString:t}=e;if(!t.includes(me)){M(`[compileShader] ${e.stage==="vertex"?"Vertex":"Fragment"} template has no '${me}' line - highp precision will not be declared.`);return}e.templateString=t.replace(me,`${me}
${uo}`)}};var co=/\{\{(.*?)\}\}/g;function mo(e){let t=new Set;for(let r of Object.values(e))for(let o of r)if(o)for(let n of o.matchAll(co))t.add(n[1]);return t}function po(e,t,r){let o=Qt(e),n=mo(t);for(let[a,i]of Object.entries(t))i.some(s=>s&&/\S/.test(s))&&!o.has(a)&&!n.has(a)&&M(`[compileShader] ${r==="vertex"?"Vertex":"Fragment"} generated code for slot {{${a}}} but template doesn't have it.`)}var Ue={injectCode(e){if(!e.stage)return{};let t=Jt(e.bits,"gl",e.stage),r={};for(let[n,a]of Object.entries(t))r[n]=a.join(`
`);let o={};for(let[n,a]of Object.entries(r))o[n]=[a];return po(e.templateString,o,e.stage),r}};function Mr(e,t,r){t&&/\S/.test(t)&&!e.includes("{{header}}")&&M(`[compileShader] ${r==="vertex"?"Vertex":"Fragment"} template missing {{header}} slot - bindings, attributes, and inter-stage variables will not be injected.`)}function J(e){let{bits:t,template:r,extraPlugins:o=[],inputs:n={},outputLocations:a=et,...i}=e,s=ft(t),l=[je,Ee,ke,Ae,Ne,Re,Ce,Fe,Ue],u=[...o,...l],c={bits:s,template:r,templateString:r.gl.vertex,data:{},stage:"vertex",glslOptions:i,inputs:n,outputLocations:a},m=ve(c,u);Mr(r.gl.vertex,c.data.headers.join(""),"vertex");let h={bits:s,template:r,templateString:r.gl.fragment,data:c.data,stage:"fragment",glslOptions:i,inputs:n,outputLocations:a},d=ve(h,u);return Mr(r.gl.fragment,h.data.headers.join(""),"fragment"),{vertex:m,fragment:d,structs:h.data.structs??{},groupMap:h.data.groupMap,bits:h.bits}}function fo(e){return W({name:"getMaterial",struct:"Material",fields:e,base:"int(index)",load:t=>`texelFetch(uMaterialStorage, ${$(t)}, 0)`})}var Ve={injectCode(e){let t=e.data.structs?.Material;return t?{textureGetters:fo(t),storeAccess:"Material material = getMaterial(vMaterialIndex);"}:{}}};var We=ce("material");function ho(e){let t=["Material getMaterial() {","  Material m;"];for(let r in e){let o=e[r]==="mat2x2<f32>"?`mat2(${We}.${N(r,0)}, ${We}.${N(r,1)})`:`${We}.${r}`;t.push(`  m.${r} = ${o};`)}return t.push("  return m;","}"),t.join(`
`)}var ze={injectCode(e){let t=e.data.structs?.Material;return t?{textureGetters:ho(t),storeAccess:"Material material = getMaterial();"}:{}}};var E={name:"globalGl",structs:{Light:Vt,ShadowData:ne},bindings:{global:{uGlobalLightParams:"vec4<f32>",uTime:"f32",uFogColor:"vec3<f32>",uDisplayExposure:"f32",uFogParams:"vec3<f32>",uExposure:"f32",uHemisphereSky:"vec3<f32>",uHemisphereGround:"vec3<f32>",uHemisphereUp:"vec3<f32>",uEnvironmentMaxMipLevel:"f32",uLightData:"array<vec4<f32>, 128>",uShadowData:`array<vec4<f32>, ${re*6}>`,uEnvironmentTexture:"texture_cube<f32>",uBrdfLutTexture:"texture_2d<f32>",uMaterialStorage:"texture_2d<u32>",uShadowMap:"texture_depth_2d_array",uOpaqueDepthTexture:"texture_2d<f32>",uOpaqueColorTexture:"texture_2d<f32>"}},gl:{header:`
const float LIGHT_DIRECTIONAL = 0.0;
const float LIGHT_POINT = 1.0;
const float LIGHT_SPOT = 2.0;
`}};function go(){return{uEnvironmentMaxMipLevel:{value:0,type:"f32"}}}function X(e,t){let r=e._gpuData[t.uid];if(!r){let o=Pt(e._lightDataList.data,e._shadowDataList.data,go()),n=new ee({global:o,uEnvironmentTexture:St.source,uBrdfLutTexture:R.EMPTY.source,uMaterialStorage:C.source,uShadowMap:bt.source,uOpaqueDepthTexture:R.EMPTY.source,uOpaqueColorTexture:R.EMPTY.source});r=new hr(o,n,{opaqueColor:{group:n,slot:"uOpaqueColorTexture"},opaqueDepth:{group:n,slot:"uOpaqueDepthTexture"},shadowMap:{group:n,slot:"uShadowMap"}}),e._gpuData[t.uid]=r}return r}function xo(e,t,r,o){let[n,a]=r?[", int layer","vec3(uv, float(layer))"]:["","uv"],i=[`vec4 ${e}Direct(vec2 uv${n}) {`,`  return textureLod(uMaterialTexture${t}, ${a}, 0.0);`,"}",`vec4 ${e}Grad(vec2 uv${n}, vec2 ddx, vec2 ddy) {`,`  return textureGrad(uMaterialTexture${t}, ${a}, ddx, ddy);`,"}"];return o&&i.push(`vec4 ${e}(vec2 uv${n}) {`,`  return texture(uMaterialTexture${t}, ${a});`,"}"),i}function de(e){return{collectData(t){t.bits.some(r=>r.name.startsWith("materialBindings:"))||t.bits.unshift(ht(t.bits,e))},injectCode(t){let r=dt(t.bits),o=t.inputs.textureUvSets,n=new Set(t.bits.flatMap(l=>Object.keys(l.interStage??{}))),a=[],i=[],s=t.stage==="fragment";for(let l=0;l<r.length;l++){let{name:u,type:c}=r[l];a.push(...xo(`sample${V(u)}`,l,c==="texture_2d_array<f32>",s));let m=o?.[l]===1?"vUV1":"vUV";s&&n.has(m)&&i.push(`vec2 ${u}UV = ${m};`)}return{textureGetters:a.join(`
`),material:i.join(`
  `)}}}}var So=new rt({}),bo={direct:[be,ze,de("direct")],merged:[be,Ve,de("merged")]},vo=`#version 300 es

{{header}}
{{textureGetters}}

void main() {
  vMaterialIndex = 0u;
  vec4 position = vec4(0.0, 0.0, 0.0, 1.0);
  vec3 normal = vec3(0.0, 0.0, 1.0);
  vec3 tangent = vec3(0.0);
  vec2 uv = vec2(0.0);
  mat4 modelMatrix = mat4(1.0);

  {{fetch}}

  {{input}}

  {{storeAccess}}

  {{deform}}

  {{beforeTransform}}

  vec4 worldPosition = modelMatrix * position;
  mat3 modelMatrix3 = mat3(modelMatrix);
  vec3 normalScale = 1.0 / vec3(
    dot(modelMatrix3[0], modelMatrix3[0]),
    dot(modelMatrix3[1], modelMatrix3[1]),
    dot(modelMatrix3[2], modelMatrix3[2])
  );
  vec3 worldNormal = modelMatrix3 * (normal * normalScale);
  gl_Position = uViewProjectionMatrix * worldPosition;

  {{afterTransform}}

  {{end}}

  vPosition = worldPosition.xyz;
  vNormal = worldNormal;
  vUV = uv;
}`,To=`#version 300 es

{{header}}

{{textureGetters}}

void main() {
  {{declareOutputs}}
  vec3 normal = normalize(vNormal);
  vec3 albedo = vec3(1.0);
  vec3 finalColor;
  float alpha = 1.0;

  {{storeAccess}}

  {{material}}

  finalColor = albedo;

  {{lighting}}

  finalColor *= inputExposure(uExposure, uDisplayExposure);

  {{end}}

  outputs.color = vec4(finalColor * alpha, alpha);

  {{writeOutputs}}
}`,Dr={name:"layout",outputs:{color:"vec4<f32>"},interStage:{vNormal:"vec3<f32>",vUV:"vec2<f32>",vPosition:"vec3<f32>",vMaterialIndex:"u32"}},_o={bindGroups:[{name:"global",ubo:!0},"camera","pipe","batch"],gl:{vertex:vo,fragment:To}},Pr=class{static extension={type:[F.WebGLSystem],name:"material3d"};_destroyed=!1;_renderer;_shaderCache=new Map;_materialStoreBuffer=null;constructor(e){this._renderer=e}get materialStoreBuffer(){return this._materialStoreBuffer??=new wt({alignment:this._renderer.limits.minUniformBufferOffsetAlignment,rendererType:this._renderer.type})}compileViewShader(e,t){let r=J({bits:[E,oe,...e],template:t,useLocations:!1});return xe(r.bits,t),te.from({gl:r,groups:{},groupMap:r.groupMap})}compilePassShader(e,t,r,o,n={}){let{inputs:a,form:i="direct",bind:s=!0,plugins:l,instanceLayout:u,materialRowBitGl:c}=n,m=this._buildPassDescriptor(e,t,r,c,a);if(l||(Se(o),Se(m.bitsGl)),s){let d=this.materialStoreBuffer;d.register(e),d.update()}let h=this.compileShader(o,m,e,l,u,i);return s&&h.bindsMaterial&&(h.shader.groups[3]=i==="merged"?e._getMergedBindGroup():e._getBindGroup()),h}bindMaterial(e,t){e.groups[3]&&(t._refreshTextureBindings(),e.groups[3]=t._getBindGroup())}compileIsolatedShader(e,t,r){let o=J({bits:e,template:t,useLocations:!1});return te.from({gl:o,groups:r,groupMap:o.groupMap})}compileShader(e,t,r,o=[],n,a="direct"){let i=[...e],s="";for(let p=0;p<e.length;p++)Ze(e[p]),s+=`${e[p].name}|`;(t.includeGlobal??!0)&&(i.push(E),s+=`${E.name}|`),(t.includeCamera??!0)&&(i.push(oe),s+=`${oe.name}|`);let l=t.bitsGl,u=r._materialLayoutBit,c=gt(l),m=c>=0,h=!1;for(let p=0;p<l.length;p++)p===c&&i.push(u),i.push(l[p]),h||=l[p].interStage?.vUV1!==void 0;s+=t.keyGl,n&&se(i)&&(s+=`|inst:${n.key}`);let d=m&&h?r._textureUvSets:void 0;d&&(s+=`|uvSets:${d.join("")}`),m&&(s+=`|${u.name}|${a}`);let f=this._shaderCache.get(s);if(!f){let p=J({bits:i,template:t.template,extraPlugins:[...m?bo[a]:[],...o],inputs:{instanceLayout:n,textureUvSets:d},useLocations:!1,overrides:t.overrides,outputLocations:t.outputLocations});if(xe(p.bits,t.template),m){let g=ct(p.bits);pt(g,r),mt(g,r)}f={shader:te.from({gl:{...p,name:s},groups:{},overrides:t.overrides,groupMap:p.groupMap}),bindsMaterial:m},this._shaderCache.set(s,f)}return f}_buildPassDescriptor(e,t,r,o,n){let a=e._passes[t.bit]?.shaderDescriptor||t.descriptor?.shaderDescriptor;if(a?.template)return a;if(a&&!t.level)throw new Error(`[MaterialSystemGl] The '${t.name}' pass draws ${e.constructor.name} with a shader that has no template. Give the pass a \`level\`, such as 'shape', to draw it with the material's own bits, or give the shader a template of its own.`);let i=e.fog?r._fogBit:null,s=r._toneMappingBit,l=!!n?.color&&e.vertexColors,u=Rt(e,s,!!i||l),c=e.getPrimaryDescriptor(r),m=o?[E,Dr,o,u]:[E,Dr,u],h=m.length;n?.normal&&m.push(Nt);let d=e._textureUvSets;n?.uv&&m.push(Ht(n.uv)),n?.uv1&&d.includes(1)&&m.push(Kt(n.uv1)),e.doubleSided&&m.push(Et),e.flatShading&&m.push(Ft);let f=e.textures.normal,p=!!n?.tangent,g=!!n?.uv||!!n?.uv1&&d[e._slotByName.normal]===1;f&&f!==xt&&g&&m.push(p?Yt:kt),l&&m.push(qt);let x=e.lit;n?.billboardBit&&m.push(n.billboardBit);let b=n?.shapeBits;if(b)for(let S=0;S<b.length;S++)m.push(b[S]);for(let S=0;S<c.bitsGl.length;S++){let T=c.bitsGl[S];m.push(p?_t(T):T)}e.alphaMode==="opaque"&&m.push(Ot),i&&m.push(i),u!==At&&s&&m.push(e._skipsToneCurve?It:s),x&&m.push(n?.receiveShadow!==!1&&r._hasShadows?Le[r.shadowFilter]:jt,yt(s!==null));let v=t.level,D=v!==void 0&&v!=="color",_=D?void 0:c.template,w=ot(m,t,!!_),y=c.overrides;if(D){let S=h;for(let T=h;T<m.length;T++)sr(m[T],v)&&(m[S++]=m[T]);m.length=S}if(a)for(let S=0;S<a.bitsGl.length;S++)m.push(a.bitsGl[S]);let P=e._passes[t.bit]?.extraBits;if(P)for(let S=0;S<P.length;S++)m.push(P[S]);return So.update({bitsGl:m,template:_??_o,overrides:{...D&&y?or(y,m):y,...a?.overrides},outputLocations:w,includeGlobal:!1})}destroy(){if(!this._destroyed){this._destroyed=!0;for(let{shader:e}of this._shaderCache.values())e.destroy();this._shaderCache=null,this._materialStoreBuffer?.destroy(),this._materialStoreBuffer=null}}};var Ye=class extends Ct{constructor(e){let t=vt();t.depthTest=!0,t.culling=!0,t.clockwiseFrontFace=!0,t.blend=!1,super({renderer:e.renderer,name:"shadow",description:"Renders shadow-casting scene geometry into each light shadow map.",bit:nt.SHADOW,shadowMapHandle:e.shadowMapHandle,level:"cutout",descriptor:{state:t,shaderDescriptor:{bitsGl:[Wt]}}})}_applyZRangeFix=!1;render(e){let{view3d:t,lights:r}=e;this._bindShadowSource(t,this.renderTarget.depthStencilTexture);let o=this.pipe.renderer,n=t._pipesByMode[this._drawOptions.mode],a=this._drawOptions;o.colorMask.setMask(0);for(let i of r){if(!Mt(i))continue;let s=Dt(i);for(let l=0;l<s;l++){let u=this._cascadeSlot(i,l);if(u.needsRender){o.renderTarget.bind({target:this.renderTarget,clear:!0,layer:i._shadowDataIndex+l}),a.passUid=u.uid,a.cameraData=u.cameraData,a.cullFrustum=u.cameraData.frustum;for(let c=0;c<n.length;c++)n[c].draw(a,e)}}this._completeShadowUpdate(i)}o.colorMask.setMask(15),e.activeTarget=null}};var yo=13421772,$r=new Ke,pe=new he,k={x:0,y:0},Ir=class{static extension={type:[F.WebGLPipes],name:"view3d"};renderer;_viewport=new he;_managedViews;_destroyed=!1;_colorOutputDraw=null;constructor(e){this.renderer=e,this._managedViews=new ar(e)}createShadowPass(e){return new Ye({renderer:this.renderer,shadowMapHandle:e.shadowMapHandle})}setViewport(e){this.renderer.gl.viewport(e.x,e.y,e.width,e.height)}_depthClearState=null;clearDepth(e){if(!this._depthClearState){let o=new Je;o.depthMask=!0,o.depthTest=!1,o.culling=!1,o.blend=!1,this._depthClearState=o}let t=this.renderer.gl,r=e.activeViewport;this.renderer.state.set(this._depthClearState),t.enable(t.SCISSOR_TEST),t.scissor(r.x,r.y,r.width,r.height),this.renderer.renderTarget.clear(this.renderer.renderTarget.renderTarget,ge.DEPTH),t.disable(t.SCISSOR_TEST)}copyColor(e,t,r){let{target:o,viewport:n}=e;if(!o.colorTexture)return;let a=t.frame,i=t.source.resolution;k.x=Math.round(a.x*i),k.y=Math.round(a.y*i),this.renderer.renderTarget.copyToTexture(o,t,pe.copyFrom(n),pe,k),r.activeTarget=null}outputColor(e,t,r,o){let{target:n}=e;if(!n.colorTexture)return;let a=this.renderer.renderTarget;(this._colorOutputDraw??=new Lt(this.renderer)).draw(this,e,t,o),a.finishRenderPass(),r.activeTarget=null}generateMips(e,t){let r=t.view3d._graph.getTexture(e,t).source;this.renderer.renderTarget.bind({target:t.defaultTarget,clear:ge.NONE}),t.activeTarget=null,r.updateMipmaps()}resolveColor(){this.renderer.renderTarget.finishRenderPass()}copyDepth(e,t,r){let{target:o,viewport:n}=e;o.depthStencilTexture&&(k.x=0,k.y=0,this.renderer.renderTarget.copyDepthTexture(o,t,pe.copyFrom(n),pe,k),r.activeTarget=null)}validateRenderable(){return!1}addRenderable(e,t){this.renderer.renderPipes.batch.break(t),t.add(e)}updateRenderable(){}execute(e){if(!e.isRenderable)return;let t=X(e,this.renderer),r=this.renderer.renderTarget.renderTarget;e._ensureInitialized(this.renderer,t,r.colorTexture.source.resolution),this._managedViews.track(e);let o=e.environment;o&&t.globalBindGroup.setResource(this.renderer.environment3d.getBrdfLut().source,"uBrdfLutTexture");let n=this.renderer.environment3d.getPrefilteredEnvironment(o);t.globalBindGroup.setResource(n,"uEnvironmentTexture"),t.globalUniformGroup.uniforms.uEnvironmentMaxMipLevel=n.mipLevelCount-1;let a={view3d:e,lights:e.lights,defaultTarget:r,defaultFrontFaceInverted:!1,activeTarget:null,needsDepthClear:!0,viewport:this._viewport,activeViewport:this._viewport,globalBindGroup:t.globalBindGroup,renderer:this.renderer};if(!fr(e,a))return;let i=e._pipes;for(let l=0;l<i.length;l++)i[l].update?.(a);let s=this.renderer.material3d._materialStoreBuffer;s&&(s.update(),t.lastMaterialStoreBufferVersion!==s.bufferVersion&&(t.lastMaterialStoreBufferVersion=s.bufferVersion,e._invalidateDrawCaches()),t.globalBindGroup.setResource(s.texture.source,"uMaterialStorage")),this.prepareView(a),e._graph.run(a)}destroy(){this._destroyed||(this._destroyed=!0,this._managedViews.destroy(),this._colorOutputDraw?.destroy(),this._colorOutputDraw=null,this._depthClearState=null)}prepareView(e){let{view3d:t,lights:r}=e;$t(t,r,X(t,this.renderer)),this._updateGlobalUniforms(t)}_updateGlobalUniforms(e){let{fog:t}=e,r=X(e,this.renderer),o=r.globalUniformGroup.uniforms;if(o.uTime=performance.now()/1e3,o.uExposure=e.exposure,o.uDisplayExposure=Math.pow(e.exposure,1/2.2),t){$r.setValue(t.color??yo),Tt(o.uFogColor,0,$r,e.exposure);let n=o.uFogParams;n[0]=t.near||0,n[1]=t.far||99999999,n[2]=t.density||0}r.globalUniformGroup.update()}};He.add(Gt,Tr,Pr,Ir);export{W as a,_e as b,ye as c,z as d,we as e,Ge as f,Be as g,H as h,K as i,Me as j,De as k,jr as l,Pe as m,$e as n,Tr as o,Le as p,Ce as q,O as r,q as s,ce as t,N as u,Ae as v,Re as w,Ee as x,Fe as y,Ne as z,ke as A,je as B,Ue as C,J as D,Ve as E,ze as F,E as G,X as H,de as I,Pr as J,Ye as K,Ir as L};
