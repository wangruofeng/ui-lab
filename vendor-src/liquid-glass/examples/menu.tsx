import { Grid, TempoPreview } from './stage'
import { t } from '../locale'
import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon, Download01Icon, EllipsisIcon, FolderInputIcon, HeartIcon, Share08Icon } from '@hugeicons/core-free-icons'

import {
  GlassMenu,
  GlassMenuContent,
  GlassMenuItem,
  GlassMenuSeparator,
  GlassMenuSub,
  GlassMenuSubContent,
  GlassMenuSubTrigger,
  GlassMenuTrigger,
} from '@/components/liquid-glass/glass-menu'

// Press the three dots: the round button's own glass pours down into the menu and the dots go.
// Press outside, pick an item or press Escape and it runs the same way back into the button.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the button:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <TempoPreview>
      <div className="relative isolate flex h-[26rem] w-full max-w-xl items-center justify-center">
        <Grid rows={9} />
        <GlassMenu>
          <GlassMenuTrigger aria-label={t('更多', 'More')} className="w-12 px-0">
            <HugeiconsIcon icon={EllipsisIcon} />
          </GlassMenuTrigger>
          <GlassMenuContent align="center">
            <GlassMenuItem>
              <HugeiconsIcon icon={HeartIcon} />
              {t('保存到资料库', 'Save to library')}
            </GlassMenuItem>
            <GlassMenuItem>
              <HugeiconsIcon icon={Share08Icon} />
              {t('分享', 'Share')}
            </GlassMenuItem>
            <GlassMenuItem>
              <HugeiconsIcon icon={Download01Icon} />
              {t('下载', 'Download')}
            </GlassMenuItem>
            <GlassMenuSub>
              <GlassMenuSubTrigger>
                <HugeiconsIcon icon={FolderInputIcon} />
                {t('移至', 'Move to')}
              </GlassMenuSubTrigger>
              <GlassMenuSubContent>
                <GlassMenuItem>{t('收藏夹', 'Favourites')}</GlassMenuItem>
                <GlassMenuItem>{t('归档', 'Archive')}</GlassMenuItem>
                <GlassMenuItem>{t('新建文件夹…', 'New folder…')}</GlassMenuItem>
              </GlassMenuSubContent>
            </GlassMenuSub>
            <GlassMenuSeparator />
            <GlassMenuItem destructive>
              <HugeiconsIcon icon={Delete02Icon} />
              {t('删除', 'Delete')}
            </GlassMenuItem>
          </GlassMenuContent>
        </GlassMenu>
      </div>
    </TempoPreview>
  )
}
