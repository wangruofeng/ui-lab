import { useState } from "react";
import { createRoot } from "react-dom/client";
import { MorphDemo, MoveDemo, BendDemo, MeltDemo, GOOEY_EXAMPLE_DEFAULTS as defaults } from "./examples";

const english = new URLSearchParams(location.search).get("lang") === "en";
document.documentElement.lang = english ? "en" : "zh-CN";
const melt = { blur: 7, contrast: 40, reach: 0.8, fade: 17, warp: 0, mix: 1, mixBlur: 8, gravity: 1.9, waviness: 12 };
const effects = ["Morph", "Move", "Bend", "Melt"] as const;

function Playground() {
  const [effect, setEffect] = useState<typeof effects[number]>("Morph");
  const [group, setGroup] = useState(defaults.group);
  return <>
    <section className="examples">
      <div className="stage wide"><MorphDemo group={defaults.group} knobs={defaults.morph} /></div>
      <div className="stage"><MoveDemo group={defaults.group} knobs={defaults.move} /></div>
      <div className="stage"><BendDemo group={defaults.group} knobs={defaults.bend} /></div>
    </section>
    <h2>{english ? "Playground" : "试验台"}</h2>
    <div className="stage">
      {effect === "Morph" && <MorphDemo group={group} knobs={defaults.morph} />}
      {effect === "Move" && <MoveDemo group={group} knobs={defaults.move} />}
      {effect === "Bend" && <BendDemo group={group} knobs={defaults.bend} />}
      {effect === "Melt" && <MeltDemo melt={melt} />}
    </div>
    <div className="controls">
      <div className="switch">{effects.map(name =>
        <button key={name} aria-pressed={name === effect} onClick={() => setEffect(name)}>{name}</button>
      )}</div>
      {effect !== "Melt" && (["blur", "contrast"] as const).map(key =>
        <label key={key}>{key === "blur" ? (english ? "Goo blur" : "模糊") : (english ? "Contrast" : "对比度")}
          <input type="range" min={key === "blur" ? 0 : 4} max={key === "blur" ? 16 : 40}
            step={key === "blur" ? 0.5 : 1} value={group[key]}
            onChange={event => setGroup({ ...group, [key]: event.target.valueAsNumber })} />
          <output>{group[key]}</output>
        </label>
      )}
    </div>
  </>;
}
createRoot(document.getElementById("playground-root")!).render(<Playground />);
