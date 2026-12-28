import{a as R}from"./lib/RZ3WUOPI.js";import{b as O}from"./lib/IDQXUA5Z.js";import{a as F}from"./lib/XC2PFOGF.js";import{Q as U,R as T,U as I,f as z,g as G,o as E}from"./lib/6BKBMG6F.js";import{U as C,W as A,c as M}from"./lib/FADUUTEO.js";import"./lib/J4EORU47.js";import"./lib/NFCCJVOO.js";import{Ea as f,f as _,w as c}from"./lib/DK7R2BHZ.js";import{v as D}from"./lib/DA5CQGC6.js";import"./lib/DUFLWIOM.js";import"./lib/FY4XYE3D.js";import"./lib/2DFODSIV.js";import"./lib/HWHWLYR3.js";import"./lib/OPSF3WJY.js";import"./lib/4HYP57XZ.js";import"./lib/JAVEKFWP.js";import"./lib/4LKKINSL.js";import"./lib/GG2JKEJJ.js";import"./lib/NYTJNVD3.js";import"./lib/V5AUCAYP.js";import"./lib/7OWVYCJA.js";import"./lib/SSCCAM56.js";import"./lib/6YQL43ZV.js";import{Q as B,R as x,T as P,X as S}from"./lib/AZHMHI4A.js";import"./lib/S4RLP4M2.js";var d=32,u=class{modes=f.SHADED|f.DEPTH;bounds=new _;_material;_geometry;_bindGroup;_fragmentFetch;_shaders={};constructor({centers:e,radius:a,material:t,fragmentFetch:p}){this._material=t,this._fragmentFetch=p;let s=new Float32Array((d+1)*2),i=[];for(let r=0;r<d;r++){let y=r/d*Math.PI*2;s[(r+1)*2]=Math.cos(y),s[(r+1)*2+1]=Math.sin(y),i.push(0,r+1,(r+1)%d+1)}this._geometry=new S({attributes:{aDisc:{buffer:s,format:"float32x2"},aBall:{buffer:e,format:"float32x3",instance:!0}},indexBuffer:i,instanceCount:e.length/3}),this._bindGroup=new B({pipe:new P({uBallRadius:{value:a,type:"f32"}})});for(let r=0;r<e.length;r+=3)this.bounds.expandByPoint({x:e[r]-a,y:e[r+1]-a,z:e[r+2]-a}),this.bounds.expandByPoint({x:e[r]+a,y:e[r+1]+a,z:e[r+2]+a})}get fragmentFetch(){return this._fragmentFetch}set fragmentFetch(e){this._fragmentFetch=e,this._shaders={}}init(e){this._material.users.add(this),e.material3d.materialStoreBuffer.register(this._material)}hasDraws(e){return e===c.OPAQUE||e===c.SHADOW}draw(e,a){if(!this.hasDraws(e.passBit))return;let t=a.renderer.material3d,p=a.view3d,s=p.passByBit[e.passBit],i=this._shaders[e.passBit]??=t.compilePassShader(this._material,s,p,this._fragmentFetch?[V,Q]:[V]).shader;t.bindMaterial(i,this._material),i.groups[0]=a.globalBindGroup,i.groups[1]=e.cameraData.bindGroup,i.groups[2]=this._bindGroup,a.renderer.encoder.draw({geometry:this._geometry,shader:i,state:s.descriptor?.state??this._material.state})}renderableCount(e){return e===c.SHADOW?1:0}renderableBounds(e,a){e===c.SHADOW&&a.union(this.bounds)}onShaderSettingsChanged(){this._shaders={}}onMaterialShaderChanged(){this._shaders={}}onMaterialPassesChanged(){}unload(){this._material.users.delete(this),this._shaders={}}},V={name:"ball",attributes:{aDisc:"float32x2",aBall:"float32x3"},interStage:{vBallAcross:"vec3<f32>"},bindings:{pipe:{uBallRadius:"f32"}},gpu:{vertex:{fetch:`{
        let view = camera.uViewMatrix;
        let cameraUp = vec3<f32>(view[0].y, view[1].y, view[2].y);
        let backward = vec3<f32>(view[0].z, view[1].z, view[2].z);
        let toCamera = camera.uCameraPosition - input.aBall;
        let facing = normalize(mix(toCamera, backward, camera.uProjectionMatrix[3][3]));
        let right = normalize(cross(cameraUp, facing));
        let up = cross(facing, right);
        let across = right * input.aDisc.x + up * input.aDisc.y;

        position = vec4<f32>(input.aBall + across * pipe.uBallRadius, 1.0);
        normal = facing;
        output.vBallAcross = across;
      }`}},gl:{vertex:{fetch:`{
        vec3 cameraUp = vec3(uViewMatrix[0].y, uViewMatrix[1].y, uViewMatrix[2].y);
        vec3 backward = vec3(uViewMatrix[0].z, uViewMatrix[1].z, uViewMatrix[2].z);
        vec3 toCamera = uCameraPosition - aBall;
        vec3 facing = normalize(mix(toCamera, backward, uProjectionMatrix[3][3]));
        vec3 right = normalize(cross(cameraUp, facing));
        vec3 up = cross(facing, right);
        vec3 across = right * aDisc.x + up * aDisc.y;

        position = vec4(aBall + across * uBallRadius, 1.0);
        normal = facing;
        vBallAcross = across;
      }`}}},Q={name:"ballFetch",gpu:{fragment:{fetch:`{
        let radius = pipe.uBallRadius;
        let fromCenter = input.vBallAcross * radius;
        let fromCamera = input.vPosition - camera.uCameraPosition;
        let ray = normalize(mix(fromCamera, -input.vNormal, camera.uProjectionMatrix[3][3]));
        let closest = fromCenter - ray * dot(fromCenter, ray);
        let surface = closest - ray * sqrt(max(radius * radius - dot(closest, closest), 0.0));

        input.vPosition += surface - fromCenter;
        input.vNormal = surface / radius;
      }`}}};var W="Sphere impostors in your pipe",b=7,m=.22,g=m*2.04,k=g*Math.SQRT1_2,q=.45,J=1.2,w=G(),H=new E({theme:w,label:W}),o=new D;await o.init({preference:R,resizeTo:window,background:z[w].haze,antialias:!0,autoStart:!1,resolution:Math.min(window.devicePixelRatio,2),autoDensity:!0});H.progress(.2);var L=[];for(let n=0;n<b-1;n++){let e=b-n;for(let a=0;a<e;a++)for(let t=0;t<e;t++)L.push((t-(e-1)/2)*g,m+n*k,(a-(e-1)/2)*g)}var j=T("pink"),N=o.renderer.type===x.WEBGPU,v=new u({centers:new Float32Array(L),radius:m,material:j,fragmentFetch:N}),l=new C({autoResize:!0,pipes:[v]}),h=new I(l,{theme:w});o.stage.addChild(l);new M({geometry:O("sphere"),material:j,position:{x:0,y:m+(b-1)*k,z:0},scale:m/q,parent:l.root});h.shadowOverFloor(v.bounds);l.camera.fov=40;l.camera.position.set(3.2,3.3,5.6);var Y=new A({view:l,target:{x:0,y:1,z:0},enableDamping:!0,enablePan:!1,minDistance:3,maxDistance:20,maxPolarAngle:Math.PI*.48});F({renderer:o.renderer,orbit:Y,stage:h,minAspect:J});var K=new U({title:W,stage:h});K.addBinding(v,"fragmentFetch",{disabled:!N});o.ticker.add(n=>{h.update(Math.min(n.deltaMS/1e3,1/15))});Y.update();o.render();document.body.appendChild(o.canvas);await H.finish();o.start();
