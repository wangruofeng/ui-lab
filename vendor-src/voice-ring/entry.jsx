import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { VoiceRing, useMicrophone } from "voice-ring";

const english = new URLSearchParams(location.search).get("lang") === "en";
const t = (zh, en) => english ? en : zh;
if (english) document.documentElement.lang = "en";

const types = { ring: t("彩色光环", "Ring"), mono: t("单色球环", "Mono") };
const states = { idle: t("待机", "Idle"), listening: t("聆听", "Listening"), speaking: t("说话", "Speaking"), processing: t("处理", "Processing") };
const sources = { demo: t("模拟语音", "Demo voice"), mic: t("麦克风", "Microphone") };
const micStatus = {
  requesting: t("等待麦克风授权…", "Waiting for microphone permission…"),
  live: t("正在读取麦克风音量。", "Listening to the microphone level."),
  denied: t("麦克风访问已被阻止，可在浏览器站点设置中开启。", "Microphone blocked. Allow access in your browser’s site settings."),
  unsupported: t("当前浏览器无法访问麦克风。", "This browser cannot access the microphone."),
  error: t("无法开启麦克风。", "Could not open the microphone."),
};

/* Speech envelope from the MIT Libraries.dev public playground.
   Copyright (c) 2026 Jakub Antalik. See THIRD-PARTY-NOTICES.txt. */
function demoLevel() {
  const time = performance.now() / 1000;
  if (time % 9 > 6.6) return 0;
  const syllable = 0.5 + 0.5 * Math.sin(time * Math.PI * 2 * 3.1);
  const word = 0.5 + 0.5 * Math.sin(time * Math.PI * 2 * 0.55 + 1);
  const rough = 0.86 + 0.14 * Math.sin(time * 23.7);
  return Math.min(1, Math.pow(syllable, 1.6) * (0.5 + 0.5 * word) * rough * 1.05);
}

function Segments({ name, label, options, value, onChange }) {
  return <div className="loading-option-group" role="radiogroup" aria-labelledby={name + "-label"}>
    <span className="loading-option-label" id={name + "-label"}>{label}</span>
    <div className="loading-segments">
      {Object.entries(options).map(([id, text]) =>
        <label key={id}><input type="radio" name={name} value={id} checked={value === id} onChange={() => onChange(id)} /><span>{text}</span></label>
      )}
    </div>
  </div>;
}

function App() {
  const [type, setType] = useState("ring");
  const [state, setState] = useState("listening");
  const [source, setSource] = useState("demo");
  const [paused, setPaused] = useState(true);
  const [copyStatus, setCopyStatus] = useState("");
  const mic = useMicrophone();
  const micWanted = useRef(false);
  const pending = useRef(false);
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMic = source === "mic";

  useEffect(() => {
    const release = () => {
      micWanted.current = false;
      mic.stop();
    };
    window.addEventListener("pagehide", release);
    return () => {
      window.removeEventListener("pagehide", release);
      release();
    };
  }, [mic.stop]);

  async function startMic() {
    if (pending.current || mic.stream) return;
    pending.current = true;
    try {
      const stream = await mic.start();
      if (!micWanted.current) stream?.getTracks().forEach(track => track.stop());
      if (!micWanted.current) mic.stop();
    } finally {
      pending.current = false;
    }
  }

  function chooseSource(value) {
    setSource(value);
    setCopyStatus("");
    micWanted.current = value === "mic";
    if (micWanted.current) {
      setPaused(false);
      void startMic();
    } else {
      mic.stop();
    }
  }

  const ringCode = `<VoiceRing ${type === "mono" ? 'type="mono" ' : ""}size={240} state="${state}" ${isMic ? "stream={mic.stream}" : "level={() => yourLevel}"} />`;
  const snippet = isMic
    ? `import { VoiceRing, useMicrophone } from 'voice-ring';\n\nconst mic = useMicrophone();\n\n${ringCode}\n<button onClick={mic.start}>Listen</button>`
    : `import { VoiceRing } from 'voice-ring';\n\n${ringCode}`;

  return <main className="ring-demo">
    <div className="ring-examples">
      {Object.entries(types).flatMap(([kind, label]) => ["listening", "processing"].map(status =>
        <figure key={kind + status}>
          <VoiceRing type={kind} state={status} size={150} level={status === "listening" ? demoLevel : 0} theme="dark" paused={reducedMotion} aria-hidden="true" />
          <figcaption>{label} · {status === "listening" ? t("聆听 / 说话", "Listening / Speaking") : states.processing}</figcaption>
        </figure>
      ))}
    </div>
    <div className="ring-toolbar"><button className="demo-trigger" type="button" aria-pressed={!paused} onClick={() => setPaused(!paused)}>
      {paused ? t("播放", "Play") : t("暂停", "Pause")}
    </button></div>
    <div className="ring-stage">
      <VoiceRing type={type} state={state} size={240} stream={isMic ? mic.stream : null}
        level={isMic ? 0 : demoLevel} paused={paused} theme="dark" aria-label={`${types[type]} · ${states[state]}`} />
    </div>
    <div className="ring-controls" onChange={() => setCopyStatus("")}>
      <Segments name="ring-source" label={t("音源", "Source")} options={sources} value={source} onChange={chooseSource} />
      {isMic && <span className="ring-mic-status">
        <span role="status">{micStatus[mic.state]}</span>
        {["idle", "denied", "error"].includes(mic.state) &&
          <button type="button" className="demo-trigger" onClick={startMic}>{t("开启麦克风", "Enable microphone")}</button>}
      </span>}
      <Segments name="ring-type" label={t("外观", "Type")} options={types} value={type} onChange={setType} />
      <Segments name="ring-state" label={t("状态", "State")} options={states} value={state} onChange={setState} />
    </div>
    <div className="ring-code">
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
