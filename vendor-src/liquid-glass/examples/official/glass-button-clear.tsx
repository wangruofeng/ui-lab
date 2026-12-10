import { t } from '../../locale'
import { Grid } from '../stage'
import { HugeiconsIcon } from '@hugeicons/react'
import { PlayIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass'

// Clear glass bends whatever sits behind it: here, only a fine grid centred on the glass,
// on the page's own colour. Watch its lines bend at the rim. The grid is plain DOM: every
// cell draws its own top and left line, fainter the further it is from the glass.
export default function Demo() {
  return (
    <div className="relative isolate flex h-72 w-full max-w-xl items-center justify-center">
      <Grid />
      <GlassButton size="xl" tint={0} icon={<HugeiconsIcon icon={PlayIcon} />} iconPosition="start">
        {t('播放', 'Play')}
      </GlassButton>
    </div>
  )
}
