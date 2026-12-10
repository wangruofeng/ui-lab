import { useState, type ComponentType } from 'react'
import { createPortal } from 'react-dom'
import { t } from '../locale'
import { TempoPreview } from './stage'

export interface Sample {
  id: string
  label: string
  Demo: ComponentType
  tempo: boolean
}

export function ScenarioPreview({ samples }: { samples: Sample[] }) {
  const [selected, setSelected] = useState(samples[0])
  const controls = document.getElementById('sample-controls')
  const example = <selected.Demo key={selected.id} />
  return <>
    {controls && createPortal(
      <label>{t('示例', 'Example')}
        <span className="select-control"><select value={selected.id} onChange={event => {
          const next = samples.find(sample => sample.id === event.target.value)
          if (next) setSelected(next)
        }}>
          {samples.map(sample => <option key={sample.id} value={sample.id}>{sample.label}</option>)}
        </select></span>
      </label>, controls)}
    {selected.tempo ? <TempoPreview>{example}</TempoPreview> : example}
  </>
}
