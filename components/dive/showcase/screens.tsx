const line = 'block rounded-full'

/** A store front, drawn in brand colours: banner, product grid, a coral call to action. */
export function StoreScreen() {
  const products = [
    'from-[#85ced1] to-[#3a9ea3]',
    'from-[#ffb49f] to-[#ff7a59]',
    'from-[#2a8287] to-[#0c3436]',
  ]
  return (
    <div className="flex h-full flex-col gap-4 bg-[#f6fbfb] p-5">
      <div className="flex items-center justify-between">
        <span className={`${line} h-2.5 w-16 bg-[#0c3436]`} />
        <span className="flex gap-3">
          <span className={`${line} h-2 w-8 bg-[#0c3436]/30`} />
          <span className={`${line} h-2 w-8 bg-[#0c3436]/30`} />
          <span className="size-4 rounded-full bg-[#ff7a59]" />
        </span>
      </div>
      <div className="flex h-[34%] items-end rounded-xl bg-gradient-to-br from-[#85ced1] via-[#3a9ea3] to-[#1b676b] p-4">
        <span className="flex flex-col gap-2">
          <span className={`${line} h-3 w-32 bg-white`} />
          <span className={`${line} h-2 w-20 bg-white/70`} />
        </span>
      </div>
      <div className="grid flex-1 grid-cols-3 gap-3">
        {products.map((g) => (
          <div key={g} className="flex flex-col gap-2">
            <span className={`flex-1 rounded-lg bg-gradient-to-br ${g}`} />
            <span className={`${line} h-1.5 w-3/4 bg-[#0c3436]/45`} />
            <span className="flex items-center justify-between">
              <span className={`${line} h-1.5 w-1/3 bg-[#0c3436]/25`} />
              <span className="rounded-full bg-[#ff7a59] px-2 py-0.5 text-[9px] font-semibold text-white">
                Add
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

/** A marketing site, drawn in brand colours: nav, headline, call to action, three features. */
export function WebsiteScreen() {
  return (
    <div className="flex h-full flex-col gap-5 bg-[#0c3436] p-5">
      <div className="flex items-center justify-between">
        <span className={`${line} h-2.5 w-14 bg-[#85ced1]`} />
        <span className="flex items-center gap-3">
          <span className={`${line} h-1.5 w-8 bg-white/30`} />
          <span className={`${line} h-1.5 w-8 bg-white/30`} />
          <span className={`${line} h-1.5 w-8 bg-white/30`} />
          <span className="rounded-full bg-[#ff7a59] px-2.5 py-1 text-[9px] font-semibold text-white">
            Book
          </span>
        </span>
      </div>
      <div className="grid flex-1 grid-cols-[1.1fr_1fr] items-center gap-5">
        <div className="flex flex-col gap-2.5">
          <span className={`${line} h-4 w-11/12 bg-white`} />
          <span className={`${line} h-4 w-3/4 bg-[#85ced1]`} />
          <span className={`${line} mt-1 h-1.5 w-full bg-white/30`} />
          <span className={`${line} h-1.5 w-5/6 bg-white/30`} />
          <span className="mt-2 w-fit rounded-full bg-white px-3 py-1.5 text-[9px] font-semibold text-[#0c3436]">
            Get started
          </span>
        </div>
        <div className="h-full rounded-xl bg-gradient-to-br from-[#85ced1] via-[#3a9ea3] to-[#ff7a59]/80" />
      </div>
      <div className="grid grid-cols-3 gap-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="flex flex-col gap-1.5 rounded-lg bg-white/[0.06] p-3 ring-1 ring-white/10"
          >
            <span className={`size-3 rounded-full ${i === 1 ? 'bg-[#ff7a59]' : 'bg-[#85ced1]'}`} />
            <span className={`${line} h-1.5 w-3/4 bg-white/60`} />
            <span className={`${line} h-1.5 w-1/2 bg-white/25`} />
          </div>
        ))}
      </div>
    </div>
  )
}
