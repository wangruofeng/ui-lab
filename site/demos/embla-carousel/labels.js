const english = new URLSearchParams(location.search).get("lang") === "en";
document.documentElement.lang = english ? "en" : "zh-CN";

const labels = [
  [".embla__button--prev", "上一页", "Previous page"],
  [".embla__button--next", "下一页", "Next page"],
  ['input[type="range"]', "滚动位置", "Scroll position"],
];
for (const [selector, zh, en] of labels) {
  document.querySelector(selector)?.setAttribute("aria-label", english ? en : zh);
}

const dots = document.querySelector(".embla__dots");
if (dots) {
  const labelDots = () => [...dots.children].forEach((dot, index) => {
    if (!dot.hasAttribute("aria-label")) {
      dot.ariaLabel = english ? `Go to page ${index + 1}` : `转到第 ${index + 1} 页`;
    }
  });
  labelDots();
  new MutationObserver(labelDots).observe(dots, { childList: true });
}

if (!english) {
  document.querySelectorAll(".embla__ios-picker__label").forEach(label => {
    label.textContent = label.textContent.trim() === "hours" ? "小时" : "分钟";
  });
  const play = document.querySelector(".embla__play");
  if (play) {
    const translate = () => {
      const label = { Start: "开始", Stop: "停止", Play: "播放", Pause: "暂停" }[play.textContent.trim()];
      if (label) play.textContent = label;
    };
    translate();
    new MutationObserver(translate).observe(play, { childList: true });
  }
}
