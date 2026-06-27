# Handoff: Digitribe Store redesign

> Target codebase: the `digitribe` repo, branch `feat/store-foundation` — Next 16 (App Router) / React 19 / Tailwind v4. The `(store)` route group, `components/store/*`, `lib/store/*`, and `app/globals.css` already exist. **This redesign extends what's there; it invents no new brand.**

---

## Overview

The store's spine (atomic quota, BYOK vault, SSE runner, Polar fulfilment, product registry) is built and good. What's missing is the **surface**: the storefront is a flat grid of text cards, there are **no product sales pages**, and the run/artifact UI ends in a `JSON.stringify` dump. This redesign delivers the full buyer journey to the bar in `docs/store/03-experience-and-design.md` and the component/token contract in `docs/store/06-ui-kit.md`:

**Discover (storefront) → Decide (product sales page) → Pay (checkout) → Configure (BYOK input) → Watch (live agent run) → Receive (forwardable artifact)** — plus the journey map that frames it.

The whole thesis: *the store itself is proof Digitribe builds beautiful, sellable things.* Every screen must read as "made by senior people who care."

## About the design files

The single file `Digitribe Store.dc.html` is a **design reference**, not production code. It's an interactive HTML prototype showing intended look, copy, motion, and flow for all six screens (switch screens with the pill navigator at the bottom; on the Run screen press **"Run on my key ▶"** to watch the live agent simulation).

**Your job:** recreate these screens in the existing Next/React/Tailwind codebase using its established patterns — Radix slot, `cva`, `cn()` (clsx + tailwind-merge), `lucide-react` icons, and `motion` (Framer) for animation, as listed in doc 06 §2. Do **not** port the inline styles or the prototype's mini runtime; translate the design into real components and the `@theme` Tailwind tokens.

## Fidelity

**High-fidelity.** Colors, type, spacing, copy, severity logic, and motion are final and intentional. Recreate pixel-faithfully — but source every value from the existing CSS variables / Tailwind tokens (`var(--color-accent)`, `text-display-md`, etc.), never the hardcoded hex in the prototype. The hex values below are only to confirm you've mapped to the right token.

---

## Design tokens (already in `app/globals.css` — use these, don't add)

The `(store)` group currently renders on the neutral `:root` palette. **Add `app/(store)/layout.tsx`** that wraps children in the store theme and applies the **store density override** from doc 06 §1 (denser than marketing: inputs `h-9`/`h-8`, cards `p-4`, section padding `py-6/8`, not `--space-section-*`).

| Token | Value | Use in this design |
|---|---|---|
| `--color-bg-page` | `#f2ead8` | page background (+ paper-grain dot wash) |
| `--color-bg-card` / alt | `rgba(255,251,240,.7)` / `#f8f2e0` | cards; `#fbf6ea` solid used for card fills, `#f3ead6` for preview wells |
| `--color-bg-inverse` | `#2d2418` | **the run "engine room"** + file viewer (prototype uses `#241a10`, a touch deeper — either is fine; prefer the token) |
| `--color-text-primary` | `#1c0a00` | headings |
| `--color-text-body` | `#3a3028` | body |
| `--color-text-muted` | `#4d6040` | secondary / sage-tinted meta |
| `--color-accent` | `#c5704f` | terracotta — CTAs, active nav, eyebrows, single accent |
| `--color-secondary` | `#7a8b6e` | sage — labels, dots |
| `--color-success` / `warning` / `error` | `#5c6e54` / `#c5704f` / `#a8443d` | severity (A/B · C · D/F) |
| `--color-border` / `-strong` | `rgba(45,36,24,.12)` / `.3` | hairlines |
| radii | `--radius-sm…xl` | cards `--radius-lg`(12px)–`xl`(16px); chips/CTA `--radius-full` |
| shadows | `--shadow-md/lg` | card hover `0 18px 40px -16px rgba(45,36,24,.32)` |
| motion | `--easing-out` `(.22,1,.36,1)`, `--easing-spring` `(.34,1.56,.64,1)`, `--duration-base/slow` | transitions / score reveal |

**Fonts:** Manrope (display), Inter (body), IBM Plex Mono (eyebrows, prices, filenames, log). Doc 06 names Manrope+Inter as the store type — load them via `next/font` in the store layout (the neutral `:root` currently maps display→Inter Tight; override to Manrope for the store group).

**Severity is never color-only** (WCAG AA, doc 03 §2.3 / 06 §5): always dot/icon **+ word** (`GOOD` / `PARTIAL` / `FIX`). Map: good/A,B→`--color-success`, partial/C→`--color-warning`, missing/D,F→`--color-error`.

---

## Screens

