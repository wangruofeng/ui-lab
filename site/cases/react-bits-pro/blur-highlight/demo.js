import { get, reduced, setup } from "../type-stage.js";
const paragraph = document.querySelector(".paragraph");
const marks = [...paragraph.querySelectorAll("mark")];
let seen = false;
function play() {
  for (const animation of paragraph.getAnimations({subtree:true})) animation.cancel();
  const edge = get("direction").value;
  const horizontal = edge === "left" || edge === "right";
  paragraph.style.setProperty("--ink",get("ink").value);
  paragraph.style.setProperty("--edge",edge);
  paragraph.style.setProperty("--fill","100% 100%");
  if (reduced.matches) return;
  paragraph.animate([{filter:`blur(${get("blur").value}px)`,opacity:get("opacity").value},{filter:"blur(0)",opacity:1}],
    {duration:get("blurTime").value*1000,delay:get("blurDelay").value*1000,fill:"backwards",easing:"ease-out"});
  for (const mark of marks) mark.animate([{backgroundSize:horizontal ? "0% 100%" : "100% 0%"},{backgroundSize:"100% 100%"}],
    {duration:get("duration").value*1000,delay:get("delay").value*1000,fill:"backwards",easing:"ease-in-out"});
}
setup(play,play);
new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting && (!seen || !get("once").checked)) { play(); seen = true; }
},{threshold:.5}).observe(paragraph);
