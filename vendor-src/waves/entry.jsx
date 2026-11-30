import { useState } from "react";
import { createRoot } from "react-dom/client";
import { SendMoney, AddCredits } from "./scenes";
import { english, t } from "./locale";

if (english) document.documentElement.lang = "en";

function App() {
  const [type, setType] = useState("vertical");
  const [playing, setPlaying] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");
  const source = type === "vertical" ? "buttonRef" : "tokenRef";
  const snippet = `import { DistortionWave } from "distortion-waves";\n\n<DistortionWave\n  type="${type}"\n  source={${source}}\n  revealed={done}\n  revealedContent={<Receipt />}\n>\n  <Review />\n</DistortionWave>`;

  return <main className="wave-demo">
    <div className="wave-toolbar">
      <div className="loading-option-group" role="radiogroup" aria-labelledby="wave-type-label">
        <span className="loading-option-label" id="wave-type-label">{t("波形", "Type")}</span>
        <div className="loading-segments">
          {Object.entries({ vertical: t("纵向波", "Vertical"), center: t("中心波", "Center") }).map(([value, label]) =>
            <label key={value}>
              <input type="radio" name="wave-type" value={value} checked={type === value} onChange={() => {
                setType(value);
                setCopyStatus("");
              }} />
              <span>{label}</span>
            </label>
          )}
        </div>
      </div>
      <button className="demo-trigger" type="button" aria-pressed={playing} onClick={() => setPlaying(!playing)}>
        {playing ? t("暂停", "Pause") : t("播放", "Play")}
      </button>
    </div>
    <div className="wave-stage">
      <div className="wc-stage">
        {type === "vertical" ? <SendMoney play={playing} /> : <AddCredits play={playing} />}
      </div>
    </div>
    <div className="wave-code">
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
  </main>;
}

createRoot(document.querySelector("#demo")).render(<App />);
