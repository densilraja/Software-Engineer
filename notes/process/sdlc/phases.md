# SDLC Phases

> **Level:** Beginner · The Software Development Life Cycle is the set of stages software goes through from idea to retirement.

## In one line

The Software Development Life Cycle is the set of stages software goes through from idea to retirement.

## Real-life analogy

Think of SDLC like a railway timetable for building software: everyone knows what stage we are in and what comes next.

## Why it exists

- **Without it:** Without **SDLC Phases**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** The Software Development Life Cycle is the set of stages software goes through from idea to retirement.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Feature**

1. **Planning** → **Requirements** (`UPI payments approved`): The business case and scope are agreed.
2. **Requirements** → **Design** (`stories + p99 < 300 ms`): Functional and non-functional requirements.
3. **Design** → **Implementation** (`PaymentMethod strategy, webhook`): Architecture and class design decided.
4. **Implementation** → **Testing** (`PR merged with tests`): Code review and unit tests.
5. **Testing** → **Deployment** (`UAT signed off`): Integration and acceptance testing.
6. **Deployment** → **Maintenance** (`flag on 5% → 100%`): Released gradually and monitored.
7. **Maintenance** → **Planning** (`feedback → next iteration`): Operations data feeds the next cycle.

**Late defect**

8. **Maintenance** (`refunds fail in production`): A missed requirement: partial refunds.
9. **Maintenance** → **Requirements** (`back to requirements`): Fixing it now means redoing requirements, design, code, tests and a release, plus customer impact.
10. **Requirements** (`shift left: AC + reviews`): Clear acceptance criteria and early reviews catch this when it's cheapest.

## Small example

```text
Requirements: As a buyer I want to pay with UPI so that checkout is faster. AC: …
Design:       sequence diagram, new PaymentMethod strategy, webhook endpoint, ADR on provider
Build:        feature branch, unit + contract tests, PR review
Test:         sandbox integration tests, UAT with finance
Deploy:       feature flag on for 5% → 100%
Maintain:     dashboards for UPI success rate, on-call runbook
```

**Expected output:** Runs cleanly and confirms the expected behaviour for SDLC Phases.

## Real project use

Every two-week sprint on a **real product team** uses this to turn a PM's idea into a tested feature in production.

## Common mistakes

- Skipping the basics of **SDLC Phases** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **SDLC Phases** locally.
- Copying a snippet from the internet without checking how **SDLC Phases** behaves under real production load.

## Interview corner

<details><summary>What are the phases of the SDLC?</summary>
Planning, requirements, design, implementation, testing, deployment and maintenance.
</details>

<details><summary>Why are non-functional requirements important?</summary>
They drive architecture choices (scaling, caching, redundancy) and are expensive to retrofit if discovered late.
</details>

<details><summary>What does "shift left" mean?</summary>
Moving testing, security and quality checks earlier in the life cycle to catch issues when they are cheapest to fix.
</details>

## Quick revision

- **What it is:** The Software Development Life Cycle is the set of stages software goes through from idea to retirement.
- Plan → requirements → design → build → test → deploy → maintain.
- Methodologies differ in iteration size, not in activities.
- Capture NFRs early; shift quality left.
- **Watch out:** Skipping the basics of SDLC Phases and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Phase | Key activities | Outputs |
|---|---|---|
| 1. **Planning / feasibility** | Business case, scope, cost, risks | Project charter, roadmap |
| 2. **Requirements** | Gather functional + non-functional needs | SRS / user stories, acceptance criteria |
| 3. **Design** | Architecture (HLD), module/class design (LLD), UI/UX, data model | Design docs, ADRs, diagrams |
| 4. **Implementation** | Code, unit tests, code review | Source code, builds |
| 5. **Testing** | Integration, system, performance, security, UAT | Test reports, defects |
| 6. **Deployment** | Release to production (CI/CD), migrations | Running software, release notes |
| 7. **Maintenance / operations** | Monitoring, bug fixes, enhancements, retirement | Patches, new versions |

</details>
