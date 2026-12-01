const english = new URLSearchParams(location.search).get("lang") === "en";
const t = (zh,en) => english ? en : zh;
const sheet = document.querySelector(".sheet");
const options = sheet.querySelector(".options");
const details = sheet.querySelector(".details");
const closeButton = details.querySelector(".close");
let opener;

if (english) {
  document.documentElement.lang = "en";
  document.title = "Expand wallet options into details";
  document.querySelectorAll("[data-en]").forEach(node => node.textContent = node.dataset.en);
  closeButton.setAttribute("aria-label","Close");
}

function open(button) {
  opener = button;
  const recovery = button.dataset.detail === "phrase";
  const title = recovery ? t("私密恢复短语","Secret Recovery Phrase") : t("私钥","Private Key");
  details.querySelector("h2").textContent = title;
  details.querySelector(".description").textContent = t(
    title + "用于备份钱包。请始终妥善保管并严格保密。",
    "Your " + title + " backs up your wallet. Store it securely and keep it private.",
  );
  details.querySelector(".warnings span").textContent = t("妥善保管" + title + "。","Keep your " + title + " safe.");
  details.querySelector(".detail-mark use").setAttribute("href",recovery ? "#grid" : "#key");
  details.querySelector(".warnings li:nth-child(2) use").setAttribute("href",recovery ? "#grid" : "#message");
  details.inert = false;
  options.inert = true;
  sheet.classList.add("expanded");
  details.querySelector("h2").focus({preventScroll:true});
}
function close() {
  if (!sheet.classList.contains("expanded")) return;
  options.inert = false;
  details.inert = true;
  sheet.classList.remove("expanded");
  opener.focus({preventScroll:true});
}
options.querySelectorAll("button").forEach(button => button.addEventListener("click", () => open(button)));
details.querySelector(".cancel").addEventListener("click",close);
closeButton.addEventListener("click",close);
document.addEventListener("keydown",e => { if (e.key === "Escape") close(); });
