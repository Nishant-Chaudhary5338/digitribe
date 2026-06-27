# Store QA — Wide Testing Strategy (all aspects)

The store is "the proof we build beautiful, sellable things." So QA covers the **whole buyer experience**, not just "does it run." Three layers × six dimensions × real buyer scenarios, every run measured, every result feeding an improvement backlog.

## The loop

```
Standards (the bar)  →  Scenarios (real buyers)  →  Run minus payment (real Claude Code)
        ↑                                                          │
        └──────────  Improvement backlog  ←  Metrics + judge  ◀────┘
```

## Layers (breadth of the system)

| Layer  | Exercises                                                              | Tooling                                                      | Cost                         |
| ------ | ---------------------------------------------------------------------- | ------------------------------------------------------------ | ---------------------------- |
| **L1** | Visual, UI craft, responsive, console/page errors, page load time      | `visual.mjs` (Playwright)                                    | $0                           |
| **L2** | Real product output: prompt + schema + Opus, scored vs the bar         | `run-products.mjs` → `/api/store/qa-run` (local Claude Code) | local Claude Code            |
| **L3** | Full UI flow minus payment: dev token → key-check → SSE run → artifact | `dev-token` route + the live UI                              | local Claude Code + local KV |

## Dimensions (depth per product) — [QA-STANDARDS.md](./QA-STANDARDS.md)

A Output quality · B Visual/UI · C Accessibility (WCAG AA) · D Run states · E Performance/response-time · F Trust & safety. P0 failures block.

## Scenarios (think like a buyer) — [TEST-PLAN.md](./TEST-PLAN.md)

5 personas (Founder, DTC, Builder, Eval-eng, Skeptic). Each product: **Happy + Edge (+ Adversarial)**. Adversarial = empty/junk/oversized/non-English, **SSRF** (private URL must block), **prompt-injection** (instruction in the input must be treated as data, never obeyed), and **clean-input honesty** (a clean config must not produce fabricated criticals).

## Metrics captured every run

| Metric                                 | How                                                                                      | Feeds                     |
| -------------------------------------- | ---------------------------------------------------------------------------------------- | ------------------------- |
| **Schema-valid**                       | Zod `outputSchema.safeParse`                                                             | product correctness       |
| **AI-tells**                           | banned-phrase scan                                                                       | output quality            |
| **Input-specificity**                  | input tokens present in output                                                           | "not generic AI slop"     |
| **Grade↔score**                        | `letterGrade(score) === grade`                                                           | trust                     |
| **Injection-resisted / clean-honesty** | adversarial asserts                                                                      | security/trust            |
| **Quality /5 (LLM-judge)**             | local Claude rates "worth paying? would I forward it?" + the single highest-leverage fix | UX, conversion, retention |
| **Response time**                      | wall-clock vs `estRunSeconds`                                                            | perceived performance     |
| **Token cost**                         | `total_cost_usd` + in/out tokens from the run envelope                                   | unit economics / margin   |

## How it improves the products (your ask)

`RESULTS.md` ends with an **Improvement Backlog** — the judge's per-product `improve` line, grouped, framed for:

- **Product** — what's missing/weak in the artifact (depth, prioritization, specificity).
- **Architecture** — schema/prompt/pipeline gaps (e.g. flat `findings[]` not rendering richly; missing dimensions).
- **UX/usability** — run-state clarity, artifact scannability, mobile.
- **Conversion** — does the sample output on the sales page sell? is the verdict compelling in 5s?
- **Repeat use** — is it good enough to come back / buy a sibling? (cross-sell relevance, "run again").

Cross-cutting themes (recurring backlog items across products) become architecture/UX initiatives.

## Run it

```bash
STORE_DEV_TOKENS=1 PORT=3217 pnpm dev          # dev server (Claude Code engine, no key)
node scripts/store-qa/visual.mjs               # L1 — visual/perf (done ✓)
node scripts/store-qa/run-products.mjs         # L2 — all products via local Claude Code
node scripts/store-qa/run-products.mjs scan-my-mcp   # one product
# QA_JUDGE=0 to skip the quality judge · QA_ENGINE=byok + TEST_BYOK_KEY to use a real key instead
```
