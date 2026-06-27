# Store Redesign — UX Skills Pass (findings + improvements)

> Four design-quality skills run against the design handoff (`design_handoff_store_redesign/Digitribe Store.dc.html` + rendered screens in `store-render-shots/`). The prototype is a **design reference** to be rebuilt in Next 16 / React 19 / Tailwind v4, so findings target the _design spec_ and the components we'll build — not throwaway prototype code. Each finding is tagged **[BLOCKER] / [HIGH] / [MED] / [LOW]** and, where it's a real defect that would carry into production if mapped literally, marked **carries-into-build**.

---

## 1 · ui-ux-pro — flow, UI system, WCAG 2.1 AA

**Score**

```
UX Flow          ■■■□□  3/5  — error/quota dead-ends unbuilt; "Run again" missing; "See example" routing ambiguous
UI System        ■■■□□  3/5  — 3 button radii, accent overuse, off-grid type scale, input-height contradiction
Accessibility    ■■□□□  2/5  — contrast fails (sage/taupe/accent small text + dark low-opacity); non-semantic clickables; rings/log lack roles
States           ■■□□□  2/5  — error, quota, partial, key-validating, empty, skeleton all undesigned
──────────────────────────────
TOTAL            10/20  — strong bones, finish the system + a11y before build
```

### Accessibility (fix first — carries-into-build)

- **[BLOCKER] Small-text contrast failures against cream `#fbf6ea`/`#f2ead8`:**
  - `--color-secondary` sage `#7a8b6e` ≈ **3.0:1**, taupe `#9a8f7a` ≈ **2.3:1** — both used for 10–13px labels, eyebrows, run-meta, "Sanitized real output", effort estimates. **Fail** AA (needs 4.5:1).
  - `--color-accent` terracotta `#c5704f` ≈ **3.3:1** — used as 11.5px "See example →" link text on every card and mono eyebrows. **Fail** for <18px.
  - **Fix:** introduce darker label/link tokens (e.g. `--color-text-muted` darker `#3d4a33` for sage labels ≈ 6:1; an accessible accent-text variant `#a85636`/`#9a4f38` ≈ 4.6:1 for accent-on-cream text). Keep bright terracotta only for white-on-accent fills (which pass) and ≥18px.
- **[BLOCKER] Dark engine-room low-opacity text:** `rgba(242,234,216,.4–.5)` timestamps/labels on `#241a10` ≈ 3:1 or below. Bump log timestamps to ≥`.62` and section labels to ≥`.7`.
- **[HIGH] Non-semantic interactives:** nav items, product cards, "See example", "Cancel run", FAQ rows are `<span/div onClick>` — not keyboard-focusable, no roles. Rebuild as real `<a>`/`<button>`; product card = one `<a>` wrapping the card with a nested non-tabbable "See example" affordance (avoid nested interactives).
- **[HIGH] ScoreRing missing accessible name:** SVG rings have no `role="img"` + `aria-label`. Add `aria-label="Score 72 of 100, grade B minus"`; mark decorative track circles `aria-hidden`.
- **[HIGH] Run progress not announced:** the log/percent region needs `role="status"` `aria-live="polite"`, announcing **phase changes** (not every % tick); on done move focus to artifact `<h2>`, on error to the error+retry.
- **[MED] Replace emoji icons** (🔒 💡 ✓ ▾ ▶) with labeled `lucide-react` icons (`Lock`, `Lightbulb`, `Check`, `ChevronDown`, `Play`) — emoji render inconsistently and announce oddly ("locked padlock with key").
- **[LOW] Add a skip-to-content link** in the store layout.
- ✅ Good: severity is **never color-only** (dot + word everywhere); form fields are labeled (`<label>`, `<fieldset>`/`<legend>`); `prefers-reduced-motion` globally honored.

### UX flow

