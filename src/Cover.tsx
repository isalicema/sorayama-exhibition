import { media } from './media'
import { useEffect, useRef } from 'react'
import { score } from './audio'
export const num = (i: number) => String(i).padStart(2, '0')
export const clock = (time: number) => num(Math.floor(time / 60)) + ':' + num(Math.floor(time % 60))
export function Star({ className = '' }: { className?: string }) {
  return (
    <svg className={className} aria-hidden="true" viewBox="0 0 64 64">
      <path
        fill="currentColor"
        d="M32 0C36 25 39 28 64 32C39 36 36 39 32 64C28 39 25 36 0 32C25 28 28 25 32 0Z"
      />
    </svg>
  )
}
export function Icon({ name }: { name: string }) {
  const d: Record<string, string> = {
    forward: 'M2 12h19m-7-7 7 7-7 7',
    back: 'M22 12H3m7-7-7 7 7 7',
    up: 'M5 19 19 5M6 5h13v13',
    down: 'M12 2v19m-7-7 7 7 7-7',
    close: 'M4 4l16 16M4 20 20 4',
    plus: 'M12 3v18M3 12h18',
    minus: 'M3 12h18',
    menu: 'M1 8h22M1 16h22',
    expand: 'M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6',
    pause: 'M8 4v16M16 4v16',
    play: 'M6 3v18l15-9z',
    sound: 'M2 9h4l5-5v16l-5-5H2zM15 8q4 4 0 8m3-11q7 7 0 14',
    mute: 'M2 9h4l5-5v16l-5-5H2zM15 9l7 7m-7 0 7-7',
    hp: 'M3 16v-4a9 9 0 1 1 18 0v4M3 14h4v7H5q-2 0-2-2zm18 0h-4v7h2q2 0 2-2z',
    link: 'M9 15l6-6m-3-3 2-2a4.25 4.25 0 1 1 6 6l-3 3m-5 5-2 2a4.25 4.25 0 1 1-6-6l3-3',
    reset: 'M3 4v6h6M3 10a9 9 0 1 1 1 7',
  }
  return (
    <svg
      className="ico"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={name === 'pause' ? 3 : 1.65}
    >
      <path d={d[name]} />
    </svg>
  )
}
export function Mark() {
  return (
    <svg className="mark" aria-hidden="true" viewBox="0 0 64 46">
      <ellipse
        cx="32"
        cy="23"
        rx="30"
        ry="10.5"
        transform="rotate(-24 32 23)"
        stroke="currentColor"
        fill="none"
        strokeWidth="2.5"
      />
      <path fill="currentColor" d="M32 0Q34 21 55 23Q34 25 32 46Q30 25 9 23Q30 21 32 0" />
    </svg>
  )
}
// Vector window over the photograph. The catalogue viewer retains the entire frame.
function CoverPlate() {
  return (
    <svg
      className="heroPhoto"
      role="img"
      aria-label="空山基《时空旅行者走姿》局部，深圳。摄影 GAFLWING 218 lNANGM。"
      viewBox="0 0 960 1280"
    >
      <defs>
        <clipPath id="window">
          <path
            clipRule="evenodd"
            d="M349 292L352 280C330 246 304 216 304 177C304 117 353 73 392 76Q450 76 483 134L502 142L579 76L512 152L509 196L502 200Q524 221 489 249L519 303L549 298L596 294L615 290Q619 286 628 308L642 340Q678 356 682 397L690 424L693 451L696 487L698 545L710 576L814 588Q846 588 870 606Q894 613 896 667L891 693L877 711L855 742L807 758Q796 755 801 739L778 732L772 722L777 713L772 711L775 697L812 689L809 675L753 677L714 670Q742 739 708 891L698 965L665 1081L665 1129L632 1240L620 1280L399 1280L411 1197L432 1085L433 1032L457 964Q285 865 239 786L211 799L193 844L178 850L172 838L171 809L164 832L156 882L174 928L194 946L191 977L180 976L161 966L149 966L133 934L121 918L109 860L114 841L122 802L145 756L168 729Q192 689 190 655C191 605 203 586 223 562L229 494L226 417Q224 372 249 347L301 310L306 333L321 324Q332 297 349 292Z M307 414L281 560L299 546L317 504Z M630 389L624 530L646 571L660 559L637 465Z M244 698L213 745L229 766Z"
          />
        </clipPath>
      </defs>
      <image href={media('/art/hand.jpg')} width="960" height="1280" clipPath="url(#window)" />
    </svg>
  )
}
export function Cover({ enter, entered }: { enter: (sound: boolean) => void; entered: boolean }) {
  return (
    <section id="cover" className="cover" aria-label="展览封面">
      <h1 className="name">
        <svg role="img" aria-label="SORAYAMA" viewBox="0 0 1200 170" preserveAspectRatio="none">
          <text x="-4" y="166" fontSize="188" textLength="1208" lengthAdjust="spacingAndGlyphs">
            SORAYAMA
          </text>
        </svg>
      </h1>
      <div className="rising" aria-hidden="true">
        <div className="orbit" />
        <div className="disc" />
      </div>
      <CoverPlate />
      <Star className="glint g1" />
      <Star className="glint g2" />
      <div className="coverBody">
        <div className="overline">
          <span></span>光 · 身体 · 机器
        </div>
        <h2>
          金属有
          <br />
          欲望吗<span>？</span>
        </h2>
        <div className="coverEn">DOES METAL DESIRE?</div>
        <div className="enterBox">
          <button className="enter" onClick={() => enter(true)}>
            <Icon name="hp" />
            {entered ? '继续观展' : '有声入场'}
            <Icon name="forward" />
          </button>
          <button className="quiet" onClick={() => enter(false)}>
            {entered ? '静音观展' : '静音入场'}
            <Icon name="up" />
          </button>
        </div>
        <p className="notice">本展含成人艺术题材，建议佩戴耳机观展。</p>
      </div>
      <div className="spine">
        <span>空山 基</span>
        <i />
        そらやま はじめ
      </div>
      <div className="barCode">
        <div />
        HS &nbsp; VOL.01 · 2026
      </div>
    </section>
  )
}
export function Pulse() {
  const el = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let id = 0
    const values = new Uint8Array(128)
    const tick = () => {
      if (score.playing && score.meter && !score.muted) {
        score.meter.getByteFrequencyData(values)
        const v = values[2] / 255
        el.current?.style.setProperty('--level', String(v))
      } else el.current?.style.setProperty('--level', '0')
      id = requestAnimationFrame(tick)
    }
    tick()
    return () => cancelAnimationFrame(id)
  }, [])
  return (
    <div className="signal" ref={el} aria-hidden="true">
      {[4, 10, 16, 8, 20, 12, 6, 14, 8].map((v, i) => (
        <i key={i} style={{ height: v, animationDelay: -i * 0.16 + 's' }} />
      ))}
    </div>
  )
}
