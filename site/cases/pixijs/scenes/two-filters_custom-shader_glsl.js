import{v as n,z as s}from"./lib/DA5CQGC6.js";import"./lib/DUFLWIOM.js";import"./lib/FY4XYE3D.js";import"./lib/2DFODSIV.js";import"./lib/HWHWLYR3.js";import"./lib/OPSF3WJY.js";import"./lib/4HYP57XZ.js";import"./lib/JAVEKFWP.js";import"./lib/4LKKINSL.js";import"./lib/GG2JKEJJ.js";import"./lib/NYTJNVD3.js";import"./lib/V5AUCAYP.js";import"./lib/7OWVYCJA.js";import"./lib/SSCCAM56.js";import{u as r,y as u}from"./lib/6YQL43ZV.js";import{K as i}from"./lib/AZHMHI4A.js";import"./lib/S4RLP4M2.js";var a=`in vec2 vTextureCoord;
in vec4 vColor;

uniform sampler2D uTexture;
uniform float uTime;

void main(void)
{
    vec2 uvs = vTextureCoord.xy;

    vec4 fg = texture2D(uTexture, vTextureCoord);


    fg.r = uvs.y + sin(uTime);


    gl_FragColor = fg;

}`;var m=`in vec2 aPosition;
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
}`;(async()=>{let e=new n;await e.init({resizeTo:window,hello:!0,preference:"webgl"}),document.body.appendChild(e.canvas);let p=await s.load("./assets/bg_grass.jpg"),t=r.from(p);t.width=e.screen.width,t.height=e.screen.height,e.stage.addChild(t);let o=new u({glProgram:new i({fragment:a,vertex:m}),resources:{timeUniforms:{uTime:{value:0,type:"f32"}}}});t.filters=[o],e.ticker.add(v=>{o.resources.timeUniforms.uniforms.uTime+=.04*v.deltaTime})})();
