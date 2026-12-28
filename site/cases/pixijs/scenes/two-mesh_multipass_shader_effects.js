import{H as o,v as y,z as T}from"./lib/DA5CQGC6.js";import"./lib/DUFLWIOM.js";import"./lib/FY4XYE3D.js";import"./lib/2DFODSIV.js";import"./lib/HWHWLYR3.js";import"./lib/OPSF3WJY.js";import"./lib/4HYP57XZ.js";import"./lib/JAVEKFWP.js";import"./lib/4LKKINSL.js";import"./lib/GG2JKEJJ.js";import"./lib/NYTJNVD3.js";import{m as s}from"./lib/V5AUCAYP.js";import"./lib/7OWVYCJA.js";import"./lib/SSCCAM56.js";import{p as a}from"./lib/6YQL43ZV.js";import{U as r,X as U}from"./lib/AZHMHI4A.js";import"./lib/S4RLP4M2.js";var D=`precision mediump float;
varying vec2 vUvs;

uniform sampler2D texRipple;
uniform sampler2D texNoise;
uniform sampler2D texWave;

void main()
{
    //Read color from all
    vec4 ripple = texture2D(texRipple, vUvs);
    vec4 noise = texture2D(texNoise, vUvs);
    vec4 wave = texture2D(texWave, vUvs);

    gl_FragColor = mix(ripple, wave,noise.r);
}`;var b=`precision mediump float;
varying vec2 vUvs;
uniform float zoom;

void main()
{
    //Generate a simple grid.
    //Offset uv so that center is 0,0 and edges are -1,1
    vec2 uv = (vUvs-vec2(0.5))*2.0;
    vec2 gUv = floor(uv*zoom);
    vec4 color1 = vec4(0.8, 0.8, 0.8, 1.0);
    vec4 color2 = vec4(0.4, 0.4, 0.4, 1.0);
    vec4 outColor = mod(gUv.x + gUv.y, 2.) < 0.5 ? color1 : color2;
    finalColor = outColor;

}`;var t=`precision mediump float;

attribute vec2 aPosition;
attribute vec2 aUV;

uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;

varying vec2 vUvs;

void main() {
    vUvs = aUV;
    mat3 mvp = uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix;
    gl_Position = vec4((mvp * vec3(aPosition, 1.0)).xy, 0.0, 1.0);
}`;var M=`precision mediump float;
varying vec2 vUvs;
uniform float limit;
uniform sampler2D noise;

void main()
{
    float color = texture2D(noise, vUvs).r;
    color = step(limit, color);
    gl_FragColor = vec4(color);
}`;var F=`precision mediump float;
varying vec2 vUvs;
uniform float amount;
uniform float phase;
uniform sampler2D texIn;

void main()
{
    //Generate a simple grid.
    vec2 uv = vUvs;
    //Calculate distance from center
    float distance = length( uv - vec2(0.5));
    vec4 color = texture2D(texIn, uv);
    color.rgb *= sin(distance*25.0+phase) * amount+1.;
    finalColor = color;
}`;var S=`precision mediump float;
varying vec2 vUvs;
uniform float amplitude;
uniform float time;

void main()
{
    //Offset uv so that center is 0,0 and edges are -1,1
    vec2 uv = (vUvs-vec2(0.5))*2.0;

    vec3 outColor = vec3(0.);

    //Simple wavefunctions inversed and with small offsets.
    outColor += 5./length(uv.y*200. - 50.0*sin( uv.x*0.25+ time*0.25)*amplitude);
    outColor += 4./length(uv.y*300. - 100.0*sin(uv.x*0.5+time*0.5)*amplitude*1.2);
    outColor += 3./length(uv.y*400. - 150.0*sin(uv.x*0.75+time*0.75)*amplitude*1.4);
    outColor += 2./length(uv.y*500. - 200.0*sin(uv.x+time)*amplitude*1.6);

    gl_FragColor = vec4(outColor,1.0);
}`;(async()=>{let e=new y;await e.init({height:640,resizeTo:window,preference:"webgl"}),document.body.appendChild(e.view);let i=new U({attributes:{aPosition:[0,0,200,0,200,200,0,200],aUV:[0,0,1,0,1,1,0,1]},indexBuffer:[0,1,2,0,2,3]}),P=await T.load("./assets/perlin.jpg"),z=r.from({gl:{vertex:t,fragment:b},resources:{gridUniforms:{zoom:{type:"f32",value:10}}}}),g=s.create({width:200,height:200}),m=new o({geometry:i,shader:z}),l=new a;l.addChild(m);let Q=r.from({gl:{vertex:t,fragment:F},resources:{rippleUniforms:{amount:{type:"f32",value:.5},phase:{type:"f32",value:0}},texIn:g.source}}),h=s.create({width:200,height:200}),v=new o({geometry:i,shader:Q}),c=new a;c.addChild(v);let R=r.from({gl:{vertex:t,fragment:M},resources:{noiseUniforms:{limit:{type:"f32",value:.5}},noise:P.source}}),x=s.create({width:200,height:200}),d=new o({geometry:i,shader:R}),u=new a;u.addChild(d);let W=r.from({gl:{vertex:t,fragment:S},resources:{waveUniforms:{amplitude:{type:"f32",value:.75},time:{type:"f32",value:0}}}}),w=s.create({width:200,height:200}),p=new o(i,W),f=new a;f.addChild(p);let _=r.from({gl:{vertex:t,fragment:D},resources:{texRipple:h.source,texNoise:x.source,texWave:w.source}}),C=new o(i,_);l.position.set(10,10),c.position.set(220,10),u.position.set(10,220),f.position.set(10,430),C.position.set(430,220),e.stage.addChild(l),e.stage.addChild(c),e.stage.addChild(u),e.stage.addChild(f),e.stage.addChild(C);let n=0;e.ticker.add(()=>{n+=1/60,m.shader.resources.gridUniforms.uniforms.zoom=Math.sin(n)*5+10,v.shader.resources.rippleUniforms.phase=-n,p.shader.resources.waveUniforms.uniforms.time=n,d.shader.resources.noiseUniforms.uniforms.limit=Math.sin(n*.5)*.35+.5,e.renderer.render({container:m,target:g}),e.renderer.render({container:v,target:h}),e.renderer.render({container:d,target:x}),e.renderer.render({container:p,target:w})})})();
