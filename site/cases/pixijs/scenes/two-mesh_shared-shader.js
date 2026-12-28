import{H as a,v as s,z as m}from"./lib/DA5CQGC6.js";import"./lib/DUFLWIOM.js";import"./lib/FY4XYE3D.js";import"./lib/2DFODSIV.js";import"./lib/HWHWLYR3.js";import"./lib/OPSF3WJY.js";import"./lib/4HYP57XZ.js";import"./lib/JAVEKFWP.js";import"./lib/4LKKINSL.js";import"./lib/GG2JKEJJ.js";import"./lib/NYTJNVD3.js";import"./lib/V5AUCAYP.js";import"./lib/7OWVYCJA.js";import"./lib/SSCCAM56.js";import"./lib/6YQL43ZV.js";import{U as n,X as r}from"./lib/AZHMHI4A.js";import"./lib/S4RLP4M2.js";var u=`in vec2 vUV;

uniform sampler2D uTexture;

void main() {
    gl_FragColor = texture2D(uTexture, vUV).bgra;
}`;var c=`in vec2 aPosition;
in vec2 aUV;

out vec2 vUV;

uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;

uniform mat3 uTransformMatrix;


void main() {

    mat3 mvp = uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix;
    gl_Position = vec4((mvp * vec3(aPosition, 1.0)).xy, 0.0, 1.0);

    vUV = aUV;
}`;(async()=>{let t=new s;await t.init({resizeTo:window,preference:"webgl"}),document.body.appendChild(t.canvas);let d=new r({attributes:{aPosition:[-100,-100,100,-100,100,100,-100,100],aUV:[0,0,1,0,1,1,0,1]},indexBuffer:[0,1,2,0,2,3]}),f=new r({attributes:{aPosition:[-100,-100,100,-100,100,100],aUV:[0,0,1,0,1,1]}}),i=n.from({gl:{vertex:c,fragment:u},resources:{uTexture:(await m.load("./assets/bg_rotate.jpg")).source}}),e=new a({geometry:d,shader:i}),o=new a({geometry:f,shader:i});e.position.set(400,300),o.position.set(400,300),o.scale.set(2),t.stage.addChild(e,o),t.ticker.add(()=>{o.rotation+=.01,e.rotation-=.01})})();
