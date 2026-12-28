import{c as T}from"./lib/KMLQH7XK.js";import"./lib/NCIP5MGH.js";import"./lib/GLXAFYWS.js";import{a as x}from"./lib/RZ3WUOPI.js";import{a as E}from"./lib/XC2PFOGF.js";import{Q as B,U as N,a as d,f as D,g as y,o as S}from"./lib/6BKBMG6F.js";import{U as w,W as h,k as g}from"./lib/FADUUTEO.js";import"./lib/J4EORU47.js";import"./lib/NFCCJVOO.js";import{ja as u}from"./lib/DK7R2BHZ.js";import{v as b}from"./lib/DA5CQGC6.js";import"./lib/DUFLWIOM.js";import"./lib/FY4XYE3D.js";import"./lib/2DFODSIV.js";import"./lib/HWHWLYR3.js";import"./lib/OPSF3WJY.js";import"./lib/4HYP57XZ.js";import"./lib/JAVEKFWP.js";import"./lib/4LKKINSL.js";import"./lib/GG2JKEJJ.js";import"./lib/NYTJNVD3.js";import"./lib/V5AUCAYP.js";import"./lib/7OWVYCJA.js";import"./lib/SSCCAM56.js";import"./lib/6YQL43ZV.js";import{d as f}from"./lib/AZHMHI4A.js";import"./lib/S4RLP4M2.js";function t(e){return Number.isInteger(e)?e.toFixed(1):String(e)}var z=.12,P=1.2,r=t(z),F=`
fn dissolveHash(p: vec2<f32>) -> f32 {
  var p3 = fract(vec3<f32>(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
fn dissolveValueNoise(p: vec2<f32>) -> f32 {
  let i = floor(p);
  let t = fract(p);
  let u = t * t * (3.0 - 2.0 * t);
  let bottom = mix(dissolveHash(i), dissolveHash(i + vec2<f32>(1.0, 0.0)), u.x);
  let top = mix(dissolveHash(i + vec2<f32>(0.0, 1.0)), dissolveHash(i + vec2<f32>(1.0, 1.0)), u.x);
  return mix(bottom, top, u.y);
}
fn dissolveNoiseAt(p: vec2<f32>) -> f32 {
  let n = 0.65 * dissolveValueNoise(p * 1.2) + 0.35 * dissolveValueNoise(p * 2.76 + 17.0);
  return mix(${r}, 1.0, smoothstep(0.15, 0.85, n));
}
`,I=`
float dissolveHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float dissolveValueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 t = fract(p);
  vec2 u = t * t * (3.0 - 2.0 * t);
  float bottom = mix(dissolveHash(i), dissolveHash(i + vec2(1.0, 0.0)), u.x);
  float top = mix(dissolveHash(i + vec2(0.0, 1.0)), dissolveHash(i + vec2(1.0, 1.0)), u.x);
  return mix(bottom, top, u.y);
}
float dissolveNoiseAt(vec2 p) {
  float n = 0.65 * dissolveValueNoise(p * 1.2) + 0.35 * dissolveValueNoise(p * 2.76 + 17.0);
  return mix(${r}, 1.0, smoothstep(0.15, 0.85, n));
}
`,L={name:"dissolve",bindings:{material:{dissolve:"f32",dissolveEdgeColor:"vec3<f32>"}},interStage:{vDissolveXY:"vec2<f32>"},gpu:{header:F,vertex:{beforeTransform:"output.vDissolveXY = position.xy;"},fragment:{material:`
let dissolveNoise = dissolveNoiseAt(input.vDissolveXY);
if (dissolveNoise <= material.dissolve) { discard; }
let edge = 1.0 - smoothstep(0.0, ${r}, dissolveNoise - material.dissolve);
albedo *= 1.0 - edge;
emissive += material.dissolveEdgeColor * edge * ${t(P)};
`}},gl:{header:I,vertex:{beforeTransform:"vDissolveXY = position.xy;"},fragment:{material:`
float dissolveNoise = dissolveNoiseAt(vDissolveXY);
if (dissolveNoise <= material.dissolve) discard;
float edge = 1.0 - smoothstep(0.0, ${r}, dissolveNoise - material.dissolve);
albedo *= 1.0 - edge;
emissive += material.dissolveEdgeColor * edge * ${t(P)};
`}}};var R=2.6,Y=2.4,A=t(R),C=t(Y),M={name:"wobble",bindings:{material:{wobble:"f32",wobbleTime:"f32"}},gpu:{vertex:{afterTransform:`
let wave = sin(worldPosition.y * ${A} - material.wobbleTime * ${C});
worldPosition.x += wave * material.wobble;
clipPosition = camera.uViewProjectionMatrix * worldPosition;
`}},gl:{vertex:{afterTransform:`
float wave = sin(worldPosition.y * ${A} - material.wobbleTime * ${C});
worldPosition.x += wave * material.wobble;
gl_Position = uViewProjectionMatrix * worldPosition;
`}}};var H="Extra bits",X=.35,G=.1,k=.3,U=1,m=y(),p=new S({theme:m,label:H}),i=new b;await i.init({preference:x,resizeTo:window,background:D[m].haze,antialias:!0,autoStart:!1,resolution:Math.min(window.devicePixelRatio,2),autoDensity:!0});p.progress(.2);var s=new w({autoResize:!0}),n=new N(s,{theme:m});n.key.castShadow=!1;i.stage.addChild(s);var O=new g({baseColor:d.logoFace,roughness:.32,specular:{factor:.2},clearcoat:{factor:.2,roughness:.06},fog:!1,extraBits:[M,L]}),a=O.data,_={color:d.sky},l=new Float32Array(3);function $(e){f.shared.setValue(e).toRgbArray(l);for(let o=0;o<3;o++)l[o]=u(l[o]);a.dissolveEdgeColor=l}$(_.color);a.dissolve=X;a.wobble=G;var c=await p.load(()=>T({material:"source",castShadow:!1}));c.setMaterial(O);c.root.position.y=1.7;s.root.addChild(c.root);s.camera.fov=40;s.camera.position.set(0,4.1,6.8);var W=new h({view:s,target:{x:0,y:1.6,z:0},enableDamping:!0,enablePan:!1,minDistance:5,maxDistance:14,maxPolarAngle:Math.PI*.45});E({renderer:i.renderer,orbit:W,stage:n,minAspect:U});var v=new B({title:H,stage:n});v.addBinding(a,"dissolve",{min:0,max:1,step:.01});v.addBinding(_,"color",{label:"Edge colour",view:"color"}).on("change",({value:e})=>$(e));v.addBinding(a,"wobble",{min:0,max:k,step:.01});var V=0;i.ticker.add(e=>{let o=Math.min(e.deltaMS/1e3,.06666666666666667);n.update(o),V+=o,a.wobbleTime=V});W.update();i.render();document.body.appendChild(i.canvas);await p.finish();i.start();
