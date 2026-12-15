/** A browser window that follows the site mode: the frame every Build showcase screen sits in. */
export function BrowserFrame({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="build-frame overflow-hidden rounded-2xl">
      <div className="flex items-center gap-3 px-4 py-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="size-2.5 rounded-full bg-[var(--aqua-text)] opacity-50" />
          <i className="size-2.5 rounded-full bg-[var(--aqua-text)] opacity-35" />
          <i className="size-2.5 rounded-full bg-[var(--aqua-text)] opacity-20" />
        </span>
        <span className="mx-auto rounded-full bg-[var(--bg-2)] px-4 py-1 font-mono text-[11px] text-[var(--aqua-text)]">
          {url}
        </span>
        <span className="w-10" aria-hidden="true" />
      </div>
      <div className="aspect-[16/10] overflow-hidden">{children}</div>
    </div>
  )
}
