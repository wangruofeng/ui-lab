import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { pullPage, SWEEP, sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep'
import { t } from '../locale'

// The hero uses the upstream landing page's center ring and shorter edge afterglow.
const landingTurn = { from: 'center', colors: null, tune: { edge: 30, tones: 0.15, linger: 0.3, sink: 1, beat: 380 } } as const
const enteredKey = 'ui-lab:liquid-glass:hero-entered'

export default function Demo() {
  const [opened, setOpened] = useState(false)
  const slide = useRef<HTMLDivElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const replaying = useRef(false)

  useEffect(() => {
    if (opened) {
      heading.current?.focus({ preventScroll: true })
      return
    }
    const control = slide.current?.querySelector<HTMLElement>('[role="slider"]')
    if (!control) return
    if (replaying.current) control.focus({ preventScroll: true })
    return pullPage(control, landingTurn.from)
  }, [opened])

  useEffect(() => {
    const root = document.documentElement
    try {
      if (sessionStorage.getItem(enteredKey)) root.setAttribute('data-entered', '')
    } catch {}
    const timer = window.setTimeout(() => {
      root.setAttribute('data-entered', '')
      try { sessionStorage.setItem(enteredKey, '1') } catch {}
    }, 2800)
    return () => window.clearTimeout(timer)
  }, [])

  function openIntroduction() {
    const control = slide.current!.querySelector<HTMLElement>('[role="slider"]')!
    const change = () => flushSync(() => setOpened(true))
    const work = new Promise<void>(resolve => window.setTimeout(resolve, SWEEP.gather))
    if (sweepPage({ ...sweepFrom(control, landingTurn.from), ...landingTurn, under: null, work, change })) return work
    // The original shows the check briefly before navigating when the sweep is unavailable.
    window.setTimeout(change, 520)
  }

  if (opened) {
    return <section className="landing-column landing-intro">
      <div>
        <h2 ref={heading} tabIndex={-1}>{t('介绍', 'Introduction')}</h2>
        <p>{t('适用于 React 的玻璃组件。复制组件文件，即可使用示例中的效果。', 'Glass components for React. Copy a file, get exactly what the demo shows.')}</p>
        <button type="button" className="demo-trigger" onClick={() => {
          replaying.current = true
          setOpened(false)
        }}>{t('再次体验', 'Replay')}</button>
      </div>
    </section>
  }

  return <section className="landing-column landing-hero">
    <h1 lang="en"><span>Glass that bends the page.</span></h1>
    <p>{t('使用 WebGL2 绘制的 React 组件。', 'React components drawn in WebGL2.')}</p>
    <div className="landing-slider" ref={slide}>
      <div data-sweep-keep="" className="-mx-20 -mt-8 -mb-28 box-content w-full max-w-sm rounded-[80px] px-20 pt-8 pb-28">
        <GlassSlideToConfirm size="xl" fill={false} pendingLabel={t('正在打开', 'Opening')} successLabel={t('正在打开', 'Opening')} onConfirm={openIntroduction}>
          {t('滑动探索', 'Slide to explore')}
        </GlassSlideToConfirm>
      </div>
    </div>
  </section>
}
