import{a as E}from"./lib/RZ3WUOPI.js";import{a as D}from"./lib/XC2PFOGF.js";import{Q as b,U as I,f as $,g as B,o as _}from"./lib/6BKBMG6F.js";import{U as A,W as R,c as L,k as x,x as v}from"./lib/FADUUTEO.js";import"./lib/J4EORU47.js";import"./lib/NFCCJVOO.js";import"./lib/DK7R2BHZ.js";import{v as H,z as T}from"./lib/DA5CQGC6.js";import"./lib/DUFLWIOM.js";import"./lib/FY4XYE3D.js";import"./lib/2DFODSIV.js";import"./lib/HWHWLYR3.js";import"./lib/OPSF3WJY.js";import"./lib/4HYP57XZ.js";import"./lib/JAVEKFWP.js";import"./lib/4LKKINSL.js";import"./lib/GG2JKEJJ.js";import"./lib/NYTJNVD3.js";import"./lib/V5AUCAYP.js";import"./lib/7OWVYCJA.js";import"./lib/SSCCAM56.js";import"./lib/6YQL43ZV.js";import{C as y,E as S}from"./lib/AZHMHI4A.js";import"./lib/S4RLP4M2.js";function U(e){let{width:s,height:l}=e[0],c=document.createElement("canvas"),p=c.getContext("2d",{willReadFrequently:!0});if(!p)throw new Error("A 2D canvas is needed to read the ground layers");c.width=s,c.height=l;let u=s*l*4,w=new Uint8Array(u*e.length);return e.forEach((Z,j)=>{p.drawImage(Z.source.resource,0,0,s,l),w.set(p.getImageData(0,0,s,l).data,j*u)}),w}var k=.0078125,q=2*k*8,W=6,J=.3,Q=.55,X=.04,i=e=>Number.isInteger(e)?e.toFixed(1):String(e),r=i(k),P=i(q),C=i(W),M=i(J),V=i(Q),t=i(X),G={name:"terrainHeight",level:"shape",textures:["height"],interStage:{vTerrainHeight:"f32"},bindings:{material:{terrainHeight:"f32"}},gpu:{vertex:{beforeTransform:`
let terrainHere = sampleHeightDirect(uv).r;
let terrainAlongU = sampleHeightDirect(uv + vec2<f32>(${r}, 0.0)).r - sampleHeightDirect(uv - vec2<f32>(${r}, 0.0)).r;
let terrainAlongV = sampleHeightDirect(uv + vec2<f32>(0.0, ${r})).r - sampleHeightDirect(uv - vec2<f32>(0.0, ${r})).r;
let terrainRise = material.terrainHeight / ${P};
position.z += terrainHere * material.terrainHeight;
normal = normalize(vec3<f32>(-terrainAlongU * terrainRise, -terrainAlongV * terrainRise, 1.0));
output.vTerrainHeight = terrainHere;
`}},gl:{vertex:{beforeTransform:`
float terrainHere = sampleHeightDirect(uv).r;
float terrainAlongU = sampleHeightDirect(uv + vec2(${r}, 0.0)).r - sampleHeightDirect(uv - vec2(${r}, 0.0)).r;
float terrainAlongV = sampleHeightDirect(uv + vec2(0.0, ${r})).r - sampleHeightDirect(uv - vec2(0.0, ${r})).r;
float terrainRise = material.terrainHeight / ${P};
position.z += terrainHere * material.terrainHeight;
normal = normalize(vec3(-terrainAlongU * terrainRise, -terrainAlongV * terrainRise, 1.0));
vTerrainHeight = terrainHere;
`}}},N={name:"terrainLayers",textures:[{name:"layers",type:"texture_2d_array<f32>"}],bindings:{material:{snowLine:"f32",rockSlope:"f32"}},gpu:{fragment:{material:`
let terrainSteep = smoothstep(material.rockSlope - ${t}, material.rockSlope + ${t}, 1.0 - normal.y);
let terrainSnow = smoothstep(material.snowLine - ${t}, material.snowLine + ${t}, input.vTerrainHeight);
let terrainByHeight = mix(2.0 * smoothstep(${M}, ${V}, input.vTerrainHeight), 3.0, terrainSnow);
let terrainLayer = mix(terrainByHeight, 2.0, terrainSteep);
let terrainBelow = i32(floor(terrainLayer));
let terrainUV = layersUV * ${C};
let terrainColor = mix(
  sampleLayers(terrainUV, terrainBelow),
  sampleLayers(terrainUV, min(terrainBelow + 1, 3)),
  fract(terrainLayer)
);
albedo *= decodeColor(terrainColor.rgb);
`}},gl:{fragment:{material:`
float terrainSteep = smoothstep(material.rockSlope - ${t}, material.rockSlope + ${t}, 1.0 - normal.y);
float terrainSnow = smoothstep(material.snowLine - ${t}, material.snowLine + ${t}, vTerrainHeight);
float terrainByHeight = mix(2.0 * smoothstep(${M}, ${V}, vTerrainHeight), 3.0, terrainSnow);
float terrainLayer = mix(terrainByHeight, 2.0, terrainSteep);
int terrainBelow = int(floor(terrainLayer));
vec2 terrainUV = layersUV * ${C};
vec4 terrainColor = mix(
  sampleLayers(terrainUV, terrainBelow),
  sampleLayers(terrainUV, min(terrainBelow + 1, 3)),
  fract(terrainLayer)
);
albedo *= decodeColor(terrainColor.rgb);
`}}};var F="Terrain layers",ee="./assets/3d/terrain/height.png",re=["grass","dirt","rock","snow"].map(e=>`./assets/3d/terrain/${e}.jpg`),O=160,te=2.2,ae=.5,ie=.5,ne=1.3,g=B(),h=new _({theme:g,label:F}),a=new H;await a.init({preference:E,resizeTo:window,background:$[g].haze,antialias:!0,autoStart:!1,resolution:Math.min(window.devicePixelRatio,2),autoDensity:!0});h.progress(.2);var n=new A({autoResize:!0}),d=new I(n,{theme:g});a.stage.addChild(n);var[oe,...m]=await h.load(()=>Promise.all([ee,...re].map(e=>T.load(e)))),se=new S({source:new y({resource:U(m),format:"rgba8unorm",width:m[0].width,height:m[0].height,arrayLayerCount:m.length,autoGenerateMipmaps:!0,addressMode:"repeat",maxAnisotropy:8})}),K=new x({roughness:.9,extraBits:[G,N],textures:{height:oe,layers:se}}),o=K.data;o.terrainHeight=te;o.snowLine=ae;o.rockSlope=ie;var le=new L({geometry:new v({width:8,height:8,widthSegments:O,heightSegments:O}),material:K,position:{x:0,y:.02,z:0},rotation:{x:-Math.PI/2,y:0,z:0}});n.root.addChild(le);n.camera.fov=40;n.camera.position.set(0,7,9.6);var Y=new R({view:n,target:{x:0,y:.6,z:0},enableDamping:!0,enablePan:!1,minDistance:7,maxDistance:20,maxPolarAngle:Math.PI*.45});D({renderer:a.renderer,orbit:Y,stage:d,minAspect:ne});var f=new b({title:F,stage:d});f.addBinding(o,"terrainHeight",{min:.5,max:3,step:.05});f.addBinding(o,"snowLine",{min:.3,max:1,step:.01});f.addBinding(o,"rockSlope",{min:.05,max:.8,step:.01});a.ticker.add(e=>{d.update(Math.min(e.deltaMS/1e3,1/15))});Y.update();a.render();document.body.appendChild(a.canvas);await h.finish();a.start();
