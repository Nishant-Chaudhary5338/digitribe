'use client'

import Link from 'next/link'
import { motion } from 'motion/react'
import { PreviewWell } from './preview-well'
import { springSoft } from '../../lib/store/motion'
import type { Preview } from '../../lib/store/previews'

/**
 * Storefront showcase card (doc 06 §2). Whole card is one link; the "See example"
 * affordance is non-interactive text (avoids nested interactives). Soft-elevation
 * spring lift on hover.
 */
export function ProductCard({
  slug,
  name,
  tagline,
  price,
  preview,
}: {
  slug: string
  name: string
  tagline: string
  price: string
  preview?: Preview
}) {
  return (
    <Link
      href={`/store/${slug}`}
      className="group block rounded-[var(--radius-lg)] focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <motion.div
        whileHover={{ y: -3 }}
        transition={springSoft}
        className="flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)] transition-colors group-hover:border-[var(--color-border-strong)] group-hover:shadow-[var(--shadow-card)]"
      >
        {preview && <PreviewWell preview={preview} />}
        <div className="flex flex-1 flex-col gap-1.5 p-4">
          <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-[var(--color-text-primary)]">
            {name}
          </h3>
          <p className="flex-1 text-[12.5px] leading-relaxed text-[var(--color-text-muted)]">
            {tagline}
          </p>
          <div className="mt-1 flex items-center justify-between border-t border-[var(--color-hairline)] pt-3">
            <span className="font-mono text-[13px] text-[var(--color-text-primary)]">{price}</span>
            <span className="font-mono text-[11px] tracking-[0.04em] text-[var(--color-text-muted)] group-hover:text-[var(--color-accent-text)]">
              See example →
            </span>
          </div>
        </div>
      </motion.div>
    </Link>
  )
}
