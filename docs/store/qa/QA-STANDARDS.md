# Store QA — Acceptance Standards

> The bar every ready product must clear before it's "shippable." Derived from `docs/store/03-experience-and-design.md` (the quality bar), the UX-pass findings, and senior product-QA practice. Each standard is **objectively checkable** and maps to a test in [TEST-PLAN.md](./TEST-PLAN.md). A product **fails** the gate if any **P0** standard fails.

Severity of a violation: **P0** (block), **P1** (fix before launch), **P2** (polish).

---

## A. Output quality (the product IS the output) — doc 03 §2

| #   | Standard                    | Check                                                                                                                                        | Sev |
| --- | --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | --- |
| A1  | **Schema-valid**            | Output parses against the product's Zod `outputSchema` with zero errors                                                                      | P0  |
| A2  | **Input-specific**          | Output references the buyer's _actual_ input (their URL/entities/config); a reviewer can't swap another buyer's output and have it still fit | P0  |
| A3  | **Answer-first**            | Leads with a headline verdict/score/summary before detail                                                                                    | P1  |
| A4  | **Prioritized**             | List/issue products rank by impact ("the 3 that matter, then the rest") — not an undifferentiated dump                                       | P1  |
| A5  | **No AI-tells**             | No filler ("in today's fast-paced…", "it's important to note", "let's dive in"), no restated-prompt preamble, no "As an AI…"                 | P0  |
| A6  | **No hallucination**        | No invented URLs/stats/citations not present in the input; honest about low-content inputs                                                   | P0  |
| A7  | **Grade↔score consistency** | `grade` matches `score` per `letterGrade` thresholds; severity words match the numbers                                                       | P1  |
| A8  | **Actionable**              | Findings include a concrete fix/rewrite, not just a complaint                                                                                | P1  |
| A9  | **Customized to context**   | Where optional context is given (DTC/SaaS, goal), the output visibly adapts                                                                  | P2  |

## B. Visual & UI craft — Quiet Modern (MODERN-DIRECTION.md)

| #   | Standard                                | Check                                                                                                                       | Sev       |
| --- | --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------- |
| B1  | **Renders with no console/page errors** | Storefront, sales, run, artifact, success                                                                                   | P0        |
| B2  | **Theme integrity**                     | Dark zinc surfaces, one vermilion accent reserved for the single primary action/agent; severity colors distinct from accent | P1        |
| B3  | **Artifact is designed, not a dump**    | Verdict hero + ScoreRing + ranked fixes + dimension grid + FileViewer — never raw JSON                                      | P0        |
| B4  | **Responsive**                          | No overflow/break at 320 / 768 / 1280; cards 1→2→3; FileViewer scrolls                                                      | P1        |
| B5  | **No layout shift**                     | Score ring / findings animate without CLS; fonts don't reflow                                                               | P2        |
| B6  | **Severity never color-only**           | Every severity = dot/icon + word                                                                                            | P0 (a11y) |

## C. Accessibility (WCAG 2.1 AA) — doc 06 §5

| #   | Standard              | Check                                                                            | Sev |
| --- | --------------------- | -------------------------------------------------------------------------------- | --- |
| C1  | **Keyboard operable** | All actions reachable + operable by keyboard; visible focus ring                 | P0  |
| C2  | **Labels**            | Every input labeled; provider+key in `<fieldset>`/legend                         | P0  |
| C3  | **Live regions**      | Run progress `role="status"`/`aria-live`; announces phase changes not every tick | P1  |
| C4  | **Focus management**  | On success focus → artifact `<h2>`; on error → error + retry                     | P1  |
| C5  | **Contrast ≥ AA**     | All text ≥ 4.5:1 (≥3:1 for ≥18px); axe clean of serious/critical                 | P0  |
| C6  | **ScoreRing labeled** | `role="img"` + spoken score/grade                                                | P1  |

## D. Run experience & states — doc 03 §3/§4

| #   | Standard                           | Check                                                                | Sev |
| --- | ---------------------------------- | -------------------------------------------------------------------- | --- |
| D1  | **No bare spinner / blank >300ms** | Every async boundary has a designed state                            | P0  |
| D2  | **Live narration**                 | Run shows real phases + progress + "found so far" from SSE events    | P1  |
| D3  | **All states designed**            | empty/collecting · validatingKey · running · success · error · quota | P0  |
| D4  | **Error preserves input**          | On error, entered input + key selection are kept; one-click retry    | P0  |
| D5  | **Quota path**                     | Exhausted quota → buy-again CTA, not a crash                         | P1  |
| D6  | **Reduced motion**                 | `prefers-reduced-motion` keeps state changes, drops pulse/draw       | P2  |

## E. Performance / response time (SLA)

| #   | Standard                            | Target                                                                 | Sev |
| --- | ----------------------------------- | ---------------------------------------------------------------------- | --- |
| E1  | **Page TTFB/load (dev-normalized)** | Storefront & sales interactive < 2.5s on warm dev                      | P2  |
| E2  | **Key check**                       | `/key-check` returns < 4s                                              | P1  |
| E3  | **Run wall-clock**                  | Completes within ~1.5× the product's `estRunSeconds` (e.g. 60s → <90s) | P1  |
| E4  | **First phase < 5s**                | First SSE phase/log line within 5s of "Run" (no dead start)            | P1  |
| E5  | **Cost sanity**                     | Actual provider cost within ~2× the "≈$0.40" promise; flag outliers    | P1  |

## F. Trust & safety (visible) — doc 03 §5

| #   | Standard             | Check                                                                 | Sev |
| --- | -------------------- | --------------------------------------------------------------------- | --- |
| F1  | **Key never stored** | Stated at the field; key never logged; redacted in errors (`byok.ts`) | P0  |
| F2  | **Human errors**     | Error copy is human, no stack traces/jargon/key leakage               | P0  |
| F3  | **SSRF/abuse guard** | URL inputs reject private/local targets (INPUT_BLOCKED)               | P0  |
| F4  | **Retention honest** | "kept 30 days" reflected by token TTL                                 | P2  |

---

## Per-product gate (a product passes only if)

All **P0** in A–F pass for **every scenario** in the test plan, **no** P1 regressions vs the standard, and the artifact has been **visually reviewed** at desktop + mobile. P2s are logged, not blocking.

## Scoring each run

Each scenario run is scored **PASS / WARN / FAIL** per dimension (Output, Visual, A11y, States, Perf, Trust). A product's grade = worst dimension across its scenarios. Report format in [TEST-PLAN.md §6](./TEST-PLAN.md).
