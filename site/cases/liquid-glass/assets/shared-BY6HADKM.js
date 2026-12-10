import{a as Ge,d as ft,e as dt}from"./shared-YLS57YQU.js";import{e as ht}from"./shared-DUVSSGDN.js";import{B as Ye,v as D,z as mt}from"./shared-YHLRW3IL.js";var pt={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}};function vt(t){let e={type:t,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:pt.colorful};return t!=="center"?e:{...e,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:pt.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}}function nt(t){return t.anticipation+Math.max(t.travel*.6,t.linger+t.rimFade,t.linger+t.hairlineLinger+t.hairlineFade,t.particleLife)}function at(t,e,n,r){let a=(i,l,f)=>{let o=1-i;return 3*o*o*i*l+3*o*i*i*f+i*i*i};return i=>{if(i<=0)return 0;if(i>=1)return 1;let l=0,f=1;for(let o=0;o<24;o++){let s=(l+f)/2;a(s,t,n)<i?l=s:f=s}return a((l+f)/2,e,r)}}var xt=at(.22,1,.36,1),Oe=[.22,1,.36,1],gt=xt;function Ut(t){let e=t.easeX1??.22,n=t.easeY1??1,r=t.easeX2??.36,a=t.easeY2??1;return e===.22&&n===1&&r===.36&&a===1?xt:((e!==Oe[0]||n!==Oe[1]||r!==Oe[2]||a!==Oe[3])&&(Oe=[e,n,r,a],gt=at(Math.min(Math.max(e,0),1),n,Math.min(Math.max(r,0),1),a)),gt)}var bt=at(.42,0,.58,1),Y=(t,e,n)=>{let r=Math.min(Math.max((n-t)/(e-t),0),1);return r*r*(3-2*r)};function rt(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var Fe=60,zt=1.4,It=.22,Gt=.5,Ot=100,Nt=.45,qt=.2,Ht=.55;function wt(t,e,n,r,a,i,l){let f=nt(a),o=Math.min(Math.max(t,0),1)*f,s=o-a.anticipation,y=Y(0,Math.max(a.anticipation,.001),o),h=Math.min(Math.max(s/a.travel,0),1),b=Ut(a)(h),T=a.type==="center",L=a.type==="horizontal",R=T?1:zt,S=e.x+e.w/2,v=e.y+e.h/2,k=Math.min(e.w,e.h)/2,m=L?e.h:e.w,c=T?0:Math.max(0,m/2-k),p=L?Math.PI/2:0,W=Math.cos(p),F=Math.sin(p),B=0;if(!T&&i){let $=L?i.y-v:i.x-S;B=Math.min(Math.max($/Math.max(m/2,1),-1),1)}let H=B*m/2*a.orientation,N=B*a.orientation*Nt,J=p+N,Z=Y(0,.45,b),ue=Math.cos(J),j=Math.sin(J),G=0;for(let $=0;$<4;$++){let C=($&1?n:0)-S-H*W,te=($&2?r:0)-v-H*F;G=Math.max(G,Math.hypot((ue*C+j*te)*R,-j*C+ue*te))}let A=G+(a.swell+Fe)*R,X=1-Y(qt,Ht,h),V=k+Math.max(a.launchGap,0),U=s<0?V+a.inhale*(1-y):V+(A+Ot-V)*b,re=Math.min(Gt*Math.max(a.gatherGlow,0),1),ee=k-a.rimSoftness,oe=G+(a.rimSoftness+a.swell)*R,d=l??rt(),_=Y(0,.1,b);return d.ox=S+H*_*W,d.oy=v+H*_*F,d.tilt=p+N*_,d.spine=c*(1-Z),d.radius=U,d.moved=b,d.squash=1+(R-1)*Y(0,.5,b),d.time=o,d.energy=Y(0,.05,h)*X,d.swell=a.swell*Y(0,.3,b),d.width=n,d.height=r,d.gravity=a.pull*y*(1-Y(0,It,s)),d.glow=s<0?re*y:(re+(1-re)*Y(0,.07,h))*X,d.clearRadius=ee+(oe-ee)*bt((s-a.linger)/Math.max(a.rimFade,.01)),d.hairClearRadius=ee+(oe-ee)*bt((s-a.linger-a.hairlineLinger)/Math.max(a.hairlineFade,.01)),d.rim=a.rimStrength*Y(0,.1,h)*(1-Y(.9,1,o/f)),d.sparkle=Y(0,Math.max(a.anticipation,.001)*.35,o),d.flying=Math.max(s,0),d.launched=s>0,d.hasCleared=U>A,d.ring=T,d.sideways=L,d.hold=T?k:0,d}var ye=7,Xt=new Float32Array(ye*3),tt=(t,e,n)=>{let r=Math.sin(t*e+n)*43758.5453;return r-Math.floor(r)};function yt(t,e,n,r,a){let i=Math.max(e/2-r,0),l=Math.max(n/2-r,0),f=4*(i+l+.5*Math.PI*r),o=Xt;for(let s=0;s<ye;s++){let y=tt(s,12.9898,1.3),h=tt(s,78.233,4.1),b=tt(s,39.425,2.7),T=f*(s+.35*y)/ye+t*(-22+44*h)*(1+2*a),L=f/ye*(.2+.25*b),R=(.25+.3*a)*Math.sin(t*(1.1+1.2*y)*(1+a)+s*2.4);o[s*3]=T,o[s*3+1]=L,o[s*3+2]=(.2+2.6*h)*(1+R)}return o}var $t=.22,Yt=.3,Ve=(t,e,n)=>{let r=Math.sin(t*12.9898+e*78.233+n*37.719)*43758.5453;return r-Math.floor(r)};function Rt(t){let e=[];for(let n=0;n<Math.round(t.particleCount);n++){let r=n+1,a=l=>r*l%1,i=a(.5497004779);e.push({index:r,column:(a(.7548776662)*2-1)*.92,heading:a(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(a(.8191725134)),drift:15+50*a(.6710436067),sway:3+11*a(.4142135624),swayRate:2.5+3.5*a(.7320508076),twinkleRate:8+12*a(.2360679775),phase:a(.6180339887)*2*Math.PI,life:t.particleLife*(.4+.6*a(.6457513111)),size:t.particleSize*(.55+.45*i*i),brightness:.3+.7*a(.6055512755),hop:.16+.14*a(.1231056256),hopOffset:a(.472135955)})}return e}function Tt(t,e,n,r,a={x:0,y:0,a:0}){let i=.5+.5*Math.sin(e.time*t.twinkleRate+t.phase),l=t.brightness*(.7+.3*i),f=Math.min(Math.max(r.particleSpread,0),1),o=n.x+n.w/2,s=n.y+n.h/2;if(!e.launched){let m=e.time/t.hop+t.hopOffset,c=Math.floor(m),p=m-c,W=Y(0,.25,p)*(1-Y(.55,1,p)),F=1-Y(r.anticipation*.75,r.anticipation,e.time),B=e.sparkle*W*F*l*r.gatherDots;if(e.ring){let d=Ve(t.index,c,1)*2*Math.PI,_=Math.min(n.w,n.h)/2+r.particleGap+r.particleFlight,C=_+Math.max(r.particleReach-_,0)*Ve(t.index,c,2)-r.particleFlight*p*p;return a.x=o+Math.cos(d)*C,a.y=s+Math.sin(d)*C,a.a=B,a}let H=(e.sideways?n.h:n.w)/2,N=(e.sideways?n.w:n.h)/2,J=(Ve(t.index,c,1)*2-1)*(H+24),Z=r.particleGap+r.particleFlight,ue=Z+Math.max(r.particleReach-Z,0)*Ve(t.index,c,2),j=Math.min(n.w,n.h)/2,G=N+ue,A=Math.min(Math.max(J,-H+j),H-j),X=e.sideways?o+G:o+J,V=e.sideways?s+J:s-G,U=(e.sideways?o+N:o+A)-X,re=(e.sideways?s+A:s-N)-V,ee=Math.max(Math.hypot(U,re),1),oe=r.particleFlight*p*p;return a.x=X+U/ee*oe,a.y=V+re/ee*oe,a.a=B,a}let h=(1-Y(t.life*.55,t.life,e.flying))*l,b=t.sway*Math.sin(t.swayRate*e.flying+t.phase)*Math.min(e.flying/.25,1);if(e.ring){let m=Math.min(n.w,n.h)/2,c=m+((e.radius-m)*t.pace+t.drift*e.flying)*f,p=Math.cos(t.heading),W=Math.sin(t.heading);return a.x=e.ox+p*c-W*b,a.y=e.oy+W*c+p*b,a.a=h,a}let T=Math.min(n.w,n.h)/2,L=1+$t*e.moved*t.pace*f,R=t.column*(e.sideways?n.h:n.w)/2*L+b,S=(T+(e.radius-T)*t.pace*f)*(1-Yt*t.column*t.column)+t.drift*e.flying*f,v=Math.cos(e.tilt),k=Math.sin(e.tilt);return a.x=e.ox+v*R+k*S,a.y=e.oy+k*R-v*S,a.a=h,a}function Ke(t){let e=o=>{let s=o/255;return s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4)},[n,r,a]=[e(t[0]),e(t[1]),e(t[2])],i=Math.cbrt(.4122214708*n+.5363325363*r+.0514459929*a),l=Math.cbrt(.2119034982*n+.6806995451*r+.1073969566*a),f=Math.cbrt(.0883024619*n+.2817188376*r+.6299787005*a);return[.2104542553*i+.793617785*l-.0040720468*f,1.9779984951*i-2.428592205*l+.4505937099*f,.0259040371*i+.7827717662*l-.808675766*f]}var ot=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,Vt=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`,Kt=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,Zt=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform vec3 uLumps[${ye}];
out vec4 outColor;

const float coverZone = ${Fe.toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < ${ye}; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // \u2500\u2500\u2500 The two screens, through the swell (waveLens) \u2500\u2500\u2500
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // \u2500\u2500\u2500 The colour (waveBand) \u2500\u2500\u2500
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow((d - 30.0) / 50.0, 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow((d + 84.0) / 72.0, 2.0)));
  lab.yz *= 1.22;
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * exp(-pow((d + 8.0) / 26.0, 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    vec3 hair = mix(oklabToSRGB(rimLab), vec3(1.0), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition \u2014
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`,jt=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,Qt=`#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  outColor = vec4(vec3(1.0) * a * cov, a * cov);
}`;function Et(t,e,n){let r=t.createShader(e);if(t.shaderSource(r,n),t.compileShader(r),!t.getShaderParameter(r,t.COMPILE_STATUS))throw new Error(`${e===t.VERTEX_SHADER?"vertex":"fragment"} shader: ${t.isContextLost()?"context lost":t.getShaderInfoLog(r)}`);return r}function Ze(t,e,n){let r=t.createProgram();if(t.attachShader(r,Et(t,t.VERTEX_SHADER,e)),t.attachShader(r,Et(t,t.FRAGMENT_SHADER,n)),t.bindAttribLocation(r,0,"aPos"),t.bindAttribLocation(r,0,"aDot"),t.linkProgram(r),!t.getProgramParameter(r,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(r)||"link");let a=new Map;return{p:r,loc:l=>(a.has(l)||a.set(l,t.getUniformLocation(r,l)),a.get(l))}}var Jt=["uC0","uC1","uC2","uR0","uR1","uR2"],Re=7;function St(t){let e=t;return{w:e.naturalWidth||e.videoWidth||e.displayWidth||e.width||1,h:e.naturalHeight||e.videoHeight||e.displayHeight||e.height||1}}var je=class{constructor(e,n={}){this.canvas=e;this.alpha=!!n.alpha;let r=e.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!r,this.gl=r,!r){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=Ze(r,ot,Zt),this.blur=Ze(r,ot,Vt),this.copy=Ze(r,ot,Kt),this.dot=Ze(r,jt,Qt),this.quad=r.createBuffer(),r.bindBuffer(r.ARRAY_BUFFER,this.quad),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),r.STATIC_DRAW),this.dots=r.createBuffer()}canvas;gl;quad;dots;main;blur;copy;dot;screens={content:null,revealed:null};blank=null;sizePt={w:1,h:1};farBlur=-1;field=new Float32Array(19);dotsSize=0;pal=new Float32Array(27);palKey=null;ahead=new Float32Array(3);behind=new Float32Array(3);alpha;ok;get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(e){return!!this.screens[e]}texture(e,n,r,a=!1){let i=this.gl,l=i.createTexture();return i.bindTexture(i.TEXTURE_2D,l),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r?i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,r):i.texImage2D(i.TEXTURE_2D,0,i.RGBA,e,n,0,i.RGBA,i.UNSIGNED_BYTE,null),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,a?i.LINEAR_MIPMAP_LINEAR:i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),a&&i.generateMipmap(i.TEXTURE_2D),l}target(e,n){let r=this.gl,a=this.texture(e,n),i=r.createFramebuffer();return r.bindFramebuffer(r.FRAMEBUFFER,i),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,a,0),{tex:a,fb:i,w:e,h:n}}drop(e){e&&(this.gl.deleteTexture(e.tex),this.gl.deleteFramebuffer(e.fb))}quadDraw(e){let n=this.gl;n.useProgram(e.p),n.bindBuffer(n.ARRAY_BUFFER,this.quad),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n.drawArrays(n.TRIANGLE_STRIP,0,4)}blurred(e,n,r,a,i){let l=this.gl,f=n/this.sizePt.w,o=a*f,s=Math.max(1,Math.round(o/5)),y=Math.max(1,Math.round(n/s)),h=Math.max(1,Math.round(r/s)),b=i;(!b||b.w!==y||b.h!==h)&&(this.drop(b),b=this.target(y,h));let T=this.scratch(y,h);l.viewport(0,0,y,h),l.bindFramebuffer(l.FRAMEBUFFER,b.fb),l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,e),l.useProgram(this.copy.p),l.uniform1i(this.copy.loc("uTex"),0),l.uniform1f(this.copy.loc("uLod"),Math.log2(s)),this.quadDraw(this.copy);let L=o/s;return l.useProgram(this.blur.p),l.uniform1i(this.blur.loc("uTex"),0),l.uniform1f(this.blur.loc("uSigma"),Math.max(L,.01)),l.bindFramebuffer(l.FRAMEBUFFER,T.fb),l.bindTexture(l.TEXTURE_2D,b.tex),l.uniform2f(this.blur.loc("uStep"),1/y,0),this.quadDraw(this.blur),l.bindFramebuffer(l.FRAMEBUFFER,b.fb),l.bindTexture(l.TEXTURE_2D,T.tex),l.uniform2f(this.blur.loc("uStep"),0,1/h),this.quadDraw(this.blur),l.bindFramebuffer(l.FRAMEBUFFER,null),b}scratches=new Map;scratch(e,n){let r=`${e}x${n}`,a=this.scratches.get(r);return a||(a=this.target(e,n),this.scratches.set(r,a)),a}setScreen(e,n,r,a,i="content"){if(!this.ok)return;let l=this.gl,{w:f,h:o}=St(e);this.sizePt.w=n,this.sizePt.h=r;let s=this.screens[i];s&&(s.w!==f||s.h!==o)&&(this.dropScreen(s),s=null),s?(l.bindTexture(l.TEXTURE_2D,s.sharp),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,e),l.generateMipmap(l.TEXTURE_2D)):s={sharp:this.texture(f,o,e,!0),near:null,far:null,w:f,h:o},s.near=this.blurred(s.sharp,s.w,s.h,Re,s.near),s.far=this.blurred(s.sharp,s.w,s.h,Math.max(a,Re),s.far),this.screens[i]=s,this.farBlur=a}setSize(e,n){this.sizePt.w=Math.max(e,1),this.sizePt.h=Math.max(n,1)}clearScreen(e){this.ok&&(this.dropScreen(this.screens[e]),this.screens[e]=null)}dropScreen(e){e&&(this.gl.deleteTexture(e.sharp),this.drop(e.near),this.drop(e.far))}patchScreen(e,n,r,a){if(!this.ok)return;let i=this.screens[e];if(!i)return;let{w:l,h:f}=St(n);if(r<0||a<0||r+l>i.w||a+f>i.h)return;let o=this.gl;o.bindTexture(o.TEXTURE_2D,i.sharp),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.texSubImage2D(o.TEXTURE_2D,0,r,a,o.RGBA,o.UNSIGNED_BYTE,n),o.generateMipmap(o.TEXTURE_2D)}reblur(e){if(!this.ok)return;let n=this.screens[e];n&&(n.near=this.blurred(n.sharp,n.w,n.h,Re,n.near),n.far=this.blurred(n.sharp,n.w,n.h,Math.max(this.farBlur,Re),n.far))}setBlur(e){if(!(!this.ok||e===this.farBlur)){this.farBlur=e;for(let n of[this.screens.content,this.screens.revealed])n&&(n.far=this.blurred(n.sharp,n.w,n.h,Math.max(e,Re),n.far))}}clear(){if(!this.ok)return;let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let e=this.gl;this.blank=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.blank),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)}return this.blank}render(e,n,r,a,i={}){if(!this.ok)return;let l=this.screens.content;if(!l&&!this.alpha)return;if(!e&&this.alpha){this.clear();return}let f=i.same?l:this.screens.revealed??l,o=this.gl,s=this.canvas.width,y=this.canvas.height;o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,s,y),o.disable(o.BLEND);let h=this.main;o.useProgram(h.p);let b=l?null:this.blankTexture();for(let c=0;c<6;c++){let p=c<3?l:f,W=p?c%3===0?p.sharp:c%3===1?p.near.tex:p.far.tex:b;o.activeTexture(o.TEXTURE0+c),o.bindTexture(o.TEXTURE_2D,W),o.uniform1i(h.loc(Jt[c]),c)}o.uniform2f(h.loc("uSize"),this.sizePt.w,this.sizePt.h),o.uniform2f(h.loc("uPx"),s,y);let T=!!e;if(o.uniform1i(h.loc("uLive"),T?1:0),!e){o.uniform1i(h.loc("uRevealed"),0),this.quadDraw(h);return}let L=l?Math.min(Math.max(i.gain??1,0),1):0,R=e.energy*L,S=e.gravity*L,v=this.field;v[0]=e.ox,v[1]=e.oy,v[2]=e.spine,v[3]=e.radius,v[4]=e.squash,v[5]=e.time,v[6]=R,v[7]=e.swell,v[8]=e.width,v[9]=e.height,v[10]=S,v[11]=e.glow,v[12]=e.clearRadius,v[13]=e.rim,v[14]=e.tilt,v[15]=e.ring?1:0,v[16]=e.hold,v[17]=e.launched?1:0,v[18]=e.hairClearRadius,o.uniform1fv(h.loc("uF"),v);let k=R>0;o.uniform1i(h.loc("uContent"),e.hasCleared?0:1),o.uniform1i(h.loc("uRevealed"),e.launched?1:0),o.uniform1i(h.loc("uLens"),k||S>0?1:0),o.uniform1i(h.loc("uSame"),i.same||f===l?1:0),o.uniform1i(h.loc("uRound"),i.round?1:0),o.uniform1f(h.loc("uFloor"),Math.min(Math.max(i.floor??(this.alpha?0:1),0),1)),o.uniform1f(h.loc("uRelease"),Math.max(i.release??0,0)),o.uniform1f(h.loc("uAmplitude"),n.amplitude),o.uniform1f(h.loc("uLensWidth"),n.lensWidth),o.uniform1f(h.loc("uAberration"),n.aberration),o.uniform1f(h.loc("uBlur"),k?Math.max(n.blur,Re):0),o.uniform1f(h.loc("uBlurAhead"),n.blurAhead),o.uniform1f(h.loc("uBlurBehind"),n.blurBehind),o.uniform1f(h.loc("uNear"),Re);let m=Math.min(n.palette.colors.length,9);if(this.palKey!==n.palette){this.palKey=n.palette;for(let c=0;c<m;c++)this.pal.set(Ke(n.palette.colors[c]),c*3);this.ahead.set(Ke(n.palette.ahead)),this.behind.set(Ke(n.palette.behind))}if(o.uniform3fv(h.loc("uPal"),this.pal),o.uniform1i(h.loc("uPalCount"),Math.max(m,1)),o.uniform3fv(h.loc("uAhead"),this.ahead),o.uniform3fv(h.loc("uBehind"),this.behind),o.uniform1f(h.loc("uLead"),n.lead),o.uniform1f(h.loc("uTail"),n.tail),o.uniform1f(h.loc("uStrength"),n.strength),o.uniform1f(h.loc("uRimWidth"),n.rimWidth),o.uniform1f(h.loc("uRimSoftness"),n.rimSoftness),o.uniform1f(h.loc("uCorner"),n.cornerRadius),o.uniform1f(h.loc("uUneven"),n.rimUnevenness),o.uniform1f(h.loc("uPulse"),n.rimPulse),o.uniform1f(h.loc("uHairW"),n.hairlineWidth),o.uniform1f(h.loc("uHairO"),n.hairlineOpacity),o.uniform1f(h.loc("uHairWhite"),n.hairlineWhite),o.uniform3fv(h.loc("uLumps"),r),this.quadDraw(h),a&&a.count>0){let c=this.dot;o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o.useProgram(c.p),o.uniform2f(c.loc("uSize"),this.sizePt.w,this.sizePt.h);let p=s/this.sizePt.w;o.uniform1f(c.loc("uScale"),p),o.uniform1f(c.loc("uPoint"),Math.ceil((n.particleSize+1)*p)+2),o.bindBuffer(o.ARRAY_BUFFER,this.dots),this.dotsSize<a.data.length&&(o.bufferData(o.ARRAY_BUFFER,a.data.byteLength,o.DYNAMIC_DRAW),this.dotsSize=a.data.length),o.bufferSubData(o.ARRAY_BUFFER,0,a.data,0,a.count*3),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,3,o.FLOAT,!1,0,0),o.drawArrays(o.POINTS,0,a.count),o.disable(o.BLEND)}}prime(e,n,r,a,i={}){if(!this.ok)return;let l=this.gl;l.enable(l.SCISSOR_TEST),l.scissor(0,0,1,1),this.render(e,n,r,a,i),l.disable(l.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let e=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&e.deleteTexture(this.blank),this.blank=null;for(let n of this.scratches.values())this.drop(n);this.scratches.clear();for(let n of[this.main,this.blur,this.copy,this.dot])e.deleteProgram(n.p);e.deleteBuffer(this.quad),e.deleteBuffer(this.dots)}};var en=["top","bottom","left","right","center"],le={look:"wave",wave:{},letGo:240,from:"top",colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},tn=`
html[data-sweep] { view-transition-name: root !important; }
html[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }
html[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }
html[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }
html[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }
@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-sweep]::view-transition { pointer-events: none; }
html[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }
html[data-sweep]::view-transition-image-pair(*) { isolation: auto; }
html[data-sweep]::view-transition-old(*),
html[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-sweep]::view-transition-old(root) { z-index: 2; }
html[data-sweep]::view-transition-new(root) { z-index: 1; }
html[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }
html[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }
html[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }
html[data-sweep]::view-transition-old(sweep-lean),
html[data-sweep]::view-transition-old(sweep-band),
html[data-sweep]::view-transition-old(sweep-keep) { display: none; }
html[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }
`,At=200,Je=["pointerdown","wheel","keydown"],nn=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,an=`
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform float uProgress;    // 0..1 along the travel
uniform float uAlpha;
uniform float uTight;
uniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves
uniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin
uniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner
uniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)
uniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)
uniform float uLine;        // how thick the pale line at the front is, in pixels
uniform float uDots;        // how many specks of light the wake carries, 0..1
uniform float uDpr;
uniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens
uniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)
uniform float uUnderR;      // its corner radius, in pixels
uniform float uUnderA;      // 0..1, how much of it is still kept clear of the band
uniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)
uniform float uTones;       // how far the colours run across the band and along it
uniform float uStops;       // 1: four colours of its own, 0: the palette
uniform vec3  uC0;
uniform vec3  uC1;
uniform vec3  uC2;
uniform vec3  uC3;
uniform float uHue;
uniform float uBrightness;
uniform float uSwell;
uniform float uCurve;       // how far the ends trail the middle, in screen heights
uniform float uCenter;      // where the curve centres, 0..1 across
uniform vec3  uPalA;
uniform vec3  uPalB;
uniform vec3  uPalC;
uniform vec3  uPalD;

#define PI 3.14159265359

vec3 pal(float t) {
  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));
  // Four colours in a ring, each run into the next.
  float f = fract(t) * 4.0;
  float k = smoothstep(0.0, 1.0, fract(f));
  if (f < 1.0) return mix(uC0, uC1, k);
  if (f < 2.0) return mix(uC1, uC2, k);
  if (f < 3.0) return mix(uC2, uC3, k);
  return mix(uC3, uC0, k);
}

// The page under the band darkens a little while it leans in, least at the point it leans towards.
vec4 dusked(vec4 c) {
  if (uDusk <= 0.0) return c;
  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));
  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner
  // What a ring comes out from under is left clear: the band is drawn around it, not over it.
  float clear = 1.0;
  if (uUnder.z > 0.0) {
    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;
    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;
    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);
  }
  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);
  float cross = s.x;
  float unit = uRes.y;   // what d is measured in, in pixels
  float d;
  if (uFrom > 3.5) {
    // A ring: how far out from where it opened, in screen heights.
    d = distance(s * uRes, uOrigin) / uRes.y - pos;
  } else {
    // A band: away from the side it leaves, down the screen from the top.
    bool sideways = uFrom > 1.5;
    float axis = sideways ? s.x : s.y;
    if (sideways) cross = s.y;
    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;
    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;
    if (sideways) unit = uRes.x;

    // The ends trail the middle on a parabola.
    float c = (cross - uCenter) / 0.5;
    float cc = clamp(c, -1.0, 1.0);
    d = axis - pos + uCurve * cc * cc;
    // Measured square to the band, not along its travel: its slanted ends would come out thinner.
    // Past the end of the curve (a band centred on something near a side of the screen runs
    // straight from there on) the measure is let go over a quarter of the screen, not at once:
    // the band would change its width along a line.
    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;
    d /= sqrt(1.0 + bend * bend);
  }
  if (uWake > 0.5 && uStops > 0.5) {
    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,
    // then the deep one thinning out; ahead of it, a faint dark haze.
    float far = d * unit;
    vec2 at = s * uRes;
    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;
    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);
    float b = max(-far, 0.0) / (uWake * uneven);
    float a = max(far, 0.0) / (uWake * 0.3);
    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));
    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);
    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);
    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;
    float alpha = hazeA + wakeA;

    // Specks of light in the wake, each in a cell of its own, coming and going.
    vec2 cell = floor(at / (16.0 * uDpr));
    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;
    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));
    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));
    rgb = rgb * (1.0 - speck) + vec3(speck);
    alpha = alpha * (1.0 - speck) + speck;

    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.
    float behindIt = max(-d, 0.0);
    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);
    float age = clamp(behindIt / uLinger, 0.0, 1.0);
    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);
    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));
    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);
    rgb = rgb * (1.0 - rimA) + rimCol * rimA;
    alpha = alpha * (1.0 - rimA) + rimA;

    // The line at the front, over all of it.
    float line = 0.85 * exp(-far * far / (uLine * uLine));
    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;
    alpha = alpha * (1.0 - line) + line;

    float k = min(uAlpha, 1.0);
    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);
    return;
  }

  float band = exp(-d * d * uTight);

  // The slope of the crest, as if it stood up from the page: the colours turn with it.
  float slope = -2.0 * d * uTight * band;
  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));

  // A short, faint wake behind the crest, and a halo while it is mid-screen.
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;
  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);
  // The colour it leaves on the edges of the screen, where it has passed.
  vec2 px = s * uRes;
  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);
  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);
  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);

  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;
  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;
  // Several tones at once: the colours run across the band, front to back, and drift along it.
  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;
  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);
  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).
  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));
  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;

  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));
  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);
  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);

  // Weaker as it comes on and as it leaves the screen.
  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));
  float bodyA = intensity * uAlpha * entry;
  float high = band * uAlpha * entry * uSwell;
  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;
  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);
}`,ke;function Pt(){if(ke!==void 0)return ke;ke=null;let t=document.createElement("canvas"),e=t.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0});if(!e)return null;let n=(o,s)=>{let y=e.createShader(o);return y?(e.shaderSource(y,s),e.compileShader(y),y):null},r=n(e.VERTEX_SHADER,nn),a=n(e.FRAGMENT_SHADER,an),i=e.createProgram();if(!r||!a||!i)return null;if(e.attachShader(i,r),e.attachShader(i,a),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))return console.warn("[sweep] the band shader failed to compile",e.getShaderInfoLog(a)),null;e.useProgram(i),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);let l=e.getAttribLocation(i,"a");e.enableVertexAttribArray(l),e.vertexAttribPointer(l,2,e.FLOAT,!1,0,0);let f={};for(let o of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])f[o]=e.getUniformLocation(i,o);return t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",t.addEventListener("webglcontextlost",()=>{t.remove(),ke=void 0}),Mt(),ke={canvas:t,gl:e,at:f,hue:Math.random()*.4,born:performance.now()},ke}function Mt(){if(document.querySelector("style[data-sweep-css]"))return;let t=document.createElement("style");t.setAttribute("data-sweep-css",""),t.textContent=tn,document.head.appendChild(t)}function et(t){let e=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT),n=e.nextNode();for(;n;){let r=!0;if(!t.has(n)&&!n.hasAttribute("data-glass-gather")&&!n.hasAttribute("data-sweep-band")){let a=getComputedStyle(n),i=a.getPropertyValue("view-transition-name");i&&i!=="none"&&(n.setAttribute("data-sweep-unnamed",""),t.add(n)),r=a.display!=="none"}n=r?e.nextNode():rn(e)}}function rn(t){do if(t.nextSibling())return t.currentNode;while(t.parentNode());return null}function Ft(t){for(let e of t)e.removeAttribute("data-sweep-unnamed");t.clear()}var Ne,on=393*852,sn=9e6,ln={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function kt(){if(Ne!==void 0)return Ne;Ne=null;let t=document.createElement("canvas"),e=new je(t,{alpha:!0});if(!e.ok)return null;t.setAttribute("aria-hidden","true"),t.setAttribute("data-glass-skip",""),t.setAttribute("data-sweep-band",""),t.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";let n=()=>{let a=document.createElement("canvas");return a.setAttribute("aria-hidden","true"),a.setAttribute("data-glass-skip",""),a.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none",a},r={canvas:t,renderer:e,pictures:[n(),n()],cut:null};t.addEventListener("webglcontextlost",()=>{t.remove();for(let a of r.pictures)a.remove();Ne=void 0}),Mt();try{let a=document.createElement("style");a.setAttribute("data-sweep-cut",""),document.head.appendChild(a);let i=a.sheet;i&&(i.insertRule("html[data-sweep]::view-transition-old(root) {}",0),i.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}",1),r.cut=[i.cssRules[0],i.cssRules[1]])}catch{}return Ne=r,r}var un=t=>{let[e,n,r]=Lt(t);return[e*255,n*255,r*255]},Qe=(t,e,n)=>[t[0]+(e[0]-t[0])*n,t[1]+(e[1]-t[1])*n,t[2]+(e[2]-t[2])*n];function cn(t,e){if(t){let[r,a,i,l]=[0,1,2,3].map(f=>un(t[f%t.length]));return{colors:[a,i,r,l,a,Qe(i,l,.5),Qe(a,r,.5)],ahead:l,behind:r}}let n=r=>[0,1,2].map(a=>D(e.a[a]+e.b[a]*Math.cos(2*Math.PI*(e.c[a]*r+e.d[a])))*255);return{colors:[0,1,2,3,4,5,6].map(r=>n(r/7)),ahead:Qe(n(.2),[255,255,255],.45),behind:Qe(n(.7),[0,0,0],.3)}}function hn({point:t,keep:e,under:n,span:r,above:a,work:i,change:l,S:f,from:o,colors:s,taken:y,engine:h,w:b}){pe=!0;let T=e instanceof HTMLElement?e:null,L=T?.contains(document.activeElement)?document.activeElement:null;T&&(T.inert=!0);let R=()=>{!T||!T.inert||(T.inert=!1,L?.isConnected&&document.activeElement===document.body&&L.focus({preventScroll:!0}))},{canvas:S,renderer:v,pictures:k}=b,m=document.documentElement,c=innerWidth,p=innerHeight,W=y?.lean.canvas.isConnected?y:null,F=W?W.lean:st(t,r,e,a),B=W?.gather??0,H=W?.haze??0,N=_t(e,t,f.sink,B),J=()=>f.beat>0?Ce(f.beat):void 0,Z=o==="center",ue=Z?"center":o==="left"||o==="right"?"horizontal":"vertical",j=o==="right",G=o==="top",A=D(Math.sqrt(c*p/on),.6,2.2),X=c/A,V=p/A,U=vt(ue),re=U;for(let[u,x]of Object.entries({...ln,...f.wave}))typeof x=="number"&&Number.isFinite(x)&&(re[u]=x);U.palette=cn(s,f.palette),U.cornerRadius=0,U.hairlineWidth/=Math.sqrt(A),U.particleSize/=Math.sqrt(A);let ee=nt(U),oe=Rt(U),d={data:new Float32Array(oe.length*3),count:0},_=rt(),$={x:0,y:0,a:0},C=Z&&n?.isConnected?n.getBoundingClientRect():null,te=j?c-t.x:t.x,Ee=G?p-t.y:t.y,Q;if(Z)Q=C&&C.width>0?{x:C.left,y:C.top,w:C.width,h:C.height}:{x:te-29*A,y:Ee-29*A,w:58*A,h:58*A};else if(ue==="horizontal"){let u=Math.min(p*.5,240*A);Q={x:-20*A,y:Ee-u/2,w:40*A,h:u}}else{let u=Math.min(c-48*A,345*A);Q={x:te-u/2,y:p-20*A,w:u,h:40*A}}let qe={x:Q.x/A,y:Q.y/A,w:Q.w/A,h:Q.h/A},O=Math.min(2,devicePixelRatio||1,Math.sqrt(sn/(c*p))),be=Math.max(1,Math.round(c*O)),ve=Math.max(1,Math.round(p*O)),xe=u=>u.hasAttribute("data-glass-skip")||u===e,Se=(u,x)=>{let w=k[u];w.isConnected||document.body.appendChild(w),(w.width!==be||w.height!==ve)&&(w.width=be,w.height=ve);let P=w.getContext("2d");return P?(P.setTransform(j?-O:O,0,0,G?-O:O,j?be:0,G?ve:0),P.globalAlpha=1,P.fillStyle=mt(document.body),P.fillRect(0,0,c,p),ht(P,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:c,bottom:p},skip:xe}),v.setScreen(w,X,V,U.blur,x),!0):!1};S.width=be,S.height=ve,S.style.width=`${c}px`,S.style.height=`${p}px`,S.style.transform=j||G?`scale(${j?-1:1}, ${G?-1:1})`:"",v.clear();let Ae=(u=0,x=0)=>{let w=_.radius-Fe;if(w<=0)return"none";let P=[],z=(g,M)=>P.push(`${(g-u).toFixed(1)}px ${(M-x).toFixed(1)}px`);for(let[g,M]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])z(g*c,M*p);let I=Math.cos(_.tilt),E=Math.sin(_.tilt);for(let g=0;g<=56;g++){let M=g/56*Math.PI*2,q=((Math.cos(M)>=0?_.spine:-_.spine)+w*Math.cos(M))/_.squash,me=w*Math.sin(M),ze=(_.ox+I*q-E*me)*A,Ie=(_.oy+E*q+I*me)*A;z(j?c-ze:ze,G?p-Ie:Ie)}return`polygon(evenodd, ${P.join(", ")})`},Le=Fe+U.swell+12,ne="waiting",Be=performance.now(),_e=0,K=0,He=0,Pe=1,ie={gather:B,haze:H},fe=!1,ce=null,he=null,de=new Set,ge=()=>{for(let u of b.cut??[])u.style.clipPath=""},se=()=>{let u=!!ce&&!_.hasCleared;ce?.skipTransition(),F?.end(),F=null,R(),u&&fe&&(fe=!1,Se(1,"content"))},Me=u=>{se(),u instanceof PointerEvent&&u.isPrimary&&u.button===0&&Bt(u)},we=()=>{ce=null,he?.cancel(),he=null,ge();for(let u of Je)removeEventListener(u,Me,!0);m.removeAttribute("data-sweep"),Ft(de),e?.removeAttribute("data-sweep-kept"),ne==="run"&&se()},De=()=>{He=performance.now(),Pe=ie.gather,ne="run"},Xe=u=>u.catch(()=>{}).then(()=>{se(),fe=!1,Se(0,"content"),requestAnimationFrame(De)}),We=()=>{ne="turn",F?.still(),Se(0,"content"),document.body.appendChild(S),et(de),m.setAttribute("data-sweep",""),C&&e?.setAttribute("data-sweep-kept","");let u=Promise.resolve(),x=!1,w=document.startViewTransition(async()=>{u=Promise.resolve().then(l),x=!await Promise.race([u.then(()=>!0,()=>!0),Ce(At).then(()=>!1)]),x||(fe=Se(1,"revealed"),et(de))});ce=w,w.finished.catch(()=>{}).then(we),w.ready.then(()=>{if(x){w.skipTransition(),Xe(u);return}if(C)try{he=m.animate({opacity:[1,0]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"}),he.pause()}catch{}for(let P of Je)addEventListener(P,Me,{capture:!0,passive:!0});De()},()=>{Xe(u)})},Ue=()=>{F?.end(),F=null,N.end(),ce?.skipTransition(),ge(),v.lost||v.clear(),S.remove(),pe=!1,R()};Promise.all([i,Ce(f.gather)]).then(J).then(()=>{_e=performance.now(),K=ie.gather,ne="snap"},Ue);let $e=C?Math.max(...[C.left,C.right].flatMap(u=>[C.top,C.bottom].map(x=>Math.hypot(u-(C.left+C.width/2),x-(C.top+C.height/2))))):0;return h.drive(()=>{if(!pe)return!1;let u=performance.now(),{gather:x,haze:w}=ie;if(ne==="waiting"||ne==="snap"){let P=D((u-Be)/(f.gather+f.beat));if(x=B+Math.max(0,f.hold-B)*ae(P)*P,w=H,ne==="snap"){let z=Math.max(f.strike,K),I=z>0?f.snap*(1-K/z):0,E=I>0?D((u-_e)/I):1;if(x=K+(z-K)*Ct(E),w=H+(1-H)*ae(E),E>=1)return ie={gather:x,haze:w},F?.lean(x,w),N.to(x),We(),!0}}else if(ne==="run"){if(v.lost)return Ue(),!1;let P=u-He,z=D(P/(ee*1e3)),I=Math.max(0,1-P/Math.max(1,f.letGo))**2;if(x=Pe*I,w=Math.min(1,Pe)*I,z>=1)return Ue(),!1;if(wt(z,qe,X,V,U,null,_),ce){if(_.hasCleared)se();else if(b.cut){b.cut[0].style.clipPath=Ae();let g=F?.canvas.getBoundingClientRect();b.cut[1].style.clipPath=g?Ae(g.left,g.top):""}he&&(he.currentTime=ae(D((_.radius*A-$e-24)/(.3*p)))*1e3)}let E=0;for(let g of oe)Tt(g,_,qe,U,$),!($.a<=.002)&&(d.data[E*3]=$.x,d.data[E*3+1]=$.y,d.data[E*3+2]=Math.floor(g.size*10)+Math.min($.a,.999),E++);d.count=E,v.setSize(X,V),v.setBlur(U.blur),v.render(_,U,yt(z*ee,X,V,0,U.rimPulse),d,{floor:0,gain:1,round:!0,same:!fe,release:fe?Le:0})}return ie={gather:x,haze:w},F?.lean(x,w),N.to(x),!0}),!0}var ae=t=>t*t*(3-2*t),Ct=t=>1-(1-t)**3,Lt=t=>{let e=t.replace("#",""),n=parseInt(e.length===3?e.replace(/./g,"$&$&"):e,16)||0;return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]},Ce=t=>new Promise(e=>setTimeout(e,t));function Bt(t){let e=a=>{if(r(),a.target!==document.documentElement)return;let i=document.elementFromPoint(t.clientX,t.clientY);!(i instanceof HTMLElement)||i===document.documentElement||(a.stopImmediatePropagation(),i.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({preventScroll:!0}),i.click())},n=setTimeout(()=>r(),1500),r=()=>{clearTimeout(n),removeEventListener("click",e,!0)};addEventListener("click",e,!0)}function mn({zone:t,along:e,lag:n,center:r,sideways:a,far:i}){let o=n+t,s=Math.ceil((o+t+1.5*e)/4),y=s*4,h=document.createElement("canvas");h.width=a?s:96,h.height=a?96:s;let b=h.getContext("2d");if(!b)return null;let T=b.createImageData(h.width,h.height);for(let S=0;S<96;S++){let v=D(((S+.5)/96-r)/.5,-1,1),k=o-n*v*v;for(let m=0;m<s;m++){let c=D(((m+.5)*4-k+t)/(2*t)),p=i?s-1-m:m;T.data[(a?S*h.width+p:p*h.width+S)*4+3]=Math.round(255*c*c*(3-2*c))}}b.putImageData(T,0,0);let L=h.toDataURL("image/png"),R=new Image;return R.src=L,R.decode?.().catch(()=>{}),{url:L,length:y,crest:o,read:R}}var pe=!1,it=()=>typeof document<"u"&&!document.hidden&&typeof document.startViewTransition=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches,st=(t,e,n,r)=>dt(t,{span:e??Math.min(innerWidth,innerHeight),keep:n,above:r,skip:n&&(a=>a===n)});function _t(t,e,n,r){let a=n>0&&t instanceof HTMLElement?t:null;if(!a)return{to:f=>{},end:()=>{}};let i=a.getBoundingClientRect(),l={origin:a.style.transformOrigin,transform:a.style.transform};return a.style.transformOrigin=`${e.x-i.left}px ${e.y-i.top}px`,{to:f=>{a.style.transform=`scale(${(1/(1+n*Ge.pull*Math.max(0,f-r))).toFixed(4)})`},end:()=>{a.style.transformOrigin=l.origin,a.style.transform=l.transform}}}var Te=null;function Rn({at:t,keep:e,under:n=e,span:r,above:a,tune:i,work:l,change:f,...o}){let s={...le,...i},y=o.from??s.from,h=o.colors!==void 0?o.colors:s.colors,b=Te;Te=null;let T=it()&&!pe?Ye():null,L=T&&s.look==="wave"?kt():null;if(T&&L)return hn({point:t,keep:e,under:n,span:r,above:a,work:l,change:f,S:s,from:y,colors:h?.length?h:null,taken:b,engine:T,w:L});let R=T&&Pt();if(!T||!R)return b?.lean.end(),!1;pe=!0;let S=e instanceof HTMLElement?e:null,v=S?.contains(document.activeElement)?document.activeElement:null;S&&(S.inert=!0);let{canvas:k,gl:m,at:c}=R,p=document.documentElement,W=innerWidth,F=innerHeight,B=Math.min(2,devicePixelRatio||1),H=b?.lean.canvas.isConnected?b:null,N=H?H.lean:st(t,r,e,a),J=H?.gather??0,Z=H?.haze??0,ue=_t(e,t,s.sink,J),j=()=>s.beat>0?Ce(s.beat):void 0,G=h?.length?h:null,A=y==="center",X=y==="left"||y==="right",V=y==="bottom"||y==="right",U=s.wake>0&&!!G,re=Math.max(.2,s.linger),ee=U?re:Math.max(.2,Math.sqrt(4.6/s.tight)),oe=Math.hypot(Math.max(t.x,W-t.x),Math.max(t.y,F-t.y))/F,d=A?{start:0,end:oe+ee}:{start:-.2,end:1+ee+s.curve},_=D(X?t.y/F:t.x/W),$=(u,x)=>{let w=V?1-x:x;return X?[w*W,u*F]:[u*W,w*F]},C=(u,x=0,w=0)=>{let P=d.start+(d.end-d.start)*u,z=[],I=(E,g)=>z.push(`${(E-x).toFixed(1)}px ${(g-w).toFixed(1)}px`);if(A){let E=[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]];for(let[g,M]of E)I(g*W,M*F);for(let g=0;g<=48;g++){let M=g/48*Math.PI*2;I(t.x+Math.cos(M)*P*F,t.y+Math.sin(M)*P*F)}return`polygon(evenodd, ${z.join(", ")})`}for(let E=0;E<=32;E++){let g=-.02+1.04*E/32,M=D((g-_)/.5,-1,1);I(...$(g,P-s.curve*M*M))}return I(...$(1.02,P+3)),I(...$(-.02,P+3)),`polygon(${z.join(", ")})`},te=X?W:F,Ee=A?0:Math.max(0,s.soft)*.5*te/Math.sqrt(s.tight),Q=Ee>0?mn({zone:Ee,along:te,lag:s.curve*te,center:_,sideways:X,far:V}):null,qe=((A?oe:1+s.curve+Ee/te)-d.start)/(d.end-d.start);k.width=Math.round(W*B),k.height=Math.round(F*B),k.style.width=`${W}px`,k.style.height=`${F}px`,m.viewport(0,0,k.width,k.height),m.uniform2f(c.uRes,k.width,k.height),m.uniform1f(c.uTight,s.tight),m.uniform2f(c.uTravel,d.start,d.end),m.uniform1f(c.uHue,R.hue),m.uniform1f(c.uBrightness,p.getAttribute("data-theme")==="dark"?s.dim:s.brightness),m.uniform1f(c.uSwell,s.swell),m.uniform1f(c.uCurve,s.curve),m.uniform1f(c.uCenter,_),m.uniform1f(c.uFrom,en.indexOf(y)),m.uniform2f(c.uOrigin,t.x*B,t.y*B),m.uniform1f(c.uEdge,s.edge*B),m.uniform1f(c.uTones,s.tones),m.uniform1f(c.uWake,s.wake*B),m.uniform1f(c.uLine,Math.max(.5,s.line)*B),m.uniform1f(c.uDots,s.dots),m.uniform1f(c.uDpr,B),m.uniform1f(c.uLinger,re);let O=A&&n?n.getBoundingClientRect():null,be=()=>{let u=n?.isConnected?n.getBoundingClientRect():null;if(!n||!u||u.width<=0)return;let x=Math.min(u.width/2,u.height/2,parseFloat(getComputedStyle(n).borderTopLeftRadius)||0);m.uniform4f(c.uUnder,(u.left+u.width/2)*B,(u.top+u.height/2)*B,u.width/2*B,u.height/2*B),m.uniform1f(c.uUnderR,x*B)};m.uniform4f(c.uUnder,0,0,0,0),O&&be();let ve=O?Math.max(Math.hypot(O.left-t.x,O.top-t.y),Math.hypot(O.right-t.x,O.top-t.y),Math.hypot(O.left-t.x,O.bottom-t.y),Math.hypot(O.right-t.x,O.bottom-t.y)):0,xe=[(ve+24)/(d.end*F),(ve+24)/(d.end*F)+.3/d.end].map(u=>D(u,0,.98)),Se=u=>1-ae(D((u-xe[0])/Math.max(.001,xe[1]-xe[0])));if(m.uniform1f(c.uStops,G?1:0),G)for(let u=0;u<4;u++)m.uniform3f(c[`uC${u}`],...Lt(G[u%G.length]));let{a:Ae,b:Le,c:ne,d:Be}=s.palette;m.uniform3f(c.uPalA,Ae[0],Ae[1],Ae[2]),m.uniform3f(c.uPalB,Le[0],Le[1],Le[2]),m.uniform3f(c.uPalC,ne[0],ne[1],ne[2]),m.uniform3f(c.uPalD,Be[0],Be[1],Be[2]),m.clearColor(0,0,0,0),m.clear(m.COLOR_BUFFER_BIT),document.body.appendChild(k);let _e=s.hold>=s.strike,K="waiting",He=performance.now(),Pe=0,ie=0,fe=0,ce=1,he=1,de={gather:J,haze:Z,progress:0,strength:0},ge=null,se=[],Me=new Set,we=()=>{ge?.skipTransition(),N?.end(),N=null},De=u=>{we(),u instanceof PointerEvent&&u.isPrimary&&u.button===0&&Bt(u)},Xe=()=>{ge=null;for(let u of se)u.cancel();se=[];for(let u of Je)removeEventListener(u,De,!0);p.removeAttribute("data-sweep"),Ft(Me),e?.removeAttribute("data-sweep-kept"),K==="run"&&we()},We=()=>{fe=performance.now(),ce=de.strength,he=de.gather,K="run"},Ue=()=>{K="turn",N?.still(),et(Me),p.setAttribute("data-sweep",""),O&&e?.setAttribute("data-sweep-kept","");let u=Promise.resolve(),x=!1,w=document.startViewTransition(async()=>{u=Promise.resolve().then(f),x=!await Promise.race([u.then(()=>!0,()=>!0),Ce(At).then(()=>!1)]),x||et(Me)});ge=w,w.finished.catch(()=>{}).then(Xe),w.ready.then(()=>{if(x){w.skipTransition(),u.catch(()=>{}).then(()=>{we(),requestAnimationFrame(We)});return}let P=(g,M=0,q=0)=>{try{let me=p.animate({clipPath:[C(0,M,q),C(1,M,q)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:g});me.pause(),se.push(me)}catch{}},z=(g,M=0,q=0)=>{if(!Q)return!1;try{let me=Wt=>{let ut=(d.start+(d.end-d.start)*Wt)*te-Q.crest,ct=V?te-ut-Q.length:ut;return X?`${(ct-M).toFixed(1)}px ${-q}px`:`${-M}px ${(ct-q).toFixed(1)}px`},ze=X?`${Q.length}px ${F}px`:`${W}px ${Q.length}px`,Ie=`url("${Q.url}")`,lt=p.animate({maskImage:[Ie,Ie],maskSize:[ze,ze],maskRepeat:["no-repeat","no-repeat"],maskPosition:[me(0),me(1)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:g});return lt.pause(),se.push(lt),!0}catch{return!1}},I=(g,M=0,q=0)=>{z(g,M,q)||P(g,M,q)};I("::view-transition-old(root)");let E=N?.canvas.getBoundingClientRect();if(E&&I("::view-transition-new(sweep-lean)",E.left,E.top),O)try{let g=p.animate({opacity:[1,1,0,0],offset:[0,xe[0],xe[1],1]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"});g.pause(),se.push(g)}catch{}for(let g of Je)addEventListener(g,De,{capture:!0,passive:!0});We()},()=>u.catch(()=>{}).then(()=>{we(),We()}))},$e=()=>{N?.end(),N=null,ue.end(),ge?.skipTransition(),k.remove(),pe=!1,S&&(S.inert=!1,v?.isConnected&&document.activeElement===document.body&&v.focus({preventScroll:!0}))};return Promise.all([l,Ce(s.gather)]).then(j).then(()=>{Pe=performance.now(),ie=de.gather,K="snap"},$e),T.drive(()=>{if(!pe)return!1;let u=performance.now(),{gather:x,haze:w,progress:P,strength:z}=de,I={along:0,ring:0};if(K==="waiting"||K==="snap"){let E=D((u-He)/(s.gather+s.beat));if(x=J+Math.max(0,s.hold-J)*ae(E)*E,w=_e?Math.max(Z,Math.min(1,x)):Z,z=(_e?1:.55)*ae(E),P=s.peek*ae(E),K==="snap"){let g=Math.max(s.strike,ie),M=g>0?s.snap*(1-ie/g):0,q=M>0?D((u-Pe)/M):1;x=ie+(g-ie)*Ct(q),w=Z+(1-Z)*ae(q),z=Math.max(z,ae(q)),q>=1&&Ue()}}else if(K==="run"){let E=u-fe,g=D(E/s.run),M=Math.max(0,1-E/s.release)**2;x=he*M,w=Math.min(1,he)*M;let q=s.rippleRun>0?D(E/s.rippleRun):1;I={along:Ge.peek+(1-Ge.peek)*(1-(1-q)**2.4),ring:s.ripple*(1-q)**1.2*ae(D(E/s.ramp))},P=s.peek+(1-s.peek)*(1-(1-g)**2.4),z=(U?1-ae(D((g-.7)/.3)):(1-g)**1.2)*(ce+(1-ce)*ae(D(E/s.ramp)));for(let me of se)me.currentTime=D(P)*1e3;if(ge&&P>=qe&&we(),g>=1)return $e(),!1}return de={gather:x,haze:w,progress:P,strength:z},N?.lean(x,w),ue.to(x),N?.ripple(I.along,I.ring),m.uniform1f(c.uTime,(u-R.born)/1e3),m.uniform1f(c.uProgress,P),m.uniform1f(c.uAlpha,D(z*s.alpha,0,1.5)),m.uniform1f(c.uUnderA,K==="run"?Se(P):1),m.uniform1f(c.uDusk,D(s.dusk)*D(x)),O&&be(),m.clear(m.COLOR_BUFFER_BIT),m.drawArrays(m.TRIANGLE_STRIP,0,4),!0}),!0}function Dt(t,e=le.from){let n=t.getBoundingClientRect(),r=e==="center"&&t.matches('[role="slider"]'),a={x:r?n.right-n.height/2:n.left+n.width/2,y:n.top+n.height/2},i=0;for(let y of document.querySelectorAll("[data-sweep-above]"))i=Math.max(i,y.getBoundingClientRect().bottom);let l=i<a.y?i:0,f=e==="top"?{x:a.x,y:l}:e==="bottom"?{x:a.x,y:innerHeight}:e==="left"?{x:0,y:a.y}:e==="right"?{x:innerWidth,y:a.y}:a,o=e==="center"&&i<a.y?(a.y-i)/Ge.reach:1/0,s=r&&t.querySelector('[data-glass-slide="disc"]')||t;return{at:f,keep:t.closest("[data-sweep-keep]")??t,under:s,span:Math.min(innerWidth,innerHeight,o),above:l,from:e}}function fn(t,e=le.from){if(typeof window>"u")return()=>{};let n=0,r=0,a=!1,i=[()=>{if(!t?.isConnected)return;let{at:o,keep:s,span:y,above:h}=Dt(t,e);ft(o,{span:y??Math.min(innerWidth,innerHeight),keep:s,above:h,skip:s&&(b=>b===s)})},()=>{le.look==="wave"&&kt()?null:Pt()}],l=()=>{if(a)return;let o=!pe&&!Te&&it()&&Ye()?i.shift():void 0;if(o){try{o()}catch{}i.length&&f()}},f=()=>{typeof requestIdleCallback=="function"?r=requestIdleCallback(l,{timeout:2e3}):n=window.setTimeout(l,120)};return f(),()=>{a=!0,window.clearTimeout(n),r&&typeof cancelIdleCallback=="function"&&cancelIdleCallback(r)}}function Tn(t,e=le.from){let n=!1,r=!1,a=null,i=()=>{},l=()=>{},f=typeof window<"u"&&le.warm>0?window.setTimeout(()=>{l=fn(t,e)},le.warm):0,o=()=>{window.clearTimeout(f),l()},s=()=>{a&&Te===a&&(Te=null,a.lean.end()),a=null},y=()=>{if(a&&Te!==a)a=null;else{let R=D(Number(t.getAttribute("aria-valuenow"))/100||0);if(!a&&R>0&&le.drag>0){let{at:S,keep:v,span:k,above:m}=Dt(t,e),c=st(S,k,v,m);c?a=Te={lean:c,gather:0,haze:0}:n=!1}if(a&&(R<=0&&!n||!a.lean.canvas.isConnected)&&(s(),n=!1),a){let S=R**Math.max(.05,le.dragCurve);return a.gather=le.drag*S,a.haze=le.dragHaze*S,a.lean.lean(a.gather,a.haze),!0}if(n)return!0}return r=!1},h=()=>{if(n=!0,o(),r||!it()||pe)return;let R=Ye();R&&(r=!0,i=R.drive(y))},b=()=>{n=!1},T=["pointerdown","keydown"],L=["pointerup","pointercancel","keyup","blur"];for(let R of T)t.addEventListener(R,h);for(let R of L)t.addEventListener(R,b);return()=>{for(let R of T)t.removeEventListener(R,h);for(let R of L)t.removeEventListener(R,b);o(),i(),s()}}export{le as a,Rn as b,Dt as c,Tn as d};
