# Code Review & Quality

> **Code review** is a second pair of eyes on every change before it merges, through pull requests. Combined with automated checks (linters, static analysis, tests) and a **Definition of Done**, it keeps quality high and spreads knowledge.

## PR workflow
```text
feature branch → small focused commits → open PR (description, linked ticket, screenshots)
→ CI: build, tests, lint, SAST, coverage → reviewers comment → author updates
→ approvals + green checks (branch protection) → squash/merge → deploy pipeline
```

## What reviewers look for
| Area | Questions |
|---|---|
| Correctness | Does it do what the ticket says? Edge cases, error handling, concurrency? |
| Design | Right place/abstraction? SOLID? Unnecessary complexity? |
| Readability | Clear names, small functions, comments explain *why* |
| Tests | Meaningful assertions, edge cases, not just coverage |
| Security | Input validation, injection, secrets, authz checks |
| Performance | N+1 queries, unbounded loops, missing indexes |
| Operability | Logs, metrics, feature flags, migrations safe/backward compatible |

## Good practices
- Keep PRs **small** (< ~400 lines); large PRs get rubber-stamped.
- Author reviews own diff first; explain context in the description.
- Reviewers: be specific and kind, distinguish blocking issues from nits ("nit:"), suggest alternatives, approve when good enough.
- Automate style (formatters like Spotless/Prettier) so humans discuss substance.
- Respond within a day; review latency slows everyone.

## Automated quality gates
| Tool | Checks |
|---|---|
| Formatter / linter | Style, simple bugs (Checkstyle, ESLint) |
| Static analysis | Bugs, smells, complexity (SonarQube, SpotBugs, Error Prone) |
| SAST / dependency scan | Vulnerabilities (CodeQL, Snyk, Dependabot) |
| Tests + coverage | Regressions |
| Secret scanning | Leaked keys |

## Definition of Done (example)
Code reviewed and approved · tests written and passing · no new critical Sonar issues · docs/README/API spec updated · feature flag in place if needed · deployed to staging · acceptance criteria verified.

## Technical debt
Shortcuts taken knowingly should be tracked (tickets, ADRs) and paid down regularly; reviews help stop accidental debt.

## Interview questions
<details><summary>What do you look for in a code review?</summary>Correctness, design, readability, tests, security, performance and operability, in roughly that order, leaving formatting to tools.</details>
<details><summary>Why keep pull requests small?</summary>Small PRs get faster, more thorough reviews, are easier to revert and reduce merge conflicts.</details>
<details><summary>How do you handle disagreement in a review?</summary>Discuss with reasoning and data, refer to team conventions, take it to a quick call if long, and record decisions; avoid blocking on personal preference.</details>

## Quick recap
- PR + CI checks + human review + branch protection.
- Review substance; automate style.
- Small PRs, clear descriptions, explicit Definition of Done.
