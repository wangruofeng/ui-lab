const english = new URLSearchParams(location.search).get("lang") === "en";
document.documentElement.lang = english ? "en" : "zh-CN";
if (english) document.title = "Hide the wallet balance";
const balance = document.querySelector(".balance");

function display(hidden) {
  balance.setAttribute("aria-pressed", String(hidden));
  balance.setAttribute("aria-label", hidden
    ? (english ? "Balance hidden. Reveal balance." : "余额已隐藏，点击显示余额。")
    : (english ? "Balance $588.04. Hide balance." : "余额 588.04 美元，点击隐藏余额。"));
}
balance.addEventListener("click", () => display(balance.getAttribute("aria-pressed") !== "true"));
display(false);