### 1. Storefront — `app/(store)/store/page.tsx`
- **Purpose:** showcase, not a form farm (doc 03 §1). Replace the flat grid.
- **Layout:** sticky blurred nav (60px, hairline bottom). Hero: mono eyebrow row (`Pay once / BYOK / Used in your browser`), Manrope display H1 (`--display-md`, max-16ch, `text-wrap:balance`), sub-paragraph + a mono stat strip (15 tools / 4 domains / $0 per month). Then **two editorial segment sections** — `01 For businesses & founders`, `02 For builders shipping agents` — each an indexed header + a `repeat(3,1fr)` 20px-gap card grid. Trust strip footer.
- **`ProductCard`** (build in `components/store/`, doc 06 §2): a 12px-radius card, hairline border, column flex. **Top = artifact preview well** (140px, `#f3ead6`, hairline bottom) showing a *real* mini-artifact by product type:
  - **grade** (Conversion Teardown, Scan My MCP, etc.): 76px `ScoreRing` + 3 severity rows (dot + label + word).
  - **files** (Agent-Ready Kit, MCP Hardening Kit, etc.): 3–4 mono filename chips with a sage dot.
  - **list** (Ad Hook, Positioning, Email Flows): 3 numbered mono lines.
  
  Body: Manrope 17px name, 13px muted tagline, hairline-topped footer row (mono price + `See example →` in accent). **Hover:** `translateY(-5px)` + `--shadow-lg` + border darkens to `.28`, transition `--duration-slow --easing-out`. Drive `previewKind` off the product (extend `ProductDef` or derive from output schema). Real product names/taglines/prices come from `lib/store/products.ts`; group `business` = segments 1+6, `builder` = segments 3+4.

### 2. Product sales page — **new route** `app/(store)/store/[product]/page.tsx`
- **Purpose:** the missing conversion surface. Buyers must see quality before paying (doc 03 §1/§7).
- **Layout:** `← All tools` link; hero grid `1.1fr / .9fr`: left = mono segment eyebrow, Manrope H1 outcome, sub, **Buy ($29 one-time)** primary + **See a real example** ghost (links to artifact), mono trust micro-line (key never stored · 3 runs · ≈$0.40). Right = **artifact visual card** (ScoreRing B−/72 + 3 severity rows + "Sanitized real output" label).
- Then **How it works** (3 steps), **FAQ** (`.5fr/1fr`, accordion — also emit JSON-LD), **cross-sell** ("Pairs well with", 3 sibling rows). Copy is in the prototype `howSteps`/`faqs`/`crossSell`.
- **Buy** wires to existing `components/store/buy-button.tsx` → `POST /checkout` (Polar). Ghost expands the real anonymized example (doc 03 §1) — reuse the artifact component.

### 3. Checkout — `app/(store)/store/checkout/*` (extend)
- **Purpose:** make BYOK + pay-once feel safe and honest. 880px, `1fr/360px`.
- Left: H1 "One payment. Then it's yours to run.", four assurance rows (✓ no subscription / we never see your card / your key stays yours / instant access). Right: sticky **order card** — line items (tool $29, 3 runs, ≈$0.40/run est. on your key), "Due today $29", **Pay with Polar →**, "we never see your card" micro-line. This is the buy-button → Polar handoff dressed properly.

### 4 + 5. Tool UI — `app/(store)/store/use/[token]/page.tsx` + `components/store/tool-runner.tsx` (the big rebuild)
- **Configure (collecting state):** `1fr/320px`. Left card = labeled URL field + a real `<fieldset>` `KeyInput` (provider select + masked secret + **inline ✓ VALID** + "🔒 used for this run only and never stored · Where do I get a key?"). Primary **Run on my key ▶**. Right = "Before you run" panel (~60s / ≈$0.40 on your key / uses 1 of N runs).
- **Running (the centerpiece — doc 03 §3):** switch to the **dark engine-room panel** (`--color-bg-inverse`, 18px radius). Top row: a **pulsing agent indicator** (concentric terracotta rings, `dsPulse` keyframe / `motion`), live `phaseLabel` + `phaseSub`, and big right-aligned **% + queue position** (`In queue · #2` → `Worker assigned`). Slim progress bar (terracotta, width transitions `--easing-out`). Two columns: **Live log** (mono, timestamped, new lines `fadeUp`, blinking cursor) and **Found so far · N** (findings cards pop in with severity dot+word). Footer = rotating edu tip + **Cancel run**; on done → "Your teardown is ready" + **View your teardown →**.
  - **Wire to the real runner:** these phases/counts/findings already exist on the wire — `lib/store/runner.ts` emits `phase`/`partial`/`findingCount` SSE events (`lib/store/events.ts`) that the current client discards. Drive the log, progress, queue, and findings from those real events; the prototype's `setTimeout` timeline is a stand-in for the SSE stream. `role="status"` + `aria-live="polite"`; announce phase changes, not every tick (doc 06 §5).
