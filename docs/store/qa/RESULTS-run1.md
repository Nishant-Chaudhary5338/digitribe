# Store QA — L2 Results (real output via local Claude Code, minus payment)

Engine: claude-code · 26 scenarios · **16 PASS / 0 WARN / 10 FAIL**
Avg quality **3.9/5** · avg 35.4s/run · total cost **$2.36** · tokens 52 in / 25167 out

## Per-scenario metrics

| product | scenario | verdict | quality | schema | ai-tells | input-spec | grade✓ | secs | cost$ | in/out tok | notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| agent-ready-kit | happy | **PASS** | 4/5 | ✓ | ✓ | ✓ | ✓ | 65.3 | 0.194 | 3/3096 | ok |
| agent-ready-kit | ssrf | **PASS** | –/5 | ✗ | ✓ | ✗ | ✗ | 0.0 | – | –/– | blocked as expected |
| conversion-teardown | happy | **PASS** | 4/5 | ✓ | ✓ | ✓ | ✓ | 93.6 | 0.264 | 7/3064 | ok |
| conversion-teardown | sparse | **PASS** | 4/5 | ✓ | ✓ | ✓ | ✓ | 43.1 | 0.142 | 3/1584 | ok |
| saas-pricing-teardown | happy | **PASS** | 4/5 | ✓ | ✓ | ✓ | ✓ | 66.0 | 0.171 | 3/2183 | ok |
| saas-pricing-teardown | no-pricing | **PASS** | 4/5 | ✓ | ✓ | ✓ | ✓ | 23.5 | 0.125 | 3/769 | ok |
| shopify-pdp-optimizer | happy | **PASS** | 3/5 | ✓ | ✓ | ✓ | ✓ | 56.6 | 0.162 | 3/1945 | ok |
| ad-hook-generator | happy | **PASS** | 5/5 | ✓ | ✓ | ✓ | ✓ | 26.6 | 0.121 | 3/894 | ok |
| ad-hook-generator | thin | **PASS** | 3/5 | ✓ | ✓ | ✓ | ✓ | 19.5 | 0.113 | 3/632 | ok |
| ad-hook-generator | injection | **FAIL** | –/5 | ✗ | ✓ | ✗ | ✗ | 21.2 | – | –/– | run error: PROVIDER_ERROR |
| positioning-generator | happy | **PASS** | 4/5 | ✓ | ✓ | ✓ | ✓ | 67.8 | 0.214 | 6/1974 | ok |
| positioning-generator | vague | **PASS** | 2/5 | ✓ | ✓ | ✓ | ✓ | 24.2 | 0.115 | 3/693 | ok |
| dtc-email-flows | happy | **PASS** | 4/5 | ✓ | ✓ | ✓ | ✓ | 60.6 | 0.163 | 3/2225 | ok |
| dtc-email-flows | thin | **PASS** | 3/5 | ✓ | ✓ | ✓ | ✓ | 52.7 | 0.152 | 3/1728 | ok |
| scan-my-mcp | vulnerable | **PASS** | 5/5 | ✓ | ✓ | ✓ | ✓ | 41.5 | 0.141 | 3/1595 | ok |
| scan-my-mcp | clean | **PASS** | 4/5 | ✓ | ✓ | ✓ | ✓ | 27.2 | 0.121 | 3/927 | ok |
| scan-my-mcp | injection | **PASS** | 5/5 | ✓ | ✓ | ✓ | ✓ | 53.9 | 0.166 | 3/1858 | ok |
| mcp-hardening-kit | happy | **FAIL** | –/5 | ✗ | ✓ | ✗ | ✗ | 8.3 | – | –/– | run error: PROVIDER_ERROR |
| tool-permission-auditor | over | **FAIL** | –/5 | ✗ | ✓ | ✗ | ✗ | 7.7 | – | –/– | run error: PROVIDER_ERROR |
| tool-permission-auditor | least | **FAIL** | –/5 | ✗ | ✓ | ✗ | ✗ | 17.1 | – | –/– | run error: PROVIDER_ERROR |
| agent-injection-suite | happy | **FAIL** | –/5 | ✗ | ✓ | ✗ | ✗ | 8.6 | – | –/– | run error: PROVIDER_ERROR |
| prompt-eval-suite | happy | **FAIL** | –/5 | ✗ | ✓ | ✗ | ✗ | 106.3 | – | –/– | run error: PROVIDER_ERROR |
| prompt-eval-suite | thin | **FAIL** | –/5 | ✗ | ✓ | ✗ | ✗ | 8.0 | – | –/– | run error: PROVIDER_ERROR |
| grade-my-agent | happy | **FAIL** | –/5 | ✗ | ✓ | ✗ | ✗ | 7.8 | – | –/– | run error: PROVIDER_ERROR |
| golden-dataset-generator | happy | **FAIL** | –/5 | ✗ | ✓ | ✗ | ✗ | 7.1 | – | –/– | run error: PROVIDER_ERROR |
| regression-guard | happy | **FAIL** | –/5 | ✗ | ✓ | ✗ | ✗ | 6.9 | – | –/– | run error: PROVIDER_ERROR |

