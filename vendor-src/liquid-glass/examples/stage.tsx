import type { ReactNode } from 'react'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { setGlassTempo } from '@/components/liquid-glass/engine'
import { useGlassTempo } from '@/components/liquid-glass/glass-layer'
import { t } from '../locale'

// The original demos draw their grid in the DOM so the glass can sample each cell.
export function Grid({ cols = 13, rows = 7 }: { cols?: number; rows?: number }) {
  return (
    <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2" style={{ gridTemplateColumns: `repeat(${cols}, 40px)` }}>
      {Array.from({ length: cols * rows }, (_, i) => {
        const x = (i % cols - (cols - 1) / 2) / (cols / 2)
        const y = (Math.floor(i / cols) - (rows - 1) / 2) / (rows / 2)
        const opacity = Math.max(0, Math.min(1, (1 - Math.hypot(x, y)) / 0.45))
        return <span key={i} className="relative size-10" style={{ opacity }}>
          <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
          <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
        </span>
      })}
    </div>
  )
}

export function TempoPreview({ children }: { children: ReactNode }) {
  const tempo = useGlassTempo()
  return <>
    <div className="tempo-bar">
      <Switch size="sm" color="#ff9500" label={t('快速', 'Quick')} checked={tempo === 'quick'} onChange={on => setGlassTempo(on ? 'quick' : 'default')} />
    </div>
    {children}
  </>
}
