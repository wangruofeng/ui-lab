const english = new URLSearchParams(location.search).get("lang") === "en";
const group = document.querySelector(".record-actions");
const cancel = group.querySelector(".cancel");
const save = group.querySelector(".save");
const retry = group.querySelector(".retry");

if (english) {
  document.documentElement.lang = "en";
  document.title = "Expand to cancel a recording";
  group.setAttribute("aria-label", "Recording actions");
  save.textContent = "Save";
  retry.querySelector("span").textContent = "Retry";
}

function setExpanded(expanded) {
  cancel.setAttribute("aria-expanded", String(expanded));
  cancel.querySelector("span").textContent = expanded
    ? (english ? "Cancel Recording" : "取消录音")
    : (english ? "Cancel" : "取消");
  save.inert = retry.inert = expanded;
}

setExpanded(false);
cancel.addEventListener("click", () => setExpanded(cancel.getAttribute("aria-expanded") !== "true"));
document.addEventListener("click", event => {
  if (!cancel.contains(event.target) && cancel.getAttribute("aria-expanded") === "true") setExpanded(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    setExpanded(false);
    cancel.focus();
  }
});
