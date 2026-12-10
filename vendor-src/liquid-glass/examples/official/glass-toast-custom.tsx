import { t } from '../../locale'
import { Grid } from '../stage'
import { HugeiconsIcon } from '@hugeicons/react'
import { Mail01Icon } from '@hugeicons/core-free-icons'
import { useEffect, useRef, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass'
import { createToaster, GlassToast, GlassToastAction, GlassToastDescription, GlassToastTitle, GlassToaster } from '@/components/liquid-glass/glass-toast'

type Sender = { initials: string; color: string }

const MESSAGES = [
  { title: 'Hollis Grant', description: t('中午前可以帮忙看看草稿吗？', 'Can you review the draft before noon?'), data: { initials: 'HG', color: '#2563eb' } },
  { title: 'Inès Moreau', description: t('发票今天早上已经发出。', 'The invoice went out this morning.'), data: { initials: 'IM', color: '#db2777' } },
  { title: 'Tomás Rey', description: t('一点一起吃午餐？老地方。', 'Lunch at one? The usual place.'), data: { initials: 'TR', color: '#059669' } },
]

// A toast of your own: the toaster's children render each toast, and whatever else it needs
// comes in `data`. Here every message carries its sender, drawn as a disc of flat colour before
// the text, and the stack stands at the bottom of the screen, in the middle: the page leans in
// towards it there. Swipe a message down to dismiss it.
// Behind the button, only the Press demo's fine grid on the page's own colour, centred on it:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [toast] = useState(() => createToaster({ duration: 8000 }))
  const [replied, setReplied] = useState('')
  const count = useRef(0)
  // The toasts leave with the demo.
  useEffect(() => () => void toast.dismiss(), [toast])
  const receive = () => {
    const message = MESSAGES[count.current++ % MESSAGES.length]
    toast({ ...message, action: { label: t('回复', 'Reply'), onAction: () => setReplied(message.title) } })
  }
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl flex-col items-center justify-center gap-4">
      <Grid />
      <GlassButton size="lg" icon={<HugeiconsIcon icon={Mail01Icon} />} iconPosition="start" onClick={receive}>
        {t('接收新消息', 'New message')}
      </GlassButton>
      <p aria-live="polite" className="h-5 text-sm text-neutral-500 dark:text-neutral-400">
        {replied && t(`正在回复 ${replied}`, `Replying to ${replied}`)}
      </p>
      <GlassToaster toaster={toast} side="bottom" align="center" aria-label={t('消息', 'Messages')}>
        {(item) => {
          const sender = item.data as Sender
          return (
            <GlassToast
              icon={
                <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full text-xs font-semibold text-white" style={{ background: sender.color }}>
                  {sender.initials}
                </span>
              }
            >
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <GlassToastTitle />
                <GlassToastDescription />
              </div>
              <GlassToastAction />
            </GlassToast>
          )
        }}
      </GlassToaster>
    </div>
  )
}
