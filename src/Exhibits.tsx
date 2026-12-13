import { media } from './media'
import { lazy, Suspense, useState, useRef, useEffect } from 'react'
import { Icon, num } from './Cover'
import { refs, type Ref } from './references'
import { works, timeline, type Work } from './works'
const Model = lazy(() => import('./Model'))
export function Links({ ids }: { ids: readonly Ref[] }) {
  return (
    <div className="sources">
      {ids.map((id) => (
        <a target="_blank" rel="noopener noreferrer" key={id} href={refs[id][1]}>
          {refs[id][0]}
          <Icon name="up" />
        </a>
      ))}
    </div>
  )
}
export function Lab() {
  const [rough, setRough] = useState(10),
    [light, setLight] = useState(35)
  const sample = useRef<HTMLDivElement>(null),
    [visible, load] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          load(true)
          observer.disconnect()
        }
      },
      { rootMargin: '600px' },
    )
    observer.observe(sample.current!)
    return () => observer.disconnect()
  }, [])
  return (
    <div className="lab" ref={sample}>
      <div className="sample">
        {visible && (
          <Suspense fallback={<span>准备光源…</span>}>
            <Model light={light} rough={rough} change={setLight} />
          </Suspense>
        )}
      </div>
      <div className="control">
        <small>FIG. 03 &nbsp; / &nbsp; OPTICAL STUDY</small>
        <h3>光的实验室</h3>
        <p>左右拖动光源，观察高光怎样绕过弯曲的表面。试试同一盏灯照在三种材质上会怎样。</p>
        <div className="choices">
          {['磨砂', '塑料', '镜面'].map((label, i) => (
            <button
              key={i}
              aria-pressed={rough === [88, 40, 10][i]}
              onClick={() => setRough([88, 40, 10][i])}
            >
              {label}
            </button>
          ))}
        </div>
        <label>
          光源方位 <b>{light}°</b>
          <input
            type="range"
            min="-90"
            max="90"
            value={light}
            onChange={(e) => setLight(+e.target.value)}
          />
        </label>
        <label>
          表面粗糙度 <b>{rough}%</b>
          <input
            type="range"
            min="5"
            max="95"
            value={rough}
            onChange={(e) => setRough(+e.target.value)}
          />
        </label>
        <small>本站原创光学示意 · 非空山基作品</small>
      </div>
    </div>
  )
}
function Diagram({ spot }: { spot: number }) {
  return (
    <svg
      viewBox="0 0 430 360"
      role="img"
      aria-label="机器犬侧面概念图，点击下方部位进行对照"
      className="diagram"
    >
      <defs>
        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M0 20V0H20" stroke="currentColor" opacity=".17" fill="none" />
        </pattern>
      </defs>
      <path fill="url(#grid)" d="M0 0h430v360H0z" />
      <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round">
        <path d="M68 205Q63 156 106 151L215 142Q256 129 266 178Q268 209 236 212L108 225Q80 229 68 205Z" />
        <path d="M131 151L136 221M193 144L198 216M76 208L185 194M112 151L121 165 177 161 186 145M202 143L223 100 253 107 252 151" />
        <path
          d="M90 212L120 213 156 245 136 298 158 306 159 314 112 314 114 296 124 258Z M218 204L238 195 255 245 245 301 267 307 268 314 225 314 225 249Z"
          opacity=".58"
        />
        <path d="M57 317H352M78 174L53 166 30 150M31 145L47 155 42 163 24 155Z" />
        <g stroke={spot === 1 ? '#ff2445' : 'currentColor'}>
          <path d="M213 97C199 60 217 29 256 36L314 56 342 75 334 104Q322 113 268 101L260 119 232 122Z M272 44L265 79 336 98M214 72L243 72M235 45Q244 50 239 102L206 102Q202 50 235 45Z" />
          <circle cx="225" cy="59" r="5" />
          <path d="M278 63L336 81M277 68L336 86" />
        </g>
        <g stroke={spot === 2 ? '#ff2445' : 'currentColor'}>
          <path d="M84 211L113 217 95 265 86 301 106 307 108 316H57L61 300 69 259Z M212 203L234 203 213 260 208 302 229 307 231 316H182L187 262Z" />
          {[
            [98, 198, 28],
            [222, 183, 31],
            [81, 261, 14],
            [201, 261, 13],
          ].map(([cx, cy, r]) => (
            <g key={cx}>
              <circle cx={cx} cy={cy} r={r} />
              <circle cx={cx} cy={cy} r={r * 0.62} />
            </g>
          ))}
        </g>
        <path
          strokeDasharray="3 5"
          opacity=".6"
          d="M222 95V324M98 146V324M195 181H362M197 70H360M98 152H400"
        />
        <path
          stroke={spot === 0 ? '#ff2445' : 'currentColor'}
          d="M374 36V317M367 36H381M367 317H381M367 151H381"
        />
      </g>
    </svg>
  )
}
export function Compare({ show }: { show: (w: Work) => void }) {
  const [spot, focus] = useState(0)
  const draft = works.find((w) => w.id === 'draft')!
  const product = works.find((w) => w.id === 'ers110')!
  return (
    <div className="compare feature">
      <small>FIG. 05 &nbsp; / &nbsp; FROM PAPER TO PET</small>
      <h3>一条线，怎样变成一只狗？</h3>
      <div className={'pair spot' + spot}>
        <figure>
          <Diagram spot={spot} />
          <figcaption>
            本站结构示意 · 比例仅供观察
            <button className="swapDrawing" onClick={() => show(draft)}>
              读设计草绘 <Icon name="forward" />
            </button>
          </figcaption>
        </figure>
        <figure>
          <button className="dogimg" aria-label="看索尼 ERS-110 实物" onClick={() => show(product)}>
            <img
              src={media('/art/aibo-sm.webp')}
              loading="lazy"
              alt="侧身站立的初代 AIBO，黑色面罩与银色关节"
            />
          </button>
          <figcaption>1999 &nbsp; ERS-110 · Marco Wydmuch</figcaption>
        </figure>
      </div>
      <div className="choices">
        {['比例', '面罩', '关节'].map((x, i) => (
          <button key={x} aria-pressed={spot === i} onClick={() => focus(i)}>
            {num(i + 1)}　{x}
          </button>
        ))}
      </div>
      <p aria-live="polite">
        {
          [
            '先比较头、颈、躯干所占的大小。颈部将头高高托起，背线却压得很低，让它在静止时也像刚听到身后的一声呼唤。',
            '看从额头一直向下包覆的那片深色面罩。把眼睛藏进暗处，头的倾斜和两只下垂的耳朵就承担了更多传达情绪的工作。',
            '沿着前腿看两个大小相差悬殊的圆。铅笔轻轻一折的地方，在实物上要容纳转轴、外壳与足够的运动间隙。',
          ][spot]
        }
      </p>
      <Links ids={['sketch', 'dog']} />
    </div>
  )
}
export function Line() {
  const [group, pick] = useState('全部')
  return (
    <div className="feature chron">
      <small>1947 — 2026 &nbsp; / &nbsp; CHRONOLOGY</small>
      <h3>影响的轨迹</h3>
      <div className="choices">
        {['全部', ...new Set(timeline.map((x) => x[1]))].map((x) => (
          <button key={x} aria-pressed={group === x} onClick={() => pick(x)}>
            {x}
          </button>
        ))}
      </div>
      <div className="dates">
        {timeline
          .filter((x) => group === '全部' || x[1] === group)
          .map(([year, kind, what, ref]) => (
            <a key={what} href={refs[ref][1]} rel="noreferrer" target="_blank">
              <strong>{year}</strong>
              <small>{kind}</small>
              <span>{what}</span>
              <Icon name="up" />
            </a>
          ))}
      </div>
      <p>合作以项目记录和署名为准。年表也列出有出处的争议，视觉相似本身不足以证明影响关系。</p>
    </div>
  )
}
const views = [
  [
    '艺术家',
    '一位女神',
    '站在雕像脚下的人要抬起头。空山基谈起作品时常用女神来形容她们，也把自己对光和女性的迷恋联系起来。沿着这条线去看，反射像一种光环，让身体显得遥远、难以接近。',
    'pin',
  ],
  [
    '评论者',
    '一个没有回望的身体',
    'Artsy 的评论指出，作品直接把女性身体变成了被消费的对象。表面抛光到没有毛孔，腰被收紧，姿势为观看者展开。把一个形象奉上神坛，也可能同时拿走了她拒绝被看的机会。',
    'art',
  ],
  [
    '策展视角',
    '一面照见自己的镜子',
    '试着想象你走到雕像面前，低头看她的膝盖。那枚弧形的金属里有个小小的自己，正举着手机。从这一刻起，作品里既有一具被安排好的身体，也有你自己选择的距离、角度和观看方式。',
    'tokion',
  ],
] as const
export function Voices() {
  const [sel, choose] = useState(0),
    v = views[sel]
  return (
    <div className="feature views">
      <small>FIG. 07 &nbsp; / &nbsp; THREE READINGS</small>
      <h3>同一个姿势，三种读法</h3>
      <div className="choices">
        {views.map(([name], i) => (
          <button key={i} aria-pressed={sel === i} onClick={() => choose(i)}>
            {name}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <h4>{v[1]}</h4>
        <p>{v[2]}</p>
        {sel !== 2 && <Links ids={[v[3]]} />}
      </div>
    </div>
  )
}
