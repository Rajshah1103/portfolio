// Shared motion tokens for beui-sourced components (tooltip, accordion, toast,
// command palette, text reveal). Springs are the canonical physics reused
// across all of them so motion feels consistent site-wide.
// Source: beui.dev

export const EASE_OUT = [0.16, 1, 0.3, 1] as const

/** CSS string form of EASE_OUT for inline style / view-transition CSS. */
export const EASE_OUT_CSS = "cubic-bezier(0.16, 1, 0.3, 1)"

/** Press feedback on tappable surfaces. */
export const SPRING_PRESS = {
  type: "spring",
  stiffness: 500,
  damping: 30,
  mass: 0.6,
} as const

/** Content swaps — label/icon slots trading places inside a control. */
export const SPRING_SWAP = {
  type: "spring",
  stiffness: 460,
  damping: 30,
  mass: 0.55,
} as const

/** Overlay panel entrances — command palette, toasts. */
export const SPRING_PANEL = {
  type: "spring",
  stiffness: 420,
  damping: 40,
  mass: 0.5,
} as const

/** Accordion row/content springs — used for the bouncy expand/collapse feel. */
export const ACCORDION_OPEN: { type: "spring"; duration: number; bounce: number } = {
  type: "spring",
  duration: 0.58,
  bounce: 0.32,
}

export const ACCORDION_CLOSE: { type: "spring"; duration: number; bounce: number } = {
  type: "spring",
  duration: 0.46,
  bounce: 0.26,
}

export const ACCORDION_CHEVRON: { type: "spring"; duration: number; bounce: number } = {
  type: "spring",
  duration: 0.42,
  bounce: 0.28,
}
