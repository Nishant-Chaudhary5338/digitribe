# Segment 5 — Codebase Intelligence

> Turn the founders' open-source static-analysis engines into **downloadable, local-first, BYOK codebase tools** the buyer runs on their own machine — their code never leaves it. Read [`../00-overview.md`](../00-overview.md) and [`../01-platform-spec.md`](../01-platform-spec.md) first. This is the segment with the **deepest existing engineering** behind it — it productizes shipped, CI-verified OSS, not a greenfield idea.
>
> **This segment is the store's one exception to the in-browser run flow (spine §6).** Per **D-13/D-14/D-15 as revised by D-18/D-19** these products are NOT cloud tools. Each SKU ships as a published npm package with **two license-gated entry points that both run on the buyer's machine**: (1) a **CLI** (`npx @digitribe/<slug>`) that points at a local repo and emits a self-contained `report.html` + PDF, and (2) an **MCP server** any AI agent (Claude Code, Cursor, Cline, Codex, Gemini CLI, …) can drive — so even a non-technical buyer runs the tool in plain language through their agent, which can also launch the local report UI. The store/cloud side does only **purchase → license issuance** (one-time, D-19); the deterministic `mcp-toolkit` engine + the AI narrative layer run **locally on the buyer's BYOK key** (in the MCP path, the host agent's own model writes the narrative — pure BYOK). The buyer's code never reaches our servers — that is the headline selling point.

---

## Thesis

Every team that inherited a React/TypeScript codebase is flying blind. They can _feel_ the legacy weight — the 800-line components, the duplicated utilities, the file nobody dares touch — but they have no map, no score, and no plan. The existing options are either (a) a senior consultant who reads the repo for a week and charges $5k, or (b) a pile of disconnected linters that produce 4,000 warnings and zero priorities. Neither tells a tech lead the one thing they actually need before a migration, a refactor, or a risky change: **how bad is it, what breaks if I touch this, and what do I fix first.**

Digitribe already built the engines that answer those questions, **shipped them as open source, and published them on npm with working MCP servers** — so all three Segment-5 engines exist today, runnable by any AI agent:

- **`mcp-react-toolkit`** (npm, v1.3.0) — 17 production MCP servers, including **`legacy-analyzer`** (22 analysis sub-tools; `analyze-legacy-app` produces a unified **0–100 health score + prioritized migration hints**) and **`accessibility-checker`** (a **WCAG 2.1** rule engine). → the engines for `codebase-health-report` and `wcag-audit-report`.
- **`code-graph-indexer`** (npm, v0.2.0; repo `mcp-code-indexer`) — a ts-morph engine that indexes any TS/React repo into a queryable **code graph** (nodes: repo·app·package·folder·file·component·function; edges: contains·imports·calls·renders·references) and exposes **13 MCP tools**: `index_repo`, `get_graph`, `get_node`, `who_renders`, `who_calls`, `find_references`, **`blast_radius`**, `find_cycles`, `find_orphans`, `search_nodes`, `semantic_search`, `build_embeddings`, `get_context_pack`. It already ships a CLI, an HTTP/WS server, and a 3D web UI. → the engine for `blast-radius-analyzer`.

> **Implication for the build:** the deterministic engines are **done and published** — Segment 5 is NOT a greenfield analysis project. The remaining work is the thin paid wrapper (license gate + auto-setup + the AI-narrated, designed, exportable report) on top of these MCP servers.

The store's job is to take those deterministic engines — which run today as CLIs and MCP servers — and wrap them in the thing the bare OSS can't be: **a polished, local desktop-grade app a tech lead pays $29–$59 for once, installs, points at any repo on their disk, and gets a designed, prioritized, AI-narrated report from — on their own AI key, with their code never leaving the machine.** The heavy lifting (AST analysis, the code graph, the a11y scan) stays **deterministic and reproducible**; the BYOK-AI layer adds what static analysis can't — the plain-English explanation, the prioritized migration roadmap, the "what breaks if you change this" narrative, and the fix guidance. The license unlocks that paid layer and the polished local UI.

