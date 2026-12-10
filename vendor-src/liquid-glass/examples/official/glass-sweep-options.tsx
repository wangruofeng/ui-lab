import { t } from '../../locale'
import { Grid } from '../stage'
import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'

import { GlassButton, GlassTabs } from '@/components/liquid-glass'
import { sweepFrom, sweepPage, type SweepFrom } from '@/components/liquid-glass/glass-sweep'

// Sets of four to start from, each read from the back of the wave to its front.
// `null` is the kit's own palette.
const SETS: { name: string; colors: string[] | null }[] = [
  { name: t('原版', 'Kit'), colors: null },
  { name: t('绿色', 'Green'), colors: ['#0d4d1e', '#3fae2a', '#86d44a', '#e4f5dc'] },
  { name: t('海洋', 'Ocean'), colors: ['#18c8ff', '#2f6bff', '#5b3dff', '#19e0c4'] },
  { name: t('落日', 'Sunset'), colors: ['#ffc233', '#ff7a2f', '#ff3d6e', '#b45cff'] },
  { name: t('糖果', 'Candy'), colors: ['#ff5ac8', '#ffc233', '#30d5ff', '#8a5cff'] },
  { name: t('单色', 'Mono'), colors: ['#f0f0f5', '#b9bcc8', '#f0f0f5', '#8f93a3'] },
]
/** What the four fields show while the kit's palette is on: its own colours, near enough. */
const KIT = ['#35d6f2', '#2f7dff', '#5a4bff', '#9a4dff']
const same = (a: string[] | null, b: string[] | null) => (a && b ? a.join() === b.join() : a === b)

// Choose where the wave comes from and what it is coloured with, then play it: what you see is
// what `from` and `colors` give you. The wave bends and blurs the page as it passes and leaves its
// colour on the edges. A side of the screen sends a front across it; Button (`center`) opens a
// ring from under the button, and the page leans in towards the same place the wave comes from.
// A set fills the four colours, and each of the four can be changed: they are read from the back
// of the wave to its front (deep, vivid, light, pale). Kit is the kit's own palette
// (`colors: null`).
// The line under the button is the call as it stands, ready to copy.
// Behind the button, only the Press demo's fine grid on the page's own colour, centred on it:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [from, setFrom] = useState<SweepFrom>('top')
  const [colors, setColors] = useState(SETS[2].colors)
  const [turned, setTurned] = useState(false)
  const turning = useRef(false)

  const play = (button: Element) => {
    if (turning.current) return
    turning.current = true
    const work = new Promise((done) => setTimeout(done, 300))
    const change = () => {
      turning.current = false
      flushSync(() => setTurned((was) => !was))
    }
    if (!sweepPage({ ...sweepFrom(button, from), colors, work, change })) work.then(change)
  }

  return (
    // Three rows, the outer two as tall as each other: the button stays in the middle of the grid.
    <div className="relative isolate grid h-[27rem] w-full max-w-xl grid-rows-[1fr_auto_1fr] justify-items-center text-neutral-900 dark:text-white">
      <Grid rows={9} />
      <div className="flex flex-col items-center justify-end gap-3 pb-6">
        <GlassTabs
          aria-label={t('波纹起点', 'Where the wave comes from')}
          size="sm"
          value={from}
          onValueChange={setFrom}
          options={[
            { value: 'top', label: t('顶部', 'Top') },
            { value: 'bottom', label: t('底部', 'Bottom') },
            { value: 'left', label: t('左侧', 'Left') },
            { value: 'right', label: t('右侧', 'Right') },
            { value: 'center', label: t('按钮', 'Button') },
          ]}
        />
        <div role="group" aria-label={t('配色', 'Colours')} className="flex max-w-[13rem] flex-wrap justify-center gap-1 sm:max-w-none">
          {SETS.map((set) => {
            const on = same(colors, set.colors)
            return (
              <button
                key={set.name}
                type="button"
                aria-pressed={on}
                onClick={() => setColors(set.colors)}
                className={`h-7 rounded-full px-3 text-xs font-medium transition-colors ${on ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900' : 'bg-black/[0.05] text-neutral-600 hover:text-neutral-900 dark:bg-white/[0.08] dark:text-neutral-400 dark:hover:text-white'}`}
              >
                {set.name}
              </button>
            )
          })}
        </div>
        {/* The four colours of the wave, from its back to its front. Each can be changed. */}
        <div className="flex h-9 items-center gap-2">
          {(colors ?? KIT).map((color, i) => (
            <input
              key={i}
              type="color"
              aria-label={`Colour ${i + 1}`}
              value={color}
              onChange={(event) => setColors((colors ?? KIT).map((was, j) => (j === i ? event.target.value : was)))}
              className="size-9 cursor-pointer rounded-full border-0 bg-transparent p-0 [&::-moz-color-swatch]:rounded-full [&::-moz-color-swatch]:border-0 [&::-webkit-color-swatch]:rounded-full [&::-webkit-color-swatch]:border-0 [&::-webkit-color-swatch-wrapper]:p-0"
            />
          ))}
        </div>
      </div>
      <GlassButton size="lg" onClick={(event) => play(event.currentTarget)}>
        {turned ? t('反向播放', 'Play it back') : t('播放', 'Play')}
      </GlassButton>
      <div className="flex flex-col items-center gap-3 px-4 pt-6 text-center">
        <p className="text-sm font-medium">{turned ? t('第二页', 'Page two') : t('第一页', 'Page one')}</p>
        <code className="max-w-full font-mono text-xs break-words text-neutral-600 dark:text-neutral-400">
          sweepPage({'{'} ...sweepFrom(button, '{from}'), colors: {colors ? `['${colors.join("', '")}']` : 'null'}, work, change {'}'})
        </code>
      </div>
    </div>
  )
}
