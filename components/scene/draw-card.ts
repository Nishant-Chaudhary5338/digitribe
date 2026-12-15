export type CardInfo = {
  label: string
  line: string
  meta: string
  tag?: string
  accent?: string
  icon?: string
}

const CW = 1024
const CH = 640

function rgba(hex: string, a: number) {
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`
}

function rounded(
  x: CanvasRenderingContext2D,
  px: number,
  py: number,
  w: number,
  h: number,
  r: number
) {
  x.beginPath()
  x.roundRect(px, py, w, h, r)
}

function wrap(x: CanvasRenderingContext2D, text: string, max: number, lines: number) {
  const out: string[] = []
  let cur = ''
  for (const w of text.split(' ')) {
    const test = cur ? `${cur} ${w}` : w
    if (x.measureText(test).width > max && cur) {
      out.push(cur)
      cur = w
    } else cur = test
  }
  out.push(cur)
  if (out.length > lines) {
    out.length = lines
    out[lines - 1] = `${out[lines - 1]!.replace(/[,.;:]?\s*\S*$/, '')}…`
  }
  return out
}

/** Lucide stroke icons arrive as SVG markup; canvas needs them as a loaded image. */
function iconImage(body: string, color: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`
  const img = new Image()
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
  return img.decode().then(
    () => img,
    () => null
  )
}

/** Paint one service card for the reel: a glass panel in the deep, tinted by its kind of work. */
export async function drawCard(f: CardInfo) {
  const accent = f.accent ?? '#85ced1'
  const c = document.createElement('canvas')
  c.width = CW
  c.height = CH
  const x = c.getContext('2d')!
  const root = getComputedStyle(document.documentElement)
  const body = getComputedStyle(document.body).fontFamily || 'sans-serif'
  const display = root.getPropertyValue('--font-syne').trim() || body
  const mono = root.getPropertyValue('--font-geist-mono').trim() || 'monospace'

  // panel
  rounded(x, 6, 6, CW - 12, CH - 12, 44)
  const g = x.createLinearGradient(0, 0, CW, CH)
  g.addColorStop(0, '#16494c')
  g.addColorStop(0.55, '#0d3033')
  g.addColorStop(1, '#081d1f')
  x.fillStyle = g
  x.fill()
  x.save()
  x.clip()
  const glow = x.createRadialGradient(900, 90, 10, 900, 90, 520)
  glow.addColorStop(0, rgba(accent, 0.42))
  glow.addColorStop(1, rgba(accent, 0))
  x.fillStyle = glow
  x.fillRect(0, 0, CW, CH)
  const low = x.createRadialGradient(80, 640, 10, 80, 640, 420)
  low.addColorStop(0, 'rgba(133,206,209,0.14)')
  low.addColorStop(1, 'rgba(133,206,209,0)')
  x.fillStyle = low
  x.fillRect(0, 0, CW, CH)
  // fine dot grid, like light through water
  x.fillStyle = 'rgba(255,255,255,0.05)'
  for (let gx = 40; gx < CW; gx += 32) for (let gy = 40; gy < CH; gy += 32) x.fillRect(gx, gy, 2, 2)
  x.restore()
  // edge: bright at the accent corner, fading away from it
  rounded(x, 7, 7, CW - 14, CH - 14, 43)
  const edge = x.createLinearGradient(CW, 0, 0, CH)
  edge.addColorStop(0, rgba(accent, 0.95))
  edge.addColorStop(0.5, 'rgba(255,255,255,0.14)')
  edge.addColorStop(1, 'rgba(255,255,255,0.06)')
  x.strokeStyle = edge
  x.lineWidth = 3
  x.stroke()

  // icon badge
  rounded(x, 64, 64, 132, 132, 36)
  x.fillStyle = rgba(accent, 0.14)
  x.fill()
  x.strokeStyle = rgba(accent, 0.5)
  x.lineWidth = 2
  x.stroke()
  const icon = f.icon ? await iconImage(f.icon, accent) : null
  if (icon) {
    x.shadowColor = rgba(accent, 0.8)
    x.shadowBlur = 24
    x.drawImage(icon, 94, 94, 72, 72)
    x.shadowBlur = 0
  }

  // kind tag
  if (f.tag) {
    x.font = `600 24px ${mono}`
    const label = f.tag.toUpperCase()
    const tw = x.measureText(label).width + 44
    rounded(x, CW - 64 - tw, 72, tw, 48, 24)
    x.fillStyle = rgba(accent, 0.16)
    x.fill()
    x.fillStyle = accent
    x.beginPath()
    x.arc(CW - 64 - tw + 22, 96, 5, 0, Math.PI * 2)
    x.fill()
    x.fillText(label, CW - 64 - tw + 34, 105)
  }

  // title
  x.fillStyle = '#ffffff'
  x.font = `700 76px ${display}`
  const title = wrap(x, f.label, CW - 128, 2)
  const ty = title.length > 1 ? 300 : 340
  title.forEach((l, i) => x.fillText(l, 64, ty + i * 80))

  // one line, up to two rows
  x.fillStyle = 'rgba(255,255,255,0.74)'
  x.font = `400 29px ${body}`
  wrap(x, f.line, CW - 200, 2).forEach((l, i) => x.fillText(l, 64, 440 + i * 40))

  // price pill and arrow
  x.font = `600 26px ${body}`
  const pw = x.measureText(f.meta).width + 48
  rounded(x, 64, 530, pw, 56, 28)
  x.fillStyle = 'rgba(255,255,255,0.08)'
  x.fill()
  x.strokeStyle = 'rgba(255,255,255,0.18)'
  x.lineWidth = 2
  x.stroke()
  x.fillStyle = '#ffffff'
  x.fillText(f.meta, 88, 567)
  x.beginPath()
  x.arc(CW - 100, 558, 36, 0, Math.PI * 2)
  x.fillStyle = accent
  x.fill()
  x.strokeStyle = '#082022'
  x.lineWidth = 4
  x.beginPath()
  x.moveTo(CW - 114, 558)
  x.lineTo(CW - 86, 558)
  x.moveTo(CW - 98, 546)
  x.lineTo(CW - 86, 558)
  x.lineTo(CW - 98, 570)
  x.stroke()
  return c
}
