import { createRoot } from 'react-dom/client'
import { useState, useEffect, useRef } from 'react'
import { score } from './audio'
import { Icon, Mark, Cover, Star, Pulse, num, clock } from './Cover'
import { rooms, roomSizes } from './rooms'
import { works, photographs, type Work } from './works'
import { photos, plateSrc, type Photo } from './images'
import { previews, previewCount } from './previews'
import { refs } from './references'
import { Viewer, Overlay, Credit } from './Viewer'
import { Lab, Voices, Line, Compare, Links } from './Exhibits'
import './base.css'
import './tour.css'

function Transport() {
  const [open, toggle] = useState(false),
    [, tick] = useState(0)
  const panel = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const timer = setInterval(() => {
      if (!score.wanted && !open) return
      tick((i) => i + 1)
      const meter = score.meter
      if (
        meter &&
        score.playing &&
        !score.muted &&
        !matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        const a = new Uint8Array(128)
        meter.getByteFrequencyData(a)
        document.documentElement.style.setProperty('--sound', String(a[3] / 255))
      } else document.documentElement.style.setProperty('--sound', '0')
    }, 180)
    function close(e: Event) {
      if (!panel.current?.contains(e.target as Node)) toggle(false)
    }
    function esc(e: KeyboardEvent) {
      if (e.key === 'Escape') toggle(false)
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', esc)
    return () => {
      clearInterval(timer)
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', esc)
    }
  }, [open])
  const playing = score.playing
  const silent = score.muted || !score.volume
  const time = score.time
  function playbackStatus() {
    if (score.error) return '音频加载失败，请重试'
    if (!score.wanted) return time > 0 ? '已暂停' : '等待播放'
    if (!playing) return '正在载入…'
    return silent ? '已静音' : '循环播放'
  }
  return (
    <div className="transport" ref={panel}>
      <button
        className={'audioButton ' + (playing && !silent ? 'audible' : '')}
        onClick={() => toggle(!open)}
        aria-expanded={open}
        aria-label="展览配乐"
      >
        <Pulse />
        {score.error ? '重试' : playing && !silent ? clock(time) : '配乐'}
      </button>
      {open && (
        <div className="player">
          <small>ORIGINAL SOUNDTRACK　/　01</small>
          <h3>CHROME DREAMS</h3>
          <p>铬色之梦　·　原创器乐</p>
          <div className="time">
            <span style={{ width: (time / 480) * 100 + '%' }} />
          </div>
          <small className="scoreTime">
            <span>{clock(time)}　/　08:00</span>
            <span>{playbackStatus()}</span>
          </small>
          <div className="mix">
            <button
              aria-label={playing ? '暂停' : '播放'}
              onClick={() => {
                if (playing) score.pause()
                else score.play()
                tick((n) => n + 1)
              }}
            >
              <Icon name={playing ? 'pause' : 'play'} />
            </button>
            <button
              aria-label={silent ? '取消静音' : '静音'}
              onClick={() => {
                score.level(score.volume || 0.55, !silent)
                tick((n) => n + 1)
              }}
            >
              <Icon name={silent ? 'mute' : 'sound'} />
            </button>
            <input
              aria-label="音量"
              type="range"
              min="0"
              max="100"
              value={score.muted ? 0 : Math.round(score.volume * 100)}
              onChange={(e) => {
                score.level(+e.target.value / 100)
                tick((n) => n + 1)
              }}
            />
          </div>
          <p className="audioNote">
            电吉他、合成器与金属泛音。展末「声音档案」收有空山基的工作室访谈与观看索引。
          </p>
        </div>
      )}
    </div>
  )
}
function Rows({
  list,
  show,
  pictures = true,
}: {
  list: Work[]
  show: (w: Work) => void
  pictures?: boolean
}) {
  return (
    <div className={pictures ? 'rows illustrated' : 'rows'}>
      {list.map((w) => {
        const [photo] = photographs(w)
        const first = previews[w.id]?.[0]
        return (
          <button key={w.id} onClick={() => show(w)}>
            {pictures &&
              (photo ? (
                <img src={plateSrc(photo, true)} alt="" width="54" height="48" loading="lazy" />
              ) : (
                <span aria-hidden="true" className="folioPages">
                  {num(works.indexOf(w) + 1)}
                </span>
              ))}
            <small>{w.year}</small>
            <strong>{w.title}</strong>
            {pictures ? (
              <span className="plateCount">
                {first?.compare ? '对照' : first ? '看图' : photo ? '放大' : '图源'}
              </span>
            ) : (
              <Icon name="forward" />
            )}
          </button>
        )
      })}
    </div>
  )
}
function Room({ i, show }: { i: number; show: (w: Work, start?: Photo) => void }) {
  const room = rooms[i],
    [width, height, smallWidth] = roomSizes[room.plate],
    list = works.filter((w) => w.room === i + 1)
  const [read, set] = useState(false)
  return (
    <section id={room.slug} className={'room r' + (i + 1)}>
      <div className="rule">
        <span>
          <Star />
          展厅 {num(i + 1)}
        </span>
        <b>{room.en}</b>
        <small>0{i + 1} / 07</small>
      </div>
      <div className="spread">
        <figure className="art">
          <button
            className="artButton"
            aria-label={'放大查看 · ' + room.caption}
            onClick={() => show(list.find((w) => photographs(w)[0] === room.plate)!, room.plate)}
          >
            <img
              src={plateSrc(room.plate)}
              srcSet={
                plateSrc(room.plate, true) +
                ' ' +
                smallWidth +
                'w, ' +
                plateSrc(room.plate) +
                ' ' +
                width +
                'w'
              }
              sizes="(max-width:800px) 92vw, 51vw"
              style={{ aspectRatio: width / height }}
              alt={room.caption}
              loading={i < 1 ? 'eager' : 'lazy'}
            />
            <span>
              <Icon name="expand" />
            </span>
          </button>
          <figcaption>
            {room.caption}
            <Credit plate={room.plate} />
          </figcaption>
        </figure>
        <div className="essay">
          <div className="folio">
            {num(i + 1)}
            <Star />
          </div>
          <h2>{room.title}</h2>
          <h3>{room.intro}</h3>
          {room.story.slice(0, read ? undefined : 1).map((p) => (
            <p key={p}>{p}</p>
          ))}
          {read && <Links ids={room.sources} />}
          <button
            className="read"
            aria-expanded={read}
            onClick={(e) => {
              const b = e.currentTarget
              set(!read)
              if (read) requestAnimationFrame(() => b.scrollIntoView({ block: 'center' }))
            }}
          >
            {read ? '收起细读' : '展开细读'}
            <Icon name={read ? 'minus' : 'plus'} />
          </button>
          <div className="sub">本厅作品与档案　/　{num(list.length)}</div>
          <Rows list={list} show={show} />
        </div>
      </div>
      {i === 2 && <Lab />}
      {i === 4 && <Compare show={show} />}
      {i === 5 && <Line />}
      {i === 6 && <Voices />}
    </section>
  )
}
const backMatter = [
  { slug: 'note', title: '策展人手记', en: 'CURATOR’S NOTE' },
  { slug: 'colophon', title: '声音档案与来源', en: 'CREDITS' },
]
const pages = [{ slug: 'cover', title: '金属有欲望吗？', en: 'COVER' }, ...rooms, ...backMatter]

