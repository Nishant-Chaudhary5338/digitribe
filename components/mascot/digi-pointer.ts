import type { DigiRig } from './digi-rig'

/** Petting by stroking across Digi, poking by tapping, and dragging or tapping the pebble. */
export function attachPointerPlay(owl: HTMLElement, pebble: HTMLElement, rig: DigiRig): void {
  let start: { x: number; y: number } | null = null
  let distance = 0
  let petted = false
  owl.addEventListener('pointerdown', (e) => { start = { x: e.clientX, y: e.clientY }; distance = 0; petted = false })
  owl.addEventListener('pointermove', (e) => {
    if (!start) return
    distance += Math.abs(e.clientX - start.x)
    start = { x: e.clientX, y: e.clientY }
    if (distance > 65 && !petted) { petted = true; rig.pet() }
  })
  const stop = (): void => { start = null }
  owl.addEventListener('pointerup', stop)
  owl.addEventListener('pointercancel', stop)
  owl.addEventListener('pointerleave', stop)
  owl.addEventListener('click', () => { if (!petted) rig.poke(); petted = false })

  let drag: { x: number; y: number; moved: boolean } | null = null
  let skipClick = false
  pebble.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY, moved: false }; pebble.setPointerCapture(e.pointerId) })
  pebble.addEventListener('pointermove', (e) => {
    if (!drag) return
    const dx = e.clientX - drag.x
    const dy = e.clientY - drag.y
    drag.moved ||= Math.hypot(dx, dy) > 8
    pebble.style.transform = `translate(${Math.max(-240, Math.min(30, dx))}px,${Math.max(-220, Math.min(30, dy))}px)`
  })
  pebble.addEventListener('pointerup', () => {
    if (!drag) return
    skipClick = drag.moved
    drag = null
    pebble.style.transform = ''
    if (skipClick) rig.toss()
  })
  pebble.addEventListener('pointercancel', () => { drag = null; pebble.style.transform = '' })
  pebble.addEventListener('click', () => { if (!skipClick) rig.toss(); skipClick = false })
}
