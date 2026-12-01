const english = new URLSearchParams(location.search).get("lang") === "en";
const toggle = document.querySelector(".trial-toggle");
const price = document.querySelector(".trial-quote strong");
const original = document.querySelector(".trial-quote del");
const action = document.querySelector(".trial-action");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

if (english) {
  document.documentElement.lang = "en";
  document.title = "Switch the trial and subscription price";
  document.querySelector(".trial-caption").textContent = "Free trial";
  document.querySelector(".trial-quote small").textContent = "/Month";
  const footer = document.querySelector(".trial-foot").children;
  footer[0].textContent = "Restore Purchases";
  footer[1].textContent = "Terms of Use";
}

function render(enabled, animate) {
  const oldLeft = price.getBoundingClientRect().left;
  toggle.setAttribute("aria-checked", String(enabled));
  if (enabled && animate) {
    const ghost = original.cloneNode(true);
    ghost.setAttribute("aria-hidden", "true");
    ghost.style.position = "absolute";
    ghost.style.left = original.offsetLeft + "px";
    ghost.style.top = original.offsetTop + "px";
    original.after(ghost);
    const fade = ghost.animate([{ opacity: 1 }, { opacity: 0, filter: "blur(5px)" }], 160);
    fade.onfinish = () => ghost.remove();
  }
  original.hidden = enabled;
  price.textContent = enabled ? "₹ 999" : "₹ 499";
  const label = enabled
    ? (english ? "Start 3-day free trial" : "开始 3 天免费试用")
    : (english ? "Upgrade" : "升级");
  action.setAttribute("aria-label", label);
  action.replaceChildren(...Array.from(label, (char, index) => {
    const letter = document.createElement("span");
    letter.textContent = char;
    letter.setAttribute("aria-hidden", "true");
    if (animate) letter.animate([
      { opacity: 0, filter: "blur(3px)", transform: "translateY(3px)" },
      { opacity: 1, filter: "blur(0)", transform: "translateY(0)" }
    ], { duration: 180, delay: index * 14, fill: "backwards" });
    return letter;
  }));
  if (!animate) return;
  price.getAnimations().forEach(animation => animation.cancel());
  const dx = oldLeft - price.getBoundingClientRect().left;
  price.animate([
    { transform: 'translateX(' + dx + 'px)', filter: "blur(4px)" },
    { transform: 'translateX(' + (-dx * .09) + 'px)', offset: .76 },
    { transform: "none", filter: "blur(0)" }
  ], { duration: 380, easing: "ease-out" });
  if (!enabled) original.animate([{ opacity: 0, filter: "blur(4px)" }, { opacity: 1, filter: "blur(0)" }], 260);
  toggle.animate([{ boxShadow: "inset -120px 0 20px #84ffa044" }, { boxShadow: "inset 0 0 8px #ffffff22" }], 360);
}

render(false, false);
toggle.addEventListener("click", () => render(toggle.getAttribute("aria-checked") === "false", !reduced.matches));
