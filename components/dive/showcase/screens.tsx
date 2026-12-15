import Image from 'next/image'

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

/** Real work: the Silvanza resort site. */
export function MarketingScreen() {
  return (
    <Image
      src="/work/silvanza/home.webp"
      alt="Silvanza resort website home page, designed and built by Digitribe"
      width={1280}
      height={800}
      sizes="(min-width: 1024px) 44vw, 0px"
      className="size-full origin-top scale-[1.12] object-cover object-top"
    />
  )
}
