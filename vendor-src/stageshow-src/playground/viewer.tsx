import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { examples } from './catalog'
import './viewer.css'

const chinese = new URLSearchParams(location.search).get('lang') === 'zh-CN'
const t = (zh: string, en: string) => chinese ? zh : en

function Viewer() {
  const initial = new URLSearchParams(location.search).get('example')
  const selected = examples.find(example => example.id === initial) ?? examples[0]
  const name = selected.id
  const [hasPlayback, setHasPlayback] = useState(false)
  const [phone, setPhone] = useState(false)
  const [still, setStill] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const motionOverride = useRef(false)
  const [playing, setPlaying] = useState(true)
  const [speed, setSpeed] = useState(1)
  const [revision, replay] = useState(0)
  const [elapsed, setElapsed] = useState(0)
  const [height, setHeight] = useState<number | null>(null)
  const [ready, setReady] = useState(false)
  const [staticScene, setStaticScene] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const iframe = useRef<HTMLIFrameElement>(null)
  const visible = useRef(false)
  const transportDisabled = !ready || still || staticScene
  const source = useMemo(() => `?embed=${name}&still=${still ? 1 : 0}`, [name, still])
  const send = (data: object) => iframe.current?.contentWindow?.postMessage({ type: 'stageshow:control', ...data }, location.origin)
  // Reveal the viewer only after React has applied the first measured scene height.
  const layoutReady = ready && height !== null
  useLayoutEffect(() => {
    if (layoutReady) window.parent.postMessage({ type: 'ui-lab:stageshow-preview', ready: true }, location.origin)
  }, [layoutReady])
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const change = () => { if (!motionOverride.current) setStill(preference.matches) }
    preference.addEventListener('change', change)
    return () => preference.removeEventListener('change', change)
  }, [])
  useEffect(() => {
    const receive = (event: MessageEvent) => {
      if (event.origin !== location.origin || event.source !== iframe.current?.contentWindow || event.data?.type !== 'stageshow:status') return
      if (Number.isFinite(event.data.elapsed)) setElapsed(event.data.elapsed)
      if (typeof event.data.staticScene === 'boolean') setStaticScene(event.data.staticScene)
      if (typeof event.data.hasPlayback === 'boolean') setHasPlayback(event.data.hasPlayback)
      if (Number.isFinite(event.data.height)) setHeight(Math.max(1, event.data.height))
      if (event.data.error) {
        window.parent.postMessage({ type: 'ui-lab:stageshow-preview', ready: false }, location.origin)
        setError(String(event.data.error)); setReady(false); setPlaying(false)
      }
      else if (event.data.ready) { setReady(true); send({ playing: playing && !still, speed, visible: visible.current }) }
    }
    window.addEventListener('message', receive)
    return () => window.removeEventListener('message', receive)
  }, [playing, speed, still])
  useEffect(() => { send({ playing: playing && !still, speed }) }, [playing, speed, still])
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting
      send({ visible: visible.current })
    })
    if (iframe.current) observer.observe(iframe.current)
    return () => observer.disconnect()
  }, [name, revision, still])
  useEffect(() => {
    setReady(false); setStaticScene(false); setElapsed(0); setError(null)
  }, [name, revision, still])
  return <main className="pg" data-reduced-motion={still || undefined}>
    <section className="pg-preview" aria-label={t('案例预览', 'Example preview')}>
      <div className="pg-toolbar"><div className="pg-segment" aria-label={t('预览宽度', 'Preview width')}><button aria-pressed={!phone} onClick={() => setPhone(false)}>{t('桌面', 'Desktop')}</button><button aria-pressed={phone} onClick={() => setPhone(true)}>{t('手机', 'Phone')}</button></div>{hasPlayback && <label className="pg-still"><input type="checkbox" checked={still} onChange={e => { motionOverride.current = true; setStill(e.target.checked) }} />{t('减少动态效果', 'Reduced motion')}</label>}</div>
      <div className="pg-canvas" data-phone={phone || undefined}><iframe key={`${name}-${revision}-${still}`} ref={iframe} title={selected.name} src={source} style={{ height: height ?? 460 }} onLoad={() => send({ playing: playing && !still, speed, visible: visible.current })} /></div>
      {error && <p role="alert">{t('预览已停止：', 'Preview stopped: ')}{error}{t('。请查看控制台了解详情。', '. Check the console for details.')}</p>}
      {hasPlayback && <div className="pg-transport"><div className="pg-buttons">
        <button className="pg-play" data-playing={playing || undefined} disabled={transportDisabled} onClick={() => setPlaying(p => !p)} aria-label={playing ? t('暂停', 'Pause') : t('播放', 'Play')}>
          <svg className="pg-play-icon" viewBox="0 0 16 16" aria-hidden="true">
            <path className="pg-play-icon-left" d={playing ? 'M4 3L6.5 3L6.5 13L4 13Z' : 'M5 3L9 5.5L9 10.5L5 13Z'} />
            <path className="pg-play-icon-right" d={playing ? 'M9.5 3L12 3L12 13L9.5 13Z' : 'M9 5.5L13 8L13 8L9 10.5Z'} />
          </svg>
          <span className="pg-play-label" aria-hidden="true"><span className="pg-play-word">{t('播放', 'Play')}</span><span className="pg-pause-word">{t('暂停', 'Pause')}</span></span>
        </button>
        <span className="pg-step">
          <button disabled={transportDisabled} aria-describedby={transportDisabled ? undefined : "step-hint"} onClick={() => { setPlaying(false); send({ step: true }) }}>{t('下一帧', 'Step')}</button>
          {!transportDisabled && <span id="step-hint" role="tooltip">{t('暂停并前进一帧', 'Pause and advance one frame')}</span>}
        </span>
        <button onClick={() => replay(n => n + 1)}>{t('重播', 'Replay')}</button>
      </div><div className="pg-time"><output aria-label={t('当前时间', 'Current time')}>{((still || staticScene ? 0 : elapsed) / 1000).toFixed(2)}<span>{t('秒', 's')}</span></output><select aria-label={t('播放速度', 'Playback speed')} value={speed} disabled={transportDisabled} onChange={e => setSpeed(Number(e.target.value))}><option value={0.25}>¼×</option><option value={0.5}>½×</option><option value={1}>1×</option><option value={2}>2×</option></select></div></div>}
    </section>
    {hasPlayback && (still || staticScene) && <footer className="pg-footer"><span>{still ? t('已开启减少动态效果，当前显示静态画面。', 'The reduced-motion poster is shown.') : t('此示例为静态画面。', 'This example is static.')}</span></footer>}
  </main>
}
export function mount() {
  document.documentElement.lang = chinese ? 'zh-CN' : 'en'
  document.documentElement.classList.toggle('embedded-viewer', window.self !== window.top)
  createRoot(document.getElementById('root')!).render(<Viewer />)
}
