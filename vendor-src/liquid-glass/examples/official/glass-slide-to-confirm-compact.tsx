import { t } from '../../locale'
import { GlassSlideToConfirm } from '@/components/liquid-glass'

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// Short and chunky: the `xl` track in a narrow width, with a one-word label.
export default function Demo() {
  return (
    <GlassSlideToConfirm className="max-w-64" size="xl" pendingLabel={t('发送中', 'Sending')} successLabel={t('已发送', 'Sent')} resetAfter={2600} onConfirm={() => wait(1400)}>
      {t('发送', 'Send')}
    </GlassSlideToConfirm>
  )
}
