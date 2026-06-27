# Store UI redesign — build summary

Implements the Claude design handoff + [MODERN-DIRECTION.md](./MODERN-DIRECTION.md) ("Quiet Modern" — dark monochrome zinc, one vermilion accent). Spine/backend untouched (it was already built); this is the **presentation layer** + the new sales route. Scoped to the **15 ready products** (demo excluded); deferred products in [FUTURE-PRODUCTS-PLAN.md](./FUTURE-PRODUCTS-PLAN.md).

## New files

- `app/(store)/layout.tsx` — store theme wrapper (`data-theme="store"`) + nav
- `app/(store)/store/[product]/page.tsx` — product sales page (new route, generic, FAQ JSON-LD)
- `components/store/store-nav.tsx`, `product-card.tsx`, `preview-well.tsx`, `run-progress.tsx`
- `components/store/ui/` — `button.tsx`, `severity-chip.tsx`, `score-ring.tsx`
- `components/store/artifact/` — `artifact-view.tsx`, `file-viewer.tsx`
- `lib/store/severity.ts`, `motion.ts`, `previews.ts`

## Changed files

- `app/globals.css` — added `[data-theme='store']` Quiet-Modern tokens + keyframes
- `app/(store)/store/page.tsx` — editorial storefront (2 audience segments, preview-well cards)
- `app/(store)/store/use/[token]/page.tsx` — passes est/runs; theme from layout
- `app/(store)/store/checkout/success/page.tsx` — restyled
- `components/store/tool-runner.tsx` — rebuilt presentation (engine-room run, artifact, KeyInput, error/quota); **all SSE/key-check/run plumbing kept**
- `tsconfig.json`, `eslint.config.mjs` — exclude `docs/**` (extracted handoff) + render scripts

## UX-pass fixes applied (from UX-PASS-FINDINGS.md)

- warning hue split from accent (no more collision); accent reserved for one primary action/view
- severity always dot + word; `ScoreRing` `role="img"`; run region `role="status"`/`aria-live`; real `<a>`/`<button>`, focus rings; lucide icons (no emoji)
- responsive grids (1→2→3); progress animates `scaleX` not width; spring motion + `useReducedMotion`; designed error/quota states

## Verification

- `pnpm typecheck` ✓ · new store files `eslint --quiet` ✓ (clean of errors)
- Rendered live (Next dev) + visually reviewed: storefront, sales, run engine-room, artifact, success, mobile — no page errors. Proof shots in `store-render-shots/live-*.png`.

## Known follow-ups (not blocking)

- Tailwind v4 `suggestCanonicalClasses` **warnings** on `[var(--x)]` (valid; cosmetic) across store files — optional cleanup.
- "Email me" + branded PDF (`?fmt=pdf`) need backend endpoints (deferred, see FUTURE-PRODUCTS-PLAN.md).
- `buy-button.tsx` retains its original styling (renders correctly in-theme); could adopt the new `Button` for full consistency.
- Pre-existing repo lint debt (email templates `react/no-unescaped-entities`) is unrelated to this work.