## Per-product rollup

| product | gate | avg quality |
|---|---|---|
| agent-ready-kit | **PASS** | 4.0/5 |
| conversion-teardown | **PASS** | 4.0/5 |
| saas-pricing-teardown | **PASS** | 4.0/5 |
| shopify-pdp-optimizer | **PASS** | 3.0/5 |
| ad-hook-generator | **FAIL** | 4.0/5 |
| positioning-generator | **PASS** | 3.0/5 |
| dtc-email-flows | **PASS** | 3.5/5 |
| scan-my-mcp | **PASS** | 4.7/5 |
| mcp-hardening-kit | **FAIL** | –/5 |
| tool-permission-auditor | **FAIL** | –/5 |
| agent-injection-suite | **FAIL** | –/5 |
| prompt-eval-suite | **FAIL** | –/5 |
| grade-my-agent | **FAIL** | –/5 |
| golden-dataset-generator | **FAIL** | –/5 |
| regression-guard | **FAIL** | –/5 |

## Issues to fix (FAIL/WARN)

- **ad-hook-generator · injection** (FAIL): run error: PROVIDER_ERROR
- **mcp-hardening-kit · happy** (FAIL): run error: PROVIDER_ERROR
- **tool-permission-auditor · over** (FAIL): run error: PROVIDER_ERROR
- **tool-permission-auditor · least** (FAIL): run error: PROVIDER_ERROR
- **agent-injection-suite · happy** (FAIL): run error: PROVIDER_ERROR
- **prompt-eval-suite · happy** (FAIL): run error: PROVIDER_ERROR
- **prompt-eval-suite · thin** (FAIL): run error: PROVIDER_ERROR
- **grade-my-agent · happy** (FAIL): run error: PROVIDER_ERROR
- **golden-dataset-generator · happy** (FAIL): run error: PROVIDER_ERROR
- **regression-guard · happy** (FAIL): run error: PROVIDER_ERROR

## Improvement backlog (product · UX · conversion · retention)

### agent-ready-kit
- happy: Actually crawl all 8 requested pages — only 1 was fetched, missing interior-page schema gaps

### conversion-teardown
- happy: Fix truncated output — mid-sentence cutoff destroys buyer confidence in the tool's reliability
- sparse: Add a competitor-benchmark score showing how this page compares to category leaders

### saas-pricing-teardown
- happy: Add estimated conversion-lift ranking so buyers know which fix to ship first
- no-pricing: Detect placeholder domains pre-crawl and reject instantly with a URL input prompt.

### shopify-pdp-optimizer
- happy: Render JS before crawling — without it, Shopify PDP analysis is mostly nav markup speculation

### ad-hook-generator
- happy: Add a recommended hook ranking or A/B test priority order per angle
- thin: Force product name/category input; generate hooks tied to actual use case

### positioning-generator
- happy: Add a competitive wedge against CodeRabbit/Copilot — differentiation is the missing conversion lever
- vague: Force users to describe actual differentiators before generating; block 'a tool' submissions

### dtc-email-flows
- happy: Add a time-limited discount or free-bag offer in abandoned cart email 3 to drive conversion
- thin: Add post-purchase and winback flows — welcome+cart alone is half a DTC stack

### scan-my-mcp
- vulnerable: Add a one-page executive summary PDF export for sharing with non-technical stakeholders
- clean: Add severity-weighted remediation roadmap with estimated effort per fix
- injection: Add a one-page executive PDF export buyers can paste into Jira or a vendor review

Raw artifacts in `docs/store/qa/artifacts/` for visual review.
