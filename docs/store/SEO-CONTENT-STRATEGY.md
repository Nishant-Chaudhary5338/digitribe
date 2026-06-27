# Digitribe Store — SEO Content-Cluster Strategy (P3 moat)

> The content engine that creates demand and funnels organic + AI-citation traffic
> into the 15 pay-once, BYOK tool pages. Product pages target thin, brand-new
> demand; these guides _generate_ the searches and earn the AI citations that
> product pages alone never will.

## Executive summary

Four hub-and-spoke clusters, one per product family, published as evergreen
**Guides** (`/guides`). Each spoke answers a real high-intent query, then links
down to the product that does the job for the reader. Lead with **MCP & Agent
Security** — lowest competition (MCP is new), highest price points ($39–$49), and
the area of strongest first-hand credibility (we build MCP servers).

## Audiences

- **Builders shipping AI agents** — search Google _and_ ask ChatGPT/Claude/Perplexity
  while coding. Want copy-pasteable, technically credible answers. Pillars **B** (security) + **C** (reliability).
- **DTC / SaaS founders & operators** — search for conversion/growth fixes. Want
  prioritized, specific, "do this now" guidance. Pillars **A** (GEO) + **D** (conversion).

## Where it lives

New route **`/guides`** on the existing Next.js site (MDX under `content/guides/`,
reusing `@next/mdx` already installed). "Guides" > "Blog" — reads as evergreen
authority, not news. Each guide ships `Article` + `BreadcrumbList` + `FAQPage`
schema (and `HowTo` where relevant), answer-first H2s, and a citation capsule per
section. Add `/guides` to the sitemap and the marketing nav, and a reciprocal
"Related guide" link on each product page.

---

## Cluster B — MCP & AI Agent Security ★ build first

**Pillar:** "MCP Server Security: The Complete Guide (2026)" · `mcp server security` · 3,500w · → `scan-my-mcp`, `mcp-hardening-kit`

| #   | Spoke                                                 | Template      | Target keyword (intent)                                    | Links to product                |
| --- | ----------------------------------------------------- | ------------- | ---------------------------------------------------------- | ------------------------------- |
| 1   | How to security-scan an MCP server                    | how-to        | how to scan MCP server for vulnerabilities (transactional) | **scan-my-mcp**                 |
| 2   | MCP tool poisoning explained — and how to prevent it  | faq-knowledge | mcp tool poisoning (informational)                         | scan-my-mcp / mcp-hardening-kit |
| 3   | Prompt injection in MCP servers: attacks & defenses   | how-to        | mcp prompt injection (informational)                       | agent-injection-suite           |
| 4   | Least-privilege for AI agent tools: a practical guide | how-to        | least privilege ai agent tools (commercial)                | **tool-permission-auditor**     |
| 5   | MCP authentication & authorization patterns           | tutorial      | mcp server authentication (informational)                  | **mcp-hardening-kit**           |
| 6   | The MCP security checklist (copy-paste)               | listicle      | mcp security checklist (commercial)                        | mcp-hardening-kit               |
| 7   | How to test your AI agent for prompt injection        | how-to        | test ai agent prompt injection (transactional)             | **agent-injection-suite**       |
| 8   | MCP security scanners compared (2026)                 | comparison    | mcp security scanner (commercial)                          | **scan-my-mcp**                 |

## Cluster C — AI Agent & LLM Reliability / Evals

**Pillar:** "LLM Evals: The Complete Guide to Testing Agents & Prompts (2026)" · `llm evals` · 3,500w · → `prompt-eval-suite`, `grade-my-agent`

| #   | Spoke                                                | Template   | Target keyword (intent)                          | Links to product             |
| --- | ---------------------------------------------------- | ---------- | ------------------------------------------------ | ---------------------------- |
| 1   | How to stop your LLM prompt from silently regressing | how-to     | llm prompt regression (commercial)               | **regression-guard**         |
| 2   | How to build an eval suite for a prompt              | tutorial   | how to build llm eval suite (transactional)      | **prompt-eval-suite**        |
| 3   | How to create a golden dataset for LLM evals         | how-to     | golden dataset llm (transactional)               | **golden-dataset-generator** |
| 4   | AI agent reliability: failure modes & hardening      | how-to     | ai agent reliability (informational)             | **grade-my-agent**           |
| 5   | Prompt testing in CI/CD: a practical setup           | tutorial   | prompt testing ci (informational)                | regression-guard             |
| 6   | How to evaluate an AI agent (metrics that matter)    | how-to     | how to evaluate ai agent (informational)         | grade-my-agent               |
| 7   | LLM regression testing: tools & approaches           | comparison | llm regression testing (commercial)              | regression-guard             |
| 8   | Golden dataset vs synthetic data for evals           | comparison | golden dataset vs synthetic data (informational) | golden-dataset-generator     |

## Cluster A — Agent-Ready Web / GEO

**Pillar:** "Generative Engine Optimization (GEO): Getting Cited by AI (2026)" · `generative engine optimization` · 3,500w · → `agent-ready-kit`

