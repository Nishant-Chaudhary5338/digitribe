import { attachPointerPlay } from './digi-pointer'
import { OUTFITS, PROPS, RIG_MARKUP } from './digi-art'
import { MOODS, type Mood, type PropKind, type SeasonKey } from './digi.types'
import { SEASONS, selectSeason } from './seasons'
import {
  addKeepsake,
  clearKeepsakes,
  loadKeepsakes,
  localDay,
  type KeepsakeState,
} from './keepsakes'

export interface RigOptions {
  habitat: HTMLElement
  owlSlot: HTMLElement
  effects: HTMLElement
  pebble: HTMLElement
  onSpeech: (text: string) => void
  onKeepsakes: (state: KeepsakeState) => void
  onSeason: (key: SeasonKey) => void
}

export interface DigiRig {
  react: (mood: Mood, words?: string) => void
  showProp: (kind: PropKind | null) => void
  typing: () => void
  pet: () => void
  poke: () => void
  toss: () => void
  special: () => void
  celebrate: (words: string) => void
  setPaused: (paused: boolean) => void
  clearKeepsakes: () => void
  dispose: () => void
}

const RISE: Record<Mood, number> = {
  excited: -19, proud: -7, happy: -9, shy: 5, thinking: 0, curious: -3, confused: 1, sleepy: 8,
}
const TILT: Partial<Record<Mood, number>> = {
  curious: 9, thinking: -6, shy: -7, confused: -10, proud: -2, sleepy: 5,
}
const IDLE: ReadonlyArray<readonly [Mood, string]> = [
  ['curious', 'Was that a ripple?'],
  ['proud', 'Just polishing my pebble.'],
  ['happy', 'A little wing stretch.'],
  ['sleepy', 'Only resting one eye.'],
]
const ROAM = [-12, 14, 0, -6]
const clamp1 = (n: number): number => Math.max(-1, Math.min(1, n))

