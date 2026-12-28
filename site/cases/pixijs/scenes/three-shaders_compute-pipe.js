import{a as U}from"./lib/RZ3WUOPI.js";import{b as V}from"./lib/IDQXUA5Z.js";import{a as M}from"./lib/XC2PFOGF.js";import{Q as E,R as W,U as F,a as A,f as O,g as z,o as T}from"./lib/6BKBMG6F.js";import{U as D,W as R,c as S}from"./lib/FADUUTEO.js";import"./lib/J4EORU47.js";import"./lib/NFCCJVOO.js";import{Ea as x,w as c}from"./lib/DK7R2BHZ.js";import{v as B}from"./lib/DA5CQGC6.js";import"./lib/DUFLWIOM.js";import"./lib/FY4XYE3D.js";import"./lib/2DFODSIV.js";import"./lib/HWHWLYR3.js";import"./lib/OPSF3WJY.js";import"./lib/4HYP57XZ.js";import"./lib/JAVEKFWP.js";import"./lib/4LKKINSL.js";import"./lib/GG2JKEJJ.js";import"./lib/NYTJNVD3.js";import"./lib/V5AUCAYP.js";import"./lib/7OWVYCJA.js";import"./lib/SSCCAM56.js";import{x as G}from"./lib/6YQL43ZV.js";import{Q as P,R as y,T as w,V as a,W as d,X as C,d as g}from"./lib/AZHMHI4A.js";import"./lib/S4RLP4M2.js";var L=64,l=[],m=class{modes=x.SHADED;time=0;movedBy="";_count;_radius;_dots;_params;_geometry;_uniforms=new w({uColor:{value:new Float32Array(3),type:"vec3<f32>"},uSize:{value:0,type:"f32"}});_bindGroup=new P({swarm:this._uniforms});_state=new G;_computePipeline=null;_computeBindGroup=null;_computeParams=null;_computeDots=null;_shader=null;constructor({count:e,radius:r,size:t,color:i}){this._count=e,this._radius=r,this._dots=new d({data:new Float32Array(e*4),usage:a.VERTEX|a.STORAGE|a.COPY_DST}),this._params=new d({data:new Float32Array([0,r,0,0]),usage:a.UNIFORM|a.COPY_DST}),this._geometry=new C({attributes:{aCorner:{buffer:new Float32Array([-1,-1,1,-1,1,1,-1,1]),format:"float32x2"},aDot:{buffer:this._dots,format:"float32x4",instance:!0}},indexBuffer:[0,1,2,0,2,3],instanceCount:e}),this._state.depthTest=!0,this._state.blend=!1,this._state.culling=!1,this._uniforms.uniforms.uSize=t/2,g.shared.setValue(i).toRgbArray(this._uniforms.uniforms.uColor)}init(e){if(e.type!==y.WEBGPU)return;let r=e.gpu.device;this._computePipeline=r.createComputePipeline({layout:"auto",compute:{module:r.createShaderModule({code:Y}),entryPoint:"main"}})}update(e){let r=this._computePipeline;if(!r){this._moveOnCpu(),this.movedBy="CPU (WebGL)";return}let t=e.renderer,i=this._getComputeBindGroup(t,r);this._params.data[0]=this.time,this._params.update();let u=t.gpu.device,_=u.createCommandEncoder(),p=_.beginComputePass();p.setPipeline(r),p.setBindGroup(0,i),p.dispatchWorkgroups(this._count/L),p.end(),l[0]=_.finish(),u.queue.submit(l),l[0]=null,this.movedBy="GPU compute pass"}hasDraws(e){return e===c.OPAQUE}draw(e,r){if(e.passBit!==c.OPAQUE)return;let t=this._shader??=r.renderer.material3d.compileViewShader([q],K);t.groups[0]=r.globalBindGroup,t.groups[1]=e.cameraData.bindGroup,t.groups[2]=this._bindGroup,r.renderer.encoder.draw({geometry:this._geometry,shader:t,state:this._state})}unload(){this._computePipeline=null,this._computeBindGroup=null,this._computeParams=null,this._computeDots=null,this._shader=null}_getComputeBindGroup(e,r){let t=e.buffer.getGPUBuffer(this._params),i=e.buffer.getGPUBuffer(this._dots);return(!this._computeBindGroup||t!==this._computeParams||i!==this._computeDots)&&(this._computeParams=t,this._computeDots=i,this._computeBindGroup=e.gpu.device.createBindGroup({layout:r.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:t}},{binding:1,resource:{buffer:i}}]})),this._computeBindGroup}_moveOnCpu(){let e=this._dots.data,r=this._radius;for(let t=0;t<this._count;t++){let i=r*(.35+.65*f(t*.754877)),u=t*2.399963+this.time*(.2+.6*f(t*.618034));e[t*4]=Math.cos(u)*i,e[t*4+1]=.3+1.8*f(t*.56984)+.25*Math.sin(this.time*1.7+t),e[t*4+2]=Math.sin(u)*i,e[t*4+3]=1}this._dots.update()}};function f(s){return s-Math.floor(s)}var Y=`
  struct Params {
    time: f32,
    radius: f32,
  }

  @group(0) @binding(0) var<uniform> params: Params;
  @group(0) @binding(1) var<storage, read_write> dots: array<vec4<f32>>;

  @compute @workgroup_size(${L})
  fn main(@builtin(global_invocation_id) id: vec3<u32>) {
    let i = f32(id.x);
    let orbit = params.radius * (0.35 + 0.65 * fract(i * 0.754877));
    let angle = i * 2.399963 + params.time * (0.2 + 0.6 * fract(i * 0.618034));
    let height = 0.3 + 1.8 * fract(i * 0.569840) + 0.25 * sin(params.time * 1.7 + i);

    dots[id.x] = vec4<f32>(cos(angle) * orbit, height, sin(angle) * orbit, 1.0);
  }`,q={name:"swarm",attributes:{aCorner:"float32x2",aDot:"float32x4"},interStage:{vCorner:"vec2<f32>"},bindings:{swarm:{uColor:"vec3<f32>",uSize:"f32"}}},K={bindGroups:[{name:"global",ubo:!0},"camera","swarm"],gpu:`
    {{header}}

    @vertex
    fn mainVertex(input: VertexInput) -> VertexOutput {
      var output: VertexOutput;
      let center = camera.uViewMatrix * vec4<f32>(input.aDot.xyz, 1.0);

      output.position = camera.uProjectionMatrix * vec4<f32>(center.xy + input.aCorner * swarm.uSize, center.zw);
      output.vCorner = input.aCorner;
      return output;
    }

    @fragment
    fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
      if (dot(input.vCorner, input.vCorner) > 1.0) {
        discard;
      }
      return vec4<f32>(swarm.uColor, 1.0);
    }`,gl:{vertex:`#version 300 es
      {{header}}

      void main() {
        vec4 center = uViewMatrix * vec4(aDot.xyz, 1.0);

        gl_Position = uProjectionMatrix * vec4(center.xy + aCorner * uSize, center.zw);
        vCorner = aCorner;
      }`,fragment:`#version 300 es
      {{header}}

      out vec4 fragColor;

      void main() {
        if (dot(vCorner, vCorner) > 1.0) discard;
        fragColor = vec4(uColor, 1.0);
      }`}};var k="A compute pass in your pipe",X={count:2048,radius:3.2,size:.07},I={scale:1.6,y:.64},Z=1.3,h=z(),j=new T({theme:h,label:k}),o=new B;await o.init({preference:U,resizeTo:window,background:O[h].haze,antialias:!0,autoStart:!1,resolution:Math.min(window.devicePixelRatio,2),autoDensity:!0});j.progress(.2);var v=new m({...X,color:A.purple}),n=new D({autoResize:!0,pipes:[v]}),b=new F(n,{theme:h});o.stage.addChild(n);new S({geometry:V("cube"),material:W("pink"),position:{x:0,y:I.y,z:0},scale:I.scale,parent:n.root});n.camera.fov=40;n.camera.position.set(5,5,10);var H=new R({view:n,target:{x:0,y:1,z:0},enableDamping:!0,enablePan:!1,minDistance:5,maxDistance:22,maxPolarAngle:Math.PI*.48});M({renderer:o.renderer,orbit:H,stage:b,minAspect:Z});var N=new E({title:k,stage:b}),Q={paused:!1};N.addBinding(Q,"paused");N.addBinding(v,"movedBy",{label:"moved by",readonly:!0});o.ticker.add(s=>{let e=Math.min(s.deltaMS/1e3,.06666666666666667);b.update(e),Q.paused||(v.time+=e)});H.update();o.render();document.body.appendChild(o.canvas);await j.finish();o.start();
