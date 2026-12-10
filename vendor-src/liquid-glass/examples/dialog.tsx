import { Grid } from './stage'
import { t } from '../locale'
import { HugeiconsIcon } from '@hugeicons/react'
import { PencilIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'

// Press it: the page dims and a pane of glass rises in the middle of the screen, a little past
// its size, then settled. Focus lands in the field with the name selected; Enter saves, and
// Escape, Cancel or a press outside closes it and gives focus back to the button.
// The field is a capsule, in line with the buttons under it.
// Behind the button, only the Press demo's fine grid on the page's own colour, centred on it:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [name, setName] = useState(t('春季发布', 'Spring launch'))
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl items-center justify-center">
      <Grid />
      <GlassDialog>
        <GlassDialogTrigger size="lg" icon={<HugeiconsIcon icon={PencilIcon} />} iconPosition="start">
          {name}
        </GlassDialogTrigger>
        <GlassDialogContent>
          <GlassDialogTitle>{t('重命名看板', 'Rename Board')}</GlassDialogTitle>
          <GlassDialogDescription>{t('团队成员都将看到新名称。', 'Everyone on the team will see the new name.')}</GlassDialogDescription>
          {/* A form with method="dialog" closes the dialog when it is submitted, and only if it is valid. */}
          <form method="dialog" className="flex flex-col gap-4" onSubmit={(event) => setName(String(new FormData(event.currentTarget).get('name')).trim())}>
            <input
              name="name"
              aria-label={t('看板名称', 'Board name')}
              defaultValue={name}
              required
              autoComplete="off"
              className="-mx-2 h-12 rounded-full bg-current/8 px-5 outline-none placeholder:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]"
            />
            <GlassDialogFooter>
              <GlassDialogClose>{t('取消', 'Cancel')}</GlassDialogClose>
              <GlassDialogClose type="submit" variant="solid">
                {t('保存', 'Save')}
              </GlassDialogClose>
            </GlassDialogFooter>
          </form>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  )
}