**Why us:** we wrote these engines, we maintain them, and we run them in CI on our own repos. Our analysis isn't "ask the LLM if the code looks bad" — it's a deterministic engine producing typed findings, with AI reserved for reasoning and writing. That combination — a real static-analysis core, a senior studio's taste for presentation, and a local-first privacy guarantee no SaaS competitor can credibly match — is the moat a clone of the OSS can't replicate.

### Market signals (cite in sales copy)

- Maintenance is **~60–80% of total software cost over a product's life** — the codebase you inherit is the bill you keep paying. (Common SWE-economics figure; trace exact source in `../research-sources.md` before shipping.)
- React/TS is the default front-end stack; the long tail of CRA / Vite / pages-router apps that need to migrate (to App Router, to strict TS, to React 19) is enormous and growing as each major release lands.
- ADA web-accessibility lawsuits run **~4,000+ federal + state filings per year** in the US, the large majority over WCAG failures on websites and apps — a direct financial-consequence framing for the WCAG product (trace exact 2025–2026 figure in `../research-sources.md`).

> Sources tracked in `../research-sources.md` (the shared citation list used across sales pages). Mark any stat you can't trace there as `OPEN QUESTION:` rather than ship it unverified.

## The delivery model (read this — it's the whole strategy, D-13/14/15)

This segment is delivered as **downloadable local apps**, not cloud tools. The boundary, and why it's safer and more salable than an upload-to-our-server model:

| Runs on OUR servers (the store/cloud side — thin)                                                                                                                         | Runs on the BUYER's machine (the local app — does the real work)                                                                                                                                                               |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| The **storefront + sales page** (uses the spine: storefront, Polar checkout, SEO, OG). The buyer browses and buys here.                                                   | **Nothing of the store spine.** The local app is its own small repo / package the buyer downloads and runs.                                                                                                                    |
| **Purchase → license issuance**: Polar one-time order → generate a **license key** → email (Resend) the key + a **download link**. (No in-browser access token here.)     | **Repo ingestion happens locally** — the buyer points the app at any folder on their disk. No clone, no zip upload, no server round-trip with code.                                                                            |
| **One license-validation endpoint** (`POST /api/store/license/validate`) the app calls once to unlock the paid AI layer. It sees only the key + a device id — never code. | The **deterministic mcp-toolkit engine** (bundled into the app) + the **paid AI narrative layer** run locally on the **buyer's own BYOK key**. The buyer's code is read from disk, analyzed in-process, **never transmitted**. |
| Nothing about the buyer's code, ever.                                                                                                                                     | The **report renders locally** and exports **locally to PDF/JSON** from the app itself.                                                                                                                                        |

The OSS remains the top of the funnel: every star, every `npx`, every MCP install is a warm lead who already trusts the engine. **A fork of the MIT repo cannot replicate the paid product** because the value the store adds — the AI layer, the polished local UI, the license-gated experience, the export — lives in the paid app, not in the bare engine. We never gate the engine; we sell the experience, the intelligence, and the license on top. (Open-core framing stays in every PRD §2/§3.)

> **Determinism rule for this segment** (mirrors Segment 3): a finding's _existence_, _location_, and _class_ come from the deterministic engine. The AI's job is _reasoning, prioritization, narrative, and fix generation_ — grounded in the engine's findings, which are passed in as facts. The model must never "discover" an issue the engine can't point at; that's how you get a fabricated line number or an invented vulnerability. (Enforced by the `factual` eval judge, doc 05 §7 — run locally in the app's own test suite.)

### The buyer flow: `npm`-installable, auto-setup, then ask your agent

The whole experience is "install once, then talk to your AI." After purchase the buyer gets a license key + a one-line command:

