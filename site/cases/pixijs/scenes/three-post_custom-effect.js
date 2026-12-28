import{c as L}from"./lib/KMLQH7XK.js";import"./lib/NCIP5MGH.js";import"./lib/GLXAFYWS.js";import{a as O}from"./lib/RZ3WUOPI.js";import{a as g,b as R}from"./lib/IDQXUA5Z.js";import{a as _}from"./lib/XC2PFOGF.js";import{Q as T,R as M,U as S,b as V,f as z,g as A,o as F}from"./lib/6BKBMG6F.js";import{E as m,G as c,U as C,W as P,c as B}from"./lib/FADUUTEO.js";import"./lib/J4EORU47.js";import"./lib/NFCCJVOO.js";import"./lib/DK7R2BHZ.js";import{v as y}from"./lib/DA5CQGC6.js";import"./lib/DUFLWIOM.js";import"./lib/FY4XYE3D.js";import"./lib/2DFODSIV.js";import"./lib/HWHWLYR3.js";import"./lib/OPSF3WJY.js";import"./lib/4HYP57XZ.js";import"./lib/JAVEKFWP.js";import"./lib/4LKKINSL.js";import"./lib/GG2JKEJJ.js";import"./lib/NYTJNVD3.js";import"./lib/V5AUCAYP.js";import"./lib/7OWVYCJA.js";import"./lib/SSCCAM56.js";import"./lib/6YQL43ZV.js";import{T as d}from"./lib/AZHMHI4A.js";import"./lib/S4RLP4M2.js";var k={1:1,"0.5":.5,"0.25":.25,"0.125":.125};function D({pane:i,vignette:e,blur:t,applyBlur:r}){let s=i.addFolder({title:"vignette"});s.addBinding(e,"enabled"),s.addBinding(e,"strength",{min:0,max:1,step:.01}),s.addBinding(e,"radius",{min:0,max:.7,step:.01}),s.addBinding(e,"softness",{min:.05,max:.7,step:.01});let o=i.addFolder({title:"edgeBlur"});o.addBinding(t,"enabled"),o.addBinding(t,"radius",{min:0,max:.7,step:.01}),o.addBinding(t,"softness",{min:.05,max:.7,step:.01}),o.addBinding(t,"size",{min:0,max:32,step:1}),o.addBinding(t,"resolution",{options:k}),o.on("change",r)}var G={gpu:`
fn effect(uv: vec2<f32>) -> vec4<f32> {
  let offset = fx.uBlur * texel();
  var sum = vec4(0.0);
  var total = 0.0;
  for (var i = -4; i <= 4; i++) {
    let weight = exp(-f32(i * i) / 8.0);
    sum += sampleColor(uv + offset * f32(i)) * weight;
    total += weight;
  }
  return sum / total;
}
`,gl:`
vec4 effect(vec2 uv) {
  vec2 offset = uBlur * texel();
  vec4 sum = vec4(0.0);
  float total = 0.0;
  for (int i = -4; i <= 4; i++) {
    float weight = exp(-float(i * i) / 8.0);
    sum += sampleColor(uv + offset * float(i)) * weight;
    total += weight;
  }
  return sum / total;
}
`},q={gpu:`
fn effect(uv: vec2<f32>) -> vec4<f32> {
  let radius = fx.uEdge.x;
  let softness = fx.uEdge.y;
  let edge = smoothstep(radius, radius + softness, distance(uv, vec2(0.5)));
  return mix(sampleColor(uv), sampleColor2(uv), edge);
}
`,gl:`
vec4 effect(vec2 uv) {
  float radius = uEdge.x;
  float softness = uEdge.y;
  float edge = smoothstep(radius, radius + softness, distance(uv, vec2(0.5)));
  return mix(sampleColor(uv), sampleColor2(uv), edge);
}
`},l=class extends c{resolution;_across=new d({uBlur:{value:new Float32Array(2),type:"vec2<f32>"}});_down=new d({uBlur:{value:new Float32Array(2),type:"vec2<f32>"}});_edge=new d({uEdge:{value:new Float32Array(2),type:"vec2<f32>"}});_size=0;constructor({radius:e=.2,softness:t=.25,size:r=12,resolution:s=.25,...o}={}){super(o),this.resolution=s,this.radius=e,this.softness=t,this.size=r}build(e,t){let r=e.createColor({resolution:this.resolution,label:"across"}),s=e.createColor({resolution:this.resolution,label:"blurred"}),{renderer:o}=t;e.addPass(new m({renderer:o,label:"blurAcross",fragment:G,uniforms:this._across,reads:{color:t.input},writes:r})),e.addPass(new m({renderer:o,label:"blurDown",fragment:G,uniforms:this._down,reads:{color:r},writes:s})),e.addPass(new m({renderer:o,label:"edgeMix",fragment:q,uniforms:this._edge,reads:{color:t.input,color2:s},writes:t.output}))}get radius(){return this._edge.uniforms.uEdge[0]}set radius(e){this.writeLane(this._edge,"uEdge",0,e)}get softness(){return this._edge.uniforms.uEdge[1]}set softness(e){this.writeLane(this._edge,"uEdge",1,e)}get size(){return this._size}set size(e){this._size=e,this.writeLane(this._across,"uBlur",0,this.spread),this.writeLane(this._down,"uBlur",1,this.spread)}get spread(){return this._size*this.resolution/4}};function I({parent:i}){let e=g.map((t,r)=>{let s=r-(g.length-1)/2;return new B({geometry:R(t),material:M(V[r]),position:{x:s*1.5,y:.7,z:1.8-s*s*.12},parent:i})});return{update(t){for(let r=0;r<e.length;r++)e[r].position.y=.7+Math.sin(t*1.6+r)*.15,e[r].rotation.y=t*.5+r}}}var H={gpu:`
fn effect(uv: vec2<f32>) -> vec4<f32> {
  let strength = fx.uVignette.x;
  let radius = fx.uVignette.y;
  let softness = fx.uVignette.z;
  let d = distance(uv, vec2(0.5));
  let edge = smoothstep(radius, radius + softness, d);
  let shade = 1.0 - strength * edge;
  let color = sampleColor(uv);
  return vec4(color.rgb * shade, color.a);
}
`,gl:`
vec4 effect(vec2 uv) {
  float strength = uVignette.x;
  float radius = uVignette.y;
  float softness = uVignette.z;
  float d = distance(uv, vec2(0.5));
  float edge = smoothstep(radius, radius + softness, d);
  float shade = 1.0 - strength * edge;
  vec4 color = sampleColor(uv);
  return vec4(color.rgb * shade, color.a);
}
`},p=class extends c{uniforms=new d({uVignette:{value:new Float32Array(4),type:"vec4<f32>"}});fragment=H;constructor({strength:e=.55,radius:t=.25,softness:r=.35,...s}={}){super({stage:"afterToneMapping",...s}),this.strength=e,this.radius=t,this.softness=r}get strength(){return this.uniforms.uniforms.uVignette[0]}set strength(e){this.writeLane(this.uniforms,"uVignette",0,e)}get radius(){return this.uniforms.uniforms.uVignette[1]}set radius(e){this.writeLane(this.uniforms,"uVignette",1,e)}get softness(){return this.uniforms.uniforms.uVignette[2]}set softness(e){this.writeLane(this.uniforms,"uVignette",2,e)}};var Y=1.6,v=A(),b=new F({theme:v,label:"Custom effect"}),f=new y;await f.init({preference:O,resizeTo:window,background:z[v].haze,antialias:!0,autoStart:!1,resolution:Math.min(window.devicePixelRatio,2),autoDensity:!0});b.progress(.2);var a=new C({autoResize:!0}),w=new S(a,{theme:v,spotlight:!0,fog:{near:10,far:30}}),E=await b.load(()=>L({width:4}));f.stage.addChild(a);E.root.position.y=1.7;a.root.addChild(E.root);var N=I({parent:a.root}),x=new p({strength:.55,radius:.25,softness:.35}),u={enabled:!0,radius:.2,softness:.25,size:12,resolution:.25},n=new l(u);a.passes=[n,x];function X(){if(u.resolution!==n.resolution){let i=n;n=new l(u),a.passes=[n,x],i.destroy()}n.enabled=u.enabled,n.radius=u.radius,n.softness=u.softness,n.size=u.size}a.camera.fov=40;a.camera.position.set(0,3.2,10);var U=new P({view:a,target:{x:0,y:1.2,z:0},enableDamping:!0,enablePan:!1,minDistance:6,maxDistance:16,maxPolarAngle:Math.PI*.45});_({renderer:f.renderer,orbit:U,stage:w,minAspect:Y});var j=new T({title:"Custom effect",stage:w});D({pane:j,vignette:x,blur:u,applyBlur:X});var h=0;f.ticker.add(i=>{let e=Math.min(i.deltaMS/1e3,.06666666666666667);h+=e,w.update(e),N.update(h),E.root.rotation.y=Math.sin(h*.4)*.25});U.update();N.update(0);f.render();document.body.appendChild(f.canvas);await b.finish();f.start();