function CuratorNote({ home }: { home: () => void }) {
  const { slug, title, en } = backMatter[0]
  return (
    <section id={slug} className="last" aria-labelledby="note-title">
      <div className="rule">
        <span>
          <Star />
          {title}
        </span>
        <b lang="en">{en}</b>
      </div>
      <div className="noteSpread">
        <h2 id="note-title">
          当我凝视金属，
          <br />
          金属也在凝视我。
        </h2>
        <div className="noteText">
          <p>我一直挺喜欢空山基的作品。</p>
          <p>
            在我看来，他很多作品里的色情，并非为了勾起人的欲望。我更能感受到他的想象力，还有铬色的金属背后的生命力。
          </p>
          <p>
            这种金属在这个庸常的世界里显得那么异样。它吸引了我的注意，让我不自觉地凝视它，又用自己光滑的表面和反光，反击了我的凝视。
          </p>
          <p>
            <strong>
              <span>这是一种机械朋克，</span>
              <span>一种解构，</span>
              <span>一种冒犯的艺术。</span>
            </strong>
          </p>
          <p>
            说到空山基作品的先锋性，我还会想到同样来自日本的<cite>《铁臂阿童木》</cite>
            <cite>《人形电脑天使心》</cite>和<cite>《EVA》</cite>。甚至美国动画<cite>《变形金刚》</cite>
            ，我也会把它算进来。
          </p>
          <p>我觉得它们都在探讨同一个命题——人造机械物与有机生命之间的关系。</p>
          <p>
            我这里说的，不涉及
            <span>
              智能（<span lang="en">intelligence</span>）
            </span>
            。
          </p>
          <p>
            <strong>生命感，究竟从何而来？</strong>
          </p>
          <button onClick={home}>
            回到封面 <Icon name="up" />
          </button>
        </div>
      </div>
    </section>
  )
}

