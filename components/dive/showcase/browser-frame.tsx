/** A glass browser window: the frame every Build showcase screen sits in. */
export function BrowserFrame({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white/10 shadow-[0_40px_80px_-20px_rgba(4,24,26,0.6),inset_0_1px_0_rgba(255,255,255,0.25)] ring-1 ring-white/20 backdrop-blur-md">
      <div className="flex items-center gap-3 px-4 py-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="size-2.5 rounded-full bg-white/35" />
          <i className="size-2.5 rounded-full bg-white/25" />
          <i className="size-2.5 rounded-full bg-white/15" />
        </span>
        <span className="mx-auto rounded-full bg-black/15 px-4 py-1 font-mono text-[11px] text-white/80">
          {url}
        </span>
        <span className="w-10" aria-hidden="true" />
      </div>
      <div className="aspect-[16/10] overflow-hidden">{children}</div>
    </div>
  )
}
