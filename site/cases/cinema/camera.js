// All sizes are in 960 × 540 stage units. Seek directly from the current frame.
const tau = 2 * Math.PI;
const {sin, cos, exp, abs, floor} = Math;
const rand = n => {
  const a = sin(n * 78.233 + 1.5) * 43758.5453;
  return a - floor(a);
};
const ease = t => (1 - cos(Math.PI * Math.max(0, Math.min(1, t)))) / 2;

function rect(c, color, x, y, w, h) {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
}
function disk(c, color, x, y, radius) {
  c.fillStyle = color;
  c.beginPath();
  c.arc(x, y, radius, 0, tau);
  c.fill();
}
function poly(c, color, points) {
  c.fillStyle = color;
  c.beginPath();
  for (const [x,y] of points) c.lineTo(x,y);
  c.fill();
}
function sky(c, a, b) {
  const gradient = c.createLinearGradient(0, 0, 0, 540);
  gradient.addColorStop(0, a);
  gradient.addColorStop(1, b);
  rect(c, gradient, 0, 0, 960, 540);
}
function label(c, text, x, y, size, color) {
  c.fillStyle = color;
  c.font = 'bold ' + size + 'px Arial';
  c.textAlign = 'center';
  c.fillText(text, x, y);
}
function shot(draw) {
  return (art, frames) => {
    const canvas = art.querySelector('canvas');
    const c = canvas.getContext('2d');
    canvas.width = 1440;
    canvas.height = 810;
    c.scale(1.5, 1.5);
    return frame => {
      c.save();
      c.clearRect(0, 0, 960, 540);
      draw(c, frame / (frames - 1));
      c.restore();
    };
  };
}

// Pre-render depth planes once, then change only their focus and camera offset.
function plane(draw) {
  const image = document.createElement('canvas');
  image.width = 1360;
  image.height = 620;
  const c = image.getContext('2d');
  c.translate(200,40);
  draw(c);
  return (ctx, dx, blur) => {
    ctx.save();
    if (blur > 0.15) ctx.filter = 'blur(' + blur + 'px)';
    ctx.drawImage(image, dx - 200, -40);
    ctx.restore();
  };
}

function rackFocus(art, frames) {
  const city = plane(c => {
    for (let i = -3; i < 20; i++) {
      const h = 85 + 210 * rand(i);
      const x = i * 67;
      rect(c, '#192340', x, 540-h, 65, h);
      for (let j = 0; j < 48; j++) {
        if (rand(i * 200 + j) < 0.52) continue;
        rect(c, j % 3 ? '#ffc184' : '#66ccdf', x + j%4 * 14 + 7, 549-h + floor(j/4)*21, 7, 12);
      }
    }
    rect(c, '#121a33', 624, 172, 124, 380);
    poly(c, '#121a33', [[610,172],[686,50],[762,172]]);
    disk(c, '#ffdfa0', 686, 244, 49);
    for (let i = 0; i < 12; i++) disk(c, '#322134', 686+42*sin(i*tau/12), 244+42*cos(i*tau/12), 2);
    c.strokeStyle = '#192340';
    c.lineWidth = 5;
    c.beginPath(); c.moveTo(655, 229); c.lineTo(686,244); c.lineTo(707,222); c.stroke();
    for (let x = 640; x < 740; x += 27) rect(c,'#ffa85e',x,320,11,91);
  });
  const near = plane(c => {
    rect(c,'#100f26',180,0,13,210);
    rect(c,'#100f26',384,0,13,210);
    rect(c,'#12152c',120,148,335,150);
    c.shadowBlur = 19;
    c.shadowColor = '#ff3060';
    c.lineWidth = 5;
    c.strokeStyle = '#ff5782';
    c.strokeRect(130,158,315,130);
    label(c,'OPEN',288,257,94,'#ffadbd');
    c.shadowBlur = 0;
    rect(c,'#0b1026',-200,437,1400,16);
    for (let i=-1; i<10; i++) rect(c,'#0b1026',i*140,453,14,95);
  });
  return shot((c,t) => {
    sky(c,'#111b43','#fb8777');
    const focus = ease((t-0.12)/0.26) - ease((t-0.64)/0.26);
    const move = cos(t*tau);
    city(c, move*14, 10*(1-focus));
    near(c, move*80, 15*focus);
  })(art,frames);
}

