export const english = new URLSearchParams(location.search).get("lang") === "en";
export const t = (zh, en) => english ? en : zh;
