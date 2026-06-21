/**
 * Store SEO copy + builders. Keeps search-facing strings (keyword-led titles,
 * meta descriptions, keywords) out of the product registry, which stays the
 * source of truth for pricing/routing/pipelines. One entry per shipped product.
 */
import type { Metadata } from 'next'
import { SITE_URL, SITE_NAME } from '@/lib/utils/constants'
import type { ProductDef, Segment } from './types'

export interface ProductSeo {
  /** Full <title> — keyword-led, brand omitted (no search equity yet), ≤ ~60 chars. */
  seoTitle: string
  /** ~150–160 char meta description, query-shaped, ends on the trust hook. */
  metaDescription: string
  keywords: string[]
}

/** Human label per segment — also used for breadcrumbs + the SoftwareApplication category. */
export const SEGMENT_LABELS: Record<Segment, string> = {
  1: 'Agentic Web',
  2: 'Compliance',
  3: 'MCP & Agent Security',
  4: 'Agent Reliability',
  5: 'Codebase Intelligence',
  6: 'Conversion & Growth',
}

/** schema.org applicationCategory — security tools get the dedicated value. */
export function applicationCategoryFor(segment: Segment): string {
  return segment === 3 ? 'SecurityApplication' : 'BusinessApplication'
}

export const PRODUCT_SEO: Record<string, ProductSeo> = {
  'agent-ready-kit': {
    seoTitle: 'Agent-Ready Kit — Generate llms.txt, agents.md & JSON-LD',
    metaDescription:
      'Make your site readable to AI agents. Paste a URL and get production-ready llms.txt, agents.md, JSON-LD and MCP files in about a minute. Pay once, run on your own key.',
    keywords: [
      'llms.txt generator',
      'agents.md',
      'AI SEO',
      'generative engine optimization',
      'JSON-LD generator',
      'agent-ready website',
    ],
  },
  'conversion-teardown': {
    seoTitle: 'Landing Page Conversion Teardown — Prioritized CRO Fixes',
    metaDescription:
      'Get a senior CRO teardown of any landing page: prioritized, specific fixes for clarity, CTA, trust and copy, delivered as a graded report. Pay once, run on your own key.',
    keywords: [
      'landing page teardown',
      'CRO audit',
      'conversion rate optimization',
      'landing page review',
      'conversion audit tool',
    ],
  },
  'ad-hook-generator': {
    seoTitle: 'Ad Hook Generator — 20 Scroll-Stopping, Channel-Native Hooks',
    metaDescription:
      'Generate 20 scroll-stopping, channel-native ad hooks for your product in seconds — ready for Meta, TikTok and Google. Pay once, run on your own AI key.',
    keywords: [
      'ad hook generator',
      'ad copy generator',
      'Facebook ad hooks',
      'TikTok ad ideas',
      'ad creative ideas',
    ],
  },
  'saas-pricing-teardown': {
    seoTitle: 'SaaS Pricing Page Teardown — Anchoring & Packaging Fixes',
    metaDescription:
      'A senior teardown of your SaaS pricing page: clarity, positioning, anchoring and packaging fixes that lift conversion, as a prioritized report. Pay once, run on your own key.',
    keywords: [
      'SaaS pricing page',
      'pricing page audit',
      'pricing strategy',
      'pricing teardown',
      'SaaS packaging',
    ],
  },
  'positioning-generator': {
    seoTitle: 'Positioning Generator — DTC & SaaS Positioning in Minutes',
    metaDescription:
      'Turn your product into sharp, ready-to-use positioning: category, audience and against-whom angles for DTC and SaaS. Pay once, run on your own AI key.',
    keywords: [
      'positioning generator',
      'product positioning',
      'positioning statement',
      'go-to-market positioning',
      'SaaS positioning',
    ],
  },
  'dtc-email-flows': {
    seoTitle: 'DTC Email Flow Generator — Welcome & Abandoned-Cart Series',
    metaDescription:
      'Generate written welcome and abandoned-cart email flows tailored to your DTC brand, ready to paste into Klaviyo. Pay once, run on your own AI key.',
    keywords: [
      'DTC email flows',
      'Klaviyo email sequences',
      'abandoned cart emails',
      'welcome email series',
      'ecommerce email marketing',
    ],
  },
  'shopify-pdp-optimizer': {
    seoTitle: 'Shopify Product Page Optimizer — Rewritten Copy + CRO Fixes',
    metaDescription:
      'Paste any Shopify product page and get rewritten copy plus prioritized CRO fixes that lift add-to-cart — a graded report you can ship today. Pay once, run on your own key.',
    keywords: [
      'Shopify product page optimizer',
      'Shopify PDP optimization',
      'product page copy',
      'Shopify CRO',
      'ecommerce conversion',
    ],
  },
  'prompt-eval-suite': {
    seoTitle: 'Prompt → Eval Suite Generator — Stop Silent LLM Regressions',
    metaDescription:
      'Turn any LLM prompt into a runnable eval suite with dataset and runner config, so it never silently regresses. Downloadable files. Pay once, run on your own key.',
    keywords: [
      'LLM eval suite',
      'prompt evaluation',
      'prompt testing',
      'LLM regression testing',
      'eval dataset generator',
    ],
  },
  'grade-my-agent': {
    seoTitle: 'Grade My Agent — AI Agent Reliability Scorecard & Hardening',
    metaDescription:
      'Get a reliability scorecard for your AI agent: failure modes, a risk grade and prioritized hardening steps, as a report you would send your team. Pay once, run on your own key.',
    keywords: [
      'AI agent reliability',
      'agent evaluation',
      'LLM agent testing',
      'agent failure modes',
      'agent scorecard',
    ],
  },
  'golden-dataset-generator': {
    seoTitle: 'Golden Dataset Generator — Labeled Test Sets for LLM Evals',
    metaDescription:
      'Generate a labeled golden dataset to evaluate your agent or prompt — JSONL plus labels, ready for your eval harness. Pay once, run on your own AI key.',
    keywords: [
      'golden dataset generator',
      'LLM test set',
      'eval dataset',
      'labeled dataset for LLM',
      'agent evaluation data',
    ],
  },
  'regression-guard': {
    seoTitle: "Regression Guard — Lock Your LLM Prompt's Behavior in CI",
    metaDescription:
      "Generate a CI test file that locks your prompt's must-hold behaviors and fails the build on regressions — drops into GitHub Actions. Pay once, run on your own key.",
    keywords: [
      'LLM regression testing',
      'prompt CI testing',
      'prompt regression',
      'LLM CI/CD',
      'prompt guardrails',
    ],
  },
  'scan-my-mcp': {
    seoTitle: 'MCP Server Security Scanner — Find Injection & Tool-Poisoning',
    metaDescription:
      'Scan your MCP server for prompt injection, tool-poisoning and over-privilege, with prioritized, specific fixes as a graded report. Pay once, run on your own key.',
    keywords: [
      'MCP security scanner',
      'MCP server security',
      'tool poisoning',
      'prompt injection scanner',
      'Model Context Protocol security',
    ],
  },
  'mcp-hardening-kit': {
    seoTitle: 'MCP Hardening Kit — Auth, Scope & Sanitization Middleware',
    metaDescription:
      'Generate auth, scope-guard and input-sanitization middleware plus a hardening checklist for your MCP server — committable files. Pay once, run on your own key.',
    keywords: [
      'MCP hardening',
      'MCP server security middleware',
      'MCP auth',
      'secure MCP server',
      'Model Context Protocol hardening',
    ],
  },
  'agent-injection-suite': {
    seoTitle: 'Agent Prompt-Injection Test Suite — Jailbreak Tests + CI',
    metaDescription:
      'Generate a jailbreak and prompt-injection test pack plus a CI harness for your AI agent, so attacks fail in CI not production. Pay once, run on your own key.',
    keywords: [
      'prompt injection testing',
      'jailbreak test suite',
      'AI agent security testing',
      'LLM red teaming',
      'prompt injection CI',
    ],
  },
  'tool-permission-auditor': {
    seoTitle: 'Tool-Permission Auditor — Least-Privilege Audit for AI Agents',
    metaDescription:
      'Audit your agent or MCP tool config for least privilege and get minimal-scope recommendations that shrink blast radius, as a graded report. Pay once, run on your own key.',
    keywords: [
      'least privilege audit',
      'AI agent permissions',
      'MCP tool permissions',
      'agent tool config audit',
      'minimal scope agent',
    ],
  },
}

export function productSeo(slug: string): ProductSeo | undefined {
  return PRODUCT_SEO[slug]
}

/** Full metadata for a product page: keyword-led title, canonical, OG + Twitter. */
export function productMetadata(p: ProductDef): Metadata {
  const seo = PRODUCT_SEO[p.slug]
  const title = seo?.seoTitle ?? `${p.name} — Digitribe Store`
  const description = seo?.metaDescription ?? p.tagline
  const url = `${SITE_URL}/store/${p.slug}`

  return {
    // `absolute` skips the root "%s — Digitribe" template so keyword-led titles aren't double-branded.
    title: { absolute: title },
    description,
    keywords: seo?.keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  }
}