- **[HIGH] Undesigned dead-ends:** `error`, `quota-exhausted`, `partial`, and `validatingKey` states exist in the state machine (doc 06 §4) but not in the prototype. Each is a dead-end if shipped without a designed state + recovery action. **Design all four.**
- **[MED] Artifact has no "Run again":** doc says success → Run again (if quota>0) → collecting. Add it beside the download actions; show runs-remaining.
- **[MED] "See example →" is ambiguous:** on the storefront the whole card and the "See example" link both go to the product page; on the product page "See a real example" jumps to the _generic_ artifact. Wire example links to a **per-product** sample, and make the card's primary target the sales page while "See example" deep-links to the proof section.
- **[LOW] Cancel run** resets with no confirmation — fine for a cheap run, but preserve entered input on cancel (state machine already implies this).

### UI system

- **[HIGH] Button system fractured:** three treatments — pill + hard-offset shadow `0 5px 0 #1c0a00` (primary), ghost outline pill, and square `radius:9px` actions (artifact Email/Download/PDF). Unify into one `Button` (cva variants: `primary | ghost | subtle`) with **one** radius policy (CTAs `--radius-full`; in-artifact utility buttons `--radius-md`, applied consistently).
- **[MED] Accent overused → CTA signal diluted:** terracotta appears as eyebrows, every "See example", the `$0` stat, active nav, _and_ CTAs — many times per view. Reserve **solid** terracotta for the single primary action per view; demote repeated accent text to the accessible accent-text token and use it sparingly.
- **[MED] Off-grid type scale:** ad-hoc sizes `10.5 / 11.5 / 12.5 / 13.5 / 14.5 / 17px` etc. Define an explicit Tailwind `@theme` type scale and snap to it (the rebuild must not port these literals).
- **[MED] Input-height contradiction:** doc 06 §1 mandates store density `h-9`(36)/`h-8`(32); prototype renders 46px fields. Pick one — recommend the doc's denser scale for the tool UI, and record the decision so build doesn't inherit 46px.
- **[LOW] Card radii drift:** 10/12/14/16px across cards. Map to `--radius-md/lg/xl` by role and stop there.

### States (designed, not default)

- Missing & required before "live": `empty` (no products / search), storefront **skeletons** on load, `validatingKey` inline ✓/✗, `partial` non-blocking banner, `error` (human message + retry, input kept), `quota` (buy-again CTA). No async boundary may show a bare spinner or blank >300ms (doc 03 §3).

---

## 2 · impeccable — 20-point design quality gate

**Score**

```
Spacing & Layout   ■■■□□  3/5  — off-4pt values; responsive breakpoints undefined everywhere
Typography         ■■□□   2/4  — type scale sprawls to ~10 sizes/screen; small-text contrast fails
Color & Weight     ■■□□   2/4  — accent overused; warning hue === brand accent (collision); dark low-opacity text
States             ■□□□   1/4  — only hover designed; no loading/empty/error/focus
Motion & Polish    ■■□    2/3  — easing family ~consistent; emoji icons not one family; font-load CLS risk
──────────────────────────────
TOTAL              10/20  — Needs design pass (system completeness), though static composition is near-ship
```

> The _visual composition_ is genuinely strong — confident type, disciplined warm palette, real surface depth (`page → card → nested → inverse`), answer-first artifact. What drags the score is **system completeness**: states, responsive rules, focus, and icon family. These are exactly the things a static prototype hides and a production build must own.

### New issues (beyond ui-ux-pro)

