import { ImageResponse } from 'next/og'
import { MARK } from '@/components/site/bindu-paths'

export const OG_SIZE = { width: 1200, height: 630 }

const markSrc = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${MARK.viewBox}" style="color:#6138C5">${MARK.body}</svg>`
)}`

/** One share-image layout for the whole site: white to aqua, Bindu mark, light + bold headline. */
export function brandOg({
  eyebrow,
  light,
  bold,
  foot = 'digitribe.world · Book a free audit',
}: {
  eyebrow: string
  light: string
  bold: string
  foot?: string
}): ImageResponse {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px 80px',
        background: 'linear-gradient(160deg, #ffffff 0%, #eef8f8 45%, #85ced1 100%)',
        color: '#0b0d0e',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={markSrc} width={64} height={64} alt="" />
        <span style={{ fontSize: 30, fontWeight: 700, color: '#6138C5', letterSpacing: '-1px' }}>
          digitribe
        </span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <span
          style={{ fontSize: 24, letterSpacing: 2, textTransform: 'uppercase', color: '#1f7378' }}
        >
          {eyebrow}
        </span>
        <span
          style={{
            fontSize: 76,
            fontWeight: 400,
            letterSpacing: '-3px',
            lineHeight: 1,
            marginTop: 18,
          }}
        >
          {light}
        </span>
        <span style={{ fontSize: 76, fontWeight: 800, letterSpacing: '-3px', lineHeight: 1.05 }}>
          {bold}
        </span>
      </div>
      <span style={{ fontSize: 24, color: '#26302f' }}>{foot}</span>
    </div>,
    OG_SIZE
  )
}
