import Link from 'next/link'
import { Button } from '@/components/site/button'
import { BinduLockup } from '@/components/site/logo'
import { AUDIT_HREF } from '@/lib/content/nav'

const LINK = 'nav-line rounded-sm text-[13.5px] text-white/75 transition-colors hover:text-white'

/** Store top chrome in the site's look: the Bindu logo, a way back to the main site, one audit action. */
export function StoreNav() {
  return (
    // the same dark glass bar as the main site, so the brand reads the same everywhere
    <header
      data-mode="dark"
      className="sticky top-0 z-40 border-b border-white/10 bg-[color-mix(in_oklab,#0b0d0e_88%,transparent)] backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-[var(--gutter)]">
        <div className="flex items-center gap-3">
          <Link
            href="/store"
            aria-label="Digitribe Store home"
            className="inline-flex items-center"
          >
            <BinduLockup className="h-[26px]" />
          </Link>
          <span className="font-mono text-xs tracking-[0.06em] text-white/60 uppercase">Store</span>
        </div>
        <nav aria-label="Store" className="flex items-center gap-5 sm:gap-7">
          <Link href="/store#business" className={`${LINK} hidden md:inline`}>
            For businesses
          </Link>
          <Link href="/store#builder" className={`${LINK} hidden md:inline`}>
            For builders
          </Link>
          <Link href="/" className={LINK}>
            Main site
          </Link>
          <Button href={AUDIT_HREF} className="hidden sm:inline-flex">
            Book a free audit
          </Button>
        </nav>
      </div>
    </header>
  )
}