- **[HIGH · carries-into-build] Semantic color collision:** `--color-warning` is `#c5704f` — **the same hue as `--color-accent`** (brand terracotta / primary CTA). A "PARTIAL" warning chip is indistinguishable in color from the buy button. The dot+word pairing saves a11y, but it muddies meaning. **Fix:** give warning its own ochre (`~#b8763a`, ≈4.5:1 on cream) distinct from the accent; keep success sage / error deep-red. Reserve terracotta for _brand/action only_.
- **[HIGH · carries-into-build] No responsive rules:** every grid is fixed (`repeat(3,1fr)`, `1.1fr/.9fr`, `1fr/360px`) with no collapse; at ≤768px / 320px these overflow. Define breakpoints now: storefront 3→2→1, product hero stacks, checkout order-card moves below, artifact dimensions 3→1, FileViewer → accordion, downloads full-width (doc 06 §5 demands mobile-first artifact).
- **[MED] Type scale sprawl:** artifact view alone uses ≈10 sizes (42/30/26/24/22/16/15/13.5/12.5/11.5/10.5). Collapse to a 5-step scale (`display / h2 / body / label / mono-meta`) on a 1.25× ratio in `@theme`.
- **[MED] Font-load CLS:** Manrope/Inter/IBM Plex Mono pulled from Google Fonts `<link>` → FOUT + layout shift. Load via `next/font` with `display:swap` + size-adjust fallbacks in the store layout (handoff already says to).
- **[LOW] Mixed transition durations:** `.15s` button vs `.2s` nav vs `.35s` card vs `.6s` progress — fine, but standardize to the token durations (`--duration-fast/base/slow`) so it reads as one system.
- ✅ Strong: surface-depth ladder, weight hierarchy, alignment/rhythm, no obvious CLS in the run animation, generous breathing room.

### Verdict

**Review before shipping → Needs design pass on states & responsive.** Composition is demo-ready; the 6 undesigned states + responsive + focus + icon family are the gap between "great screenshot" and "impeccable product."

---

## 3 · taste — the opinionated lens

**First impression (5s):** eye lands on the value (storefront H1 / artifact ScoreRing + verdict), never on chrome. That's the right thing — a good sign.

**The 5 questions**

