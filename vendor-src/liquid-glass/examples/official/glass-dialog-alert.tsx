import { t } from '../../locale'
import { Grid } from '../stage'
import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon, RotateCcwIcon } from '@hugeicons/core-free-icons'
import { useRef, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { createConfirm, GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogIcon, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'

// A question that must be answered before anything is deleted. `alert` makes the dialog an
// alert dialog: a press outside does not close it, and focus starts on Cancel, the answer that
// loses nothing. It is asked from code: `ask()` opens the dialog below and resolves `true` only
// when the Close part with `value="confirm"` closed it; Cancel and Escape resolve `false`.
// Written as Apple's guidelines ask: the title says what will happen, the message only what it
// cannot, and the answers are verbs. Emptying the trash is what the visitor set out to do, so the
// answer that does it is the main action, not a red one. An alert that comes back every time
// offers to stop asking: once ticked, the next press empties the trash at once.
// Behind the button, only the Press demo's fine grid on the page's own colour, centred on it:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [ask] = useState(() => createConfirm())
  const [emptied, setEmptied] = useState(false)
  const [suppress, setSuppress] = useState(false)
  // Read once the answer is in: the box is ticked while the question is open.
  const suppressed = useRef(false)
  suppressed.current = suppress
  const [asking, setAsking] = useState(true)
  const empty = async () => {
    if (!asking) return setEmptied(true)
    if (!(await ask())) return
    setEmptied(true)
    if (suppressed.current) setAsking(false)
  }
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl items-center justify-center">
      <Grid />
      {emptied ? (
        <GlassButton size="lg" icon={<HugeiconsIcon icon={RotateCcwIcon} />} iconPosition="start" onClick={() => setEmptied(false)}>
          {t('放回废纸篓', 'Put them back')}
        </GlassButton>
      ) : (
        <GlassButton size="lg" icon={<HugeiconsIcon icon={Delete02Icon} />} iconPosition="start" onClick={() => void empty()}>
          {t('清空废纸篓', 'Empty Trash')}
        </GlassButton>
      )}
      <GlassDialog alert controller={ask.controller}>
        <GlassDialogContent>
          <GlassDialogIcon>
            <HugeiconsIcon icon={Delete02Icon} />
          </GlassDialogIcon>
          <GlassDialogTitle>{t('清空废纸篓？', 'Empty the trash?')}</GlassDialogTitle>
          <GlassDialogDescription>{t('将永久删除三个看板。此操作无法撤销。', 'Three boards will be deleted for good. You can’t undo this.')}</GlassDialogDescription>
          {/* The box sits on the label's line and close to it: 2 px down, 8 px from the words. */}
          <div className="flex [&>div]:gap-2 [&_[role=checkbox]]:translate-y-0.5">
            <Checkbox label={t('不再询问', 'Don’t ask again')} size="sm" checked={suppress} onChange={setSuppress} />
          </div>
          <GlassDialogFooter>
            <GlassDialogClose>{t('取消', 'Cancel')}</GlassDialogClose>
            <GlassDialogClose variant="solid" value="confirm">
              {t('清空废纸篓', 'Empty Trash')}
            </GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  )
}
