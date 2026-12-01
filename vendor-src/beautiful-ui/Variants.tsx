import { useState, type ComponentType } from "react";

export function Variants({options, Component}: {options:string[]; Component:ComponentType<{variant?:string}>}) {
  const [variant, setVariant] = useState(options[0]);
  const [run, setRun] = useState(0);
  return <>
    <Component variant={variant} key={run} />
    <div className="variants">{options.map(option => <button key={option}
      aria-pressed={options.length > 1 ? variant === option : undefined}
      onClick={() => { setVariant(option); setRun(n => n + 1); }}>{option}</button>)}</div>
  </>;
}