1. **Install + auto-setup** — `npx @digitribe/<slug> setup` (run in their repo). It (a) stores the license key + the device-bound activation receipt locally, (b) **auto-registers the MCP server with whatever agent host it detects** — writes `.mcp.json` for Cursor/Claude Code/Cline/Codex/Gemini (or runs `claude mcp add`), and (c) prints the exact prompt to try. No manual config-file editing, no "find the right tool name."
2. **Ask the agent (the whole UX)** — the buyer just says, in plain language, _"audit this repo's health"_ / _"what breaks if I change `<X>`"_ / _"run a WCAG audit and give me the fixes."_ The agent calls the licensed MCP tool → the **bundled deterministic engine** (`legacy-analyzer` / `code-graph-indexer` / `accessibility-checker`) runs locally over the repo → returns its **typed digest of grounded facts** → the **host agent's own model writes the narrative/roadmap** (pure BYOK — we never pay inference) → the tool renders `report.html` + PDF and offers `open_report_ui` to view the designed report on `localhost`.
3. **CLI fallback** — non-agent users run `npx @digitribe/<slug> --repo .` directly; the package makes its own BYOK call and writes the same report.

This is why the **MCP layer is the headline**, not a nicety: it turns a developer tool into something a **non-technical buyer can drive through any AI agent**, with zero config, while the code never leaves their machine. It's also uniquely ours — we already maintain these MCP servers (17 in `mcp-react-toolkit`, 13 tools in `code-graph-indexer`).

## Products — three separate downloadable apps / SKUs (D-14)

Each is its own standalone download, its own PRD, its own Polar product. A buyer pays only for the tool they want; each maps to a distinct `mcp-toolkit` engine.

| Slug                     | Name                                      | Price | Engine (bundled)                              | Input → Artifact                                                                                                               | Status              |
| ------------------------ | ----------------------------------------- | ----- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------- |
| `codebase-health-report` | **Codebase Health & Migration Report** ⭐ | $49   | `legacy-analyzer` (`mcp-react-toolkit`)       | local repo path → scored 0–100 health audit + AI-written prioritized migration roadmap, rendered in-app, exported to PDF/JSON  | engine ✅ published |
| `blast-radius-analyzer`  | Impact / Blast-Radius Analyzer            | $59   | `code-graph-indexer`                          | local repo path + a target symbol/file → impact graph + AI "what breaks if you change this" + safe-change checklist (PDF/JSON) | engine ✅ published |
| `wcag-audit-report`      | WCAG Audit Report                         | $29   | `accessibility-checker` (`mcp-react-toolkit`) | local repo path _or_ a local/served URL → scored a11y report, violations by severity + AI fixes, ADA framing (PDF/JSON)        | engine ✅ published |

Each SKU = **a published npm package (CLI + MCP server) + a license key** (D-18). The buyer either runs `npx @digitribe/<slug>` (CLI → `report.html`/PDF) or registers the MCP server with their AI agent and asks for the analysis in plain language; either way they enter their license key + BYOK key once, point it at a local repo, and get the report — all on their own machine.

