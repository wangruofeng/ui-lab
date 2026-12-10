import{e as J}from"./shared-DUVSSGDN.js";import{B as F,v as b,z as Q}from"./shared-YHLRW3IL.js";var s={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},se=120,le=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,he=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uPage;
uniform vec2  uRes;     // the field, CSS px
uniform float uDpr;
uniform vec2  uO;       // the point, CSS px from the field's top left
uniform float uSpan;    // the length the lean is measured by, CSS px
uniform float uReach;   // where the field ends, CSS px from the point
uniform float uScale;   // 0..1, how hard the page moves, by the span
uniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)
uniform float uHaze;    // 0..1, how much the gather softens
uniform float uFront;   // the crest, CSS px from the point
uniform float uWidth;   // crest half-width, CSS px
uniform float uRing;    // 0..1, ripple strength (fades as it travels)
uniform vec2  uLean;    // the pull at the point, and the share of the span it fades over
uniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px
uniform float uSplit;   // how far apart the colours are read at the crest, CSS px
uniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)
uniform float uKeepR;   // its corner radius, CSS px

vec4 page(vec2 p, float lod) {
  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);
}

vec4 soft(vec2 p, float r) {
  if (r < 0.4) return page(p, 0.0);
  float lod = max(0.0, log2(r * uDpr / 5.0));
  vec4 acc = page(p, lod);
  for (int i = 1; i < 16; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);
  }
  return acc / 16.0;
}

