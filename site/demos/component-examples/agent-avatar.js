import{b as y}from"./shared/chunk-MOJSXWGI.js";import"./shared/chunk-WM4LBDW2.js";import"./shared/chunk-4QZETBGL.js";import{a as I,c as $,d as v}from"./shared/chunk-VWSG2LUX.js";import{d as p}from"./shared/chunk-QZVURIQP.js";var N=p($());var u=p(I(),1);var g=p(v());function A({options:e,value:r,onChange:t,className:s=""}){let l=e.indexOf(r);return(0,g.jsxs)("div",{className:`relative inline-grid h-8 select-none rounded-full bg-line/60 p-0.5 ${s}`,style:{gridTemplateColumns:`repeat(${e.length}, 1fr)`},role:"tablist",children:[(0,g.jsx)("span",{"aria-hidden":!0,className:`absolute inset-y-0.5 rounded-full bg-surface shadow-hairline
          transition-transform duration-200`,style:{width:`calc((100% - 4px) / ${e.length})`,left:2,transform:`translateX(${l*100}%)`,transitionTimingFunction:"cubic-bezier(0.23, 1, 0.32, 1)"}}),e.map(c=>(0,g.jsx)("button",{role:"tab","aria-selected":c===r,onClick:()=>t(c),className:`relative z-10 rounded-full px-3 text-[13px] font-medium
            transition-colors duration-150
            ${c===r?"text-ink":"text-ink-3 hover:text-ink-2"}`,children:c},c))]})}var a=p(v(),1),T="cubic-bezier(0.23,1,0.32,1)";function O(e){let r=2166136261;for(let t=0;t<e.length;t++)r^=e.charCodeAt(t),r=Math.imul(r,16777619);return r>>>0}function z(e){let r=e;return()=>{r=r+1831565813|0;let t=Math.imul(r^r>>>15,1|r);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var R=[{name:"Blueberry",h:258,c:.2,orb:[268,255,285,330],ol:.72,oc:.17,bgL:.94},{name:"Pistachio",h:145,c:.15,orb:[145,130,35,170],ol:.82,oc:.15,bgL:.96},{name:"Sherbet",h:45,c:.17,orb:[45,30,75,20],ol:.78,oc:.16,bgL:.95},{name:"Bubblegum",h:355,c:.17,orb:[355,330,15,250],ol:.74,oc:.17,bgL:.95},{name:"Ube",h:296,c:.17,orb:[295,270,330,250],ol:.7,oc:.17,bgL:.93},{name:"Lemon",h:98,c:.16,orb:[98,90,75,105],ol:.86,oc:.16,bgL:.95},{name:"Mint",h:172,c:.12,orb:[172,160,200,145],ol:.8,oc:.13,bgL:.95},{name:"Licorice",h:262,c:.012,orb:[262,262,262,262],ol:.22,oc:.01,bgL:.92}];function C(e,r){let t=z(O(`${e.trim().toLowerCase()||"agent"}\xB7${r}`)),s=R[Math.floor(t()*R.length)];for(let c=0;c<4;c++)t();let l=t()*100;return{flavor:s,seed:l}}function W(){let[e,r]=(0,u.useState)(!1);return(0,u.useEffect)(()=>{let t=window.matchMedia("(prefers-reduced-motion: reduce)");r(t.matches);let s=()=>r(t.matches);return t.addEventListener("change",s),()=>t.removeEventListener("change",s)},[]),e}var B=`
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform float u_seed;
uniform vec3 u_bg;
uniform vec3 u_c0;
uniform vec3 u_c1;
uniform vec3 u_c2;
uniform vec3 u_c3;
const int N = 16;
const float CAM = 5.0;
const float FILL = 0.94; // the sphere's share of the canvas

float rnd(float n) { return fract(sin(n * 127.1 + u_seed * 311.7) * 43758.5453); }

vec3 palette(float k) {
  return k < 0.3 ? u_c0 : k < 0.55 ? u_c1 : k < 0.8 ? u_c2 : u_c3;
}

/* a bright studio: white above, the flavour's tint below, one softbox */
vec3 env(vec3 d) {
  vec3 c = mix(u_bg * 0.86, vec3(1.0), smoothstep(-0.7, 0.75, d.y) * 0.75);
  float box = smoothstep(0.5, 0.0, length((d.xy - vec2(-0.45, 0.62)) * vec2(1.0, 1.7)));
  return c + vec3(box) * 0.35;
}

/* ball i: xyz = centre inside the unit sphere, w = radius. They fill
 * the whole volume, right out to the glass, and swirl around a tilted
 * axis \u2014 inner balls a little faster. */
vec4 ball(float i, float t) {
  float r = mix(0.08, 0.3, pow(rnd(i * 1.7), 1.5));
  float reach = (0.96 - r) * pow(rnd(i * 2.3), 0.45);
  float el = (rnd(i * 3.1) * 2.0 - 1.0) * 1.3;
  float az = rnd(i * 4.7) * 6.2832 + t * (0.25 + 0.45 * (1.0 - reach));
  vec3 c = reach * vec3(cos(el) * cos(az), sin(el) * 0.9, cos(el) * sin(az));
  float tilt = -0.45;
  c.yz = vec2(c.y * cos(tilt) - c.z * sin(tilt), c.y * sin(tilt) + c.z * cos(tilt));
  return vec4(c, r);
}

/* Colour comes from absorption: light passing through a ball loses
 * the colours it doesn't share, more so the further it travels, so a
 * ball is deepest through its middle and pale at its edge. A thin
 * bright line marks each edge. Absorption multiplies, so the order the
 * balls are met in doesn't matter. */
vec3 trace(vec3 ro, vec3 rd, float t) {
  vec3 T = vec3(1.0);
  vec3 rim = vec3(0.0);
  vec3 glow = vec3(0.0);
  for (int k = 0; k < N; k++) {
    float i = float(k);
    vec4 b = ball(i, t);
    vec3 v = b.xyz - ro;
    float tca = dot(v, rd);
    if (tca < 0.0) continue;
    float d = sqrt(max(dot(v, v) - tca * tca, 0.0));
    float soft = 0.003 + 0.03 * max(0.0, -b.z - 0.35);
    if (d > b.w + soft) continue;
    float cov = smoothstep(b.w + soft, b.w - soft, d);
    vec3 col = palette(rnd(i * 5.3));
    float chord = 2.0 * sqrt(max(b.w * b.w - d * d, 0.0));
    vec3 absorb = pow(max(col, vec3(0.03)), vec3(2.0 * chord / (0.3 + b.w)));
    T *= mix(vec3(1.0), absorb, cov);
    /* glass also scatters a little of its own colour back out, so
     * overlaps stay luminous instead of going dark */
    glow += col * (1.0 - absorb) * 0.32 * cov;
    float edge = exp(-pow((b.w - d) / (0.035 * b.w + soft + 0.0015), 2.0));
    rim += mix(col, vec3(1.0), 0.7) * edge * 0.18 * cov;
    /* each ball is a little glass sphere too: it reflects the studio,
     * mostly toward its edge, with a small highlight up and left */
    vec3 q = ro + rd * (tca - sqrt(max(b.w * b.w - d * d, 0.0)));
    vec3 nb = normalize(q - b.xyz);
    float fb = pow(1.0 - abs(dot(nb, -rd)), 3.0);
    vec3 Lb = normalize(vec3(-0.5, 0.65, 0.6));
    rim += (env(reflect(rd, nb)) * fb * 0.32 + vec3(pow(max(dot(reflect(rd, nb), Lb), 0.0), 70.0)) * 0.45) * cov * T;
  }
  /* leave through the back of the glass */
  float tb = -dot(ro, rd) + sqrt(max(dot(ro, rd) * dot(ro, rd) - dot(ro, ro) + 1.0, 0.0));
  vec3 pb = ro + rd * tb;
  vec3 out_ = refract(rd, -normalize(pb), 1.8);
  if (dot(out_, out_) < 0.5) out_ = reflect(rd, -normalize(pb));
  vec3 behind = mix(u_bg, env(out_), 0.45);
  return behind * T + glow * T + rim;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / (0.5 * u_res.y);
  float screenR = CAM / sqrt(CAM * CAM - 1.0);
  vec2 p = uv * (screenR / FILL);
  float px = 2.0 / u_res.y * (screenR / FILL);
  float alpha = smoothstep(screenR + px, screenR - px, length(p));
  if (alpha <= 0.0) { gl_FragColor = vec4(0.0); return; }

  vec3 ro = vec3(0.0, 0.0, CAM);
  vec2 pc = p * min(1.0, screenR * 0.999 / max(length(p), 1e-5));
  vec3 rd = normalize(vec3(pc, 0.0) - ro);
  float b = dot(ro, rd);
  float th = -b - sqrt(max(b * b - dot(ro, ro) + 1.0, 0.0));
  vec3 p1 = ro + rd * th;
  vec3 n = normalize(p1);
  float facing = max(dot(-rd, n), 0.0);

  /* strong refraction, split per channel for colour fringing */
  vec3 col;
  vec3 rR = refract(rd, n, 1.0 / 1.77);
  vec3 rG = refract(rd, n, 1.0 / 1.8);
  vec3 rB = refract(rd, n, 1.0 / 1.83);
  col.r = trace(p1, rR, u_time).r;
  col.g = trace(p1, rG, u_time).g;
  col.b = trace(p1, rB, u_time).b;

  vec3 refl = env(reflect(rd, n));
  float fres = 0.04 + 0.96 * pow(1.0 - facing, 5.0);
  col = mix(col, refl, fres);
  col += vec3(1.0) * pow(1.0 - facing, 4.0) * 0.55;
  vec3 L = normalize(vec3(-0.5, 0.65, 0.6));
  col += vec3(1.0) * pow(max(dot(reflect(rd, n), L), 0.0), 220.0) * 0.6;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);
}
`,P=`
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;function L(e,r,t){let s=r*Math.cos(t*Math.PI/180),l=r*Math.sin(t*Math.PI/180),c=(e+.3963377774*s+.2158037573*l)**3,i=(e-.1055613458*s-.0638541728*l)**3,b=(e-.0894841775*s-1.291485548*l)**3,d=[4.0767416621*c-3.3077115913*i+.2309699292*b,-1.2684380046*c+2.6097574011*i-.3413193965*b,-.0041960863*c-.7034186147*i+1.707614701*b],m=n=>{let o=Math.min(1,Math.max(0,n));return o<=.0031308?12.92*o:1.055*o**(1/2.4)-.055};return[m(d[0]),m(d[1]),m(d[2])]}var M=(()=>{let e=null,r=null,t={},s=!1,l=new Set,c=0,i=0;function b(){if(e||s)return!!e;if(r=document.createElement("canvas"),e=r.getContext("webgl",{premultipliedAlpha:!0,preserveDrawingBuffer:!0,antialias:!1}),!e)return s=!0,!1;let n=(x,E)=>{let _=e.createShader(x);return e.shaderSource(_,E),e.compileShader(_),_},o=e.createProgram();if(e.attachShader(o,n(e.VERTEX_SHADER,P)),e.attachShader(o,n(e.FRAGMENT_SHADER,B)),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))return s=!0,e=null,!1;e.useProgram(o);let f=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,f),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let h=e.getAttribLocation(o,"a_pos");e.enableVertexAttribArray(h),e.vertexAttribPointer(h,2,e.FLOAT,!1,0,0);for(let x of["u_res","u_time","u_seed","u_bg","u_c0","u_c1","u_c2","u_c3"])t[x]=e.getUniformLocation(o,x);return!0}function d(n){if(!e||!r)return;let o=n.canvas.width;o&&((r.width<o||r.height<o)&&(r.width=Math.max(r.width,o),r.height=Math.max(r.height,o)),e.viewport(0,0,o,o),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.uniform2f(t.u_res,o,o),e.uniform1f(t.u_time,n.time),e.uniform1f(t.u_seed,n.seed),e.uniform3fv(t.u_bg,n.bg),n.colors.forEach((f,h)=>e.uniform3fv(t[`u_c${h}`],f)),e.drawArrays(e.TRIANGLES,0,3),n.ctx.clearRect(0,0,o,o),n.ctx.drawImage(r,0,r.height-o,o,o,0,0,o,o),n.dirty=!1)}function m(n){let o=i?Math.min(.1,(n-i)/1e3):0;i=n;for(let f of l)f.time+=o*f.speed,f.visible&&(f.speed>0||f.dirty)&&d(f);c=l.size?requestAnimationFrame(m):0}return{add(n){return b()?(l.add(n),c||(i=0,c=requestAnimationFrame(m)),!0):!1},remove(n){l.delete(n)}}})();function q({a:e,size:r,state:t,reduced:s}){let l=(0,u.useRef)(null),c=(0,u.useRef)(null),i=e.flavor,b=s?0:t==="Working"?3.2:1;return(0,u.useEffect)(()=>{let d=l.current,m=d?.getContext("2d");if(!d||!m)return;let n=Math.min(2,window.devicePixelRatio||1);d.width=d.height=Math.round(r*n);let o={canvas:d,ctx:m,seed:e.seed,bg:L(i.bgL,i.c*.35,i.h),colors:i.orb.map(h=>L(i.ol,i.oc,h)),speed:0,time:e.seed*40,visible:!0,dirty:!0};if(c.current=o,!M.add(o))return;let f=new IntersectionObserver(([h])=>{o.visible=h.isIntersecting,o.dirty=!0});return f.observe(d),()=>{f.disconnect(),M.remove(o),c.current=null}},[e,i,r]),(0,u.useEffect)(()=>{c.current&&(c.current.speed=b,c.current.dirty=!0)},[b]),(0,a.jsxs)("span",{className:`absolute inset-0 block ${t==="Waiting"&&!s?"p-fa-hop":""}`,children:[(0,a.jsx)("span",{className:"absolute rounded-full",style:{left:"20%",right:"20%",bottom:"0%",height:"10%",background:`radial-gradient(closest-side, oklch(${Math.min(.7,i.ol)} ${i.oc} ${i.orb[0]} / 0.4), transparent)`,filter:`blur(${r*.02}px)`}}),(0,a.jsx)("span",{className:"absolute inset-[3%] rounded-full",style:{background:`radial-gradient(circle at 40% 35%, oklch(${Math.min(.99,i.bgL+.04)} ${i.c*.3} ${i.h}), oklch(${i.ol} ${i.oc} ${i.orb[0]}))`}}),(0,a.jsx)("canvas",{ref:l,"aria-hidden":!0,className:"absolute inset-0 block h-full w-full"})]})}function S({name:e,salt:r=0,size:t,state:s="Idle"}){let l=(0,u.useMemo)(()=>C(e,r),[e,r]),c=W(),i=Math.max(6,Math.min(12,Math.round(t*.16)));return(0,a.jsxs)("span",{role:"img","aria-label":`${e}'s avatar`,"data-state":s,className:"p-fa relative inline-block shrink-0 align-middle",style:{width:t,height:t},children:[(0,a.jsx)(q,{a:l,size:t,state:s,reduced:c}),(0,a.jsx)("span",{"aria-hidden":!0,className:"absolute rounded-full bg-orange transition-opacity duration-200",style:{top:t*.17-i/2,left:t*.83-i/2,width:i,height:i,boxShadow:`0 0 0 ${t<28?1.5:2}px var(--surface)`,opacity:s==="Waiting"?1:0,transitionTimingFunction:T}})]})}var w=["Idle","Working","Waiting"],D={Idle:"Idle \xB7 watching the shop",Working:"Working \xB7 restocking pistachio",Waiting:"Waiting for you \xB7 approve the order"},U=[{name:"Scoop Ops",state:"Idle"},{name:"Flavor Lab",state:"Idle"},{name:"Books",state:"Waiting"},{name:"Freezer Watch",state:"Working"},{name:"Weekend Planner",state:"Idle"}],G=`
  .p-fa-hop { animation: p-fa-hop 1800ms ${T} infinite; }
  @keyframes p-fa-hop {
    0%, 60%, 100% { transform: translateY(0); }
    25% { transform: translateY(-4%); }
  }
  @media (prefers-reduced-motion: reduce) {
    .p-fa-hop { animation: none; }
  }
`;function J(){return(0,a.jsxs)("svg",{width:"13",height:"13",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,children:[(0,a.jsx)("path",{d:"M16 3h5v5"}),(0,a.jsx)("path",{d:"M4 20 21 3"}),(0,a.jsx)("path",{d:"M21 16v5h-5"}),(0,a.jsx)("path",{d:"M15 15l6 6"}),(0,a.jsx)("path",{d:"M4 4l5 5"})]})}function k(e){let[r,t]=(0,u.useState)("Idle"),[s,l]=(0,u.useState)(0),[c,i]=(0,u.useState)(!0),b="Scoop Ops",d=(0,u.useMemo)(()=>C(b,s),[s]);(0,u.useEffect)(()=>{if(!c)return;let n=setTimeout(()=>t(o=>w[(w.indexOf(o)+1)%w.length]),3200);return()=>clearTimeout(n)},[c,r]);let m=()=>i(!1);return(0,a.jsxs)("div",{className:"w-full max-w-[480px] rounded-window bg-surface p-4 shadow-card",onPointerDown:m,onKeyDown:m,children:[(0,a.jsx)("style",{children:G}),(0,a.jsxs)("div",{className:"flex flex-wrap items-end gap-x-5 gap-y-1",children:[[28,44,104].map(n=>(0,a.jsxs)("div",{className:"flex flex-col items-center gap-1.5",children:[(0,a.jsx)(S,{name:b,salt:s,size:n,state:r}),(0,a.jsx)("span",{className:"font-mono text-[10.5px] text-ink-3 tabular-nums",children:n})]},n)),(0,a.jsxs)("div",{className:"mb-5 min-w-0 flex-[1_1_170px]",children:[(0,a.jsxs)("div",{className:"flex items-center gap-1.5",children:[(0,a.jsx)("span",{className:"truncate text-[13px] font-medium text-ink",children:b}),s>0&&(0,a.jsxs)("span",{className:"font-mono text-[11px] text-ink-3 tabular-nums",children:["#",s]})]}),(0,a.jsx)("p",{"aria-live":"polite",className:"mt-0.5 truncate text-[12px] text-ink-3",children:D[r]}),(0,a.jsxs)("p",{className:"mt-1.5 truncate text-[11.5px] text-ink-3",children:[d.flavor.name," marble"]})]})]}),(0,a.jsxs)("div",{className:"mt-3 flex flex-wrap items-center justify-between gap-2",children:[(0,a.jsx)(A,{options:w,value:r,onChange:n=>{m(),t(n)},className:"[&_button]:text-[12px] [&_button]:focus-visible:outline-none [&_button]:focus-visible:ring-2 [&_button]:focus-visible:ring-accent"}),(0,a.jsxs)(y,{size:"sm",onClick:()=>{m(),l(n=>n+1)},className:"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",children:[(0,a.jsx)(J,{}),"Shuffle"]})]}),(0,a.jsx)("div",{className:"mt-4 flex flex-wrap justify-center gap-x-1 gap-y-3 border-t border-line pt-4",children:U.map(n=>(0,a.jsxs)("div",{className:"flex min-w-16 flex-1 flex-col items-center gap-2 text-center",children:[(0,a.jsx)(S,{name:n.name,size:48,state:n.state}),(0,a.jsx)("span",{className:"text-[11.5px] leading-tight text-ink-2",children:n.name})]},n.name))})]})}var F=p(v());(0,N.createRoot)(document.getElementById("root")).render((0,F.jsx)(k,{}));