function End() {
  return (
    <footer id="colophon">
      <div className="endGrid">
        <div>
          <small>LISTEN & WATCH</small>
          <h3>声音档案</h3>
          <p>
            你听到的《铬色之梦》是一首八分钟的器乐曲。在吉他与合成器之外，还有另一种声音值得听听。GQ
            台湾版走进空山基的工作室，录下他回忆自己如何一路画到今天。
          </p>
          <Links ids={['gqStudio']} />
          <details>
            <summary>走进工作室 · 原片观看索引</summary>
            <ol className="cueList">
              {[
                ['00:00', '回头看，年轻时有想过自己会走到哪里吗？'],
                ['00:15', '谈起最初画画的那股劲。'],
                ['00:22', '画给自己，还是画给别人？'],
                ['03:28', '艺术为什么要让人大吃一惊？'],
              ].map(([time, topic]) => (
                <li key={time}>
                  <small>原片　{time}</small>
                  <p>{topic}</p>
                </li>
              ))}
            </ol>
            <p>时间为近似位置，文字是策展导读。请在 GQ JAPAN 原片中收听。</p>
          </details>
          <details>
            <summary>配乐与音源</summary>
            <p>
              Chrome Dreams，2026，8 分钟。清音电吉他采样与原创合成、编曲。创作参考为 There’s A Light
              的采样后摇作品，未使用其录音。
            </p>
            <Links ids={['music', 'guitar']} />
          </details>
          <p>更多访谈与展览影像，含成人艺术题材。点击在原平台观看。</p>
          <Links ids={['hype', 'vhs', 'dior', 'dezeen', 'tour']} />
        </div>
        <div>
          <small>RESEARCH & CREDITS</small>
          <h3>关于本展</h3>
          <p>
            七个展厅，{works.length} 篇作品细读，{Object.keys(photos).length} 张站内照片和{' '}
            {previewCount}{' '}
            张原站图版。打开细读即可看图。点图下的署名可读原文，更多角度见各篇末尾的图版索引。
          </p>
          <p>
            这是一场独立的中文线上展览，与艺术家及相关机构无隶属关系。策展手记及作品解读为个人观点。照片年份指拍摄或展出时间。
          </p>
          <div className="sources">
            <a href="https://github.com/isalicema/sorayama-exhibition" target="_blank" rel="noreferrer">
              GitHub · 阅读源码与学习指南
              <Icon name="up" />
            </a>
          </div>
          <details>
            <summary>图版、摄影与许可</summary>
            <p>
              封面选自 GAFLWING 218 lNANGM
              拍摄的空山基《时空旅行者走姿》，以灰阶取景。上海与深圳的雕塑由空山基创作。摄影许可仅针对照片，作品、商标和产品设计的相关权利归各自权利人。对照图用于比较姿态、材质与尺度，原作另附出处。
            </p>
            <p>
              站内照片经缩放、转码或局部取景，保留相应摄影许可。标有「原站图」的图片用于配合本篇评论，打开细读时由浏览器向原站请求。原站会收到网络请求及
              IP 地址，本展不在请求中附带浏览页面地址。外部图片、原作与访谈的权利仍归各自权利人。
            </p>
            {(Object.keys(photos) as Photo[]).map((k) => (
              <div key={k} className="by">
                <img loading="lazy" src={plateSrc(k, true)} alt="" />
                <div>
                  {photos[k].caption}
                  <Credit plate={k} />
                </div>
              </div>
            ))}
            <div className="sources">
              <a
                href="https://github.com/isalicema/sorayama-exhibition/blob/main/CREDITS.md"
                target="_blank"
                rel="noreferrer"
              >
                署名与使用范围
                <Icon name="up" />
              </a>
            </div>
          </details>
          <details>
            <summary>全部参考资料</summary>
            <Links ids={Object.keys(refs) as (keyof typeof refs)[]} />
          </details>
        </div>
      </div>
      <div className="imprint">
        <Mark /> SORAYAMA <span>金属有欲望吗？　·　独立线上个展　2026</span>
      </div>
    </footer>
  )
}
function getRoute() {
  return location.hash.slice(1)
}
history.scrollRestoration = 'manual'
function App() {
  const readingY = useRef(0)
  const [entered, inside] = useState(false),
    [menu, open] = useState(''),
    [work, view] = useState<Work>(),
    [startPhoto, setStartPhoto] = useState<Photo>(),
    [active, index] = useState(0),
    [copied, copy] = useState('')
  useEffect(() => {
    copy('')
  }, [menu])
  const current = useRef(getRoute()),
    last = useRef<HTMLElement | null>(null)
  const target = works.find((w) => 'work/' + w.id === current.current)
  const page = pages[active]
  function go(id: string, replace = false) {
    current.current = ''
    open('')
    view(undefined)
    inside(true)
    if (replace) history.replaceState(null, '', '#' + id)
    else if (location.hash !== '#' + id) history.pushState(null, '', '#' + id)
    requestAnimationFrame(() => {
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ block: 'start' })
        el.setAttribute('tabindex', '-1')
        el.focus({ preventScroll: true })
        if (!entered && id !== 'cover' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
          el.querySelector('.artButton')?.animate(
            [
              { opacity: 0.32, filter: 'brightness(.45)' },
              { opacity: 1, filter: 'brightness(1)' },
            ],
            { duration: 1150, easing: 'ease-out' },
          )
        }
      }
    })
  }
  function show(w: Work, start?: Photo) {
    if (!work) {
      readingY.current = window.scrollY
      last.current = document.activeElement as HTMLElement
      history.pushState({ work: true }, '', '#work/' + w.id)
    } else history.replaceState(history.state, '', '#work/' + w.id)
    open('')
    setStartPhoto(start)
    view(w)
  }
  function exit() {
    if (history.state?.work) history.back()
    else if (work) go(rooms[work.room - 1].slug, true)
  }
  function enter(sound: boolean) {
    if (sound) {
      score.level(score.volume || 0.55)
      score.play()
    } else score.pause()
    const route = current.current
    current.current = ''
    go(
      route && target
        ? rooms[target.room - 1].slug
        : pages.some((p) => p.slug === route && p.slug !== 'cover')
          ? route
          : rooms[0].slug,
      true,
    )
    if (route && target) requestAnimationFrame(() => show(target))
  }
  useEffect(() => {
    function pop() {
      const route = getRoute(),
        w = works.find((item) => 'work/' + item.id === route)
      open('')
      if (!entered) {
        current.current = route
        return
      }
      if (w) {
        readingY.current = window.scrollY
        setStartPhoto(undefined)
        view(w)
        return
      }
      if (work) {
        view(undefined)
        requestAnimationFrame(() => {
          last.current?.focus({ preventScroll: true })
          window.scrollTo(0, readingY.current)
        })
      } else document.getElementById(route || 'cover')?.scrollIntoView()
    }
    window.addEventListener('popstate', pop)
    return () => window.removeEventListener('popstate', pop)
  }, [work, entered])
  useEffect(() => {
    if (!entered) return
    const elements = pages.map(({ slug }) => document.getElementById(slug)!)
    function update() {
      const atEnd = Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight
      const i = atEnd
        ? elements.length - 1
        : elements.reduce(
            (at, el, i) => (el.getBoundingClientRect().top < innerHeight * 0.4 ? i : at),
            0,
          )
      index(i)
      if (!location.hash.startsWith('#work/') && location.hash !== '#' + elements[i].id)
        history.replaceState(null, '', '#' + elements[i].id)
    }
    document.addEventListener('scroll', update, { passive: true })
    return () => document.removeEventListener('scroll', update)
  }, [entered])
  useEffect(() => {
    document.title = (work?.title || page.title) + ' · 空山基 SORAYAMA'
  }, [page, work])
  function sharing() {
    const link = new URL(location.href)
    if (!work) link.hash = page.slug
    if (!navigator.clipboard) {
      copy(link.href)
      return
    }
    navigator.clipboard
      .writeText(link.href)
      .then(() => copy('已复制链接'))
      .catch(() => copy(link.href))
  }
  return (
    <>
      <header className="top">
        <button className="brand" onClick={() => (entered ? go('cover') : open('contents'))}>
          <Mark />
          空山基 <small>HAJIME SORAYAMA</small>
        </button>
        <div className="mastMeta">
          <b />
          {active === 0
            ? '独立线上个展　 ONLINE EXHIBITION'
            : active <= rooms.length
              ? num(active) + ' / 07　' + page.title
              : page.title + '　' + page.en}
        </div>
        <nav className="links">
          <button className="wideLink" onClick={() => open('index')}>
            作品索引
          </button>
          <Transport />
          <button onClick={() => open('contents')}>
            目录
            <Icon name="menu" />
          </button>
        </nav>
      </header>
      <Cover entered={entered} enter={enter} />
      {entered && (
        <main>
          {rooms.map((r, i) => (
            <Room key={r.slug} i={i} show={show} />
          ))}
          <CuratorNote home={() => go('cover')} />
          <End />
        </main>
      )}
      {menu && (
        <Overlay label="展览导航" exit={() => open('')} style="drawer">
          <div className="drawerBody">
            <small>SORAYAMA　/　{menu === 'contents' ? 'CONTENTS' : 'WORKS'}</small>
            <div className="tabs">
              <button aria-pressed={menu === 'contents'} onClick={() => open('contents')}>
                观展目录
              </button>
              <button aria-pressed={menu === 'index'} onClick={() => open('index')}>
                作品索引
              </button>
            </div>
            {!entered && <p className="warning">含成人艺术题材。点选条目直接进入，配乐可随时开启。</p>}
            {menu === 'contents' ? (
              <>
                {rooms.map((r, i) => (
                  <button
                    className="toc"
                    key={i}
                    onClick={() => {
                      current.current = ''
                      go(r.slug)
                    }}
                  >
                    <span>{num(i + 1)}</span>
                    {r.title}
                    <Icon name="forward" />
                  </button>
                ))}
                {backMatter.map(({ slug, title }) => (
                  <button className="toc" key={slug} onClick={() => go(slug)}>
                    <Star />
                    {title}
                    <Icon name="forward" />
                  </button>
                ))}
              </>
            ) : (
              <Rows
                list={works}
                pictures={entered}
                show={(w) => {
                  if (!entered) {
                    current.current = ''
                    go(rooms[w.room - 1].slug, true)
                    requestAnimationFrame(() => show(w))
                  } else show(w)
                }}
              />
            )}
            <button className="share" onClick={sharing}>
              <Icon name="link" />
              {copied || '复制当前页面链接'}
            </button>
          </div>
        </Overlay>
      )}
      {work && <Viewer w={work} start={startPhoto} exit={exit} show={show} />}
    </>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