- **State machine** (doc 06 §4): `empty → collecting → validatingKey → running → [partial] → success | error | quota`. The prototype shows collecting + running + done; you must also build designed `error` (human message, input preserved, retry) and `quota` (buy-again CTA) — never a bare spinner or blank >300ms.

### 6. Artifact view — **new** `components/store/artifacts/conversion-teardown.tsx` inside a generic `ArtifactShell`
- **Purpose:** replace the JSON dump (doc 03 §7 top anti-pattern) with something forwardable to a boss.
- **`ArtifactShell`** header: mono product label, run target H1, mono run meta (date · model · `$0.38 used`), action buttons (Email me / Download .zip / **Download PDF**).
- **Verdict hero** (answer-first): big animated **`ScoreRing`** (148px, B−/72, ring draws once on `--easing-spring`, `role="img"`) + Manrope verdict sentence + supporting line.
- **Fix these first:** "3 of 11, ranked by impact" — ranked cards, 3px `border-left` in severity color, rank numeral, title + severity chip, body, mono effort estimate.
- **Every dimension, scored:** `repeat(3,1fr)` `DimensionCard`s — name + severity chip (dot+word, tinted bg), big score `/100`, note.
- **`FileViewer`** (doc 06 §2): dark tabbed panel, active tab terracotta, syntax-tinted diff (`-`/`+` in error/success), per-file **Copy** button, "Why this file" rationale footer.
- Forward footer = cross-sell card + "Generated by Digitribe — digitribe.world/store · kept 30 days". The branded PDF export (`report.ts`, doc 06 §7) uses these same tokens.

---

## Interactions & behavior
- **Nav:** the bottom pill is a prototype device for demoing screens — in production these are real routes. The store top-nav is real chrome on all buyer-facing screens (omit on the dark run state if you prefer focus).
- **Card hover:** lift + shadow + border, `--duration-slow` `--easing-out`.
- **Run:** SSE-driven; queue → phases → findings → grade. Respect `prefers-reduced-motion` (disable pulse/draw, keep state changes).
- **Score reveal:** ring `stroke-dashoffset` draw + optional count-up, **once**, `--easing-spring`.
- **Accessibility (gate via axe, doc 06 §5):** every input labeled; provider+key in `<fieldset>`/legend; on `success` move focus to artifact `<h2>`, on `error` to the error+retry; severity never color-only; FileViewer = real tablist; copy buttons announce "copied"; mobile artifact is first-class (cards stack, FileViewer → accordion, downloads full-width).

## State management
- Tool UI owns the doc 06 §4 state machine; transitions driven by `/key-check` and the `/run` SSE terminal events (already implemented server-side). Keep entered input + partial work on error.
- Storefront/sales/checkout are mostly server components reading `lib/store/products.ts`; `ProductCard` preview type derives from the product's output schema shape (`scored` vs `files` vs `list` — see `lib/store/artifact-view-model.ts`, which already detects these shapes).

## Assets
None external. All visuals (rings, bars, chips, diffs) are CSS/inline SVG. Icons: use `lucide-react` (shield/lock for trust, check for valid, file icons for the viewer) — the prototype uses one 🔒 emoji as shorthand; replace with a lucide `Lock`.

## Files
- `design_handoff_store_redesign/Digitribe Store.dc.html` — the interactive reference (this bundle).
- Target files to create/extend: `app/(store)/layout.tsx` *(new)*, `app/(store)/store/page.tsx`, `app/(store)/store/[product]/page.tsx` *(new)*, `app/(store)/store/checkout/*`, `app/(store)/store/use/[token]/page.tsx`, `components/store/{ProductCard,KeyInput,RunProgress,ArtifactShell,ScoreRing,DimensionCard,FileViewer,SeverityChip}.tsx`, `components/store/artifacts/<slug>.tsx`, `components/store/tool-runner.tsx` (rebuild around the state machine).

## Prioritized build order (highest impact first)
1. **`ProductCard` + storefront editorial sections** — kills the "flat grid / dull" problem; the front door.
2. **Artifact view (`ScoreRing` + `DimensionCard` + `FileViewer` in `ArtifactShell`)** — removes the JSON-dump anti-pattern; the proof you forward.
3. **Live run (`RunProgress` on the dark engine-room panel)** — turn the discarded SSE phase/finding events into the "show-the-work" experience.
4. **Product sales page** *(new route)* — the missing "see quality before paying" conversion surface.
5. **Checkout dressing + `KeyInput` trust UI** — make BYOK/pay-once feel safe.
6. **Error / quota / partial states** — finish the state machine; no bare spinners.
