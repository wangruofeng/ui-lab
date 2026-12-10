import { Grid } from './stage'
import { t } from '../locale'
import { HugeiconsIcon } from '@hugeicons/react'
import { Notification01Icon } from '@hugeicons/core-free-icons'
import { useEffect, useRef, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'

const NEWS = [
  { title: t('日程已创建', 'Event created'), description: t('6 月 12 日，星期五 10:00', 'Friday, June 12 at 10:00'), action: t('撤销', 'Undo') },
  { title: t('消息已发送', 'Message sent'), description: t('收件人是整个设计团队', 'To the whole design team'), action: t('撤销', 'Undo') },
  { title: t('Hollis 已加入看板', 'Hollis joined the board'), description: t('现在可以编辑发布计划', 'They can edit the launch plan'), action: t('打开', 'Open') },
  { title: t('发票已发送', 'Invoice sent'), description: 'Inès Moreau · $240.00', action: t('查看', 'View') },
]

// Press it: at the top right of the screen the page leans in, a toast comes up out of it and a
// ripple runs out as the page lets go. Press again and the toasts pile up behind the newest.
// Press the pile and it opens into a list under its header: Show less folds it back, and the
// cross opens into Clear under the pointer. Swipe a toast down, close it from its
// corner, or wait: each leaves by itself after five seconds.
// The toaster here is the demo's own (`createToaster`), so its toasts do not mix with the page's.
// In an app, place `<GlassToaster />` once and call `toast()` from anywhere.
// Behind the button, only the Press demo's fine grid on the page's own colour, centred on it:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [toast] = useState(() => createToaster())
  const count = useRef(0)
  // The toasts leave with the demo.
  useEffect(() => () => void toast.dismiss(), [toast])
  const notify = () => {
    const news = NEWS[count.current++ % NEWS.length]
    toast(news.title, { description: news.description, action: { label: news.action } })
  }
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl items-center justify-center">
      <Grid />
      <GlassButton size="lg" icon={<HugeiconsIcon icon={Notification01Icon} />} iconPosition="start" onClick={notify}>
        {t('发送通知', 'Notify')}
      </GlassButton>
      <GlassToaster toaster={toast} labels={{ less: t('收起', 'Show less'), clear: t('清空', 'Clear') }} title={t('通知', 'Notifications')} />
    </div>
  )
}
