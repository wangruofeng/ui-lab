import{H as e,v as a}from"./lib/DA5CQGC6.js";import"./lib/DUFLWIOM.js";import"./lib/FY4XYE3D.js";import"./lib/2DFODSIV.js";import"./lib/HWHWLYR3.js";import"./lib/OPSF3WJY.js";import"./lib/4HYP57XZ.js";import"./lib/JAVEKFWP.js";import"./lib/4LKKINSL.js";import"./lib/GG2JKEJJ.js";import"./lib/NYTJNVD3.js";import"./lib/V5AUCAYP.js";import"./lib/7OWVYCJA.js";import"./lib/SSCCAM56.js";import"./lib/6YQL43ZV.js";import{U as n,X as t}from"./lib/AZHMHI4A.js";import"./lib/S4RLP4M2.js";var m=`void main() {
    gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0);
}`;var f=`in vec2 aPosition;

uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;

uniform mat3 uTransformMatrix;


void main() {

    mat3 mvp = uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix;
    gl_Position = vec4((mvp * vec3(aPosition, 1.0)).xy, 0.0, 1.0);
}`;var i=`struct GlobalUniforms {
    projectionMatrix:mat3x3<f32>,
    worldTransformMatrix:mat3x3<f32>,
    worldColorAlpha: vec4<f32>,
    uResolution: vec2<f32>,
}

struct LocalUniforms {
    uTransformMatrix:mat3x3<f32>,
    uColor:vec4<f32>,
    uRound:f32,
}

@group(0) @binding(0) var<uniform> globalUniforms : GlobalUniforms;
@group(1) @binding(0) var<uniform> localUniforms : LocalUniforms;

@vertex
fn main(
    @location(0) aPosition : vec2<f32>,
) -> @builtin(position) vec4<f32> {     
    var mvp = globalUniforms.projectionMatrix 
        * globalUniforms.worldTransformMatrix 
        * localUniforms.uTransformMatrix;
    return vec4<f32>(mvp * vec3<f32>(aPosition, 1.0), 1.0);
};

@fragment
fn main() -> @location(0) vec4<f32> {
    return vec4<f32>(1.0, 0.0, 0.0, 1.0);
}`;(async()=>{let o=new a;await o.init({resizeTo:window,preference:"webgl"}),document.body.appendChild(o.canvas);let s=new t({attributes:{aPosition:[-100,-50,100,-50,0,100]}}),c={vertex:f,fragment:m},l={vertex:{entryPoint:"main",source:i},fragment:{entryPoint:"main",source:i}},u=n.from({gl:c,gpu:l}),r=new e({geometry:s,shader:u});r.position.set(400,300),o.stage.addChild(r),o.ticker.add(()=>{r.rotation+=.01})})();
