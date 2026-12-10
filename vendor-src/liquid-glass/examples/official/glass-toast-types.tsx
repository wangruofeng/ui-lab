import { t } from '../../locale'
import { Grid } from '../stage'
import { useEffect, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'

/** An upload that takes two seconds, and fails every second time. */
let uploads = 0
const upload = () => new Promise<void>((resolve, reject) => setTimeout(++uploads % 2 ? resolve : () => reject(new Error('Network error')), 2000))

// Each type brings its own icon, and says how the toast is announced: an error interrupts a
// screen reader, the others wait for a pause. `toast.promise` shows one toast that loads, then
// turns into the result in place: saved the first time, failed the second, with a way to retry.
// The stack stands at the bottom of the screen, at its end (`side`, `align`).
// Behind the buttons, only the Press demo's fine grid on the page's own colour, centred on them:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [toast] = useState(() => createToaster())
  // The toasts leave with the demo.
  useEffect(() => () => void toast.dismiss(), [toast])
  const send = () => {
    toast.promise(upload, {
      loading: t('正在上传照片…', 'Uploading photos…'),
      success: { title: t('照片已上传', 'Photos uploaded'), description: t('12 张照片已加入夏日旅行', '12 photos added to Summer trip') },
      error: { title: t('上传失败', 'Upload failed'), description: t('检查网络连接后重试。', 'Check your connection and try again.'), action: { label: t('重试', 'Retry'), onAction: send } },
    })
  }
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl items-center justify-center">
      <Grid />
      <div className="flex max-w-sm flex-wrap justify-center gap-3">
        <GlassButton onClick={() => toast.success(t('更改已保存', 'Changes saved'))}>{t('成功', 'Success')}</GlassButton>
        <GlassButton onClick={() => toast.info(t('新版本已就绪', 'A new version is ready'), { description: t('刷新页面即可使用。', 'Reload the page to use it.') })}>{t('提示', 'Info')}</GlassButton>
        <GlassButton onClick={() => toast.warning(t('存储空间即将用尽', 'Storage is almost full'))}>{t('警告', 'Warning')}</GlassButton>
        <GlassButton onClick={() => toast.error(t('更改未保存', 'Changes not saved'), { description: t('网络已断开，请重新连接后重试。', 'You are offline. Reconnect, then try again.') })}>{t('错误', 'Error')}</GlassButton>
        <GlassButton onClick={send}>{t('异步上传', 'Promise')}</GlassButton>
      </div>
      <GlassToaster toaster={toast} side="bottom" align="end" />
    </div>
  )
}
