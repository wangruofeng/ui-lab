import{a as S}from"./lib/RZ3WUOPI.js";import{b as R}from"./lib/IDQXUA5Z.js";import{a as _}from"./lib/XC2PFOGF.js";import{Q as A,R as G,U as M,a as C,f as D,g as B,o as T}from"./lib/6BKBMG6F.js";import{U as P,W as x,c as y}from"./lib/FADUUTEO.js";import"./lib/J4EORU47.js";import"./lib/NFCCJVOO.js";import{Ea as v,w as m}from"./lib/DK7R2BHZ.js";import{v as w}from"./lib/DA5CQGC6.js";import"./lib/DUFLWIOM.js";import"./lib/FY4XYE3D.js";import"./lib/2DFODSIV.js";import"./lib/HWHWLYR3.js";import"./lib/OPSF3WJY.js";import"./lib/4HYP57XZ.js";import"./lib/JAVEKFWP.js";import"./lib/4LKKINSL.js";import"./lib/GG2JKEJJ.js";import"./lib/NYTJNVD3.js";import"./lib/V5AUCAYP.js";import"./lib/7OWVYCJA.js";import"./lib/SSCCAM56.js";import{x as h}from"./lib/6YQL43ZV.js";import{Q as f,T as g,X as b,d as u}from"./lib/AZHMHI4A.js";import"./lib/S4RLP4M2.js";var l=class{modes=v.SHADED;enabled=!0;_geometry;_uniforms=new g({uColor:{value:new Float32Array(3),type:"vec3<f32>"}});_bindGroup=new f({grid:this._uniforms});_state=new h;_shader=null;constructor({size:e,cells:r,color:t}){this._geometry=new b({attributes:{aPosition:{buffer:I(e,r),format:"float32x3"}},topology:"line-list"}),this._state.depthTest=!0,this._state.blend=!1,this._state.culling=!1,this.color=t}get color(){return u.shared.setValue(this._uniforms.uniforms.uColor).toNumber()}set color(e){u.shared.setValue(e).toRgbArray(this._uniforms.uniforms.uColor)}hasDraws(e){return this.enabled&&e===m.OPAQUE}draw(e,r){if(!this.enabled||e.passBit!==m.OPAQUE)return;let t=this._shader??=r.renderer.material3d.compileViewShader([U],j);t.groups[0]=r.globalBindGroup,t.groups[1]=e.cameraData.bindGroup,t.groups[2]=this._bindGroup,r.renderer.encoder.draw({geometry:this._geometry,shader:t,state:this._state})}};function I(a,e){let r=a/2,t=new Float32Array((e+1)*12);for(let n=0;n<=e;n++){let s=-r+a*n/e;t.set([s,0,-r,s,0,r,-r,0,s,r,0,s],n*12)}return t}var U={name:"grid",attributes:{aPosition:"float32x3"},bindings:{grid:{uColor:"vec3<f32>"}}},j={bindGroups:[{name:"global",ubo:!0},"camera","grid"],gpu:`
    {{header}}

    @vertex
    fn mainVertex(input: VertexInput) -> VertexOutput {
      var output: VertexOutput;
      output.position = camera.uViewProjectionMatrix * vec4<f32>(input.aPosition, 1.0);
      return output;
    }

    @fragment
    fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
      return vec4<f32>(grid.uColor, 1.0);
    }`,gl:{vertex:`#version 300 es
      {{header}}

      void main() {
        gl_Position = uViewProjectionMatrix * vec4(aPosition, 1.0);
      }`,fragment:`#version 300 es
      {{header}}

      out vec4 fragColor;

      void main() {
        fragColor = vec4(uColor, 1.0);
      }`}};var E="Your own draw pipe",k={size:8,cells:8},V={scale:2,y:.8},L=.25,N=1.5,d=B(),O=new T({theme:d,label:E}),o=new w;await o.init({preference:S,resizeTo:window,background:D[d].haze,antialias:!0,autoStart:!1,resolution:Math.min(window.devicePixelRatio,2),autoDensity:!0});O.progress(.2);var c=new l({...k,color:C.purple}),i=new P({autoResize:!0,pipes:[c]}),p=new M(i,{theme:d});p.floor.visible=!1;o.stage.addChild(i);var H=new y({geometry:R("cube"),material:G("pink"),position:{x:0,y:V.y,z:0},scale:V.scale,parent:i.root});i.camera.fov=40;i.camera.position.set(5.5,6.5,11.5);var F=new x({view:i,target:{x:0,y:.3,z:0},enableDamping:!0,enablePan:!1,minDistance:6,maxDistance:24,maxPolarAngle:Math.PI*.48});_({renderer:o.renderer,orbit:F,stage:p,minAspect:N});var z=new A({title:E,stage:p});z.addBinding(c,"enabled");z.addBinding(c,"color",{view:"color"});o.ticker.add(a=>{let e=Math.min(a.deltaMS/1e3,.06666666666666667);p.update(e),H.rotation.y+=L*e});F.update();o.render();document.body.appendChild(o.canvas);await O.finish();o.start();
