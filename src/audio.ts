import { media } from './media'
// A single transport lives outside the React tree. 30s slices keep memory small
// on tablets. Identical overlapping handles also straddle the end/start seam.
const LENGTH = 30,
  HANDLE = 0.18,
  FADE = 0.1,
  COUNT = 16
class Score {
  ctx?: AudioContext
  master?: GainNode
  meter?: AnalyserNode
  wanted = false
  muted = false
  error = false
  volume = 0.55
  private next = 0
  private origin = Infinity
  private busy = false
  private active = new Set<AudioBufferSourceNode>()
  get time() {
    return Math.max(0, (this.ctx?.currentTime ?? 0) - this.origin) % (LENGTH * COUNT)
  }
  get playing() {
    return this.wanted && this.ctx?.state === 'running' && !this.error && this.active.size > 0
  }
  private pump = async () => {
    const c = this.ctx
    if (!c || !this.wanted || this.error || this.busy || document.hidden || this.active.size >= 2) return
    this.busy = true
    try {
      const resp = await fetch(media('/audio/' + (this.next % COUNT) + '.mp3'), {
        signal: AbortSignal.timeout(18000),
      })
      if (!resp.ok) throw Error('music')
      const buffer = await c.decodeAudioData(await resp.arrayBuffer())
      const n = c.createBufferSource(),
        gain = c.createGain()
      n.buffer = buffer
      const first = this.next === 0
      const target = this.origin + this.next * LENGTH
      if (first || target - FADE < c.currentTime + 0.015)
        this.origin = c.currentTime + 0.15 - this.next * LENGTH
      const t = this.origin + this.next * LENGTH
      const start = first ? t : t - FADE
      gain.gain.setValueAtTime(0, start)
      gain.gain.linearRampToValueAtTime(1, first ? t + 0.095 : t)
      gain.gain.setValueAtTime(1, t + LENGTH - FADE)
      gain.gain.linearRampToValueAtTime(0, t + LENGTH)
      n.connect(gain).connect(this.master!)
      // Some decoders keep encoder padding. Centre the common 30-second span.
      const extra = buffer.duration - LENGTH - 2 * HANDLE
      const offset = HANDLE + (extra > 0.025 ? 1105 / 32000 : 0) - (first ? 0 : FADE)
      n.start(start, offset, LENGTH + (first ? 0 : FADE))
      this.active.add(n)
      n.onended = () => {
        this.active.delete(n)
        n.disconnect()
        gain.disconnect()
        this.pump()
      }
      this.next++
    } catch {
      this.error = true
    } finally {
      this.busy = false
    }
    if (!this.error) this.pump()
  }
  sync = () => {
    const c = this.ctx
    if (!c) return
    if (document.hidden || !this.wanted) {
      c.suspend().catch(() => {})
      return
    }
    c.resume()
      .then(this.pump)
      .catch(() => {
        this.error = true
      })
  }
  play() {
    try {
      if (!this.ctx) {
        const c = (this.ctx = new AudioContext({ sampleRate: 32000 }))
        this.master = c.createGain()
        this.meter = c.createAnalyser()
        this.meter.fftSize = 256
        this.master.connect(this.meter).connect(c.destination)
        this.master.gain.value = this.muted ? 0 : this.volume
        document.addEventListener('visibilitychange', this.sync)
        window.addEventListener('pageshow', this.sync)
        window.addEventListener('pagehide', () => {
          void c.suspend()
        })
      }
      this.error = false
      this.wanted = true
      this.sync()
    } catch {
      this.error = true
      this.wanted = false
    }
  }
  pause() {
    this.wanted = false
    this.sync()
  }
  level(v = this.volume, mute = false) {
    this.volume = v
    this.muted = mute
    if (this.ctx) this.master!.gain.setTargetAtTime(mute ? 0 : v, this.ctx.currentTime, 0.025)
  }
}
export const score = new Score()
