import { t } from '../../locale'
import { Grid } from '../stage'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowDown02Icon, ArrowLeft02Icon, ArrowRight02Icon, ArrowUp02Icon } from '@hugeicons/core-free-icons'

import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'

const sides = [
  { side: 'top', label: t('向上打开', 'Open above'), icon: ArrowUp02Icon, place: 'col-start-2 row-start-1' },
  { side: 'left', label: t('向左打开', 'Open to the left'), icon: ArrowLeft02Icon, place: 'col-start-1 row-start-2' },
  { side: 'right', label: t('向右打开', 'Open to the right'), icon: ArrowRight02Icon, place: 'col-start-3 row-start-2' },
  { side: 'bottom', label: t('向下打开', 'Open below'), icon: ArrowDown02Icon, place: 'col-start-2 row-start-3' },
] as const

// Four buttons, four sides. `side` says where the menu lies and the glass finds its own way
// there: the edge that faces the menu runs ahead, the rest of the outline follows.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[34rem] w-full max-w-xl items-center justify-center">
      <Grid rows={11} />
      <div className="grid grid-cols-3 grid-rows-3 gap-2">
        {sides.map(({ side, label, icon, place }) => (
          <div key={side} className={place}>
            <GlassMenu>
              <GlassMenuTrigger aria-label={label} className="w-12 px-0">
                <HugeiconsIcon icon={icon} />
              </GlassMenuTrigger>
              <GlassMenuContent side={side} align="center">
                <GlassMenuItem>{t('重命名', 'Rename')}</GlassMenuItem>
                <GlassMenuItem>{t('创建副本', 'Duplicate')}</GlassMenuItem>
                <GlassMenuItem>{t('归档', 'Archive')}</GlassMenuItem>
              </GlassMenuContent>
            </GlassMenu>
          </div>
        ))}
      </div>
    </div>
  )
}
