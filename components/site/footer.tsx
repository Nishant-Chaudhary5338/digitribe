import Link from 'next/link'
import { Button } from './button'
import { BinduLockup } from './logo'
import { ModeSwitch } from './mode-switch'
import { CookiePreferencesButton } from '@/components/consent/cookie-preferences-button'
import { FOOTER_LINKS, AUDIT_HREF } from '@/lib/content/nav'
import { company } from '@/lib/data/company'

export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-night text-[#cdd8d8]" data-mode="dark">
      <div className="mx-auto max-w-[1280px] px-[var(--gutter)] pt-20 pb-10">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <p className="max-w-[28ch] text-2xl font-semibold tracking-[-0.03em] text-white">
              Design, build and growth for brands that sell online.
            </p>
            <div className="mt-6">
              <Button href={AUDIT_HREF}>Book a free audit</Button>
            </div>
            <p className="mt-6 text-sm">
              <a href={`mailto:${company.email}`} className="hover:text-white">
                {company.email}
              </a>
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {Object.entries(FOOTER_LINKS).map(([title, links]) => (
              <div key={title}>
                <p className="mb-4 font-mono text-xs tracking-[0.06em] text-[#9fb0b0] uppercase">
                  {title}
                </p>
                <ul className="space-y-2.5 text-sm">
                  {links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="transition-colors hover:text-white">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <BinduLockup className="mt-20 h-auto w-full max-w-[1100px] text-[#b79aff]" />
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#9fb0b0]">
          <span>© {year} Digitribe. Based in India, working European, UK and US hours.</span>
          <CookiePreferencesButton />
          <ModeSwitch className="border-white/20 text-white hover:bg-white/10" />
        </div>
      </div>
    </footer>
  )
}
