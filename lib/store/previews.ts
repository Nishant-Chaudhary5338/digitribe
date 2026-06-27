/**
 * Storefront preview data — the "see quality before paying" lever (doc 03 §1).
 * Each product shows a real mini-artifact in its card. These are sanitized
 * sample shapes per product until live sample outputs are wired in.
 */
import type { Severity } from './severity'
import type { Segment } from './types'

export type PreviewKind = 'grade' | 'files' | 'list'

export interface GradePreview {
  kind: 'grade'
  grade: string
  score: number
  rows: { label: string; severity: Severity }[]
}
export interface FilesPreview {
  kind: 'files'
  files: string[]
}
export interface ListPreview {
  kind: 'list'
  items: string[]
}
export type Preview = GradePreview | FilesPreview | ListPreview

export const PREVIEWS: Record<string, Preview> = {
  'agent-ready-kit': {
    kind: 'files',
    files: ['llms.txt', 'agents.md', 'mcp.json', 'sitemap-ai.xml'],
  },
  'conversion-teardown': {
    kind: 'grade',
    grade: 'B-',
    score: 72,
    rows: [
      { label: 'Clarity', severity: 'good' },
      { label: 'Primary CTA', severity: 'fix' },
      { label: 'Trust', severity: 'partial' },
    ],
  },
  'ad-hook-generator': {
    kind: 'list',
    items: [
      'Stop scrolling — your skin barrier is begging',
      'We tested 1,200 hooks so you don’t have to',
      'The 3-second test 90% of ads fail',
    ],
  },
  'saas-pricing-teardown': {
    kind: 'grade',
    grade: 'C',
    score: 61,
    rows: [
      { label: 'Anchoring', severity: 'partial' },
      { label: 'Packaging', severity: 'good' },
      { label: 'Clarity', severity: 'fix' },
    ],
  },
  'positioning-generator': {
    kind: 'list',
    items: [
      'Category — AI-native CRO',
      'For — Series-A SaaS founders',
      'Against — generic agencies',
    ],
  },
  'dtc-email-flows': {
    kind: 'list',
    items: ['Welcome · 4 emails', 'Abandoned cart · 3 emails', 'Win-back · 2 emails'],
  },
  'shopify-pdp-optimizer': {
    kind: 'grade',
    grade: 'B+',
    score: 81,
    rows: [
      { label: 'Copy', severity: 'good' },
      { label: 'Imagery', severity: 'good' },
      { label: 'Urgency', severity: 'partial' },
    ],
  },
  'prompt-eval-suite': {
    kind: 'files',
    files: ['evals.test.ts', 'dataset.jsonl', 'runner.config.ts'],
  },
  'grade-my-agent': {
    kind: 'grade',
    grade: 'B',
    score: 79,
    rows: [
      { label: 'Reliability', severity: 'good' },
      { label: 'Recovery', severity: 'partial' },
      { label: 'Guardrails', severity: 'good' },
    ],
  },
  'golden-dataset-generator': { kind: 'files', files: ['golden.jsonl', 'labels.csv', 'README.md'] },
  'regression-guard': { kind: 'files', files: ['guard.test.ts', 'baseline.json', 'ci.yml'] },
  'scan-my-mcp': {
    kind: 'grade',
    grade: 'F',
    score: 44,
    rows: [
      { label: 'Injection', severity: 'fix' },
      { label: 'Tool-poison', severity: 'partial' },
      { label: 'Privilege', severity: 'fix' },
    ],
  },
  'mcp-hardening-kit': {
    kind: 'files',
    files: ['auth.middleware.ts', 'scope-guard.ts', 'sanitize.ts', 'CHECKLIST.md'],
  },
  'agent-injection-suite': {
    kind: 'files',
    files: ['attacks.jsonl', 'harness.test.ts', 'ci.yml'],
  },
  'tool-permission-auditor': {
    kind: 'grade',
    grade: 'C',
    score: 66,
    rows: [
      { label: 'Scope', severity: 'partial' },
      { label: 'Secrets', severity: 'good' },
      { label: 'Blast radius', severity: 'fix' },
    ],
  },

  // ── In-progress products (backend in a parallel session). Slugs are the
  //    handshake — keep these IN SYNC with PRODUCT_REGISTRY when it registers them.
  //    See FUTURE-PRODUCTS-PLAN.md / NEW-PRODUCTS-HANDSHAKE.md.
  'blast-radius-analyser': {
    kind: 'grade',
    grade: 'D',
    score: 48,
    rows: [
      { label: 'Credential reach', severity: 'fix' },
      { label: 'Lateral movement', severity: 'partial' },
      { label: 'Destructive scope', severity: 'fix' },
    ],
  },
  'codebase-health-report': {
    kind: 'grade',
    grade: 'C',
    score: 68,
    rows: [
      { label: 'Dependencies', severity: 'partial' },
      { label: 'Type safety', severity: 'good' },
      { label: 'Test coverage', severity: 'fix' },
    ],
  },
  'wcag-audit-report': {
    kind: 'grade',
    grade: 'C',
    score: 63,
    rows: [
      { label: 'Perceivable', severity: 'partial' },
      { label: 'Operable', severity: 'fix' },
      { label: 'Contrast (AA)', severity: 'good' },
    ],
  },
}

export function previewFor(slug: string): Preview | undefined {
  return PREVIEWS[slug]
}

export type Audience = 'business' | 'builder'

/** Segments 1/2/6 serve businesses & founders; 3/4/5 serve builders shipping agents. */
export function audienceForSegment(segment: Segment): Audience {
  return segment === 3 || segment === 4 || segment === 5 ? 'builder' : 'business'
}