void main() {
  vec2 px = vUV * uRes;
  vec2 d = px - uO;
  float dist = length(d);
  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);
  // The field ends where nothing is moved any more: past it the page itself shows.
  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);

  // Gather: read further out near the point, so the page there is drawn in towards it. The
  // softening rings it: the point is where something is about to stand, and the blur comes in around it.
  float near = exp(-dist / (uLean.y * uSpan));
  vec2 move = d * uGather * uLean.x * near;
  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);

  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the
  // surface ripples and springs flat. It runs out of the point, every way alike.
  float u = (dist - uFront) / uWidth;
  float crest = exp(-u * u);
  float trough = exp(-pow((u + 2.6) / 1.4, 2.0));
  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;
  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.
  blur += uWave.w * uScale * uRing * exp(-pow((u * 0.5 + 0.2) / 0.9, 2.0));

  move *= within;
  blur *= within;

  // The picture shows only where it differs from the page under it.
  float shown = smoothstep(0.2, 1.2, length(move) + blur);
  // What was pressed is left as it is, live: the page leans in around it.
  if (uKeep.z > 0.0) {
    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;
    shown *= smoothstep(-0.5, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);
  }
  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as
  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three
  // exponentials a pixel, and the compiler then rounds one value in two million another way.)
  if (shown <= 0.0) {
    outColor = vec4(0.0);
    return;
  }

  vec2 sp = px + move;
  vec4 col = soft(sp, blur);

  // A hairline of colour either side of the crest, as soft as the page around it.
  float split = crest * uRing * uSplit * uScale * within;
  if (split > 0.3) {
    float lod = max(0.0, log2(blur * uDpr / 5.0));
    col.r = page(sp + dir * split, lod).r;
    col.b = page(sp - dir * split, lod).b;
  }

  outColor = vec4(col.rgb * shown, shown);
}`,A=.19;function fe(r,t,l,h){let c=e=>e*r*Math.exp(-e/l)+t*Math.exp(-2*e/l);if(r*l/Math.E+t*Math.exp(-96/l)<A)return 0;if(c(h)>=A)return h;let o=Math.min(l,h);if(c(o)<A)return o;let a=h;for(let e=0;e<24;e++){let n=(o+a)/2;c(n)>=A?o=n:a=n}return a}var S;function ee(){if(S!==void 0)return S;S=null;let r=document.createElement("canvas"),t=r.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1}),l=document.createElement("canvas"),h=l.getContext("2d");if(!t||!h)return null;let c=(p,E)=>{let f=t.createShader(p);return f?(t.shaderSource(f,E),t.compileShader(f),f):null},o=c(t.VERTEX_SHADER,le),a=c(t.FRAGMENT_SHADER,he),e=t.createProgram();if(!o||!a||!e)return null;if(t.attachShader(e,o),t.attachShader(e,a),t.linkProgram(e),!t.getProgramParameter(e,t.LINK_STATUS)){for(let p of[o,a])t.getShaderParameter(p,t.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",t.getShaderInfoLog(p));return null}t.useProgram(e),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let n=t.getAttribLocation(e,"aPos");t.enableVertexAttribArray(n),t.vertexAttribPointer(n,2,t.FLOAT,!1,0,0),t.uniform1i(t.getUniformLocation(e,"uPage"),0);let i={};for(let p of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR"])i[p]=t.getUniformLocation(e,p);return r.setAttribute("aria-hidden","true"),r.setAttribute("data-glass-skip",""),r.setAttribute("data-glass-gather",""),r.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",r.addEventListener("webglcontextlost",()=>{w?.end(),S=null}),S={canvas:r,gl:t,at:i,tex:null,tw:0,th:0,picture:l,ctx:h},S}var w=null,G=r=>r*r*(3-2*r);function O(r,t,l,h){if(!ce())return null;let c=F(),o=ee();if(!c||!o)return null;let{canvas:a,gl:e,at:n,picture:i,ctx:p}=o,E=Math.max(120,t.span??s.span),f=E*s.reach,g=Math.max(0,Math.floor(r.x-f)),v=Math.max(0,Math.ceil(t.above??0),Math.floor(r.y-f)),_=Math.min(innerWidth,Math.ceil(r.x+f)),L=Math.min(innerHeight,Math.ceil(r.y+f)),M=_-g,y=L-v;if(M<8||y<8)return null;let x=Math.min(2,devicePixelRatio||1),W=w?.gather??0;w?.end();let I=u=>u.hasAttribute("data-glass-skip")||!!t.skip?.(u),C=!1,P=()=>{C=!1,p.setTransform(x,0,0,x,0,0),p.fillStyle=Q(document.body),p.fillRect(0,0,M,y),J(p,document.body,{origin:{left:g,top:v},region:{left:g,top:v,right:_,bottom:L},skip:I,onStale:()=>{C=!0}}),e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,i),e.generateMipmap(e.TEXTURE_2D)},te=()=>document.getAnimations().some(u=>{if(u.playState!=="running")return!1;let d=u.effect?.target;if(!d)return!1;for(let R=d;R;R=R.parentElement)if(I(R))return!1;let m=d.getBoundingClientRect();return m.width>0&&m.height>0&&m.right>g&&m.left<_&&m.bottom>v&&m.top<L});i.width=Math.round(M*x),i.height=Math.round(y*x),a.width=i.width,a.height=i.height,a.style.left=`${g}px`,a.style.top=`${v}px`,a.style.width=`${M}px`,a.style.height=`${y}px`,e.viewport(0,0,a.width,a.height),e.activeTexture(e.TEXTURE0),!o.tex||o.tw!==i.width||o.th!==i.height?(o.tex&&e.deleteTexture(o.tex),o.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,o.tex),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texStorage2D(e.TEXTURE_2D,Math.floor(Math.log2(Math.max(i.width,i.height)))+1,e.RGBA8,i.width,i.height),o.tw=i.width,o.th=i.height):e.bindTexture(e.TEXTURE_2D,o.tex),P();let K=performance.now(),X=b(E/600,.25,1),ne=.5*f/Math.sqrt(s.tight);e.uniform2f(n.uRes,M,y),e.uniform1f(n.uDpr,x),e.uniform2f(n.uO,r.x-g,r.y-v),e.uniform1f(n.uSpan,E),e.uniform1f(n.uReach,f),e.uniform1f(n.uScale,X),e.uniform1f(n.uWidth,ne);let B=s.pull,re=s.falloff*E,ae=(t.haze??s.haze)*X;e.uniform2f(n.uLean,B,s.falloff),e.uniform4f(n.uWave,t.haze??s.haze,s.crest,s.trough,s.wake),e.uniform1f(n.uSplit,s.split);let oe=t.keep&&parseFloat(getComputedStyle(t.keep).borderTopLeftRadius)||0,H="",N=()=>{let u=t.keep?.getBoundingClientRect(),d=u?`${u.left},${u.top},${u.width},${u.height}`:"";!u||d===H||(H=d,e.uniform4f(n.uKeep,u.left+u.width/2-g,u.top+u.height/2-v,u.width/2,u.height/2),e.uniform1f(n.uKeepR,Math.min(u.width/2,u.height/2,oe)))};e.uniform4f(n.uKeep,0,0,0,0),e.uniform1f(n.uKeepR,0),N();let ie=performance.now(),U=!1,V=()=>{},T=()=>{U||(U=!0,V(),removeEventListener("scroll",$,{capture:!0}),removeEventListener("resize",T),a.remove(),w===k&&(w=null))},$=()=>{h?.()||T()},k={end:T,gather:W};w=k;let z=!0,ue=()=>{if(U)return!1;let u=performance.now();h?.()||(C?P():u-K>=se&&(K=u,te()&&P())),t.keep?.isConnected&&!h?.()&&N();let d=l(u-ie,W,f);if(!d)return T(),!1;k.gather=d.gather;let m=d.ring>0?f:fe(Math.abs(d.gather)*B,Math.abs(d.haze)*ae,re,f);if(m<=0)return z||(z=!0,e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)),!0;z=!1,e.uniform1f(n.uGather,d.gather),e.uniform1f(n.uHaze,d.haze),e.uniform1f(n.uFront,d.front),e.uniform1f(n.uRing,d.ring),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT);let R=Math.max(0,Math.floor((r.x-g-m-1)*x)),q=Math.min(a.width,Math.ceil((r.x-g+m+1)*x)),Y=Math.max(0,Math.floor((r.y-v-m-1)*x)),D=Math.min(a.height,Math.ceil((r.y-v+m+1)*x)),j=q-R<a.width||D-Y<a.height;return j&&(e.enable(e.SCISSOR_TEST),e.scissor(R,a.height-D,Math.max(0,q-R),Math.max(0,D-Y))),e.drawArrays(e.TRIANGLES,0,3),j&&e.disable(e.SCISSOR_TEST),!0};return addEventListener("scroll",$,{capture:!0,passive:!0}),addEventListener("resize",T),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),document.body.appendChild(a),V=c.drive(ue),{end:T,canvas:a}}function ce(){return typeof window>"u"||document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches?!1:!!F()&&!!ee()}function me(r,t={}){let l=1,h=O(r,t,(c,o,a)=>{if(c<s.in){let f=c/s.in;return l=o+(1-o)*G(f)*f,{gather:l,haze:l,front:0,ring:0}}let e=c-s.in,n=b(e/s.run);if(n>=1)return null;let i=l*Math.max(0,1-e/s.release)**2,p=(s.peek+(1-s.peek)*(1-(1-n)**2.4))*a,E=(1-n)**1.2*G(b(e/s.ramp))*G(b(e/s.ringIn));return{gather:i,haze:i,front:p,ring:E}});return h&&h.end}function ge(r,t={}){w||O(r,t,()=>null)?.end()}var Z=2;function ve(r,t={}){let l=0,h=0,c=0,o=0,a=!1,e=O(r,t,(n,i,p)=>({gather:l,haze:h,front:c*p,ring:o}),()=>a);return e&&{lean:(n,i=n)=>{l=b(n,0,Z),h=b(i)},ripple:(n,i)=>{c=b(n),o=b(i,0,Z)},still:()=>{a=!0},end:e.end,canvas:e.canvas}}export{s as a,ce as b,me as c,ge as d,ve as e};
