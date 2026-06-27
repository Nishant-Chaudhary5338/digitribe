# Store UI — built vs. deferred (product plan)

> This session redesigned the store UI ("Quiet Modern", see [MODERN-DIRECTION.md](./MODERN-DIRECTION.md)) and wired it to **the 15 ready products** in `lib/store/products.ts`. Products whose **backend/infra is still undecided** are listed here for a later session — the UI is generic, so adding each is a small, well-defined step once its pipeline exists.

## ✅ Built this session (15 products, all in `PRODUCT_REGISTRY`)

The storefront, sales page, run UI, and artifact view render every ready product generically (no per-product UI). The internal `hello-store` demo is excluded from the storefront.

| Audience              | Segment                | Products                                                                                                                                        |
| --------------------- | ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Businesses & founders | 1 Agentic Web          | Agent-Ready Kit                                                                                                                                 |
| Businesses & founders | 6 Conversion & Growth  | Conversion Teardown · SaaS Pricing-Page Teardown · Shopify PDP Optimizer · Ad Hook Generator · Positioning Generator · DTC Email-Flow Generator |
| Builders              | 3 MCP & Agent Security | Scan My MCP Server · MCP Hardening Kit · Agent Prompt-Injection Test Suite · Tool-Permission Auditor                                            |
| Builders              | 4 Agent Reliability    | Prompt → Eval Suite · Grade My Agent · Golden-Dataset Generator · Regression Guard                                                              |

All are `delivery: 'in-browser'`, `model: 'byok-finite'` — they fit the run→artifact flow as-is.

## ⏸ Deferred — infra/backend undecided (do NOT build UI yet)

Per the handoff roadmap (`docs/store/.../00-overview.md` — ~27 products across 6 segments), these segments have specs but no decided backend. They need a session that settles infra **before** UI:

### Segment 2 — AI Compliance & Provenance (4 PRDs)

EU AI Act / SB 942 content labeling (⏰ Aug 2026). **Open questions:** is this a run-and-artifact tool or a persistent labeling/monitoring service? Does it need storage/webhooks beyond the current spine? Likely `in-browser` for the audit pieces, but the "provenance/monitoring" pieces may need new infra. → maps to **business** audience (`audienceForSegment` already routes segment 2 → business).

### Segment 5 — Codebase Intelligence (3 PRDs)

Productized from the open-source `mcp-toolkit`. **Open questions:** delivery model — these are likely `delivery: 'download-license'` (Segment 5 downloadable apps; see `license.ts`, `License`/`Activation` types), **not** the in-browser run. The run UI does NOT cover license delivery yet — needs a distinct "license + download + activation" UI track. → **builder** audience.

### Remainder of Segments 1 & 6

The roadmap lists more than the 8 built here (e.g. **Digibot-in-a-box**, additional agentic-web tools). Add as their pipelines land.

## How to add a product to the UI (once its backend exists)

The UI is fully generic — for an **in-browser** product, no UI code changes are required beyond data:

1. **Register it** in `lib/store/products.ts` with a real `inputSchema`/`outputSchema`/`pipeline` and `status: 'beta' | 'live'`.
2. **Add a storefront preview** in `lib/store/previews.ts` (`grade` / `files` / `list` + sample). This is the "see quality before paying" asset — treat it as first-class.
3. Confirm `audienceForSegment(segment)` routes it to the right storefront section (segments 1/2/6 → business; 3/4/5 → builder).
4. The sales page (`/store/[product]`), run UI, and artifact view pick it up automatically.

For a **download-license** product (Segment 5): the above is not enough — a **new delivery UI** is required (license key display, download, device activation against `/api/store/license/validate`). Scope that as its own phase.

## UI gaps intentionally deferred

- **Branded PDF export** (`report.ts`): the artifact "Download PDF" button points at `?fmt=pdf`; the styled PDF generator is a separate backend task (doc 06 §7).
- **"Email me" the artifact**: button present, handler not wired (needs an endpoint).
- **download-license delivery track** (Segment 5) — see above.
- **Real per-product sample outputs**: previews use representative sample shapes; swap in sanitized real runs when available.
