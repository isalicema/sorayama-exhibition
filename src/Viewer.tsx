import { useEffect, useRef, useState, type ReactNode, type PointerEvent } from 'react'
import { works, photographs, type Work } from './works'
import { Icon, num } from './Cover'
import { images, licenses, plateSrc, isPhoto, type Plate } from './images'
import { score } from './audio'
import { Links } from './Exhibits'
export function Overlay({
  children,
  exit,
  label,
  style = '',
}: {
  children: ReactNode
  exit: () => void
  label: string
  style?: string
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current!
    d.showModal()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
      d.close()
    }
  }, [])
  return (
    <dialog
      aria-label={label}
      className={style}
      ref={ref}
      onCancel={(e) => {
        e.preventDefault()
        exit()
      }}
      onClick={(e) => {
        if (e.target === ref.current) exit()
      }}
    >
      <div className="dialogInner">
        <button className="x" aria-label="关闭" onClick={exit}>
          <Icon name="close" />
        </button>
        {children}
      </div>
    </dialog>
  )
}
export function Credit({ plate }: { plate: Plate }) {
  const m = images[plate]
  if (!('license' in m))
    return (
      <small className="credit">
        <a href={m.page} target="_blank" rel="noreferrer" aria-label={'查看图像出处 · ' + m.by}>
          {m.by} ↗
        </a>
      </small>
    )
  return (
    <small className="credit">
      摄影{' '}
      <a href={m.page} target="_blank" rel="noreferrer">
        {m.by}
      </a>{' '}
      ·{' '}
      <a href={licenses[m.license]} target="_blank" rel="noreferrer">
        {m.license}
      </a>
    </small>
  )
}
// Group consecutive figures on a single gallery page without losing their order.
function SourceGuide({ work, compact = false }: { work: Work; compact?: boolean }) {
  const sources = work.plates.filter((id) => !isPhoto(id))
  if (!sources.length) return null
  const groups: { page: string; start: number; ids: Plate[] }[] = []
  sources.forEach((id, i) => {
    const page = images[id].page
    const last = groups.at(-1)
    if (last?.page === page) last.ids.push(id)
    else groups.push({ page, start: i + 1, ids: [id] })
  })
  return (
    <section className={compact ? 'guide compact' : 'guide'} aria-label="原作图版">
      <div className="guideHeading">
        <small>原出处看图　/　IMAGE GUIDE</small>
        {!compact && <h3>{work.prompt}</h3>}
      </div>
      <div className="guideSources">
        {groups.map(({ page, start, ids }) => (
          <a key={start} className="sourceGroup" href={page} target="_blank" rel="noreferrer">
            <div>
              {ids.map((id, i) => (
                <span key={id}>
                  <b>{num(start + i)}</b>
                  {images[id].caption}
                </span>
              ))}
              <small>{[...new Set(ids.map((id) => images[id].by))].join(' / ')}</small>
            </div>
            <Icon name="up" />
          </a>
        ))}
      </div>
    </section>
  )
}
const initial = { z: 1, x: 0, y: 0 }
function Gallery({ work }: { work: Work }) {
  const plates = photographs(work)
  const [current, setCurrent] = useState(0)
  const plate = plates[current],
    item = images[plate]
  const [broken, setBroken] = useState(false)
  const thumbs = useRef<HTMLDivElement>(null)
  function choose(i: number) {
    if (i === current) return
    pos(initial)
    fingers.current.clear()
    setBroken(false)
    setCurrent(i)
  }
  const [tr, pos] = useState(initial),
    field = useRef<HTMLDivElement>(null)
  const fingers = useRef(new Map<number, { x: number; y: number }>())
  const anchor = useRef({ x: 0, y: 0, d: 0, tr })
  const click = useRef({ x: 0, y: 0, time: 0 })
  function point() {
    const [a, b] = [...fingers.current.values()]
    return b
      ? { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y) }
      : { ...a, d: 0 }
  }
  function move(z: number, x: number, y: number) {
    const el = field.current!,
      clamp = (v: number, d: number) => Math.min(d, Math.max(-d, v))
    z = Math.max(1, Math.min(5, z))
    pos({ z, x: clamp(x, (el.clientWidth * (z - 1)) / 2), y: clamp(y, (el.clientHeight * (z - 1)) / 2) })
  }
  function down(e: PointerEvent) {
    e.currentTarget.setPointerCapture(e.pointerId)
    fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    anchor.current = { ...point(), tr }
    click.current = { x: e.clientX, y: e.clientY, time: fingers.current.size === 1 ? Date.now() : 0 }
  }
  function drag(e: PointerEvent) {
    if (!fingers.current.has(e.pointerId)) return
    fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    const p = point(),
      a = anchor.current,
      k = a.d ? p.d / a.d : 1
    move(a.tr.z * k, a.tr.x + p.x - a.x, a.tr.y + p.y - a.y)
  }
  function up(e: PointerEvent) {
    fingers.current.delete(e.pointerId)
    if (fingers.current.size) {
      anchor.current = { ...point(), tr }
      return
    }
    const a = click.current
    const dx = e.clientX - a.x,
      dy = e.clientY - a.y
    if (
      e.pointerType === 'touch' &&
      a.time &&
      tr.z === 1 &&
      plates.length > 1 &&
      Math.abs(dx) > 48 &&
      Math.abs(dx) > Math.abs(dy) * 1.6
    ) {
      choose((current + (dx < 0 ? 1 : -1) + plates.length) % plates.length)
      return
    }
    if (Date.now() - a.time < 350 && Math.hypot(a.x - e.clientX, a.y - e.clientY) < 6) {
      const b = field.current!.getBoundingClientRect()
      if (tr.z > 1) pos(initial)
      else move(2.3, (b.left + b.width / 2 - e.clientX) * 1.3, (b.top + b.height / 2 - e.clientY) * 1.3)
    }
  }
  return (
    <figure className="platePanel">
      <div className="photo">
        <div
          className="lens"
          ref={field}
          onPointerDown={down}
          onPointerUp={up}
          onPointerMove={drag}
          onPointerCancel={(e) => fingers.current.delete(e.pointerId)}
          style={{ touchAction: tr.z === 1 ? 'pan-y' : 'none', cursor: tr.z === 1 ? 'zoom-in' : 'grab' }}
        >
          <img
            key={plate}
            src={plateSrc(plate)}
            onError={() => setBroken(true)}
            hidden={broken}
            alt={work.title + ' · ' + item.caption}
            draggable="false"
            style={{ transform: 'translate(' + tr.x + 'px,' + tr.y + 'px) scale(' + tr.z + ')' }}
          />
        </div>
        {broken && (
          <a href={item.page} target="_blank" rel="noreferrer" className="sourceFallback">
            打开原出处看图 ↗
          </a>
        )}
      </div>
      <div className="frameRail">
        {plates.length > 1 ? (
          <div className="miniatures" ref={thumbs} role="group" aria-label="切换本件图版">
            {plates.map((id, i) => (
              <button
                key={id}
                type="button"
                onClick={() => choose(i)}
                onKeyDown={(e) => {
                  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
                  e.preventDefault()
                  e.stopPropagation()
                  const to = (i + (e.key === 'ArrowRight' ? 1 : -1) + plates.length) % plates.length
                  choose(to)
                  thumbs.current?.querySelectorAll('button')[to].focus({ preventScroll: true })
                }}
                aria-label={'第 ' + (i + 1) + ' 张 · ' + images[id].caption}
                title={images[id].caption}
                aria-pressed={current === i}
              >
                <img src={plateSrc(id, true)} alt="" />
              </button>
            ))}
          </div>
        ) : null}
        <div className="zoom">
          <button disabled={tr.z <= 1} onClick={() => move(tr.z - 0.5, tr.x, tr.y)} aria-label="缩小">
            <Icon name="minus" />
          </button>
          <button onClick={() => pos(initial)} aria-label="复原">
            {Math.round(tr.z * 100)}%
          </button>
          <button disabled={tr.z >= 5} onClick={() => move(tr.z + 0.5, tr.x, tr.y)} aria-label="放大">
            <Icon name="plus" />
          </button>
        </div>
      </div>
      <figcaption className="frameCaption" aria-live="polite" aria-atomic="true">
        <span className="frameNumber">
          {num(current + 1)} / {num(plates.length)}
        </span>
        <div>
          {work.compare && <strong className="comparison">对照图</strong>}
          {item.caption}
          <Credit plate={plate} />
        </div>
      </figcaption>
    </figure>
  )
}
function ViewerTools() {
  const [copied, setCopy] = useState(false),
    [silent, setSilent] = useState(score.muted || !score.volume)
  function share() {
    if (navigator.clipboard)
      navigator.clipboard
        .writeText(location.href)
        .then(() => setCopy(true))
        .catch(() => window.prompt('复制作品链接', location.href))
    else window.prompt('复制作品链接', location.href)
  }
  return (
    <div className="viewTools">
      <button onClick={share} aria-label="复制作品链接" title="复制作品链接">
        {copied ? '已复制' : <Icon name="link" />}
      </button>
      {score.wanted && (
        <button
          onClick={() => {
            score.level(score.volume || 0.55, !silent)
            setSilent(!silent)
          }}
          aria-label={silent ? '恢复声音' : '临时静音'}
          title={silent ? '恢复声音' : '临时静音'}
        >
          <Icon name={silent ? 'mute' : 'sound'} />
        </button>
      )}
    </div>
  )
}
export function Viewer({ w, exit, show }: { w: Work; exit: () => void; show: (w: Work) => void }) {
  const at = works.indexOf(w)
  const hasImages = photographs(w).length > 0
  function step(i: number) {
    show(works[(at + i + works.length) % works.length])
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'ArrowRight') step(1)
    }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  })
  return (
    <Overlay exit={exit} label="作品细读" style="viewer">
      <div className="record" key={w.id}>
        {hasImages ? <Gallery work={w} /> : <SourceGuide work={w} />}
        <div className="notes">
          <small>
            WORK {num(at + 1)} / {works.length}　 ·　{w.year}
          </small>
          <h2>{w.title}</h2>
          <h4>{w.form}</h4>
          {w.compare && <SourceGuide work={w} compact />}
          {w.copy.split('\n').map((p) => (
            <p key={p}>{p}</p>
          ))}
          <div className="sub">延伸阅读</div>
          <Links ids={w.refs} />
        </div>
      </div>
      <div className="turn">
        <button onClick={() => step(-1)}>
          <Icon name="back" />
          上一件
        </button>
        <ViewerTools key={w.id} />
        <button onClick={() => step(1)}>
          下一件
          <Icon name="forward" />
        </button>
      </div>
    </Overlay>
  )
}