| #   | Spoke                                                   | Template      | Target keyword (intent)                | Links to product    |
| --- | ------------------------------------------------------- | ------------- | -------------------------------------- | ------------------- |
| 1   | What is llms.txt and how to create one                  | how-to        | llms.txt (informational/transactional) | **agent-ready-kit** |
| 2   | agents.md explained: a guide for AI agents on your site | faq-knowledge | agents.md (informational)              | **agent-ready-kit** |
| 3   | How to make your website readable to AI agents          | how-to        | make website ai readable (commercial)  | **agent-ready-kit** |
| 4   | JSON-LD structured data for AI search                   | how-to        | json-ld for ai search (informational)  | agent-ready-kit     |
| 5   | How to get cited by ChatGPT and Perplexity              | how-to        | get cited by chatgpt (commercial)      | agent-ready-kit     |
| 6   | GEO vs SEO: what's the difference                       | comparison    | geo vs seo (informational)             | agent-ready-kit     |
| 7   | How to show up in Google AI Overviews                   | how-to        | rank in ai overviews (informational)   | agent-ready-kit     |

## Cluster D — Conversion & Growth for DTC/SaaS

**Pillar:** "Landing Page Conversion Optimization: The Complete Guide (2026)" · `landing page conversion optimization` · 3,500w · → `conversion-teardown`

| #   | Spoke                                                  | Template           | Target keyword (intent)                          | Links to product          |
| --- | ------------------------------------------------------ | ------------------ | ------------------------------------------------ | ------------------------- |
| 1   | SaaS pricing page best practices (with teardowns)      | how-to             | saas pricing page best practices (commercial)    | **saas-pricing-teardown** |
| 2   | How to write product positioning (DTC + SaaS)          | how-to             | how to write product positioning (informational) | **positioning-generator** |
| 3   | Shopify product page optimization checklist            | listicle           | shopify product page optimization (commercial)   | **shopify-pdp-optimizer** |
| 4   | DTC email flows that convert: welcome + abandoned cart | how-to             | dtc email flows (commercial)                     | **dtc-email-flows**       |
| 5   | 20 ad hook frameworks that stop the scroll             | listicle           | ad hooks (informational)                         | **ad-hook-generator**     |
| 6   | Landing page teardown: 12 conversion killers           | listicle           | landing page mistakes (informational)            | **conversion-teardown**   |
| 7   | Pricing page psychology: anchoring & packaging         | thought-leadership | pricing page psychology (informational)          | saas-pricing-teardown     |

---

## Internal-linking architecture (the whole point)

- **Spoke → up:** every spoke links to its pillar (anchor = pillar keyword).
- **Spoke → across:** each spoke links to 2 sibling spokes (related-query anchors).
- **Spoke → down:** one contextual link to its mapped **product page**, descriptive
  anchor (e.g. "run an automated MCP security scan"), placed right after the
  answer-first section — not a banner.
- **Pillar → down:** links to all spokes + its 1–2 primary product pages + `/store`.
- **Product → guide:** reciprocal "Related guide" link on each product page (new,
  small addition) so authority flows both ways and buyers in research mode convert.
- **Store/nav:** `/store` and the marketing nav link to `/guides`; `/guides` indexes all pillars.

Result: PageRank concentrates on pillars, pillars push it to product pages, and
every cluster is a self-reinforcing topical-authority unit.

## Differentiation & E-E-A-T (Dec 2025 Core Update)

- **First-hand:** we build MCP servers and run an agency — show real (sanitized)
  scan outputs, real eval suites, real before/after teardown numbers.
- **Original artifacts:** embed actual generated `llms.txt`, checklist files, eval
  configs — the same outputs the tools produce. Eat the dogfood publicly.
- **Named authors:** Nishant / Manu bylines + `Person` schema.
- **8+ tier 1–3 sources** per pillar; FAQ + citation capsules for AI citability.

## GEO / AI-citation notes

- 60–70% of H2s phrased as questions; 40–60 word answer-first opener per section.
- `FAQPage` + `HowTo` schema on every applicable guide.
- Off-site (88–92% of AI citations): companion YouTube walkthroughs for each
  pillar, authentic Reddit participation (r/mcp, r/LocalLLaMA, r/SaaS, r/ecommerce),
  and the existing `/llms.txt` + `/agents.md` declaring the catalog.

## 90-day roadmap

- **Month 1 — Cluster B (MCP security):** scaffold `/guides` infra (route + MDX +
  Article/Breadcrumb/FAQ/HowTo schema), publish the pillar + 4 highest-intent
  spokes (#1, #7, #8, #4), wire reciprocal product↔guide links.
- **Month 2 — Clusters C + A:** reliability + GEO pillars and top spokes; first
  freshness pass on Cluster B; start YouTube/Reddit distribution.
- **Month 3 — Cluster D + optimize:** conversion pillar + spokes; `/blog analyze`
  every guide to 80+; review AI-citation share across ChatGPT/Perplexity/AI Overviews.

## Quality bar (per guide, before publish)

Quality score 80+ · pillar 3,000w+ / spokes 1,500w+ · 5+ internal links · named
author · 8+ tier 1–3 sources · Article+FAQ(+HowTo) schema · 2+ charts + 3+ images.

## Next steps

1. Scaffold the `/guides` route + MDX rendering + guide schema helpers.
2. `/blog brief` then `/blog write` the **Cluster B pillar** ("MCP Server Security: The Complete Guide").
3. Write spokes B-1, B-7, B-8, B-4 (highest commercial intent → highest-priced products).
4. Add reciprocal "Related guide" links on the mapped product pages.
5. Stand up AI-citation monitoring for the Cluster B target queries.