function whipPan(art, frames) {
  const station = plane(c => {
    for (let i = -2; i < 12; i++) {
      rect(c,'#344153',i*100,0,4,430);
      rect(c,'#96ffed',i*100+4,78,90,8);
      rect(c,'#22303e',i*100,124,98,230);
    }
    rect(c,'#32bfbc',-200,285,1400,22);
  });
  return shot((c,t) => {
    const p = ease((t-0.28)/0.35);
    const hit = Math.max(0,t-0.63);
    const x = p*2200 + 29*sin(59*hit)*exp(-12*hit);
    const speed = sin(Math.PI*p);
    sky(c,'#0a1521','#435974');
    station(c,-x%100,0);
    for (let i=0; i<2; i++) {
      const center = 480 + i * 2200 - x;
      rect(c,'#ffbb48',center-108,100,216,128);
      label(c,'0'+(i+1),center,205,111,'#101924');
    }
    for (let i=0; i<28; i++) {
      const y = 45 + rand(i)*260;
      rect(c,'#c1fff787',960*rand(i+90)-520*speed,y,920*speed,2+3*rand(i+1));
    }
    const train = 480 + 2200*ease((t-0.17)/0.59) - x;
    c.save();
    c.translate(train,0);
    c.fillStyle = '#f5efe6';
    c.beginPath(); c.roundRect(-180,318,360,118,[22,73,10,10]); c.fill();
    rect(c,'#e44c36',-180,403,350,11);
    for (let i=-3;i<3;i++) rect(c,'#112439',i*48-17,343,36,37);
    disk(c,'#ffd479',160,391,7);
    c.restore();
    rect(c,'#101923',0,436,960,104);
    rect(c,'#ffb540',0,451,960,6);
    for (let i=0;i<13;i++) rect(c,'#4d585d',i*90-x%90,472,49,6);
  })(art,frames);
}

function zoomThrough(c,t) {
  const progress = ease((t-0.06)/0.38) + ease((t-0.55)/0.39);
  const colors = ['#fa6036','#f8db85','#193b52'];
  const scale = 4 ** progress;
  c.translate(480,270);
  c.scale(scale,scale);
  for (let layer=0; layer<3; layer++) {
    const ink = layer===2 ? '#74d8c9' : '#222034';
    rect(c,colors[layer],-481,-271,962,542);
    for (let i=1;i<=12;i++) {
      c.strokeStyle = ink;
      c.lineWidth = 1.6;
      c.beginPath();
      c.ellipse(0,0,146+i*23,94+i*12,0,0,tau);
      c.stroke();
    }
    rect(c,colors[layer],-119,-213,238,57);
    label(c,['ORBIT','SOLAR','LUNAR'][layer],0,-169,42,ink);
    disk(c,ink,310*cos(t*tau+layer),163*sin(t*tau+layer),21);
    c.scale(0.25,0.25);
  }
  disk(c,'#f8db85',0,0,215);
  disk(c,'#193b52',90,-44,194);
}

// Orthographic layers give way to perspective projection as the camera travels.
function forest(c,t) {
  const u = ease(t);
  rect(c,'#e7dfc8',0,0,960,540);
  disk(c,'#bd3024',560-37*u,169,74);
  for (let k=0;k<4;k++) {
    for (let x=0;x<=960;x+=2) {
      const z = x + u*(28+k*17);
      const y = 258 + k*39 + 59*sin(z/118+k) + 15*sin(z/41) + rand(x)*6;
      rect(c,['#aaa48e','#817e6f','#514f42','#262a25'][k], x,y,2.2,540-y);
      rect(c,'#e7dfc88a',x,y+3,0.8,rand(x)*36);
    }
  }
  for (let i=0;i<105;i++) {
    const depth = 35 - i*0.315 - u*13;
    if (depth<0.8) continue;
    const side = i%2 ? 1 : -1;
    const f = 650/depth;
    const x = 480 + f*(side*(2+rand(i)*10) - 0.55*sin(t*Math.PI));
    const y = 287 + 2.6*f;
    const h = (3+rand(i+4)*6)*f;
    if (x < -h || x>960+h) continue;
    const ink = depth>21 ? '#515144' : '#131c18';
    rect(c,ink,x-h*0.015,y-h,h*0.03,h);
    for (let j=0;j<17;j++) {
      const top = y-h+j*h*0.046;
      const r = h*(0.033+j*0.009);
      poly(c,ink,[[x,top],[x-r,top+h*0.13],[x,top+h*0.092],[x+r,top+h*0.13]]);
      rect(c,'#e7dfc866',x+r*0.35,top+h*0.09,r*0.31,1);
    }
  }
  for(let i=0;i<160;i++) {
    const z = (i/160+2*u)%1;
    rect(c,'#e7dfc8',480+(rand(i)-0.5)*(120+520*z),412+147*z,3+z*15,0.6+z);
  }
}

