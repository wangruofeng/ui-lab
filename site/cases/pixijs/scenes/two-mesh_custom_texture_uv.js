import{H as n,v as a,z as i}from"./lib/DA5CQGC6.js";import"./lib/DUFLWIOM.js";import"./lib/FY4XYE3D.js";import"./lib/2DFODSIV.js";import"./lib/HWHWLYR3.js";import"./lib/OPSF3WJY.js";import"./lib/4HYP57XZ.js";import"./lib/JAVEKFWP.js";import"./lib/4LKKINSL.js";import"./lib/GG2JKEJJ.js";import"./lib/NYTJNVD3.js";import"./lib/V5AUCAYP.js";import"./lib/7OWVYCJA.js";import"./lib/SSCCAM56.js";import"./lib/6YQL43ZV.js";import{U as e,X as t}from"./lib/AZHMHI4A.js";import"./lib/S4RLP4M2.js";var s=`in vec3 vColor;
in vec2 vUV;

uniform sampler2D uTexture;

void main() {
    gl_FragColor = texture2D(uTexture, vUV) * vec4(vColor, 1.0);
}`;var m=`in vec2 aPosition;
in vec3 aColor;
in vec2 aUV;

out vec3 vColor;
out vec2 vUV;

uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;

uniform mat3 uTransformMatrix;


void main() {

    mat3 mvp = uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix;
    gl_Position = vec4((mvp * vec3(aPosition, 1.0)).xy, 0.0, 1.0);

    vColor = aColor;
    vUV = aUV;
}`;(async()=>{let c=await i.load("./assets/bg_scene_rotate.jpg"),o=new a;await o.init({resizeTo:window,preference:"webgl"}),document.body.appendChild(o.canvas);let u=new t({attributes:{aPosition:[-100,-100,100,-100,100,100],aColor:[1,0,0,0,1,0,0,0,1],aUV:[0,0,1,0,1,1]}}),v=e.from({gl:{vertex:m,fragment:s},resources:{uTexture:c.source}}),r=new n({geometry:u,shader:v});r.position.set(400,300),o.stage.addChild(r),o.ticker.add(()=>{r.rotation+=.01})})();
