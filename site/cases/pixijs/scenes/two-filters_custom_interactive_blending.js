import{v as l,z as p}from"./lib/DA5CQGC6.js";import"./lib/DUFLWIOM.js";import"./lib/FY4XYE3D.js";import"./lib/2DFODSIV.js";import"./lib/HWHWLYR3.js";import"./lib/OPSF3WJY.js";import"./lib/4HYP57XZ.js";import"./lib/JAVEKFWP.js";import"./lib/4LKKINSL.js";import"./lib/GG2JKEJJ.js";import"./lib/NYTJNVD3.js";import"./lib/V5AUCAYP.js";import"./lib/7OWVYCJA.js";import"./lib/SSCCAM56.js";import{p as n,u as s,y as c}from"./lib/6YQL43ZV.js";import{K as a,g as r,q as u}from"./lib/AZHMHI4A.js";import"./lib/S4RLP4M2.js";var m=` precision highp float;
in vec2 vTextureCoord;
out vec4 finalColor;

uniform vec2 uMouse;
uniform vec4 uInputSize;
uniform vec4 uOutputFrame;
uniform float uTime;

void main() {
    vec2 screenPos = vTextureCoord * uInputSize.xy + uOutputFrame.xy;
    if (length(uMouse - screenPos) < 25.0) {
        finalColor = vec4(1.0, 1.0, 0.0, 1.0) * 0.7; //yellow circle, alpha=0.7
    } else {
        // blend with underlying image, alpha=0.5
        finalColor = vec4( sin(uTime), (uMouse.xy - uOutputFrame.xy) / uOutputFrame.zw, 1.0) * 0.5;
    }
}`;var v=`in vec2 aPosition;
out vec2 vTextureCoord;

uniform vec4 uInputSize;
uniform vec4 uOutputFrame;
uniform vec4 uOutputTexture;

vec4 filterVertexPosition( void )
{
    vec2 position = aPosition * uOutputFrame.zw + uOutputFrame.xy;
    
    position.x = position.x * (2.0 / uOutputTexture.x) - 1.0;
    position.y = position.y * (2.0*uOutputTexture.z / uOutputTexture.y) - uOutputTexture.z;

    return vec4(position, 0.0, 1.0);
}

vec2 filterTextureCoord( void )
{
    return aPosition * (uOutputFrame.zw * uInputSize.zw);
}

void main(void)
{
    gl_Position = filterVertexPosition();
    vTextureCoord = filterTextureCoord();
}`;(async()=>{let e=new l;await e.init({preference:"webgl",resizeTo:window}),document.body.appendChild(e.canvas);let d=await p.load("./assets/bg_grass.jpg"),t=new s(d);t.width=e.screen.width,t.height=e.screen.height,e.stage.addChild(t);let o=new n;o.filterArea=new u(100,100,e.screen.width-200,e.screen.height-200),e.stage.addChild(o);let i=new c({glProgram:new a({vertex:v,fragment:m}),resources:{localUniforms:{uMouse:{value:new r,type:"vec2<f32>"}}}});o.filters=[i],e.stage.hitArea=e.screen,e.stage.eventMode="static",e.stage.on("pointermove",f=>{i.resources.localUniforms.uniforms.uMouse.copyFrom(f.global)})})();
