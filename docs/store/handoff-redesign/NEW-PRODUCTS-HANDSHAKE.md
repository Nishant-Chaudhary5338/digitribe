# New products — frontend ↔ backend handshake

Three products are in progress. **Backend** (schemas/pipelines/registration) is a parallel session; **frontend** (this session) is done for all three. The only coupling is the **slug** and the **output-contract shape**. Keep them in sync.

## Frontend status (done this session)

- Storefront **previews** added in `lib/store/previews.ts` (grade-shaped) for all three slugs.
- No per-product UI needed: storefront, sales page (`/store/[product]`), run engine-room, and artifact view all render generically. Once the backend registers a product in `PRODUCT_REGISTRY`, it appears automatically.
- `audienceForSegment` already routes segments 1–6, so the three land in the right storefront sections.

## Backend to do (parallel session)

For each: create `server/store/schemas/<slug>.ts` + `server/store/tools/<slug>.ts` (+ optional `prompts/<slug>.ts`), then register in `lib/store/products.ts`. Follow the existing convention (`scan-my-mcp`, `conversion-teardown`): `ai.structured` with a SYSTEM prompt, `emit(runEvent(...))`, grade forced from score via `letterGrade`.

| Product                | slug (exact)             | Segment → audience                | Delivery                | Suggested input                                                                          |
| ---------------------- | ------------------------ | --------------------------------- | ----------------------- | ---------------------------------------------------------------------------------------- |
| Blast-Radius Analyser  | `blast-radius-analyser`  | 3 MCP & Agent Security → builder  | in-browser, byok-finite | `{ config: string }` (paste agent/MCP/infra config — like `scan-my-mcp`)                 |
| Codebase Health Report | `codebase-health-report` | 5 Codebase Intelligence → builder | in-browser, byok-finite | `{ manifest: string, structure?: string }` (paste `package.json`/deps + file tree/notes) |
| WCAG Audit Report      | `wcag-audit-report`      | 2 Compliance → business           | in-browser, byok-finite | `{ url: string }` (reuse `crawlSite` like `conversion-teardown`)                         |

> Segment 2 and 5 currently have no live products — these seed them. `audienceForSegment`: 2 → business, 5 → builder (already implemented).

## Output contract — shape it for the generic artifact view

`components/store/artifact/artifact-view.tsx` renders via `toViewModel` (`lib/store/artifact-view-model.ts`), which surfaces: **score** (`overallScore` | `score` | `postureScore`), **grade**, **summary → verdict headline**, **dimensions[]**, **files[]**, and list keys (`topActions`, `checklist`, `coveredInvariants`, `trustRecommendations`, `anglesCovered`).

**To get the full treatment** (verdict hero → "Fix these first" → dimension grid), emit `dimensions[]` (NOT a flat `findings[]` — that shape isn't rendered yet):

```ts
{
  score: number,            // 0–100 (or overallScore / postureScore)
  grade: 'A'|'B'|'C'|'D'|'F',
  summary: string,          // one-line verdict (becomes the hero headline)
  dimensions: [{
    key: string,
    label: string,
    score?: number,         // 0–100 → shown as N/100 on the dimension card
    status: 'good'|'partial'|'fix',   // also accepts strong/okay/weak, pass/warn/fail, A–F
    findings: string[],     // findings[0] drives the "Fix these first" card + dimension note
  }],
  topActions?: string[],    // renders as a list section
  files?: [{ path, contents }],  // renders in the FileViewer (diff-colored)
}
```

Suggested dimensions per product (backend owns final):

- **Blast-Radius Analyser:** `credential_reach`, `lateral_movement`, `data_exposure`, `destructive_scope`, `recovery`
- **Codebase Health Report:** `dependencies`, `type_safety`, `test_coverage`, `structure`, `security`, `maintainability`
- **WCAG Audit Report:** the four POUR principles — `perceivable`, `operable`, `understandable`, `robust` (+ `topActions` for the prioritized fixes)

Severity status strings are normalized by `toSeverity` in `lib/store/severity.ts` — `good/strong/pass/A/B` → good, `partial/okay/warn/C` → partial, `missing/weak/fix/fail/critical/high/D/F` → fix.

## Note

The storefront preview rows in `previews.ts` are representative samples; swap for sanitized real-run shapes once pipelines exist (the "see quality before paying" lever, doc 03 §1).