function miniature(art, frames) {
  const buildings = plane(c => {
    rect(c,'#8fb18f',-200,-40,1360,620);
    for(let row=-1;row<=4;row++) {
      if(row===2) continue;
      for(let i=-2;i<12;i++) {
        const x=i*103+row*29, y=row*120+10;
        const shade=['#dc6a48','#489a9d','#f5bd62','#f7f2d9'][floor(rand(i+row*80)*4)];
        rect(c,'#486571',x+12,y+15,86,82);
        rect(c,shade,x,y,86,79);
        rect(c,'#fff2d1',x+6,y+5,74,4);
        rect(c,'#c8cfbb',x+51,y+25,21,25);
        disk(c,'#337666',x+91,y+65,15);
        disk(c,'#60a856',x+86,y+61,12);
      }
    }
  });
  // Blur the static rooftops once. Repeated filtering during a seek can
  // otherwise switch raster backends and slightly change the initial frame.
  const blurred = document.createElement("canvas");
  blurred.width = 1320;
  blurred.height = 608;
  const background = blurred.getContext("2d");
  background.translate(180,34);
  buildings(background,0,9);
  return shot((c,t) => {
    c.translate(480,270); c.rotate(-0.065); c.translate(-480,-270);
    rect(c,'#8fb18f',-180,-34,1320,608);
    c.drawImage(blurred,-180,-34);
    rect(c,'#efe5ca',-100,221,1200,125);
    rect(c,'#445569',-100,233,1200,100);
    for(let i=0;i<35;i++) rect(c,'#e6d8a9',i*34-40,282,19,3);
    for(let i=0;i<16;i++) {
      const s = floor(t*60)/60;
      const x = (i*153+s*1200)%1200-100;
      const y = i%2 ? 244 : 295;
      c.save();c.translate(i%2 ? 960-x : x,y);
      rect(c,'#25334a',4,5,60,27);
      rect(c,['#ffd15a','#ff6950','#9edfe2','#fff6d5'][i%4],0,0,60,27);
      rect(c,'#244459',13,3,31,21);
      rect(c,'#bcd3d8',20,3,17,21);
      c.restore();
    }
  })(art,frames);
}

function flow(c,t) {
  rect(c,'#f4ead8',0,0,960,540);
  for (let j=-46; j<=46; j++) {
    const y = j*6;
    const points=[];
    for (let x=0; x<=960; x+=4) {
      let h=y;
      for(const [cx,r] of [[316,101],[680,74]]) {
        const dx=x-cx;
        // A smooth radial displacement keeps adjacent streamlines ordered.
        const spread = r * exp(-dx*dx/(2*r*r));
        h += (y<0 ? -1 : 1) * (Math.hypot(y,spread) - abs(y));
      }
      points.push([x,270+h]);
    }
    c.strokeStyle='#543b2f55';c.lineWidth=0.8;
    c.beginPath();
    for(const [x,h] of points)c.lineTo(x,h);
    c.stroke();
    c.strokeStyle='#332a24';c.lineWidth=1.5;
    for(let k=0;k<4;k++){
      const u = (t+rand(j)+k/4)%1;
      const drift = 0.018 * sin(tau * 2 * (u-0.27)) * exp(-abs(y)/100);
      const index = floor(((1+u+drift)%1)*points.length);
      c.beginPath();
      for(const [x,h] of points.slice(index,index+9))c.lineTo(x,h);
      c.stroke();
    }
  }
  for(const [x,r] of [[316,101],[680,74]]) {
    disk(c,'#c74e2d',x,270,r-3);
    disk(c,'#f4ead8',x,270,r-9);
  }
}

export const cameraScenes = {
  "rack-focus": rackFocus,
  "whip-pan": whipPan,
  "zoom-through": shot(zoomThrough),
  "printed-long-take": shot(forest),
  "tilt-shift": miniature,
  "flow-field": shot(flow),
};

// Rotate the camera basis about a fixed origin and project each face in depth order.
function orbit(c,t) {
  sky(c,'#0a0d25','#292153');
  const a = tau*ease(t);
  const pitch = 0.62*sin(tau*t-0.8);
  const radius = 8-3*sin(t*Math.PI);
  function view(x,y,z) {
    const side = x*cos(a)-z*sin(a);
    const depth = x*sin(a)+z*cos(a);
    const up = y*cos(pitch)-depth*sin(pitch);
    const d = radius-depth*cos(pitch)-y*sin(pitch);
    return [480+510*side/d,270-510*up/d,d];
  }
  for(let i=0;i<2800;i++) {
    const x=rand(i)*2-1, y=rand(i+3000)*2-1, z=rand(i+6000)*2-1;
    const [px,py,d]=view(x*95,y*95,z*95);
    if(d>10 && px>=0 && py>=0 && px<960 && py<540)
      disk(c,i%4 ? '#d5d7ff99':'#ffdfcf',px,py,0.45+rand(i+20)*1.2);
  }
  const faces=[];
  const top=view(0,2.05,0), bottom=view(0,-2.05,0);
  const point=(i,h)=>view(1.54*cos(i*tau/7),h,1.54*sin(i*tau/7));
  for(let i=0;i<7;i++){
    const u=point(i,0.43), v=point(i+1,0.43);
    const p=point(i+0.5,-0.43), q=point(i+1.5,-0.43);
    for(const [k,vertices] of [[0,[top,u,v]],[1,[u,p,v]],[2,[v,p,q]],[3,[p,bottom,q]]]){
      const depth=vertices.reduce((sum,v)=>sum+v[2],0)/3;
      const light=0.5+0.5*cos(i*tau/7-a+0.54*k);
      faces.push({depth,vertices,color:`hsl(${180+33*k+22*light} 86% ${23+55*light}%)`});
    }
  }
  for(const face of faces.sort((a,b)=>b.depth-a.depth)) {
    poly(c,face.color,face.vertices);
    c.closePath(); c.strokeStyle='#c8faff99';c.lineWidth=1.1;c.stroke();
  }
}
cameraScenes["target-orbit"] = shot(orbit);

export { shot, rect, disk, poly, sky, label, rand, ease, tau };