1. **Does it know what it is?** Mostly. Confident editorial storefront. Blur: product cards are fully-clickable tiles that _also_ host a "See example →" link (button-or-card identity), and at the token level **warning shares the brand-accent hue** — a quiet identity crisis.
2. **What would Rams cut?** The `$0 / month` vanity stat and `4 domains` jargon; the paper-grain dot-wash on _dense_ screens (artifact) where it fights small text — keep it only on the airy hero/storefront; the journey-map screen (handoff-only, won't ship).
3. **Motion — serves or performs?** Serves. The run-screen pulse/log/progress make a 60s wait legible ("show the work"), and the score-ring spring is an earned completion beat. No motion-as-wallpaper. ✅
4. **Is hierarchy honest?** Almost — but the **accent is democratized**: terracotta marks eyebrows, every "See example" (×15), the `$0` stat, active nav, warnings _and_ the buy button. When a real CTA appears it can't out-rank the decoration.
5. **Ages well?** Editorial + mono-accent is timeless-leaning. One fashion bet: the `0 5px 0 #1c0a00` hard-offset "neo-brutalist" button shadow (a Studio/punk gesture borrowed onto the calm store).

**Verdict: Has taste** — restrained, editorial, substance-first. Harshest useful note: _it spends its one accent color like it's free, so nothing is loud when it needs to be — and it borrows a punk button-shadow the calm store didn't earn._

### 3 taste upgrades (ranked)

1. **[Highest] Spend the accent like it's expensive.** Reserve saturated terracotta for the **one primary action per view** (Buy / Run / View teardown) + the live-run agent. Demote eyebrows → darkened sage, "See example" → ink (accent on hover only), drop accent from the `$0` stat. _Why:_ this is the line between "warm template" and "studio that knows where your eye should go."
2. **[Medium] One shadow language.** The hard-offset pill (`0 5px 0 #1c0a00`) is punk-print — wonderful on the _marketing Studio_, borrowed on the editorial store, and it clashes with the artifact's square `radius:9px` actions. Commit to **soft elevation** (`--shadow-md` lift) across the store; keep hard-offset for marketing only.
3. **[Polish] Cut vanity & jargon copy.** Replace `15 tools / 4 domains / $0 per month` with one honest line — _"Pay once · runs on your key · ~$0.40 a run."_ Concrete beats clever, and it matches the studio voice the docs insist on.

**Reference:** _Your store wants to be **Stripe Docs meets a McMaster-Carr catalog** — editorial confidence + ruthless catalog density — with the artifact view aspiring to **Linear's changelog / a well-set research report.** The gap is accent discipline and one shadow language._

---

## 4 · emil-design — micro-interactions & motion

The prototype animates with CSS keyframes (`dsFade/FadeUp/Ring/Pulse/Blink`) + tween transitions. Good instincts (the run screen earns its motion), but the rebuild on Framer Motion should trade tweens for **spring physics** and add the missing **exits + focus**.

**Delight checklist**

| #   | Criterion       | Verdict        | Note                                                                              |
| --- | --------------- | -------------- | --------------------------------------------------------------------------------- |
| 1   | Hover lift      | ⚠️ tween       | Card `translateY(-5px)` via `.35s` cubic-bezier — make it spring + subtle         |
| 2   | Press scale     | ⚠️ alt         | Hard-offset shadow "depress" (characterful); add `scale:.97` spring tap           |
| 3   | Focus ring      | ❌ **missing** | No `:focus-visible` anywhere — Emil's non-negotiable + WCAG                       |
| 4   | Enter animation | ⚠️ tween       | `dsFadeUp` on log/findings is the right idea, wrong physics                       |
| 5   | Exit animation  | ❌ **missing** | Screen swaps are instant; no `AnimatePresence`; "if it appears it must disappear" |
| 6   | Spring config   | ❌             | Only the ring approximates spring (overshoot bezier); rest is ease                |
| 7   | Duration feel   | ✅             | micro `.15–.2s`, layout `.35s`, progress `.6s` — sensible                         |
| 8   | Loading state   | ❌             | No skeletons                                                                      |
| 9   | Error state     | ❌             | No shake / inline error motion                                                    |
| 10  | Empty state     | ❌             | None                                                                              |

**Emil-rule violations to fix in the rebuild**

- **Progress bar animates `width`** (`width:{{pct}}; transition:width .6s`) → animate **`scaleX`** with `transformOrigin:left` (GPU-composited, no reflow).
- **`transition: all .2s`** on the nav pills → animate explicit props only.
- Missing **focus-visible** and **exit** animations (above).

**Spring/interaction specs (Framer Motion)**

```tsx
// tokens (lib/store/motion.ts)
export const springSnappy = { type: "spring", stiffness: 400, damping: 30 }; // buttons, tabs
export const springSoft   = { type: "spring", stiffness: 300, damping: 30 }; // card hover
export const springSettle = { type: "spring", stiffness: 60,  damping: 15 }; // score-ring draw

// ProductCard — whole card is the link; subtle spring lift + tap
<motion.a whileHover={{ y: -4 }} whileTap={{ scale: 0.99 }} transition={springSoft}
  className="… focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2" />

// Primary button (store = soft elevation, per taste #2)
<motion.button whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }} transition={springSnappy} />

// Run findings — spring in + FLIP reflow as the list grows
<AnimatePresence initial={false}>
  {findings.map(f => (
    <motion.li key={f.id} layout
      initial={{ opacity: 0, y: 8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={springSnappy} />
  ))}
</AnimatePresence>

// State machine transitions — choreograph collecting → running → success
<AnimatePresence mode="wait">
  <motion.section key={state} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.18 }} />
</AnimatePresence>

// Key-invalid error → shake
animate={invalid ? { x: [0, -6, 6, -6, 6, 0] } : { x: 0 }}
```

**Signature motion opportunities (high delight, on-brand)**

1. **Shared-element ScoreRing.** Give the ring a `layoutId="score-ring"` so it _grows_ from the product-card preview → run-done state → artifact hero. The proof literally persists across the journey — a moment nobody else owns. (Reduced-motion: cross-fade instead.)
2. **"Machine powers on."** When `Run` starts, the dark engine-room panel enters with `scale .98→1` + opacity spring — the agent visibly boots, reinforcing "powerful agent working for me" (doc 03 §3).
3. **Score-ring settle + count-up.** Animate `pathLength`/dashoffset on `springSettle` once, with a synced number count-up (0→72). The completion beat.

**Reduced-motion:** the prototype's blanket `*{animation:none}` is too blunt — in Framer, gate the _non-essential_ motion (pulse, lift, ring draw) on `useReducedMotion()` while keeping state changes and the final ring value. Pulse → static filled dot.

✅ Keep: the concentric `dsPulse` agent indicator, blinking log cursor, the live-log narration — these are the soul of the run screen.

---

## 5 · Synthesis — where all four lenses converge

Six themes recur across the skills. These are the "significant improvements" to fold into the build:

1. **Accent discipline + fix the warning/accent collision.** _Confirmed real_ in `app/globals.css`: `--color-warning: #c5704f` **is** `--color-accent`. Split them (warning → ochre `~#b8763a`), and reserve saturated terracotta for the one primary action per view + the live agent. (taste #1, impeccable, ui-ux-pro)
2. **Finish the state machine.** Design + build all of `empty / skeleton / validatingKey / partial / error / quota` — not just collecting/running/success. No bare spinner or blank >300ms. (all four)
3. **Accessibility is a build gate, not a polish.** Accessible color tokens (kill sage/taupe/accent small-text fails), real semantic elements (no `div onClick`), `:focus-visible` everywhere, `role="img"`+label on rings, `role="status"`/`aria-live` on the run region, focus management on success/error, lucide icons not emoji. (ui-ux-pro, impeccable, emil)
4. **Responsive from day one.** Define collapse rules for every grid; FileViewer → accordion; mobile-first artifact. (impeccable)
5. **One system: buttons, shadows, type scale, radii.** Single `Button` (cva), one shadow language (soft elevation for the store), a 5-step `@theme` type scale, token radii by role. (ui-ux-pro, impeccable, taste)
6. **Spring motion + exits + a signature.** Framer springs (not tweens), `AnimatePresence` exits, `scaleX` progress (not `width`), and the **shared-element ScoreRing** that grows card → run → artifact. (emil)

---

## 6 · Implementation plan (mapped to the real codebase)

**Reality check (what's already built on `feat/store-foundation`):** the entire spine exists — `app/api/store/{run,key-check,checkout,webhook,artifact,license}`, `lib/store/{runner,events,products,byok,polar,ai,grade,artifact-view-model,…}`, and `components/store/{tool-runner,buy-button}`. `tool-runner.tsx` already does key-check + parses the SSE stream (`phase/pct/message/findingCount`) — it just renders the artifact as `JSON.stringify` in a `<pre>`. **So this is a presentation rebuild, not a re-plumb.**

**Two contract notes for the build:**

- **Phase mapping:** real `RunPhase = auth|validate|key|crawl|analyze|generate|render|persist|done|error` (`lib/store/types.ts`). The prototype's labels (Queued/Crawling/Reading/Scoring/Writing) must map onto these — build a `PHASE_COPY: Record<RunPhase, {label, sub}>` rather than inventing phases.
- **No queue field on the wire.** The prototype's "In queue · #2" has no backing `RunEvent` field. Either add a `queue` phase/event to `runner.ts`+`events.ts` or drop the queue UI. Recommend: drop for v1, revisit when a real job queue exists.
- **Segments:** real registry spans 6 segments (incl. `2 Compliance`, `5 Codebase Intelligence` which is `download-license`). The prototype's 2-group editorial split (businesses/builders) needs a `segment → audience` map covering all six (download-license products get a "Download" CTA, not "Run").

### Phase 0 — Tokens & primitives (foundation; unblocks everything)

- `app/globals.css`: **split `--color-warning` off `--color-accent`**; add accessible `--color-accent-text` (≈4.6:1 on cream) and a darker label token; add a 5-step type scale + standardized radii/shadow/duration tokens if missing.
- `app/(store)/layout.tsx` _(new)_: wrap the group, apply the **store density override** (doc 06 §1), load Manrope/Inter/IBM Plex Mono via `next/font`, add skip-link.
- `lib/store/motion.ts` _(new)_: export the spring tokens + `useReducedMotion` helpers.
- Primitives in `components/store/`: `Button` (cva: primary/ghost/subtle), `SeverityChip` (dot+icon+word, ochre warning), `ScoreRing` (spring draw, `role="img"`, `layoutId`), `Eyebrow`, `Card`.
- **Accept:** `pnpm build` green; axe clean on a token storybook; warning ≠ accent visually.

### Phase 1 — Storefront (`app/(store)/store/page.tsx` + `ProductCard`) — highest impact

- Replace the flat grid with the editorial 2-segment layout + `ProductCard` (artifact-preview well: grade/files/list derived via `lib/store/artifact-view-model.ts`).
- Apply: accent discipline, soft-elevation hover (spring), semantic `<a>` cards + focus rings, responsive 3→2→1, skeleton + empty states, honest stat line (taste #3).
- **Accept:** keyboard-traversable; AA contrast; mobile 320px clean; no layout shift on font load.

### Phase 2 — Artifact view (`ArtifactShell` + `ScoreRing`+`DimensionCard`+`FileViewer`) — kills the JSON dump

- New `components/store/artifacts/conversion-teardown.tsx` inside generic `ArtifactShell`; replace the `<pre>` in `tool-runner.tsx`.
- Answer-first verdict + spring ring draw + count-up; ranked fixes; dimension grid; FileViewer (real `tablist`, per-file copy w/ "copied" announce, accordion on mobile); "Run again" + cross-sell; focus moves to `<h2>` on success.
- **Accept:** forwardable; AA; mobile-first; `Download PDF` wired to `report.ts` later.

### Phase 3 — Live run (`RunProgress` on the dark engine-room panel)

- Drive log/progress/findings from the **real** SSE events tool-runner already receives; `PHASE_COPY` map; `scaleX` progress; findings spring-in via `AnimatePresence`+`layout`; `role="status"`/`aria-live`; reduced-motion gating; bump dark-panel text opacities for contrast.
- **Accept:** announces phase changes only; reduced-motion path keeps state changes; no `width` animation.

### Phase 4 — Product sales page (`app/(store)/store/[product]/page.tsx`, new)

- The missing conversion surface: outcome hero + artifact visual + Buy + "See a real example" (per-product sample) + How/FAQ(JSON-LD)/cross-sell. Buy wires to existing `buy-button.tsx`.
- **Accept:** JSON-LD validates; example is per-product, not generic.

### Phase 5 — Checkout dressing + `KeyInput` trust UI

- Dress `checkout/*` (assurance rows + sticky order card); build `KeyInput` (provider select + masked secret + inline validate via existing `/key-check` + "never stored" + shake on invalid).
- **Accept:** real `<fieldset>`/legend; inline ✓/✗; error shake respects reduced-motion.

### Phase 6 — Finish the state machine

- Designed `error` (human msg + retry, input kept), `quota` (buy-again), `partial` (non-blocking banner), `empty`. Wire to `/key-check` + `/run` terminal events.
- **Accept:** every state designed; axe + `ui-ux-pro` + `impeccable` re-run as blocking gates (doc 03 §6).

> Build order matches the handoff's priority (front door → proof → run → sales → checkout → states) with the UX-pass fixes injected as per-phase acceptance criteria. Each phase ends green on `pnpm build`.
