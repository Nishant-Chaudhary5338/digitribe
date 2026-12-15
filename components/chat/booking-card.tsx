import { ArrowUpRight, Clock } from 'lucide-react'
import { company } from '@/lib/data/company'

export function BookingCard() {
  return (
    <div className="border-line bg-bg-2 mt-2 rounded-xl border p-4">
      <p className="text-mute text-[13px] font-semibold tracking-wider uppercase">Free audit</p>
      <p className="text-ink mt-1 text-sm font-semibold">15-min strategy call</p>
      <div className="text-mute mt-1 flex items-center gap-1.5 text-[13px]">
        <Clock className="h-3 w-3" aria-hidden="true" />
        <span>Recap + punch list within 24h</span>
      </div>
      <a
        href={company.calUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-aqua text-night mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90"
      >
        Book free audit
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </div>
  )
}
