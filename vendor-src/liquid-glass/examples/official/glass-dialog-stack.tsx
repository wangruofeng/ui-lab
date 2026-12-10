import { t } from '../../locale'
import { Grid } from '../stage'
import { HugeiconsIcon } from '@hugeicons/react'
import { Cancel01Icon, FileEditIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass'
import { createAlertDialogController, GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'

const SAID = { save: t('已保存并关闭', 'Saved and closed'), discard: t('已放弃更改并关闭', 'Closed without saving') } as const

// Three answers, so they stack: the main one (Save) on top, Cancel at the bottom, and between
// them the one that throws the changes away. Closing was what the visitor chose, not losing
// their work, so that answer is the destructive one: red words, never the main action.
// They are written in the order of a row, Cancel first; the footer turns them over as it stacks.
// The answer comes back as the `returnValue` of the controller's Promise.
// Behind the button, only the Press demo's fine grid on the page's own colour, centred on it:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [close] = useState(() => createAlertDialogController())
  const [said, setSaid] = useState<keyof typeof SAID | null>(null)
  const ask = async () => {
    const { returnValue } = await close.open()
    if (returnValue === 'save' || returnValue === 'discard') setSaid(returnValue)
  }
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl items-center justify-center">
      <Grid />
      {said ? (
        <GlassButton size="lg" icon={<HugeiconsIcon icon={FileEditIcon} />} iconPosition="start" onClick={() => setSaid(null)}>
          {SAID[said]}
        </GlassButton>
      ) : (
        <GlassButton size="lg" icon={<HugeiconsIcon icon={Cancel01Icon} />} iconPosition="start" onClick={() => void ask()}>
          {t('关闭草稿', 'Close Draft')}
        </GlassButton>
      )}
      <GlassDialog alert controller={close}>
        <GlassDialogContent>
          <GlassDialogTitle>{t('保存对「春季发布」的更改？', 'Save the changes to “Spring launch”?')}</GlassDialogTitle>
          <GlassDialogDescription>{t('未保存的更改将丢失。', 'If you don’t, they will be lost.')}</GlassDialogDescription>
          <GlassDialogFooter>
            <GlassDialogClose>{t('取消', 'Cancel')}</GlassDialogClose>
            <GlassDialogClose variant="destructive" value="discard">
              {t('不保存', 'Don’t Save')}
            </GlassDialogClose>
            <GlassDialogClose variant="solid" value="save">
              {t('保存', 'Save')}
            </GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  )
}
