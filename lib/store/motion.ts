/**
 * Shared motion tokens for the store (emil-design pass §4). Springs over tweens;
 * gate non-essential motion on useReducedMotion at the call site.
 */
import type { Transition } from 'motion/react'

export const springSnappy: Transition = { type: 'spring', stiffness: 400, damping: 30 } // buttons, tabs
export const springSoft: Transition = { type: 'spring', stiffness: 300, damping: 30 } // card hover
export const springSettle: Transition = { type: 'spring', stiffness: 60, damping: 15 } // score-ring draw

/** Enter/exit for list items (findings, log lines) and state panels. */
export const fadeUp = {
  initial: { opacity: 0, y: 8, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -4, scale: 0.98 },
}