/** Mounts Digi into the given elements and runs one gated animation loop. */
export function createDigiRig(opts: RigOptions): DigiRig {
  const { habitat, owlSlot, effects, pebble } = opts
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  owlSlot.innerHTML = `<button type="button" class="digi-owl" data-mood="happy">${RIG_MARKUP}</button>`
  const owl = owlSlot.firstElementChild as HTMLButtonElement
  const part = (name: string): SVGElement => owl.querySelector(`[data-part="${name}"]`) as SVGElement
  const [action, rig, head, feathers, outfit, prop] = ['action', 'rig', 'head', 'feathers', 'outfit', 'prop'].map(part) as [SVGElement, SVGElement, SVGElement, SVGElement, SVGElement, SVGElement]
  const pupils = [...owl.querySelectorAll<SVGElement>('.pupil')]

  const S = {
    visible: true, paused: false, mood: 'happy' as Mood, season: 'everyday' as SeasonKey,
    x: 0, y: 0, tx: 0, ty: 0, roam: 0, roamTarget: 0, last: performance.now(),
    blinkAt: 0, blinkEnd: 0, blinks: 0, idleAt: 0, frame: 0, lastTyping: -Infinity, pokes: 0, activities: 0,
  }
  const kinds = new Set<string>()
  let keepsakes = loadKeepsakes()
  let disposed = false

  const motionOK = (): boolean => !disposed && S.visible && !document.hidden && !S.paused && !reduced.matches
  const say = (text: string): void => opts.onSpeech(text)

  function animate(node: Element, frames: Keyframe[], duration = 700): void {
    if (!motionOK() || typeof node.animate !== 'function') return
    node.getAnimations().forEach((a) => a.cancel())
    node.animate(frames, { duration, easing: 'cubic-bezier(.22,.8,.24,1)' })
  }

  function renderStill(): void {
    if (motionOK()) return
    rig.style.transform = ''
    head.style.transform = `rotate(${S.mood === 'curious' ? 8 : S.mood === 'confused' ? -8 : 0}deg)`
    pupils.forEach((p) => p.setAttribute('transform', 'translate(0 0)'))
  }

  function react(mood: Mood, words?: string): void {
    if (!MOODS.includes(mood)) return
    S.mood = mood
    S.last = performance.now()
    owl.dataset['mood'] = mood
    owl.setAttribute('aria-label', `Digi the owl, ${mood}. Activate to give a gentle poke.`)
    if (words) say(words)
    animate(action, [
      { transform: 'translateY(0) scale(1)' },
      { transform: 'translateY(4px) scale(1.025,.96)', offset: 0.18 },
      { transform: `translateY(${RISE[mood]}px) scale(.98,1.025)`, offset: 0.5 },
      { transform: 'translateY(0) scale(1)' },
    ], 800)
    animate(part('wing-right'), [{ transform: 'rotate(0)' }, { transform: `rotate(${mood === 'excited' ? -25 : -9}deg)` }, { transform: 'rotate(0)' }], 950)
    animate(part('tuft-right'), [{ transform: 'rotate(0)' }, { transform: 'rotate(12deg)' }, { transform: 'rotate(-4deg)' }, { transform: 'rotate(0)' }], 1050)
    renderStill()
  }

  function showProp(kind: PropKind | null): void {
    prop.innerHTML = kind ? PROPS[kind] : ''
  }

  function reward(kind: string): void {
    kinds.add(kind)
    if (kinds.size >= 3 && !keepsakes.days.includes(localDay())) {
      keepsakes = addKeepsake(keepsakes, localDay())
      say('A keepsake for your pocket. See you again tomorrow?')
    }
    opts.onKeepsakes(keepsakes)
  }

  function syncMotion(): void {
    cancelAnimationFrame(S.frame)
    S.frame = 0
    habitat.classList.toggle('digi-paused', !motionOK())
    if (motionOK()) S.frame = requestAnimationFrame(frame)
    else {
      owl.classList.remove('blink', 'wink')
      renderStill()
    }
  }

  function applySeason(): void {
    S.season = selectSeason()
    const cfg = SEASONS[S.season]
    habitat.dataset['season'] = S.season
    outfit.innerHTML = OUTFITS[cfg.outfit]
    effects.replaceChildren()
    for (let i = 0; i < 9; i++) {
      const p = document.createElement('span')
      p.className = 'digi-particle'
      p.textContent = cfg.symbol
      p.style.cssText = `--x:${7 + ((i * 37) % 86)}%;--y:${12 + ((i * 23) % 66)}%;--size:${10 + (i % 3) * 7}px;--delay:-${i}s;--fx-color:${cfg.color}`
      effects.append(p)
    }
    say(cfg.greeting)
    opts.onSeason(S.season)
    react(S.season === 'night' ? 'sleepy' : 'happy')
  }

  function frame(t: number): void {
    S.frame = 0
    if (!motionOK()) return
    S.x += (S.tx - S.x) * 0.08
    S.y += (S.ty - S.y) * 0.08
    S.roam += (S.roamTarget - S.roam) * 0.025
    const breath = Math.sin(t / 1200)
    rig.style.transform = `translate(${S.roam.toFixed(2)}px,${(breath * 2).toFixed(2)}px) scale(1,${(1 + breath * 0.006).toFixed(4)})`
    head.style.transform = `translate(${(S.x * 2).toFixed(2)}px,${(S.y * 1.2).toFixed(2)}px) rotate(${(S.x * 12 + (TILT[S.mood] ?? 0) + Math.sin(t / 2100) * 1.2).toFixed(2)}deg)`
    pupils.forEach((p) => p.setAttribute('transform', `translate(${(S.x * 7).toFixed(2)} ${(S.y * 5).toFixed(2)})`))
    feathers.style.transform = `translateY(${(breath * 1.4).toFixed(2)}px)`
    if (t > S.blinkAt) {
      S.blinks++
      owl.classList.add(S.blinks % 7 === 0 ? 'wink' : 'blink')
      S.blinkEnd = t + (S.blinks % 4 === 0 ? 180 : 105)
      S.blinkAt = t + (S.blinks % 5 === 0 ? 260 : 2400 + Math.random() * 3800)
    }
    if (t > S.blinkEnd) owl.classList.remove('blink', 'wink')
    if (t > S.idleAt && t - S.last > 7000) {
      const i = S.activities++ % IDLE.length
      const [mood, words] = IDLE[i] as readonly [Mood, string]
      react(mood, words)
      S.roamTarget = ROAM[i] ?? 0
      showProp(i === 1 ? 'joke' : null)
      S.idleAt = t + 10000
    }
    S.frame = requestAnimationFrame(frame)
  }

  const onMove = (e: PointerEvent): void => {
    const r = owl.getBoundingClientRect()
    S.tx = clamp1((e.clientX - r.left - r.width / 2) / (r.width / 2))
    S.ty = clamp1((e.clientY - r.top - r.height / 2) / (r.height / 2))
  }
  const onLeave = (): void => { S.tx = S.ty = 0 }
  const onVisibility = (): void => syncMotion()
  const io = new IntersectionObserver((entries) => { S.visible = entries[0]?.isIntersecting ?? true; syncMotion() }, { threshold: 0.05 })

  const api: DigiRig = {
    react,
    showProp,
    typing() {
      const t = performance.now()
      S.last = t
      if (t - S.lastTyping > 600) { react('thinking', 'Take your time. I’m all ears.'); showProp(null); S.lastTyping = t }
    },
    pet() { react('shy', 'Oh. That’s the spot.'); showProp(null); reward('pet') },
    poke() {
      S.pokes++
      const third = S.pokes % 3 === 0
      react(third ? 'confused' : 'curious', third ? 'I have counted every poke, you know.' : 'Who, me?')
      reward('poke')
    },
    toss() {
      pebble.style.transform = ''
      react('excited', 'Caught it! One very important pebble.')
      animate(pebble, [
        { transform: 'translate(0,0) rotate(0)' },
        { transform: 'translate(-85px,-115px) rotate(130deg)', offset: 0.4 },
        { transform: 'translate(-120px,-55px) rotate(260deg)', offset: 0.7 },
        { transform: 'translate(0,0) rotate(360deg)' },
      ], 1100)
      reward('toss')
    },
    special() {
      const cfg = SEASONS[S.season]
      react(cfg.mood, cfg.reaction)
      showProp('joke')
      animate(effects, [{ opacity: 0.3, transform: 'scale(.95)' }, { opacity: 1, transform: 'scale(1.06)' }, { opacity: 1, transform: 'scale(1)' }], 1200)
      reward('season')
    },
    celebrate(words) {
      react('excited', words)
      showProp('booking')
      animate(effects, [{ opacity: 0.3, transform: 'scale(.95)' }, { opacity: 1, transform: 'scale(1.1)' }, { opacity: 1, transform: 'scale(1)' }], 1200)
    },
    setPaused(paused) { S.paused = paused; syncMotion() },
    clearKeepsakes() { keepsakes = clearKeepsakes(); kinds.clear(); opts.onKeepsakes(keepsakes) },
    dispose() {
      disposed = true
      cancelAnimationFrame(S.frame)
      io.disconnect()
      habitat.removeEventListener('pointermove', onMove)
      habitat.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVisibility)
      reduced.removeEventListener('change', onVisibility)
      owlSlot.replaceChildren()
      effects.replaceChildren()
    },
  }

  habitat.addEventListener('pointermove', onMove)
  habitat.addEventListener('pointerleave', onLeave)
  document.addEventListener('visibilitychange', onVisibility)
  reduced.addEventListener('change', onVisibility)
  io.observe(habitat)
  attachPointerPlay(owl, pebble, api)
  S.blinkAt = S.last + 2200
  S.idleAt = S.last + 8500
  applySeason()
  opts.onKeepsakes(keepsakes)
  syncMotion()
  return api
}
