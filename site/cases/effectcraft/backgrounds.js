import { patterns } from "./patterns.js";
// Original, seekable Canvas studies of the EffectCraft background presets.
const {cos,sin,abs,exp,min,max} = Math;
const tau = 2 * Math.PI;
const noise = i => {
  const n = sin(i * 213.51) * 7482.85;
  return n - Math.floor(n);
};

function aurora(art, frames) {
  const canvas = art.querySelector("canvas");
  canvas.width=960;
  canvas.height=540;
  const c = canvas.getContext("2d");
  return frame => {
    const p = tau * frame / frames;
    const sky = c.createLinearGradient(0,0,0,540);
    sky.addColorStop(0,"#03081e");
    sky.addColorStop(1,"#184267");
    c.fillStyle=sky;
    c.fillRect(0,0,960,540);
    for(let i=0;i<600;i++){
      c.fillStyle=i%9 ? "#b2cfff88" : "#fff";
      c.fillRect(noise(i)*960,noise(i+640)*480,1.3,1.3);
    }
    c.globalCompositeOperation="lighter";
    for(let k=0;k<2;k++){
      for(let x=-70;x<1060;x+=2) {
        const w=x/117+k*3;
        const y=235+k*68+51*sin(w+p)+28*cos(2*w-p)+16*sin(w*4+sin(p)*2);
        const h=178+86*cos(w*1.8+p)+35*noise(x);
        const intensity=0.25+0.16*sin(w*5+p)+0.12*noise(x)+0.1*cos(30*w+p);
        const g=c.createLinearGradient(0,y-h,0,y+18);
        g.addColorStop(0,"#6b31ef00");
        g.addColorStop(0.5,"#39bcaf38");
        g.addColorStop(0.88,"#34f796a6");
        g.addColorStop(1,"#00cd9900");
        c.strokeStyle=g;
        c.lineWidth=4;
        c.globalAlpha=max(0,intensity);
        c.beginPath();c.moveTo(x,y+18);c.lineTo(x+(x-480)*0.19,y-h);c.stroke();
      }
    }
    c.globalAlpha=1;
    c.globalCompositeOperation="source-over";
    for(let x=0;x<960;x++){
      const y=438+27*sin(x/96)+14*sin(x/26)+6*cos(x/9)-noise(x)*12;
      c.fillStyle="#050e20";
      c.fillRect(x,y,1,540-y);
    }
  };
}

// Two moving wave fields drive different transfer functions: a hot palette
// through the volume, or thin highlights along the zero contours.
function field(water) {
  return (art,frames) => {
    const canvas=art.querySelector("canvas");
    const w=canvas.width=512, h=canvas.height=288;
    const c=canvas.getContext("2d");
    const image=c.createImageData(w,h);
    const data=image.data;
    const palette=new Uint8ClampedArray(1024*4);
    for(let i=0;i<1024;i++) {
      const k=i/1023;
      const color=water ? [144*k,58+185*k,82+173*k] :
        [min(255,k*470),223*k**3,14+119*k**8];
      palette.set([...color,255],i*4);
    }
    const colors=new Uint32Array(palette.buffer), out=new Uint32Array(data.buffer);
    return frame => {
      const phase=tau*frame/frames;
      for(let y=0;y<h;y++) {
        const v=y/31;
        const shift=sin(v*1.1+phase);
        for(let x=0;x<w;x++) {
          const u=x/31;
          let a=u+0.55*shift, b=v+0.54*sin(u-phase);
          for(let j=0;j<3;j++){
            a+=0.45*cos(b*2.1+phase+j);
            b+=0.42*sin(a*1.8-phase-j);
          }
          const f=sin(a*2.3+b+phase)+cos(b*2.75-a-phase)+0.42*cos(a*4+b*5);
          const light=water ? 0.21+0.13*cos(a+b)+0.68*exp(-abs(f)*6) :
            0.06+0.94*(0.5+0.5*cos(f+phase+0.5*sin(a-b)));
          out[y*w+x]=colors[Math.floor(min(1,light)*1023)];
        }
      }
      c.putImageData(image,0,0);
    };
  };
}
export const backgroundScenes = {
  ...patterns,
  "aurora-veil": aurora,
  "magma-flow": field(false),
  "water-caustics": field(true),
};
