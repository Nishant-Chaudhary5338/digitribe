'use client'

import { useEffect, useState } from 'react'
import { animate, motion, useReducedMotion } from 'motion/react'
import { scoreGrade, scoreSeverity, severityStyle } from '../../../lib/store/severity'
import { springSettle } from '../../../lib/store/motion'

/**
 * Animated, accessible score ring (doc 06 §2). Ring draws once on a soft spring,
 * number counts up. Severity-colored. role="img" with a spoken label.
 */
export function ScoreRing({
  score,
  grade,
  size = 132,
  stroke = 10,
  showScore = true,
  layoutId,
}: {
  score: number
  grade?: string
  size?: number
  stroke?: number
  showScore?: boolean
  layoutId?: string
}) {
  const reduce = useReducedMotion()
  const g = grade ?? scoreGrade(score)
  const color = severityStyle(scoreSeverity(score)).color
  const r = (size - stroke) / 2
  const circ = 2 * Math.PI * r
  const target = circ * (1 - Math.max(0, Math.min(100, score)) / 100)

  const [counted, setCounted] = useState(0)
  useEffect(() => {
    if (reduce) return
    const controls = animate(0, score, {
      duration: 1.1,
      ease: 'easeOut',
      onUpdate: (v) => setCounted(Math.round(v)),
    })
    return () => controls.stop()
  }, [score, reduce])
  const shown = reduce ? score : counted

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={`Score ${score} of 100, grade ${g}`}
      style={{ flex: 'none' }}
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="var(--color-border)"
        strokeWidth={stroke}
        aria-hidden
      />
      <motion.circle
        layoutId={layoutId}
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={circ}
        initial={{ strokeDashoffset: reduce ? target : circ }}
        animate={{ strokeDashoffset: target }}
        transition={reduce ? { duration: 0 } : springSettle}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        aria-hidden
      />
      <text
        x="50%"
        y={showScore ? '46%' : '54%'}
        textAnchor="middle"
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 800,
          fontSize: size * 0.28,
          fill: 'var(--color-text-primary)',
        }}
      >
        {g}
      </text>
      {showScore && (
        <text
          x="50%"
          y="64%"
          textAnchor="middle"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: size * 0.1,
            fill: 'var(--color-text-muted)',
            letterSpacing: '0.08em',
          }}
        >
          {shown}/100
        </text>
      )}
    </svg>
  )
}
