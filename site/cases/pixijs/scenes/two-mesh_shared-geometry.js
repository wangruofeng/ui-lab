import{H as i,v as d,z as a}from"./lib/DA5CQGC6.js";import"./lib/DUFLWIOM.js";import"./lib/FY4XYE3D.js";import"./lib/2DFODSIV.js";import"./lib/HWHWLYR3.js";import"./lib/OPSF3WJY.js";import"./lib/4HYP57XZ.js";import"./lib/JAVEKFWP.js";import"./lib/4LKKINSL.js";import"./lib/GG2JKEJJ.js";import"./lib/NYTJNVD3.js";import"./lib/V5AUCAYP.js";import"./lib/7OWVYCJA.js";import"./lib/SSCCAM56.js";import"./lib/6YQL43ZV.js";import{K as c,U as r,X as u}from"./lib/AZHMHI4A.js";import"./lib/S4RLP4M2.js";var l=`in vec2 vUV;

uniform sampler2D uTexture;

void main() {
    gl_FragColor = texture2D(uTexture, vUV);
}`;var p=`in vec2 aPosition;
in vec2 aUV;

out vec2 vUV;

uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;

uniform mat3 uTransformMatrix;


void main() {

    mat3 mvp = uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix;
    gl_Position = vec4((mvp * vec3(aPosition, 1.0)).xy, 0.0, 1.0);

    vUV = aUV;
}`;(async()=>{let e=new d;await e.init({resizeTo:window,preference:"webgl"}),document.body.appendChild(e.canvas);let s=new u({attributes:{aPosition:[-100,-100,100,-100,100,100],aUV:[0,0,1,0,1,1]}}),n=c.from({vertex:p,fragment:l}),t=new i({geometry:s,shader:new r({glProgram:n,resources:{uTexture:(await a.load("./assets/bg_scene_rotate.jpg")).source}})}),m=new i({geometry:s,shader:new r({glProgram:n,resources:{uTexture:(await a.load("./assets/bg_rotate.jpg")).source}})}),o=new i({geometry:s,shader:new r({glProgram:n,resources:{uTexture:(await a.load("./assets/bg_displacement.jpg")).source}})});t.position.set(400,300),t.scale.set(2),m.position.set(200,100),o.position.set(500,400),o.scale.set(3),e.stage.addChild(o,m,t),e.ticker.add(()=>{t.rotation+=.01,m.rotation-=.01,o.rotation-=.005})})();
