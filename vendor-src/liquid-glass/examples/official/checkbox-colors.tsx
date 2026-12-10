import { t } from '../../locale'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'

// `color` is the box while checked. Without it the checkbox is the kit's blue.
export default function Demo() {
  return (
    <div className="flex flex-col gap-5">
      <Checkbox label={t('蓝色', 'Blue')} />
      <Checkbox label={t('绿色', 'Green')} color="#34c759" />
      <Checkbox label={t('橙色', 'Orange')} color="#ff9500" />
      <Checkbox label={t('粉色', 'Pink')} color="#ff2d55" />
    </div>
  )
}
