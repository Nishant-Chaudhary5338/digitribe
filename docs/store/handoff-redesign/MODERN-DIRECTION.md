# Store Design Direction — "Quiet Modern" (supersedes the editorial handoff)

> The handoff shipped a **warm editorial** system (cream/terracotta/sage, Manrope, paper-grain). Per direction change (2026-06-20), the store moves to **modern, designer-grade, explicitly _not_ AI-templatey**. The UX-pass findings in [UX-PASS-FINDINGS.md](./UX-PASS-FINDINGS.md) are aesthetic-agnostic and **still apply in full** — this doc only swaps the visual language they're applied to. Proof render: [`store-render-shots/modern-proof.png`](../../../store-render-shots/modern-proof.png) (source `modern-proof.html`).

## Principle

Restraint over ornament (Rams). Monochrome base, **one** accent spent only on the single primary action per view + the live agent. Real type hierarchy and density do the work — not color, not effects.

## Anti-"AI-look" guardrails (hard rules)

- ❌ No gradient heroes, glow, glassmorphism, blurred orbs, neon.
- ❌ No emoji (lucide icons only). ❌ No center-everything marketing layout.
- ❌ Not the cliché electric-violet-on-dark "AI startup" default.
- ✅ Monochrome + one disciplined accent, asymmetric editorial-density layout, crisp grotesk type, one shadow language.

## Tokens

**Surfaces — dark-default** (app / run / artifact); light variant for storefront/sales.
| Token | Dark | Light |
|---|---|---|
| `bg-page` | `#09090B` | `#FFFFFF` |
| `surface` | `#131316` | `#FAFAFA` |
| `surface-2` | `#1B1B1F` | `#F4F4F5` |
| `elevated` | `#202024` | `#FFFFFF` |
| `border` / `-strong` | `#27272A` / `#3A3A40` | `#E4E4E7` / `#D4D4D8` |
| `text` / `muted` / `faint` | `#FAFAFA` / `#A1A1AA` / `#71717A` | `#09090B` / `#52525B` / `#71717A` |

**Accent (brand, seed — swap via one token):** `--accent #FF4A1C` (refined vermilion, modernized from the brand terracotta — threads to brand, reads modern not editorial). `--accent-text #FF7A52` (lighter, for accent-colored text on dark to clear AA). `--accent-press #E03A0F`.

**Semantic — fully distinct from accent (fixes the collision the skills flagged):** `success #34D399` · `warning #F59E0B` (amber) · `error #F87171`. Severity always dot/icon **+ word**.

**Type:** Geist Sans (or Inter) + Geist/JetBrains Mono. 5-step scale: `display 36–48 / h2 20–24 / body 15–16 / label 13 / mono-meta 12`, line-heights set. Tight tracking on display.

**Shape & elevation:** radii `sm 6 / md 8 / lg 12 / full`. Buttons `md(8)` (square-ish, modern — not pill). Cards `lg(12)`. **One** shadow language: `0 1px 2px rgba(0,0,0,.4), 0 8px 24px -12px rgba(0,0,0,.6)` (dark); on dark, hover = border lightens + `translateY(-3px)`, **no glow**.

**Motion:** Framer springs per the emil-design specs in §4 of the findings doc; the agent indicator becomes a clean ring (no glow pulse); `useReducedMotion` gates non-essential motion.

**Texture:** none. Flat, crisp.

## Impact on the plan

The Phase 0 (tokens & primitives) step in [UX-PASS-FINDINGS.md §6](./UX-PASS-FINDINGS.md) now seeds **these** tokens instead of the editorial ones. `app/globals.css` gets a `(store)`-scoped modern token set (likely `[data-theme="store"]` or a dedicated layer) — note the marketing site keeps its own warm/studio/garden themes; the store becomes a distinct modern sibling. Everything else in the plan (Phases 1–6, all acceptance criteria) is unchanged.
