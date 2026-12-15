import * as React from 'react'

interface Stat {
  num: string
  label: string
}

export interface StatRowProps {
  stats: Stat[]
}

const STUDIO_NUM_COLORS = [
  'var(--color-accent)',
  'var(--color-secondary)',
  'var(--color-text-primary)',
] as const

function StudioStatRow({ stats }: { stats: Stat[] }) {
  return (
    <div
      className="grid grid-cols-1 gap-8 border-t-[2.5px] pt-9 sm:grid-cols-3"
      style={{ borderTopColor: 'var(--color-border)' }}
    >
      {stats.map((stat, index) => {
        const isLast = index === stats.length - 1
        return (
          <div key={stat.label} className="flex flex-col gap-1.5">
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontVariationSettings: "'wdth' 88, 'opsz' 96",
                fontWeight: 800,
                fontSize: isLast ? '2.375rem' : '3.25rem',
                lineHeight: 1,
                color: STUDIO_NUM_COLORS[index % STUDIO_NUM_COLORS.length],
                letterSpacing: '-0.04em',
              }}
            >
              {stat.num}
            </span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.6875rem',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                color: 'var(--color-text-muted)',
              }}
            >
              {stat.label}
            </span>
          </div>
        )
      })}
    </div>
  )
}

export function StatRow({ stats }: StatRowProps) {
  return <StudioStatRow stats={stats} />
}
