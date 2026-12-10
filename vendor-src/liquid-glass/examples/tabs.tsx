import { t } from '../locale'
import NumberFlow from '@number-flow/react'
import { useState, useSyncExternalStore } from 'react'

import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

const distance = { day: 8.4, week: 52.1, month: 214, year: 2480 }

// The official breakpoint is the page width. Its 360px page has a 292px preview.
// Keep both bounds when this preview runs beside UI Lab's catalog.
const pageWindow = window.frameElement?.ownerDocument.defaultView ?? window
const narrowQueries = [pageWindow.matchMedia('(max-width: 359px)'), matchMedia('(max-width: 291px)')]
const isNarrow = () => narrowQueries.some(query => query.matches)
const watchNarrow = (change: () => void) => {
  for (const query of narrowQueries) query.addEventListener('change', change)
  return () => {
    for (const query of narrowQueries) query.removeEventListener('change', change)
  }
}

// Click or drag: the selection slides as a lens that bends the labels it passes.
// The figure rolls to its new value with NumberFlow (`@number-flow/react`).
export default function Demo() {
  const [range, setRange] = useState<keyof typeof distance>('week')
  const narrow = useSyncExternalStore(watchNarrow, isNarrow, () => false)
  return (
    <div className="flex flex-col items-center gap-8">
      <div className="text-center">
        <p className="text-6xl font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-white">
          <NumberFlow value={distance[range]} locales="en-US" />
          <span className="ml-1.5 text-2xl font-medium text-neutral-500">km</span>
        </p>
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">{t({day: '今日里程', week: '本周里程', month: '本月里程', year: '今年里程'}[range], `Distance this ${range}`)}</p>
      </div>
      <GlassTabs
        aria-label={t('里程周期', 'Range')}
        size={narrow ? 'sm' : 'lg'}
        value={range}
        onValueChange={setRange}
        options={[
          { value: 'day', label: t('日', 'Day') },
          { value: 'week', label: t('周', 'Week') },
          { value: 'month', label: t('月', 'Month') },
          { value: 'year', label: t('年', 'Year') },
        ]}
      />
    </div>
  )
}
