import{M as J,S as oe,c as f,f as ae,i as te,v as re,E as d,m as ie,g as de,j as m,N as v,F as ne,a as p,h as Y,d as se,e as le,s as ce}from"../_virtual_settings-Dj9Si3MY.js";import{k as me,b as U,m as fe,n as ue,o as _,M as H,w as Se,h as u,p as V,g as pe,d as M,q as I,r as ge,l as he,s as xe,V as ye}from"../Vector-Cb7WlWYR.js";import{l as E}from"../loop-BnVIixJW.js";import{C as ke}from"../CodeSignal-DMzoJTXD.js";import{d as be}from"../delay-CCC-nZUW.js";import{c as P}from"../createRef--IEqUXug.js";function G(a){return me().root.spawn(a)}function ve(a){var e;return!!((e=a.prototype)!=null&&e.isClass)}const Ce=Symbol.for("@motion-canvas/2d/fragment");function we(a,e,o){const{ref:r,children:t,...l}=e,c=Array.isArray(t)?t.flat():t;if(a===Ce)return c;if(ve(a)){const g=new a({...l,children:c,key:o});return r==null||r(g),g}else return a({...l,ref:r,children:c,key:o})}function Te(a,e){const o=a;return r=>we(o,{...e,...r})}let O;O??(O=new J("asset-code",!1));O.loadData({version:0,shared:{background:null,range:[0,null],size:{x:1920,y:1080},audioOffset:0},preview:{fps:60,resolutionScale:2},rendering:{fps:60,resolutionScale:2,colorSpace:"srgb",exporter:{name:"@motion-canvas/core/image-sequence",options:{fileType:"image/png",quality:100,groupByScene:!1}}}});const Fe=O;let A;A??(A=new J("intro",!1));A.loadData({version:1,timeEvents:[{name:"code",targetTime:2.411543904648698},{name:"data",targetTime:2.921374590988686},{name:"zoom_code",targetTime:4.321374590988686},{name:"zoom_data",targetTime:8.062151394841486},{name:"zoom_out",targetTime:12.138454937880653},{name:"binary",targetTime:15.712978136542317},{name:"bits",targetTime:16.204899357366447},{name:"triangle",targetTime:18.580661152462735},{name:"circle",targetTime:20.180661152462736},{name:"useful",targetTime:23.28104754267131},{name:"hide",targetTime:27.382833432303418}],seed:3073416149});const Be=A;var ze=Object.defineProperty,Re=(a,e,o,r)=>{for(var t=void 0,l=a.length-1,c;l>=0;l--)(c=a[l])&&(t=c(e,o,t)||t);return t&&ze(e,o,t),t};class K extends oe{constructor(e){super(e),this.progress=f(0),G(E(()=>{this.progress(this.progress()+ue().deltaTime)}))}draw(e){this.requestFontUpdate(),e.save(),this.applyStyle(e),this.applyText(e),e.font=this.styles.font,e.textBaseline="top";const o=this.computedSize();e.translate(o.x/-2,o.y/-2);const r=new U(50,80),t=o.div(r).ceiled,l=new ae(1),c=this.progress(),g=this.reveal();for(let n=-1;n<=t.x;n++){const B=l.floatArray(t.y);for(let h=-1;h<=t.y;h++){const x=Math.floor(c);let C,y;y=r.y*(h+1-c%1),C=B[(h+x)%t.y]>.5?1:0;const S=new U(n,h+1).sub(t.div(2)).div(t.x).magnitude;e.globalAlpha=fe(-.05,.05,0,1,g.x-S),e.fillText(C>.5?"1":"0",r.x*n,y)}}e.restore()}}Re([te(0),re()],K.prototype,"reveal");const Me="#d27e99",Pe={drawHooks:{token(a,e,o,r,t){a.fillStyle=r,a.globalAlpha*=_(.32,1,t),a.fillText(e,o.x,o.y)}},fill:Me,fontFamily:"JetBrains Mono",lineHeight:"150%",fontSize:28},D=Te(ke,Pe),De=`#version 300 es
precision highp float;

in vec2 screenUV;
in vec2 sourceUV;
in vec2 destinationUV;

out vec4 outColor;

uniform float time;
uniform float deltaTime;
uniform float framerate;
uniform int frame;
uniform vec2 resolution;
uniform sampler2D sourceTexture;
uniform sampler2D destinationTexture;
uniform mat4 sourceMatrix;
uniform mat4 destinationMatrix;
#define PI 3.1415926535897932384626433832795

uniform mat3x3 codeMatrix;
uniform vec4 codeFill;
uniform vec4 codeStroke;
uniform vec4 codeBg;
uniform mat3x3 dataMatrix;
uniform vec4 dataFill;
uniform vec4 dataStroke;
uniform vec4 dataBg;
uniform vec4 background;
uniform float backgroundSd;
uniform float codeRadius;
uniform float dataRadius;
uniform float order;
uniform float morph;
uniform float shape;
uniform float blur;

float sdCircle(vec2 p, float r)
{
    return length(p) - r;
}

float sdTriangle(vec2 p, float r)
{
    const float k = sqrt(3.0);
    p.x = abs(p.x) - r;
    p.y = p.y + r/k;
    if( p.x+k*p.y>0.0 ) p = vec2(p.x-k*p.y,-k*p.x-p.y)/2.0;
    p.x -= clamp( p.x, -2.0*r, 0.0 );
    return -length(p)*sign(p.y);
}

float sdShape(vec2 p, float morph) {
    float circle = sdCircle(p, 270.0);
    float triangle = sdTriangle(p, 200.0) - 80.0;
    return mix(circle, triangle, morph);
}

vec4 mixSdfBlur(vec4 from, vec4 to, float edge, float blur) {
    return mix(
        from,
        to,
        smoothstep(-blur, blur, edge)
    );
}

vec4 mixSdf(vec4 from, vec4 to, float edge) {
    return mixSdfBlur(from, to, edge, 0.5);
}

float rand(vec2 co){
    return fract(sin(dot(co, vec2(12.9898, 78.233))) * 43758.5453);
}

void main() {
    vec4 text = texture(sourceTexture, sourceUV);

    vec3 screenPosition = vec3(resolution * vec2(screenUV.x, 1.0 - screenUV.y), 1.0);
    float dataSd = sdShape(-(dataMatrix * screenPosition).xy, 0.0 + max(0.0, shape));
    float codeSd = sdShape(-(codeMatrix * screenPosition).xy, 1.0 - max(0.0, -shape));

    if (order == 0.0) {
        float mixSd = mix(dataSd, codeSd, 0.5) - mix(200.0, 0.0, morph);
        dataSd = mix(dataSd, mixSd, morph);
        codeSd = mix(codeSd, mixSd, morph);

        float codeStrokeSd = codeSd - codeRadius;
        float dataStrokeSd = dataSd - dataRadius;

        float shapeSd = codeSd - dataSd;
        float shapeStrokeSd = codeStrokeSd - dataStrokeSd;

        vec4 shapeFillColor = mixSdfBlur(codeFill, dataFill, shapeSd, blur);
        vec4 shapeStrokeColor = mixSdfBlur(codeStroke, dataStroke, shapeStrokeSd, blur);

        shapeStrokeSd = codeStrokeSd - dataStrokeSd + (rand(screenUV) - 0.5) * blur * 0.05;
        vec4 shapeBgColor = mixSdfBlur(codeBg, dataBg, shapeStrokeSd, blur);

        outColor = mixSdf(shapeFillColor, shapeStrokeColor, min(codeSd, dataSd));
        outColor = mixSdf(outColor, shapeBgColor, min(codeStrokeSd, dataStrokeSd));
        outColor = mixSdf(background, outColor, backgroundSd - min(codeStrokeSd, dataStrokeSd));

        text = mixSdf(text, vec4(0.0), min(codeSd, dataSd));
        outColor.xyz = outColor.xyz * (1.0 - text.a) + shapeFillColor.xyz * 0.6 * text.a;

        return;
    }

    vec4 dataColor = mixSdf(dataFill, dataStroke, dataSd);
    vec4 codeColor = mixSdf(codeFill, codeStroke, codeSd);

    dataSd -= dataRadius;
    dataColor = mixSdf(dataColor, dataBg, dataSd);

    codeSd -= codeRadius;
    codeColor = mixSdf(codeColor, codeBg, codeSd);

    if (order > 0.0) {
        codeSd = max(0.0, codeSd);
    }
    if (order < 0.0) {
        dataSd = max(0.0, dataSd);
    }

    vec4 shapeColor = mixSdf(codeColor, dataColor, codeSd - dataSd);
    float shapeSd = min(dataSd, codeSd);

    outColor = mixSdf(background, shapeColor, backgroundSd - shapeSd);
}


//# sourceURL=gallery/asset-code/shaders/background.glsl`,s={main:new d("#14adec"),stroke:new d("#004b6b"),bg:new d("#002535")},i={main:new d("#dc1f65"),stroke:new d("#720029"),bg:new d("#370E1D")},b=ie(function*(a){const e=P(),o=P(),r=P(),t=P(),l=f(-1),c=f(-.2),g=f(0),n=de(()=>U.fromDegrees(g())),B=f(0),h=f(0),x=f(0),C=d.createSignal("#00000000"),y=f(0),S=d.createSignal(i.main),w=d.createSignal(i.stroke),T=d.createSignal(i.bg),j=f(40),k=d.createSignal(s.main),z=d.createSignal(s.stroke),R=d.createSignal(s.bg),q=f(150);a.add(m(ne,{children:[m(K,{reveal:c,fontSize:80,fontWeight:700,fontFamily:"JetBrains Mono",fill:"red",size:"100%",shaders:{fragment:De,uniforms:{blur:.5,background:C,backgroundSd:x,shape:y,codeFill:S,codeStroke:w,codeBg:T,dataFill:k,dataStroke:z,dataBg:R,order:l,dataRadius:q,codeRadius:j,dataMatrix:()=>new H(e().worldToLocal()),codeMatrix:()=>new H(o().worldToLocal()),edge:B,morph:h}}}),m(v,{children:m(v,{ref:e,x:()=>n().x*(a.width()/-4.3)})}),m(v,{x:()=>n().x*(a.width()/4.3),ref:ee=>G(E(()=>ee.rotation(0).rotation(360,8,he))),children:m(v,{ref:o})}),m(v,{ref:r,children:[m(D,{fontSize:32,fill:"white",code:`
       Data {
  number:    ,
  boolean:     ,
  array: [   ; 3]
}`}),m(D,{fontSize:32,highlighter:null,fontWeight:700,fill:s.main,code:`
struct       
          f32 
           bool 
          i32    
 `})]}),m(v,{ref:t,children:[m(D,{fontSize:32,fill:"white",code:`
   code() {
       {
       !update() {
           ;
    } 
  }
}`}),m(D,{fontSize:32,fontWeight:700,fill:i.main.brighten(.6),code:`
fn         
  loop  
    if            
      break 
          
     
 `})]})]})),r().absolutePosition(e().absolutePosition),r().absoluteScale(e().absoluteScale),r().opacity(()=>-n().y),t().absolutePosition(o().absolutePosition),t().absoluteScale(o().absoluteScale),t().opacity(()=>n().y);const L=f(-40),F=f(1);e().y(()=>L()*F()),e().scale(1e-4).rotation(o().absoluteRotation),o().scale(1e-4),yield*Se(.3),yield E(()=>p(L(40,2).back(2),q(40,2).back(2),o().rotation(0).rotation(120,2,xe).wait(2),j(150,2).back(2))),yield*u("code");const Q=yield p(o().scale(1,1.4,V),x(500,1.4,V));yield*u("data");const X=yield p(e().scale(1,1.4,V),B(1,1,pe));yield*Y(Q,X),x(1e4),yield*u("zoom_code"),e().scale(()=>_(1,.2,n().y)),o().scale(()=>_(1,.2,-n().y)),S(()=>d.lerp(i.main,i.stroke,M(0,1,n().y))),k(()=>d.lerp(s.main,s.stroke,M(0,1,n().y))),yield*p(g(90,2),F(0,2)),S(i.stroke),k(s.stroke),yield*u("zoom_data"),yield be(1,()=>l(1)),yield*g(270,2),yield*u("zoom_out"),S(()=>d.lerp(i.main,i.stroke,M(0,1,-n().y))),k(()=>d.lerp(s.main,s.stroke,M(0,1,-n().y))),yield*p(g(360,2),F(1,2)),yield*u("binary");const $="#141414",N="#242424",W="#aaa";l(0);const Z=yield p(o().parent().x(0,2),e().x(0,2),h(1,2),R($,2),T($,2),z(N,2),w(N,2),k(W,1.5),S(W,1.5),F(0,2));yield*u("bits"),yield c(1,4),yield*Y(Z),yield*u("triangle"),yield*p(y(1,1.6,I),R(i.bg,.3),T(i.bg,.3),z(i.stroke,.3),w(i.stroke,.3),k(i.main,.3),S(i.main,.3)),yield*u("circle"),yield*p(y(-1,1.6,I),R(s.bg,.3),T(s.bg,.3),z(s.stroke,.3),w(s.stroke,.3),k(s.main,.3),S(s.main,.3)),yield*u("useful"),yield*p(h(0,2),o().parent().x(a.width()/4.3,2),e().x(a.width()/-4.3,2),y(0,1),T(i.bg,2),w(i.stroke,2),S(i.main,2),F(1,2)),yield*u("hide"),x(640),C("#00000000"),ge(),yield*p(o().parent().y(a.height(),2),e().parent().y(-a.height(),2),x(100,2))});b.name="intro";Be.attach(b.meta);b.onReplaced??(b.onReplaced=new ye(b.config));const Ve=se({scenes:[b],experimentalFeatures:!0}),qe=le("asset-code",{core:"3.17.2",two:"3.17.2",ui:"3.17.2",vitePlugin:"3.17.2"},[],Ve,Fe,ce);export{qe as default};
