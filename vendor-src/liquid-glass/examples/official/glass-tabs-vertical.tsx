import { t } from '../../locale'
import { HugeiconsIcon } from '@hugeicons/react'
import { CropIcon, Cursor01Icon, Layers01Icon, TextIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassTabs } from '@/components/liquid-glass'

const tools = {
  select: { title: t('选择', 'Select'), hint: t('移动、对齐和调整图层尺寸', 'Move, align and resize layers') },
  crop: { title: t('裁剪', 'Crop'), hint: t('将画幅裁成 16:9 或 4:5', 'Trim frame to 16:9 or 4:5') },
  text: { title: t('文字', 'Type'), hint: t('添加标题或说明文字', 'Add heading or caption text') },
  layers: { title: t('图层', 'Layers'), hint: t('分组、蒙版和调整顺序', 'Group, mask and reorder') },
}

// `orientation="vertical"` stacks the options and drags the lens up and down. The labels and the
// card beside them speak the page's language.
export default function Demo() {
  const [tool, setTool] = useState<keyof typeof tools>('select')
  const { title, hint } = tools[tool]
  return (
    <div className="flex items-center gap-8">
      <GlassTabs
        aria-label={t('工具', 'Tools')}
        orientation="vertical"
        size="lg"
        value={tool}
        onValueChange={setTool}
        options={[
          { value: 'select', label: tools.select.title, icon: <HugeiconsIcon icon={Cursor01Icon} /> },
          { value: 'crop', label: tools.crop.title, icon: <HugeiconsIcon icon={CropIcon} /> },
          { value: 'text', label: tools.text.title, icon: <HugeiconsIcon icon={TextIcon} /> },
          { value: 'layers', label: tools.layers.title, icon: <HugeiconsIcon icon={Layers01Icon} /> },
        ]}
      />
      <div className="w-44 rounded-2xl bg-black/[0.04] p-4 dark:bg-white/[0.06]">
        <p className="text-sm font-semibold text-neutral-900 dark:text-white">{title}</p>
        <p className="mt-1 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">{hint}</p>
      </div>
    </div>
  )
}
