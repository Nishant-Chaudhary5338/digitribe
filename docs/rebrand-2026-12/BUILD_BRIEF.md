# Build brief for the Digitribe rebuild (read fully before coding)

Repo: `/Users/nishantchaudhary/Work/developer/digitribe-web` (Next.js 16.5 App Router, React 19.2, TypeScript strict with `noUncheckedIndexedAccess`, Tailwind v4). Read `AGENTS.md`: this Next.js version differs from older ones; check `node_modules/next/dist/docs/` when unsure about an API.

## Hard rules

- Edit ONLY the files your task lists. Never edit `app/globals.css`, `components/site/*`, `components/scene/*`, `components/home/*`, `lib/content/nav.ts`, `lib/content/home.ts`, `lib/content/cases.ts`, `package.json` or lockfiles. If you need something there, write it in your final report instead.
- Do NOT run `git` commands that change state (no add, commit, stash, checkout, reset). Do NOT run `pnpm build`, `pnpm dev` or `pnpm start` (other agents share `.next`). You may run `pnpm typecheck`, `npx eslint <your files>` and `pnpm test:unit`.
- Do not read `.env*` files or anything under `secrets/`.
- TypeScript strict, no `any`. Server components by default; `'use client'` only on small leaf components that need it. Prefer files under 200 lines.
- Do not import `motion/react` in new marketing code (the chat window may keep it). Use CSS transitions and the `data-reveal` attribute for entrance motion.
- Use `next/image` for images. Use `generatePageMetadata` from `@/lib/seo/metadata` for page metadata (title, description, path).
- Accessibility: one `h1` per page, logical heading order, visible focus (already global), labels on every input, buttons for actions and links for navigation, `aria-hidden` on decoration, works with keyboard only, no text below 13px.

## Voice rules for any text you write

Plain, warm, confident. No headcount ("two people", "2-person"). No AI slogans ("found by AI", "be the answer"). No em dashes. Never invent client results, numbers or testimonials. AI is one service among others, described in plain words. Use copy from the copy deck where it exists.

## Sources

- Copy deck: `docs/rebrand-2026-12/copy.html` (the `PAGES` array in its script holds every page's text and SEO title/description).
- Page blueprint: `docs/rebrand-2026-12/premium-plan.html`, section `id="pages"` (each section's job, content, look).
- The rebuilt home page is the reference implementation: `components/home/*`, `app/(site)/page.tsx`. Match its quality and patterns.
- Service data: `lib/data/services.ts`, `lib/data/packages.ts`. Case data: `lib/content/cases.ts`.

## Design system (use these, do not invent new colours)

- Colour utilities (they follow light/dark mode automatically): `bg-bg`, `bg-bg-2`, `bg-surface`, `text-ink` (headings), `text-body`, `text-mute`, `border-line`, `bg-aqua` / `text-aqua` (#85CED1, never for body text on white), `text-aqua-text` (aqua that passes contrast on light), `bg-teal`, `bg-deep`, `bg-night`.
- `Section` from `@/components/site/section`: a full-width band with `depth` 0 to 5 (0 white surface, 1 mist, 2 pale aqua, 3 aqua, 4 teal with white text, 5 deep teal with white text). Inside a Section, text colours adapt automatically. Pages go from depth 0 at the top, deeper in the middle, and back to 3 (aqua) for the closing call to action.
- `Container`, `Label` (small mono label), `Headline` (`light` line + `bold` line, `size` sm/md/lg, `as` h1/h2/h3), `Chip` from `@/components/site/section`.
- `Button` from `@/components/site/button`: `variant="aqua"` (primary), `"ink"` (primary on aqua backgrounds), `"line"` (secondary text link with arrow). One primary action per view: "Book a free audit" linking to `/audit`.
- `Faq` from `@/components/home/faq-and-cta` renders an accessible FAQ section from `{question, answer}[]`. `FinalCall` renders the closing audit band.
- Type: `font-sans` (Instrument Sans), `font-mono` (Geist Mono) for small labels only. Big headlines use `text-[length:var(--display-md)]` etc. via `Headline`.
- Radius: `rounded-[var(--radius-lg)]`, `rounded-[var(--radius-xl)]`.
- Add `data-reveal` to blocks that should rise gently into view.

## Done means

`pnpm typecheck` passes, `npx eslint` on your files has no errors, existing unit tests still pass, and your final report lists: files created/changed, any file outside your list you wish you could change and why, anything you could not do, and suggested atomic commit groups (file list + one-line message each).
