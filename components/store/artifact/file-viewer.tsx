'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { cn } from '../../../lib/utils/cn'
import type { VmFile } from '../../../lib/store/artifact-view-model'

/** Color a diff/code line: +added / -removed / #comment. */
function Line({ text }: { text: string }) {
  let color = 'text-[color-mix(in_srgb,var(--color-text-on-inverse)_88%,transparent)]'
  if (text.startsWith('+')) color = 'text-[var(--color-success)]'
  else if (text.startsWith('-')) color = 'text-[var(--color-error)]'
  else if (text.startsWith('#') || text.startsWith('//'))
    color = 'text-[color-mix(in_srgb,var(--color-text-on-inverse)_45%,transparent)]'
  return <div className={color}>{text || ' '}</div>
}

export function FileViewer({ files }: { files: VmFile[] }) {
  const [active, setActive] = useState(0)
  const [copied, setCopied] = useState(false)
  const file = files[active]
  if (!file) return null

  async function copy() {
    if (!file) return
    try {
      await navigator.clipboard.writeText(file.contents)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard blocked — no-op */
    }
  }

  return (
    <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-inverse)]">
      <div
        role="tablist"
        aria-label="Generated files"
        className="flex gap-1 overflow-x-auto border-b border-[var(--color-hairline)] px-3 pt-2.5"
      >
        {files.map((f, i) => (
          <button
            key={f.path}
            role="tab"
            type="button"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={cn(
              'rounded-t-[var(--radius-sm)] px-3.5 py-2 font-mono text-[12px] whitespace-nowrap transition-colors',
              i === active
                ? 'border-b-2 border-[var(--color-accent)] bg-[var(--color-bg-card)] text-[var(--color-accent-text)]'
                : 'text-[var(--color-text-faint)] hover:text-[var(--color-text-muted)]'
            )}
          >
            {f.path}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="relative px-5 py-4">
        <button
          type="button"
          onClick={copy}
          className="absolute top-3.5 right-4 inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-text-primary)] hover:border-[var(--color-border-strong)]"
        >
          {copied ? (
            <Check className="size-3" aria-hidden />
          ) : (
            <Copy className="size-3" aria-hidden />
          )}
          {copied ? 'Copied' : 'Copy'}
        </button>
        <span aria-live="polite" className="sr-only">
          {copied ? 'Copied to clipboard' : ''}
        </span>
        <pre className="overflow-x-auto pr-20 font-mono text-[12.5px] leading-[1.85]">
          {file.contents.split('\n').map((l, i) => (
            <Line key={i} text={l} />
          ))}
        </pre>
      </div>
    </div>
  )
}
