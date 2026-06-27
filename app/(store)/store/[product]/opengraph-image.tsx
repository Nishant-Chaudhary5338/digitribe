import { ImageResponse } from 'next/og'
import { getProduct } from '../../../../lib/store/products'
import { SEGMENT_LABELS } from '../../../../lib/store/seo'

export const alt = 'Digitribe Store product'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image({
  params,
}: {
  params: Promise<{ product: string }>
}): Promise<ImageResponse> {
  const { product } = await params
  const p = getProduct(product)
  const name = p?.name ?? 'Digitribe Store'
  const segment = p ? SEGMENT_LABELS[p.segment] : 'Instant AI tools'
  const price = p ? `$${p.priceUSD} · pay once` : 'Pay once, run on your own key'

  return new ImageResponse(
    <div
      style={{
        backgroundColor: '#0a0e27',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '80px',
        fontFamily: 'sans-serif',
        position: 'relative',
      }}
    >
      {/* Wordmark */}
      <div style={{ display: 'flex', alignItems: 'baseline' }}>
        <span style={{ color: '#f0ede5', fontSize: 34, fontWeight: 800, letterSpacing: '-1px' }}>
          digi
        </span>
        <span style={{ color: '#ff5b3a', fontSize: 34, fontWeight: 800, letterSpacing: '-1px' }}>
          tribe
        </span>
        <span style={{ color: '#6b7280', fontSize: 22, marginLeft: 14, letterSpacing: '4px' }}>
          / STORE
        </span>
      </div>

      {/* Body */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            color: '#ff5b3a',
            fontSize: 22,
            fontWeight: 600,
            letterSpacing: '3px',
            textTransform: 'uppercase',
            marginBottom: 24,
          }}
        >
          {segment}
        </div>
        <div
          style={{
            color: '#f0ede5',
            fontSize: 68,
            fontWeight: 800,
            lineHeight: 1.05,
            maxWidth: 1000,
            letterSpacing: '-2px',
          }}
        >
          {name}
        </div>
      </div>

      {/* Footer */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ color: '#c4c1b8', fontSize: 26, fontWeight: 500 }}>{price}</div>
        <div style={{ display: 'flex', gap: 12 }}>
          <div style={{ width: 18, height: 18, borderRadius: '50%', backgroundColor: '#ff5b3a' }} />
          <div style={{ width: 18, height: 18, borderRadius: '50%', backgroundColor: '#f0ede5' }} />
          <div style={{ width: 18, height: 18, borderRadius: '50%', backgroundColor: '#f0ede5' }} />
        </div>
      </div>

      {/* Accent */}
      <div
        style={{
          position: 'absolute',
          top: -120,
          right: -120,
          width: 400,
          height: 400,
          borderRadius: '50%',
          backgroundColor: '#ff5b3a',
          opacity: 0.05,
        }}
      />
    </div>,
    { ...size }
  )
}
