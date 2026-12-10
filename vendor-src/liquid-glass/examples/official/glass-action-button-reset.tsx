import { t } from '../../locale'
import { HugeiconsIcon } from '@hugeicons/react'
import { PlusIcon } from '@hugeicons/core-free-icons'

import { GlassActionButton } from '@/components/liquid-glass'

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// Left: `resetAfter` splits the droplet off again after a success.
// Right: a rejected action splits it off at once, `errorLabel` says so until the next press,
// and `onActionError` gets the error.
export default function Demo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5">
      <GlassActionButton
        size="lg"
        material="tinted"
        className="bg-blue-600 text-white"
        icon={<HugeiconsIcon icon={PlusIcon} />}
        pendingLabel={t('正在添加', 'Adding')}
        successLabel={t('已添加', 'Added')}
        resetAfter={2400}
        onAction={() => wait(900)}
      >
        {t('加入购物车', 'Add to cart')}
      </GlassActionButton>
      <GlassActionButton
        size="lg"
        material="tinted"
        className="bg-rose-600 text-white"
        pendingLabel={t('发送中', 'Sending')}
        errorLabel={t('发送失败，重试', 'Not sent, retry')}
        onAction={() => wait(900).then(() => Promise.reject(new Error('Offline')))}
        onActionError={(error) => console.warn(error)}
      >
        {t('发送（模拟失败）', 'Send (fails)')}
      </GlassActionButton>
    </div>
  )
}
