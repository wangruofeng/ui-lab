import { useEffect, useRef, useState } from "react";
import type { ComponentType, Ref } from "react";

type Controls = { startAnimation(): void; stopAnimation(): void };
type Icon = ComponentType<{ ref: Ref<Controls>; size: number; duration: number; color: string }>;
const palette = ["#ffffff", "#f45b48", "#38bdf8", "#22c55e", "#f59e0b", "#a78bfa"];
const defaults = { size: 64, duration: 1, color: palette[0] };

export function IconPreview({ Icon }: { Icon: Icon }) {
  const icon = useRef<Controls>(null);
  const [config, setConfig] = useState(defaults);
  const play = () => icon.current?.startAnimation();
  const stop = () => icon.current?.stopAnimation();
  useEffect(() => {
    const timer = setTimeout(play, 220);
    return () => clearTimeout(timer);
  }, []);
  return <article>
    <div className="preview">
      <span className="icon-target" onPointerEnter={play} onPointerLeave={stop}><Icon ref={icon} {...config} /></span>
      <div className="actions">
        <button onClick={play}>Replay</button>
        <button disabled={config.size === defaults.size && config.duration === defaults.duration && config.color === defaults.color} onClick={() => setConfig(defaults)}>Reset</button>
      </div>
    </div>
    <div className="controls">
      {(["size", "duration"] as const).map(key => <label key={key}>
        <span>{key === "size" ? "Size" : "Duration"} <output>{key === "size" ? config.size+"px" : config.duration.toFixed(2)+"x"}</output></span>
        <input type="range" min={key === "size" ? 16 : .25} max={key === "size" ? 160 : 3} step={key === "size" ? 1 : .05} value={config[key]}
          onChange={event => setConfig({...config, [key]: event.currentTarget.valueAsNumber})} />
      </label>)}
      <div className="swatches"><span>Color</span>{palette.map(color =>
        <button key={color} aria-label={color} aria-pressed={config.color === color} style={{background:color}} onClick={() => setConfig({...config,color})} />)}
        <label className="custom-color"><span aria-hidden="true">+</span>
          <input type="color" aria-label="Custom color" value={config.color} onChange={e => setConfig({...config, color:e.target.value})}/>
        </label>
      </div>
    </div>
  </article>;
}