**Funnel:** the free OSS (`legacy-analyzer`, `code-indexer`, `accessibility-checker`) feeds the top — anyone running the engines is a warm lead. `wcag-audit-report` ($29, narrow + cheap, scary lawsuit framing — the curiosity/urgency entry) → `codebase-health-report` ($49 flagship, the full audit + roadmap) → `blast-radius-analyzer` ($59, the rare differentiated one reached for right before a risky change). Because each is a separate download, cross-sell happens **in the report copy and the sales pages** (each app's footer links the store), not via a shared session. The health report's roadmap cross-sells the blast-radius analyzer ("before you start refactoring `<X>`, check its blast radius") and the WCAG report (when it flags a11y anti-patterns). Each report's footer also funnels the agency CTA: "want us to do the migration for you?"

## Shared logic across this segment (build once, reuse)

The three products share a **local-app shell** pattern. Build the shell once and have each app compose the parts it needs; `codebase-health-report` is the reference implementation, the others reference it.

1. **The CLI + MCP package shell** (`packages/<slug>/` — a published npm package per SKU, or a shared template instantiated three times). Each package exposes two entry points over one shared core: a **`bin` CLI** (`npx @digitribe/<slug>`) and a **stdio MCP server** (`@digitribe/<slug>/mcp`). The shared core: takes a **local repo path** (a path arg / MCP tool param — no upload, no clone), runs the bundled engine in-process over that path, produces the report, and exports it to `report.html`/PDF/JSON locally; an `open_report_ui` step can serve the designed report on `localhost` for interaction. The CLI makes its own BYOK AI call; the MCP path returns the engine's typed digest + a grounded prompt so the **host agent's model** writes the narrative (pure BYOK). The shared core also holds the **license + BYOK key handling** and the license-validation client. The three packages differ only in: which engine adapter they bundle, their Output Contract + report view, and their AI prompt — the same "thin per-product surface" invariant as the cloud spine (doc 04 §11), but local. (Packaging resolved by **D-18**: per-SKU published npm package; Electron/Tauri deferred.)

2. **The license module** (`lib/store/license.ts` server-side + a tiny client in each app) — **the segment's single most important NEW shared piece, and the one that does not exist in the OSS or the cloud spine.** It is the only thing the store/cloud side adds for these products:
   - **Issuance** (store side, on Polar `order.paid`): generate a license key bound to the purchase, persist it (`License` row), email it + the download link via Resend.
   - **Validation** (`POST /api/store/license/validate`): the local app calls this **once** with `{ licenseKey, deviceId, slug }`; the endpoint verifies the key, checks it's for this product, records/checks a **device activation**, and returns `{ valid, activationsRemaining }`. It **never receives the buyer's code** — only the key + an opaque device id.
   - **Activation tracking**: a license = **N machine activations** (default below). The endpoint enforces the cap.
   - **Graceful offline**: after a successful online validation the app caches a signed, time-bounded **activation receipt** locally, so the app keeps working offline until the receipt expires (then it re-validates when back online). A first-ever activation requires being online once.
     > Scope it to Segment 5 for now. If other downloadable products appear later, promote it to the segment-0 spine. **Flag for doc 04:** the new `POST /api/store/license/validate` contract + the `License`/`Activation` data model should be added to `04-implementation-contracts.md` and `01-platform-spec.md §7` (do not edit those here; tracked in this README's open questions and surfaced to the orchestrator).

3. **Engine adapters** (`runLegacyAnalyzer`, `runCodeIndexer`, `runAccessibilityChecker`) — thin wrappers, **bundled into each local app**, that invoke the deterministic OSS engines against the local repo path and return their typed output as **grounded facts** for the AI step. These are the OSS itself, imported in-process — never re-implemented. This is the deterministic, free-to-the-buyer, reproducible core, and it runs entirely on the buyer's machine.

> The engines are **deterministic Node, no AI cost to the buyer** — the buyer's BYOK key is spent only on the single AI reasoning/generation call, made locally from the app. That keeps per-run cost well-bounded and predictable (doc 03 §5), and it's why a finding's facts are always reproducible regardless of which provider the buyer brings.

## Packaging (how the buyer actually runs it) — RESOLVED by D-18

Each SKU is a **published npm package exposing a CLI + an MCP server** (both license-gated, both local). The earlier "downloadable `pnpm dev` repo" default (D-13) is superseded — it was the highest-friction option and confused the runner (a localhost SPA) for the product (the report).

- **CLI (`npx @digitribe/<slug>`):** zero download step, familiar to devs, trivial updates (`npm publish`), no native signing. The "designed report" objection that earlier demoted the CLI is moot — the CLI **writes the designed report as a self-contained `report.html` + PDF** (doc 03 §2.3) and can serve it on `localhost` via `open_report_ui`. The showcase artifact is the file, not a SPA.
- **MCP server (`@digitribe/<slug>/mcp`):** registers with any agent host (Claude Code, Cursor, Cline, Codex, Gemini CLI, …). A non-technical buyer drives the tool in plain language through their agent; the agent can also open the report UI. Uniquely Digitribe — we already maintain 17 mcp-toolkit servers, so this is the lowest-effort, broadest-reach surface.
- **Electron/Tauri desktop app:** deferred — double-click + no-Node convenience for non-devs, at the cost of per-OS build/signing/notarization + an auto-update channel. Revisit only if double-click demand appears.

> Engine bundling: **declare the published `mcp-toolkit` engine as a dependency** so `npm i`/`npx` pulls it, keeping each package small and the OSS link explicit. Updates: **`npm publish` → the buyer re-runs `npx @latest`** (no re-download step). Auto-update is automatic for the MCP/CLI invocation path.

## Getting the buyer's repo to the tool (now trivial — it's local)

Under the old cloud model this was the segment's hard problem (clone/upload, SSRF, zip-slip, untrusted code on our server). **Under the local model it largely evaporates** — the app reads a folder the buyer already has on their own machine:

- **Input is a local filesystem path** (a folder picker or a path field), validated to exist and to look like a JS/TS project. No GitHub clone, no zip upload, no Vercel Blob.
- **The buyer's code never leaves their machine.** The only things that ever touch the network from the app are: (a) the one license-validation call (key + device id, no code), and (b) the AI provider call on the buyer's own BYOK key — which sends only the engine's **typed digest** (scores, counts, file paths), never raw source bodies (indirect-injection defense; doc 03 §2.5).
- **Never execute buyer code.** No `npm install` of the target, no build, no scripts, no `eval`. The engines parse source statically (ts-morph / regex / AST) — nothing runs. Still the core safety property (now also protecting the buyer's own machine, not our server).
- **Retention:** there is nothing for us to retain — the report lives on the buyer's disk. We retain only the `License`/`Activation` records and the purchase. Disclose per product (§15).

> The residual SSRF concern is **only** in the WCAG product's optional URL mode (fetching a page), and it's the buyer's own local network — still guarded, but the threat is to the buyer, not us. Zip-slip and clone-SSRF are **gone** from the model entirely.

## Eat our own dog food

The `mcp-toolkit` and `code-indexer` repos are the obvious first golden-set fixtures — we know their exact health scores, graphs, and a11y posture — and running each app against our own published repos is both a local regression test and a credibility proof for the sales page ("here's our health report on the engine that generated it"). The `code-indexer`'s own README already shows it indexing a real React 19 app (261 nodes · 538 edges in ~2.7s) — that becomes the blast-radius sample output. Track as a launch task.

## Segment open questions (defaults locked unless vetoed)

- ✅ RESOLVED (D-18): packaging = **per-SKU published npm package exposing a CLI + an MCP server**; Electron/Tauri deferred. (Supersedes the old "pnpm-dev downloadable repo" default and the S5-1 ingest question, which the local model dissolves.) Pricing = **one-time license only** (D-19).
- `OPEN QUESTION:` (license activation model) **1 license = how many machine activations?** Default: **3 device activations per license**, deactivatable (a buyer changing machines can free a slot); per-seat upgrades are a v2 tier. Mark in `DECISIONS.md`.
- `OPEN QUESTION:` (offline behavior) **how long does the cached activation receipt stay valid offline?** Default: **first activation must be online; then a signed receipt valid 30 days offline**, re-validated on next online run. Tune in Phase 2.
- `OPEN QUESTION:` (auto-update) **how does the buyer get new versions?** Default: **manual re-download for v1**; an in-app update check is v2.
- `OPEN QUESTION:` (engine bundling) **vendor the engine source vs depend on the published npm engine.** Default: **declare the published engine as a dependency** so `pnpm install` pulls it; vendor only if patching is needed. (Refines the old S5-3.)
- **Flag to shared docs (do NOT edit here):** the new `POST /api/store/license/validate` endpoint + the `License`/`Activation` data model + the license-issuance webhook branch must be added to `04-implementation-contracts.md` (§6 API contracts, §2 types, §10 ops) and noted in `01-platform-spec.md §7` (data model) and §9 (Polar webhook now also issues a license for Segment-5 SKUs). Surfaced to the orchestrator.
