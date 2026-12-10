if (new URLSearchParams(location.search).get("lang") === "zh-CN") {
  document.documentElement.lang = "zh-CN";
  document.querySelector("a").textContent = "在 GSAP 官网打开交互案例";
}
