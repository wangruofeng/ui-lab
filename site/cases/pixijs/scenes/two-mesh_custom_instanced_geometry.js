import{H as x,v as p,z as d}from"./lib/DA5CQGC6.js";import"./lib/DUFLWIOM.js";import"./lib/FY4XYE3D.js";import"./lib/2DFODSIV.js";import"./lib/HWHWLYR3.js";import"./lib/OPSF3WJY.js";import"./lib/4HYP57XZ.js";import"./lib/JAVEKFWP.js";import"./lib/4LKKINSL.js";import"./lib/GG2JKEJJ.js";import"./lib/NYTJNVD3.js";import"./lib/V5AUCAYP.js";import"./lib/7OWVYCJA.js";import"./lib/SSCCAM56.js";import"./lib/6YQL43ZV.js";import{U as c,V as n,W as l,X as v}from"./lib/AZHMHI4A.js";import"./lib/S4RLP4M2.js";var g=`in vec2 vUV;
uniform sampler2D uTexture;
uniform float time;

void main() {
    gl_FragColor = texture(uTexture, vUV + sin( (time + (vUV.x) * 14.) ) * 0.1 );
}`;var U=`in vec2 aPosition;
in vec2 aUV;
in vec2 aPositionOffset;

out vec2 vUV;

uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;


void main() {

    mat3 mvp = uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix;
    gl_Position = vec4((mvp * vec3(aPosition + aPositionOffset, 1.0)).xy, 0.0, 1.0);

    vUV = aUV;
}`;var s=`struct GlobalUniforms {
    uProjectionMatrix:mat3x3<f32>,
    uWorldTransformMatrix:mat3x3<f32>,
    uWorldColorAlpha: vec4<f32>,
    uResolution: vec2<f32>,
}

struct LocalUniforms {
    uTransformMatrix:mat3x3<f32>,
    uColor:vec4<f32>,
    uRound:f32,
}


@group(0) @binding(0) var<uniform> globalUniforms : GlobalUniforms;
@group(1) @binding(0) var<uniform> localUniforms : LocalUniforms;

struct VertexOutput {
    @builtin(position) position: vec4<f32>,
    @location(0) vUV: vec2<f32>,
};


@vertex
fn mainVert(
    @location(0) aPosition : vec2<f32>,
    @location(1) aUV : vec2<f32>,
    @location(2) aPositionOffset : vec2<f32>,
) -> VertexOutput {     
    var mvp = globalUniforms.uProjectionMatrix 
        * globalUniforms.uWorldTransformMatrix 
        * localUniforms.uTransformMatrix;
    
    var output: VertexOutput;

    output.position = vec4<f32>(mvp * vec3<f32>(aPosition+aPositionOffset, 1.0), 1.0);
    output.vUV = aUV;

    return output; 
};

struct WaveUniforms {
    time:f32,
}

@group(2) @binding(1) var uTexture : texture_2d<f32>;
@group(2) @binding(2) var uSampler : sampler;
@group(2) @binding(3) var<uniform> waveUniforms : WaveUniforms;

@fragment
fn mainFrag(
    @location(0) vUV: vec2<f32>,
) -> @location(0) vec4<f32> {
    return textureSample(uTexture, uSampler, vUV + sin( (waveUniforms.time + (vUV.x) * 14.) ) * 0.1);
};`;(async()=>{let r=new p;await r.init({resizeTo:window,preference:"webgl"}),document.body.appendChild(r.canvas);let u=await d.load("./assets/bg_scene_rotate.jpg"),e=1e3,a=new l({data:new Float32Array(e*2),usage:n.VERTEX|n.COPY_DST}),f=[];for(let t=0;t<e;t++)f[t]={x:800*Math.random(),y:600*Math.random(),speed:1+Math.random()*2};let V=new v({attributes:{aPosition:[-10,-10,10,-20,10,10],aUV:[0,0,1,0,1,1,0,1],aPositionOffset:{buffer:a,instance:!0}},instanceCount:e}),P={vertex:U,fragment:g},M={vertex:{entryPoint:"mainVert",source:s},fragment:{entryPoint:"mainFrag",source:s}},T=c.from({gl:P,gpu:M,resources:{uTexture:u.source,uSampler:u.source.style,waveUniforms:{time:{value:1,type:"f32"}}}}),b=new x({geometry:V,shader:T});r.stage.addChild(b),r.ticker.add(()=>{let t=a.data,m=0;for(let i=0;i<e;i++){let o=f[i];o.x+=o.speed,o.x%=800,t[m++]=o.x,t[m++]=o.y}a.update()})})();
