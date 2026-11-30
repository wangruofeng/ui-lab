import { get, reduced, setup, letters, ranks } from "../type-stage.js";
const button = document.querySelector(".swap");
let cells;
function flip(reverse = false) {
  for (const animation of button.getAnimations({subtree:true})) animation.cancel();
  if (reduced.matches) return;
  const order = ranks(cells.length,get("origin").value);
  const sign = (get("direction").value === "top" ? -1 : 1) * (reverse === true ? -1 : 1);
  const blur = get("blur").checked ? Number(get("amount").value) : 0;
  cells.forEach((cell,i) => {
    const timing = {duration:get("duration").value*1000,delay:order[i]*get("interval").value*1000,easing:"cubic-bezier(.2,.7,.25,1)"};
    const flat = {transform:"translateY(0) rotateX(0deg)",opacity:1,filter:"blur(0)"};
    const away = dir => ({transform:`translateY(${dir*55}%) rotateX(${dir*-90}deg)`,opacity:0,filter:`blur(${blur}px)`});
    cell.firstChild.animate([flat,away(sign)],{...timing,fill:"forwards"});
    cell.lastChild.animate([away(-sign),flat],{...timing,fill:"forwards"});
  });
}
setup(() => {
  for (const animation of button.getAnimations({subtree:true})) animation.cancel();
  cells = letters(button,get("text").value,(cell,char) => {
    for (const name of ["face","face back"]) {
      const face = cell.appendChild(document.createElement("span"));
      face.className = name;
      face.textContent = char;
    }
  });
},flip);
button.onpointerenter = () => flip();
button.onpointerleave = () => flip(true);
button.onclick = () => flip();
new IntersectionObserver(([entry]) => { if (entry.isIntersecting && get("scroll").checked) flip(); }).observe(button);
