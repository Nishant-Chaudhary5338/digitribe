/** Figures the liquid can raise on a click: animals and a few shapes, drawn as silhouettes. */
const FIGURES = [
  '🐋',
  '🐬',
  '🐢',
  '🐙',
  '🦋',
  '🐟',
  '🦩',
  '🐇',
  '🐘',
  '🦊',
  '🐈',
  '⭐',
  '🚀',
  '❤️',
  '🌙',
]

const SIZE = 256
const EMOJI_FONT = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'

/** Paints the next figure's silhouette into a soft alpha mask, never the same one twice running. */
export function figureMask(last: number) {
  let i = Math.floor(Math.random() * FIGURES.length)
  if (i === last) i = (i + 1) % FIGURES.length
  const glyph = document.createElement('canvas')
  glyph.width = glyph.height = SIZE
  const g = glyph.getContext('2d')!
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.font = `${SIZE * 0.72}px ${EMOJI_FONT}`
  g.fillText(FIGURES[i]!, SIZE / 2, SIZE / 2 + SIZE * 0.04)
  // soften the edge so the liquid lifts it like a rounded relief, not a stamp
  const soft = document.createElement('canvas')
  soft.width = soft.height = SIZE
  const s = soft.getContext('2d')!
  s.filter = 'blur(5px)'
  s.drawImage(glyph, 0, 0)
  return { canvas: soft, index: i }
}
