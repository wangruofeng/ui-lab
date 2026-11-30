import { t } from "../demo-locale.js";

const figure = document.querySelector("figure");
const form = document.querySelector("form");
const percentage = figure.appendChild(document.createElement("output"));
const controls = {};
function control(name, zh, type, value, options) {
  const label = form.appendChild(document.createElement("label"));
  label.append(t(zh, name));
  const input = document.createElement(type === "select" ? "select" : "input");
  input.setAttribute("aria-label", t(zh, name));
  controls[name] = input;
  if (type === "select") {
    const wrapper = label.appendChild(document.createElement("span"));
    wrapper.className = "select-control";
    wrapper.append(input);
    for (const [en, cn] of options) input.add(new Option(t(cn, en), en, en === value));
  } else {
    label.append(input);
    input.type = type;
    if (type === "checkbox") input.defaultChecked = value;
    else {
      if (options) [input.min, input.max] = options;
      input.defaultValue = value;
    }
  }
}
control("Orientation","方向","select","Horizontal",[["Horizontal","水平"],["Vertical","垂直"]]);
control("Initial Position","初始位置","range",50,[0,100]);
control("Enable Inertia","释放惯性","checkbox",true);
control("Drag on Hover","悬停拖动","checkbox",false);
control("Auto Animate","自动演示","checkbox",true);
control("Divider Color","分界线颜色","color","#ffffff");
control("Divider Width","分界线宽度","range",3,[1,10]);
control("Show Handle","显示手柄","checkbox",true);
control("Handle Color","手柄颜色","color","#ffffff");
control("Handle Size","手柄尺寸","range",36,[16,64]);
control("Show Labels","显示标签","checkbox",true);
control("Label Position","标签位置","select","Top Left",[["Top Left","左上"],["Top Right","右上"],["Bottom Left","左下"],["Bottom Right","右下"]]);
control("Show Percentage","显示百分比","checkbox",false);
control("Percentage Position","百分比位置","select","Top",[["Top","上"],["Bottom","下"]]);
const reset = form.appendChild(document.createElement("button"));
reset.type = "reset";
reset.className = "demo-trigger";
reset.textContent = t("重置","Reset");

let position = 50, velocity = 0, lastMove = 0, pointer = null, target = 50;
let resumeAt = performance.now() + 900;
let vertical = false;
function paint(value) {
  position = Math.max(0, Math.min(100, value));
  figure.style.setProperty("--pos", position + "%");
  figure.setAttribute("aria-valuenow", Math.round(position));
  percentage.textContent = Math.round(position) + "%";
}
function configure() {
  vertical = controls.Orientation.value === "Vertical";
  figure.setAttribute("aria-orientation", vertical ? "vertical" : "horizontal");
  figure.classList.toggle("vertical", vertical);
  const labels = controls["Label Position"].value;
  figure.classList.toggle("bottom", labels.startsWith("Bottom"));
  figure.classList.toggle("reverse", labels.endsWith("Right"));
  for (const label of figure.querySelectorAll(".layer span")) label.hidden = !controls["Show Labels"].checked;
  figure.querySelector("i").style.display = controls["Show Handle"].checked ? "" : "none";
  percentage.hidden = !controls["Show Percentage"].checked;
  const bottom = controls["Percentage Position"].value === "Bottom";
  percentage.style.top = bottom ? "auto" : "16px";
  percentage.style.bottom = bottom ? "16px" : "auto";
  for (const [property,key,unit] of [["--width","Divider Width","px"],["--size","Handle Size","px"],["--line-color","Divider Color",""],["--knob","Handle Color",""]]) {
    figure.style.setProperty(property, controls[key].value + unit);
  }
}
form.oninput = event => {
  configure();
  if (event.target === controls["Initial Position"]) restart();
};
function restart() {
  velocity = 0;
  paint(Number(controls["Initial Position"].value));
  target = position;
  resumeAt = performance.now() + 1000;
}
form.onreset = () => requestAnimationFrame(() => { configure(); restart(); });
function move(event) {
  const box = figure.getBoundingClientRect();
  const fraction = vertical ? (event.clientY-box.top)/box.height : (event.clientX-box.left)/box.width;
  const previous = position;
  paint(fraction * 100);
  const now = performance.now();
  velocity = Math.max(-0.12, Math.min(0.12, (position-previous)/Math.max(12,now-lastMove)));
  lastMove = now;
  resumeAt = now + 1600;
  target = position;
}
figure.onpointerdown = event => {
  if (!event.isPrimary || event.button !== 0) return;
  pointer = event.pointerId;
  figure.setPointerCapture(pointer);
  move(event);
  velocity = 0;
};
figure.onpointermove = event => {
  if (event.pointerId === pointer || (pointer === null && controls["Drag on Hover"].checked && event.pointerType === "mouse")) move(event);
};
figure.onlostpointercapture = () => {
  pointer = null;
  if (performance.now()-lastMove > 100) velocity = 0;
};
figure.onkeydown = event => {
  const next = {Home:0, End:100, ArrowLeft:position-1, ArrowRight:position+1, ArrowDown:position+1, ArrowUp:position-1};
  if (!(event.key in next)) return;
  event.preventDefault();
  velocity = 0;
  paint(next[event.key]);
  target = position;
  resumeAt = performance.now()+2000;
};
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let lastFrame = performance.now();
function animate(now) {
  const dt = Math.min(40, now-lastFrame);
  lastFrame = now;
  if (!reduced.matches && pointer === null) {
    if (Math.abs(velocity) > .001 && controls["Enable Inertia"].checked && now-lastMove < 600) {
      paint(position + velocity*dt);
      velocity *= Math.exp(-dt/85);
    } else if (controls["Auto Animate"].checked && now > resumeAt && !figure.matches(":focus-visible") && !figure.closest("main").querySelector("details[open]")) {
      if (Math.abs(target-position)<1) target = position<50 ? 65+Math.random()*25 : 10+Math.random()*25;
      paint(position+(target-position)*(1-Math.exp(-dt/850)));
    }
  }
  requestAnimationFrame(animate);
}
configure();
restart();
requestAnimationFrame(animate);
