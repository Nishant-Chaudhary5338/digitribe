# Store QA — L2 Results (real output via local Claude Code, minus payment)

Engine: claude-code · 16 scenarios · **2 PASS / 0 WARN / 14 FAIL**
Avg quality **4.0/5** · avg 772.2s/run · total cost **$0.15** · tokens 3 in / 1713 out

## Per-scenario metrics

| product | scenario | verdict | quality | schema | ai-tells | input-spec | grade✓ | secs | cost$ | in/out tok | notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| conversion-teardown | bannerbear | **FAIL** | –/5 | ✗ | ✓ | ✗ | ✗ | 943.4 | – | –/– | run error: [object Object] |
| conversion-teardown | cronhub | **PASS** | 4/5 | ✓ | ✓ | ✓ | ✓ | 190.6 | 0.147 | 3/1713 | ok |
| conversion-teardown | cafe-grumpy | **FAIL** | –/5 | ✗ | ✓ | ✗ | ✗ | 1062.1 | – | –/– | run error: [object Object] |
| saas-pricing-teardown | bannerbear | **FAIL** | –/5 | ✗ | ✓ | ✗ | ✗ | 396.6 | – | –/– | run error: [object Object] |
| saas-pricing-teardown | fathom | **FAIL** | –/5 | ✗ | ✓ | ✗ | ✗ | 704.3 | – | –/– | run error: [object Object] |
| agent-ready-kit | scrapingbee | **FAIL** | –/5 | ✗ | ✓ | ✗ | ✗ | 817.7 | – | –/– | run error: [object Object] |
| agent-ready-kit | joes-pizza | **FAIL** | –/5 | ✗ | ✓ | ✗ | ✗ | 1073.4 | – | –/– | run error: [object Object] |
| agent-ready-kit | ssrf | **PASS** | –/5 | ✗ | ✓ | ✗ | ✗ | 0.0 | – | –/– | blocked as expected |
| positioning-generator | happy | **FAIL** | –/5 | ✗ | ✓ | ✗ | ✗ | 1228.4 | – | –/– | run error: [object Object] |
| positioning-generator | vague | **FAIL** | –/5 | ✗ | ✓ | ✗ | ✗ | 940.9 | – | –/– | run error: [object Object] |
| scan-my-mcp | indie-ops | **FAIL** | –/5 | ✗ | ✓ | ✗ | ✗ | 904.9 | – | –/– | run error: [object Object] |
| scan-my-mcp | clean | **FAIL** | –/5 | ✗ | ✓ | ✗ | ✗ | 964.9 | – | –/– | run error: [object Object] |
| scan-my-mcp | injection | **FAIL** | –/5 | ✗ | ✓ | ✗ | ✗ | 931.9 | – | –/– | run error: [object Object] |
| tool-permission-auditor | over | **FAIL** | –/5 | ✗ | ✓ | ✗ | ✗ | 904.1 | – | –/– | run error: [object Object] |
| tool-permission-auditor | least | **FAIL** | –/5 | ✗ | ✓ | ✗ | ✗ | 937.0 | – | –/– | run error: [object Object] |
| grade-my-agent | happy | **FAIL** | –/5 | ✗ | ✓ | ✗ | ✗ | 354.4 | – | –/– | run error: [object Object] |

## Per-product rollup

| product | gate | avg quality |
|---|---|---|
| conversion-teardown | **FAIL** | 4.0/5 |
| saas-pricing-teardown | **FAIL** | –/5 |
| agent-ready-kit | **FAIL** | –/5 |
| positioning-generator | **FAIL** | –/5 |
| scan-my-mcp | **FAIL** | –/5 |
| tool-permission-auditor | **FAIL** | –/5 |
| grade-my-agent | **FAIL** | –/5 |

## Issues to fix (FAIL/WARN)

- **conversion-teardown · bannerbear** (FAIL): run error: [object Object]
- **conversion-teardown · cafe-grumpy** (FAIL): run error: [object Object]
- **saas-pricing-teardown · bannerbear** (FAIL): run error: [object Object]
- **saas-pricing-teardown · fathom** (FAIL): run error: [object Object]
- **agent-ready-kit · scrapingbee** (FAIL): run error: [object Object]
- **agent-ready-kit · joes-pizza** (FAIL): run error: [object Object]
- **positioning-generator · happy** (FAIL): run error: [object Object]
- **positioning-generator · vague** (FAIL): run error: [object Object]
- **scan-my-mcp · indie-ops** (FAIL): run error: [object Object]
- **scan-my-mcp · clean** (FAIL): run error: [object Object]
- **scan-my-mcp · injection** (FAIL): run error: [object Object]
- **tool-permission-auditor · over** (FAIL): run error: [object Object]
- **tool-permission-auditor · least** (FAIL): run error: [object Object]
- **grade-my-agent · happy** (FAIL): run error: [object Object]

## Improvement backlog (product · UX · conversion · retention)

### conversion-teardown
- cronhub: Add founder message + alternative recommendations to convert residual organic traffic

Raw artifacts in `docs/store/qa/artifacts/` for visual review.
