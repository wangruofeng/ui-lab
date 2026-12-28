import{H as e,v as a}from"./lib/DA5CQGC6.js";import"./lib/DUFLWIOM.js";import"./lib/FY4XYE3D.js";import"./lib/2DFODSIV.js";import"./lib/HWHWLYR3.js";import"./lib/OPSF3WJY.js";import"./lib/4HYP57XZ.js";import"./lib/JAVEKFWP.js";import"./lib/4LKKINSL.js";import"./lib/GG2JKEJJ.js";import"./lib/NYTJNVD3.js";import"./lib/V5AUCAYP.js";import"./lib/7OWVYCJA.js";import"./lib/SSCCAM56.js";import"./lib/6YQL43ZV.js";import{U as i,X as n}from"./lib/AZHMHI4A.js";import"./lib/S4RLP4M2.js";var m=`in vec3 vColor;

void main() {
    gl_FragColor = vec4(vColor, 1.0);
}`;var l=`in vec2 aPosition;
in vec3 aColor;

out vec3 vColor;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;

uniform mat3 uTransformMatrix;


void main() {

    mat3 mvp = uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix;
    gl_Position = vec4((mvp * vec3(aPosition, 1.0)).xy, 0.0, 1.0);

    vColor = aColor;
}`;var t=`struct GlobalUniforms {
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

struct VertexOutput {
    @builtin(position) position : vec4<f32>,
    @location(0) vColor : vec3<f32>,
}

@vertex
fn mainVert(
    @location(0) aPosition : vec2<f32>,
    @location(1) aColor : vec3<f32>,
) -> VertexOutput {     
    var mvp = globalUniforms.projectionMatrix 
        * globalUniforms.worldTransformMatrix 
        * localUniforms.uTransformMatrix;

    return VertexOutput(
        vec4<f32>(mvp * vec3<f32>(aPosition, 1.0), 1.0),
        aColor,
    );
};

@fragment
fn mainFrag(input: VertexOutput) -> @location(0) vec4<f32>{
    return vec4<f32>(input.vColor, 1.0);
}`;(async()=>{let o=new a;await o.init({resizeTo:window,preference:"webgpu"}),document.body.appendChild(o.canvas);let f=new n({attributes:{aPosition:[-100,-50,100,-50,0,100],aColor:[1,0,0,0,1,0,0,0,1]}}),c={vertex:l,fragment:m},s={vertex:{entryPoint:"mainVert",source:t},fragment:{entryPoint:"mainFrag",source:t}},u=i.from({gl:c,gpu:s}),r=new e({geometry:f,shader:u});r.position.set(400,300),o.stage.addChild(r),o.ticker.add(()=>{r.rotation+=.01})})();
