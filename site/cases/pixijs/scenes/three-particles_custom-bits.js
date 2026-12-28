import{a as C}from"./lib/XLAN3U23.js";import{a as w}from"./lib/RZ3WUOPI.js";import{d as b}from"./lib/IDQXUA5Z.js";import{a as P}from"./lib/XC2PFOGF.js";import{Q as D,R as T,U as y,a as o,f as x,g as R,o as A}from"./lib/6BKBMG6F.js";import{D as c,U as f,W as h,c as u,ga as S,ja as g}from"./lib/FADUUTEO.js";import"./lib/J4EORU47.js";import"./lib/NFCCJVOO.js";import"./lib/DK7R2BHZ.js";import{v as d}from"./lib/DA5CQGC6.js";import"./lib/DUFLWIOM.js";import"./lib/FY4XYE3D.js";import"./lib/2DFODSIV.js";import"./lib/HWHWLYR3.js";import"./lib/OPSF3WJY.js";import"./lib/4HYP57XZ.js";import"./lib/JAVEKFWP.js";import"./lib/4LKKINSL.js";import"./lib/GG2JKEJJ.js";import"./lib/NYTJNVD3.js";import"./lib/V5AUCAYP.js";import"./lib/7OWVYCJA.js";import"./lib/SSCCAM56.js";import"./lib/6YQL43ZV.js";import"./lib/AZHMHI4A.js";import"./lib/S4RLP4M2.js";var a={radius:.42,height:.2,rim:.07},E=a.height+.02;function M(e){return new u({geometry:b(a.radius,a.height,a.rim),material:T("lilac"),position:{x:0,y:a.height/2,z:0},castShadow:!0,parent:e})}var I={name:"swirl",attributes:{aSwirlPhase:"float32"},bindings:{material:{uSwirlSpeed:"f32",uSwirlRadius:"f32"}},gpu:{vertex:{beforeTransform:`
  {
    let angle = input.aSwirlPhase + particleAge * material.uSwirlSpeed;
    let radius = material.uSwirlRadius * particleProgress;

    position.x += cos(angle) * radius;
    position.z += sin(angle) * radius;
  }
`}},gl:{vertex:{beforeTransform:`
  {
    float angle = aSwirlPhase + particleAge * material.uSwirlSpeed;
    float radius = material.uSwirlRadius * particleProgress;

    position.x += cos(angle) * radius;
    position.z += sin(angle) * radius;
  }
`}}};var v="Custom particle behaviour",U=75,_=6,z=.5,N=480,W=1.4,H=1.3,K=.56,V=48,B=[o.sky,o.pink,o.purple].map((e,n,F)=>({aSwirlPhase:n/F.length*Math.PI*2,color:e})),m=R(),L=new A({theme:m,label:v}),t=new d;await t.init({preference:w,resizeTo:window,background:x[m].haze,antialias:!0,autoStart:!1,resolution:Math.min(window.devicePixelRatio,2),autoDensity:!0});L.progress(.2);var r=new f({autoResize:!0}),p=new y(r,{theme:m});t.stage.addChild(r);M(r.root);var s=0,l=0,i=new g({texture:C(),capacity:N,space:"local",shape:new S({angle:2,radius:.03}),life:_,speed:[z*.98,z*1.02],size:[.1,.14],alphaEnd:.5,createRandom:()=>c("swirl"),extraBits:[I],emitRate:0,onUpdate:(e,n)=>{for(s+=U*e;s>=1;)n.spawn(1,B[l]),l=(l+1)%B.length,s--},autoUpdate:!1,position:{x:0,y:E,z:0},parent:r.root});i.uniforms.uSwirlSpeed=W;i.uniforms.uSwirlRadius=H;for(let e=0;e<_*60;e++)i.update();r.camera.fov=40;r.camera.position.set(1.97,1.97,7.34);var k=new h({view:r,target:{x:0,y:1.6,z:0},enableDamping:!0,enablePan:!1,minDistance:4.5,maxDistance:14,maxPolarAngle:Math.PI*.49});P({renderer:t.renderer,orbit:k,stage:p,minAspect:K,clearTop:V});var O=new D({title:v,stage:p});O.addBinding(i.uniforms,"uSwirlSpeed",{min:-3,max:3,step:.01,format:e=>(Math.round(e*100)/100).toFixed(2)});O.addBinding(i.uniforms,"uSwirlRadius",{min:0,max:1.8,step:.01});t.ticker.add(e=>{p.update(Math.min(e.deltaMS/1e3,1/15)),i.update(e)});k.update();t.render();document.body.appendChild(t.canvas);await L.finish();t.start();
