import { Grid, TempoPreview } from './stage'
import { t } from '../locale'
import { HugeiconsIcon } from '@hugeicons/react'
import { AlarmClockIcon, MoonIcon, SunriseIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassPopover, GlassPopoverClose, GlassPopoverContent, GlassPopoverDescription, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'

const times = [
  { id: 'hour', label: t('一小时后', 'In an hour'), icon: AlarmClockIcon },
  { id: 'tonight', label: t('今晚八点', 'Tonight at 8'), icon: MoonIcon },
  { id: 'tomorrow', label: t('明天早上', 'Tomorrow morning'), icon: SunriseIcon },
]

// Press it: the button lets go of its label and unfolds, right where it is, into the popover:
// round all the way, a little past it, then settled. Pick a time and it folds back into the button.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the button:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [picked, setPicked] = useState<string | null>(null)
  return (
    <TempoPreview>
      <div className="relative isolate flex h-[30rem] w-full max-w-xl items-center justify-center">
        <Grid />
        <GlassPopover>
          <GlassPopoverTrigger>
            <HugeiconsIcon icon={AlarmClockIcon} />
            {times.find((t) => t.id === picked)?.label ?? t('提醒我', 'Remind me')}
          </GlassPopoverTrigger>
          <GlassPopoverContent>
            <GlassPopoverTitle>{t('提醒我', 'Remind me')}</GlassPopoverTitle>
            <GlassPopoverDescription>{t('只发送一次提醒。', 'We will send one notification, then leave you alone.')}</GlassPopoverDescription>
            <div className="flex flex-col gap-1.5">
              {times.map(({ id, label, icon }) => (
                <GlassPopoverClose key={id} className="justify-start px-4" onClick={() => setPicked(id)}>
                  <HugeiconsIcon icon={icon} />
                  {label}
                </GlassPopoverClose>
              ))}
            </div>
          </GlassPopoverContent>
        </GlassPopover>
      </div>
    </TempoPreview>
  )
}
