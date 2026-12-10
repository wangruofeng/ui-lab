import { useState } from 'react'
import { createPortal } from 'react-dom'
import { t } from '../locale'
import type { Sample } from './scenario-preview'

export function ScenarioPreview({ samples }: { samples: Sample[] }) {
  const [selected, setSelected] = useState(samples[0])
  const controls = document.getElementById('sample-controls')
  return <>
    {controls && createPortal(
      <div className="loading-option-group" role="radiogroup" aria-labelledby="sample-label">
        <span id="sample-label" className="loading-option-label">{t('示例', 'Example')}</span>
        <div className="loading-segments">
          {samples.map(sample => <label key={sample.id}>
            <input type="radio" name="sample" value={sample.id}
              checked={selected.id === sample.id} onChange={() => setSelected(sample)} />
            <span>{sample.label}</span>
          </label>)}
        </div>
      </div>, controls)}
    <selected.Demo key={selected.id} />
  </>
}
