const {bars,edges} = await (await fetch("./wave.json")).json();
const duration = 46;
const times = [11,35];
const audio = new Audio("./memo.mp3");
const wave = document.querySelector("#wave");
const selection = document.querySelector("#selection");
const handles = [...document.querySelectorAll(".handle")];
const play = document.querySelector("#play");
const save = document.querySelector("#save");
const columns = bars.map((level,index) => {
  const bar = document.createElement("i");
  bar.style.height = (5+level*83)+"%";
  bar.style.setProperty("--n",index);
  document.querySelector("#bars").append(bar);
  return bar;
});
const format = seconds => "0:"+String(Math.floor(seconds)).padStart(2,"0");
function update() {
  selection.style.left = times[0]/duration*100+"%";
  selection.style.width = (times[1]-times[0])/duration*100+"%";
  handles.forEach((handle,i) => {
    handle.setAttribute("aria-valuemin", i ? times[0]+.15 : 0);
    handle.setAttribute("aria-valuemax", i ? duration : times[1]-.15);
    handle.setAttribute("aria-valuenow", times[i].toFixed(2));
    handle.setAttribute("aria-valuetext", format(times[i]));
    document.querySelector(i ? "#end" : "#start").value = format(times[i]);
  });
  columns.forEach((bar,i) => {
    const t = (i+.5)*duration/columns.length;
    bar.classList.toggle("kept",t>=times[0] && t<=times[1]);
    bar.classList.toggle("played",!audio.paused && t>=times[0] && t<=audio.currentTime);
  });
}
function setTime(index,value) {
  times[index] = Math.max(index ? times[0]+.15 : 0,Math.min(index ? duration : times[1]-.15,value));
  update();
}
handles.forEach((handle,i) => {
  handle.addEventListener("pointerdown",e => { audio.pause();handle.setPointerCapture(e.pointerId); });
  handle.addEventListener("pointermove",e => {
    if (!handle.hasPointerCapture(e.pointerId)) return;
    const box = wave.getBoundingClientRect();
    setTime(i,(e.clientX-box.left)/box.width*duration);
  });
  handle.addEventListener("pointerup",() => {
    const near = edges.reduce((a,b) => Math.abs(b-times[i])<Math.abs(a-times[i]) ? b : a);
    if (Math.abs(near-times[i])<.9) setTime(i,near);
  });
  handle.addEventListener("keydown",e => {
    const next = {ArrowLeft:times[i]-.5,ArrowRight:times[i]+.5,Home:0,End:duration}[e.key];
    if (next === undefined) return;
    e.preventDefault();audio.pause();setTime(i,next);
  });
});
let raf = 0;
function tick() {
  if (audio.currentTime>=times[1]) audio.pause();
  update();
  if (!audio.paused) raf=requestAnimationFrame(tick);
}
audio.onpause = () => { cancelAnimationFrame(raf);play.textContent="▶";play.setAttribute("aria-label","Play selection");update(); };
audio.onplay = () => { play.textContent="Ⅱ";play.setAttribute("aria-label","Pause selection");tick(); };
play.onclick = async () => {
  if (!audio.paused) return audio.pause();
  audio.currentTime=times[0];
  try { await audio.play(); } catch { play.setAttribute("aria-label","Retry playback"); }
};
function wav(buffer,start,end) {
  const rate=buffer.sampleRate;
  const samples=buffer.getChannelData(0).subarray(Math.round(start*rate),Math.round(end*rate));
  const bytes=new ArrayBuffer(44+2*samples.length), view=new DataView(bytes);
  const tag=(at,text)=>[...text].forEach((ch,i)=>view.setUint8(at+i,ch.charCodeAt(0)));
  tag(0,"RIFF");view.setUint32(4,bytes.byteLength-8,true);tag(8,"WAVE");tag(12,"fmt ");
  view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,1,true);
  view.setUint32(24,rate,true);view.setUint32(28,rate*2,true);view.setUint16(32,2,true);view.setUint16(34,16,true);
  tag(36,"data");view.setUint32(40,samples.length*2,true);
  samples.forEach((v,i)=>view.setInt16(44+2*i,Math.max(-1,Math.min(1,v))*32767,true));
  return new Blob([bytes],{type:"audio/wav"});
}
let decoded;
save.onclick = async () => {
  const [start,end]=times;
  save.disabled=true;
  try {
    if (!decoded) decoded=await new OfflineAudioContext(1,1,16000).decodeAudioData(await (await fetch("./memo.mp3")).arrayBuffer());
    const href=URL.createObjectURL(wav(decoded,start,end));
    Object.assign(document.createElement("a"),{href,download:"voice-memo.wav"}).click();
    setTimeout(()=>URL.revokeObjectURL(href),5000);
    document.querySelector("article").classList.add("saved");save.textContent="Saved";
  } catch { save.textContent="Retry"; }
  finally { setTimeout(()=>{save.disabled=false;save.textContent="Save";document.querySelector("article").classList.remove("saved");},1000); }
};
update();

const card = document.querySelector("article");
document.querySelector("#tone").onchange = event => card.dataset.tone = event.target.value;
document.querySelector("#effect").onchange = event => card.dataset.effect = event.target.value;
document.querySelector("#volume").oninput = event => {
  audio.volume = event.target.valueAsNumber / 100;
  document.querySelector("#volume-value").value = event.target.value + "%";
};
