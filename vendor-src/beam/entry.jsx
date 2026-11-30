import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { BorderBeam } from "beam-upstream";

const english = new URLSearchParams(location.search).get("lang") === "en";
const t = (zh, en) => english ? en : zh;
if (english) document.documentElement.lang = "en";

const caseId = document.body.dataset.case;
const theme = "dark";
const types = {
  rotate: { md: t("大号", "Large"), line: t("底边线", "Line") },
  pulse: { "pulse-inner": t("内侧呼吸", "Pulse Inner"), "pulse-outside": t("外侧呼吸", "Pulse Outside") },
};
const outsideStyle = {
  "--sub-glow-offset-x": "1px",
  "--sub-glow-offset-y": "0px",
  "--sub-core-blur": "10px",
  "--sub-bloom-blur": "19px",
  "--sub-glow-opacity-mul": 1.71,
};

function Preview({ active }) {
  switch (caseId) {
    case "prompt-card":
      return <BorderBeam theme={theme} active={active} className="beam-wide">
        <div className="beam-surface beam-prompt" role="img" aria-label={t("视频生成提示词卡片示意", "Video prompt card mockup")}>
          <div>{t("提示词", "Prompt")}</div>
          <p>{t("生成一段 1980 年保时捷赛车的视频", "Generate a video of Porsche car racing in 1980")}</p>
          <div className="beam-prompt-actions"><span aria-hidden="true">+</span><span>{t("生成", "Generate")}</span></div>
        </div>
      </BorderBeam>;
    case "icon-button":
      return <BorderBeam size="sm" theme={theme} active={active}>
        <div className="beam-surface beam-icon" role="img" aria-label={t("图标按钮示意", "Icon button mockup")}><span /></div>
      </BorderBeam>;
    case "search-bar":
      return <BorderBeam size="line" theme={theme} active={active} className="beam-wide" duration={3.1} borderRadius={20}>
        <div className="beam-surface beam-search" role="img" aria-label={t("搜索框示意", "Search bar mockup")}>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><circle cx="7.5" cy="7.5" r="4.5" /><path d="m11 11 4 4" /></svg>
          {t("搜索", "Search")}
        </div>
      </BorderBeam>;
  }
}

function Choices({ legend, options, value, onChange }) {
  return <fieldset>
    <legend>{legend}</legend>
    <div className="beam-options">
      {Object.entries(options).map(([id, label]) =>
        <label key={id}><input type="radio" name={legend} value={id} checked={id === value} onChange={() => onChange(id)} /><span>{label}</span></label>
      )}
    </div>
  </fieldset>;
}

function App() {
  const playground = caseId === "playground";
  const [active, setActive] = useState(!playground && !matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [family, setFamily] = useState("rotate");
  const [size, setSize] = useState("md");
  const [look, setLook] = useState("glow");
  const [colorVariant, setColor] = useState("colorful");
  const [copyStatus, setCopyStatus] = useState("");

  const props = { size, look, colorVariant, active };
  const attributes = Object.entries(props)
    .filter(([name, value]) => ({ size: "md", look: "glow", colorVariant: "colorful", active: true })[name] !== value)
    .map(([name, value]) => ` ${name}=${typeof value === "boolean" ? "{false}" : JSON.stringify(value)}`).join("");
  const snippet = `<BorderBeam${attributes}>\n  <Card>Content</Card>\n</BorderBeam>`;

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const pause = event => { if (event.matches) setActive(false); };
    motion.addEventListener("change", pause);
    return () => motion.removeEventListener("change", pause);
  }, []);

  return <main className="beam-demo">
    <div className="beam-toolbar"><button type="button" className="demo-trigger" aria-pressed={active} onClick={() => setActive(!active)}>
      {active ? t("暂停", "Pause") : t("播放", "Play")}
    </button></div>
    <div className="beam-stage">
      {playground ? <BorderBeam {...props} theme={theme} className="beam-wide" style={size === "pulse-outside" ? outsideStyle : undefined}>
        <div className="beam-surface beam-skeleton" aria-hidden="true"><span /><span /><span /></div>
      </BorderBeam> : <Preview active={active} />}
    </div>
    {playground && <>
      <div className="beam-controls" onChange={() => setCopyStatus("")}>
        <Choices legend={t("动效", "Family")} options={{ rotate: t("环绕", "Rotate"), pulse: t("呼吸", "Pulse") }} value={family} onChange={next => {
          setFamily(next);
          setSize(next === "rotate" ? "md" : "pulse-inner");
        }} />
        <Choices legend={t("类型", "Type")} options={types[family]} value={size} onChange={setSize} />
        <Choices legend={t("外观", "Look")} options={{ glow: t("柔光", "Glow"), dither: t("像素抖动", "Dither") }} value={look} onChange={setLook} />
        <Choices legend={t("颜色", "Color")} options={{ colorful: t("彩色", "Colorful"), mono: t("单色", "Mono") }} value={colorVariant} onChange={setColor} />
      </div>
      <div className="beam-code">
        <pre><code>{snippet}</code></pre>
        <button type="button" className="demo-trigger" onClick={async () => {
          try {
            await navigator.clipboard.writeText(snippet);
            setCopyStatus(t("已复制", "Copied"));
          } catch {
            setCopyStatus(t("可选中代码手动复制", "Select the code to copy it manually"));
          }
        }}>{t("复制代码", "Copy code")}</button>
        <span role="status">{copyStatus}</span>
      </div>
    </>}
  </main>;
}

createRoot(document.querySelector("#demo")).render(<App />);
