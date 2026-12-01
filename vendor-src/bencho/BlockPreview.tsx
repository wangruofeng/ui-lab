import { useState, type ComponentType } from "react";
import controls from "./controls.json";

type Knob = [key: string, label: string, initial: string | number, range: string[] | number[]];

export function BlockPreview({id, Component}: {id:string; Component:ComponentType<any>}) {
  const knobs = controls[id] as Knob[];
  const [values,setValues] = useState(() => Object.fromEntries(knobs.map(([key,,initial]) => [key, initial])));
  function update(key:string, value:number|string) { setValues(current => ({...current,[key]:value})); }
  return <>
    <div className="component"><Component {...values} {...(id === "one-time-code" ? {length: Number(values.length)} : {})} /></div>
    <aside className="settings" aria-label="Settings">
      {knobs.map(([key,label,initial,range]) => <label key={key}>{label}
        {typeof initial === "number" ? <>
          <output>{values[key]}</output>
          <input aria-label={label} type="range" min={range[0]} max={range[1]} value={values[key]} onChange={e=>update(key,e.currentTarget.valueAsNumber)} />
        </> : <span className="select-control"><select aria-label={label} value={values[key]} onChange={e=>update(key,e.target.value)}>
          {range.map(value => <option key={value}>{value}</option>)}
        </select></span>}
      </label>)}
    </aside>
  </>;
}
