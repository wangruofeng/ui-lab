import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { ThinkingOrb } from "thinking-orbs";

const english = new URLSearchParams(location.search).get("lang") === "en";
const t = (zh, en) => english ? en : zh;
if (english) document.documentElement.lang = "en";

const caseId = document.body.dataset.case;
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const mac = /Mac/.test(navigator.platform);
const cursor = { src: new URL("../mac-cursor.png", location.href).href, width: 17, height: 23, hotX: 4, hotY: 4 };

const stateNames = {
  working: t("处理中", "Working"),
  searching: t("搜索中", "Searching"),
  solving: t("求解中", "Solving"),
  listening: t("聆听中", "Listening"),
  connecting: t("连接中", "Connecting"),
  composing: t("组织内容", "Composing"),
  breathing: t("呼吸", "Breathing"),
};
const examples = {
  solving: [64, t("求解中…", "Solving….")],
  composing: [64, t("思考中…", "Thinking….")],
  listening: [20, t("智能体正在聆听…", "Agent Listening…")],
  working: [64, t("处理中…", "Working….")],
  searching: [64, t("搜索中…", "Searching….")],
  connecting: [64, t("求解中…", "Solving….")],
  weaving: [20, t("智能体正在规划…", "Agent Planning…")],
  breathing: [20, t("智能体正在思考…", "Agent Thinking…")],
  shaping: [20, t("智能体正在塑形…", "Agent Shaping…")],
};

function Choices({ legend, options, value, onChange }) {
  return <fieldset>
    <legend>{legend}</legend>
    <div className="orb-options">
      {Object.entries(options).map(([id, label]) =>
        <label key={id}><input type="radio" name={legend} value={id} checked={id === value} onChange={() => onChange(id)} /><span>{label}</span></label>
      )}
    </div>
  </fieldset>;
}

function App() {
  const playground = caseId === "playground";
  const [state, setState] = useState("listening");
  const [size, setSize] = useState(64);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(reducedMotion.matches);
  const [paused, setPaused] = useState(playground || reducedMotion.matches);
  const [gravity, setGravity] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");
  const [exampleSize, exampleLabel] = examples[caseId] ?? [];

  useEffect(() => {
    const pause = event => {
      setPrefersReducedMotion(event.matches);
      if (event.matches) setPaused(true);
    };
    reducedMotion.addEventListener("change", pause);
    return () => reducedMotion.removeEventListener("change", pause);
  }, []);

  const snippet = [
    "import { ThinkingOrb } from 'thinking-orbs';",
    ...(gravity ? [t("// 从你的项目中导入平台指针图。", "// Import the platform cursor sprite from your project."), "import { macArrow } from './cursors';"] : []),
    "",
    `<ThinkingOrb state="${state}" size={${size}}${gravity ? " gravity={{ sprite: macArrow }}" : ""} />`,
  ].join("\n");

  return <main className="orb-demo">
    <div className="orb-toolbar"><button type="button" className="demo-trigger" aria-pressed={!paused} disabled={prefersReducedMotion} onClick={() => setPaused(!paused)}>
      {prefersReducedMotion ? t("静态预览", "Static preview") : paused ? t("播放", "Play") : t("暂停", "Pause")}
    </button></div>
    <div className="orb-stage">
      {playground ?
        <ThinkingOrb key={`${state}-${size}`} state={state} size={size} theme="dark" paused={paused} gravity={gravity && mac ? { sprite: cursor } : false} aria-label={stateNames[state]} /> :
        <div className={exampleSize === 64 ? "orb-pill" : "orb-chip"} data-playing={!paused}>
          <ThinkingOrb state={caseId} size={exampleSize} theme="dark" paused={paused} style={exampleSize === 64 ? {width:56, height:56} : undefined} aria-hidden="true" />
          <span>{exampleLabel}</span>
        </div>
      }
    </div>
    {playground && <>
      <div className="orb-controls" onChange={() => setCopyStatus("")}>
        <Choices legend={t("状态", "State")} options={stateNames} value={state} onChange={setState} />
        <Choices legend={t("尺寸", "Size")} options={{20:"20px",64:"64px"}} value={String(size)} onChange={value => setSize(Number(value))} />
        <Choices legend={t("指针引力", "Cursor gravity")} options={{off:t("关闭","Off"),on:t("开启","On")}} value={gravity ? "on" : "off"} onChange={value => setGravity(value === "on")} />
      </div>
      {gravity && !mac && <p className="orb-gravity-note" role="status">{t("指针引力在 macOS 上使用平台指针图。", "Cursor gravity uses the macOS pointer sprite and runs on Mac.")}</p>}
      <div className="orb-code">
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
