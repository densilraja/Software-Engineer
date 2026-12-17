# SDLC Phases

> The **Software Development Life Cycle** is the set of stages software goes through from idea to retirement. Every methodology (waterfall, Scrum, Kanban, DevOps) runs these same activities; they differ in **how often** and **how big** each pass is.

## The phases
| Phase | Key activities | Outputs |
|---|---|---|
| 1. **Planning / feasibility** | Business case, scope, cost, risks | Project charter, roadmap |
| 2. **Requirements** | Gather functional + non-functional needs | SRS / user stories, acceptance criteria |
| 3. **Design** | Architecture (HLD), module/class design (LLD), UI/UX, data model | Design docs, ADRs, diagrams |
| 4. **Implementation** | Code, unit tests, code review | Source code, builds |
| 5. **Testing** | Integration, system, performance, security, UAT | Test reports, defects |
| 6. **Deployment** | Release to production (CI/CD), migrations | Running software, release notes |
| 7. **Maintenance / operations** | Monitoring, bug fixes, enhancements, retirement | Patches, new versions |

## Non-functional requirements (often forgotten)
Performance (p99 < 300 ms), availability (99.9%), scalability, security, compliance, maintainability, observability, cost.

## Cost of fixing defects
A requirement mistake found in production costs far more to fix than one caught in requirements or design, which is why modern teams **shift left**: reviews, automated tests and security scans early and continuously.

## Artifacts per phase (example: "add UPI payments")
```text
Requirements: As a buyer I want to pay with UPI so that checkout is faster. AC: …
Design:       sequence diagram, new PaymentMethod strategy, webhook endpoint, ADR on provider
Build:        feature branch, unit + contract tests, PR review
Test:         sandbox integration tests, UAT with finance
Deploy:       feature flag on for 5% → 100%
Maintain:     dashboards for UPI success rate, on-call runbook
```

## SDLC vs STLC
The **Software Testing Life Cycle** runs inside the SDLC: test planning → test case design → environment setup → execution → closure.

## Interview questions
<details><summary>What are the phases of the SDLC?</summary>Planning, requirements, design, implementation, testing, deployment and maintenance.</details>
<details><summary>Why are non-functional requirements important?</summary>They drive architecture choices (scaling, caching, redundancy) and are expensive to retrofit if discovered late.</details>
<details><summary>What does "shift left" mean?</summary>Moving testing, security and quality checks earlier in the life cycle to catch issues when they are cheapest to fix.</details>

## Quick recap
- Plan → requirements → design → build → test → deploy → maintain.
- Methodologies differ in iteration size, not in activities.
- Capture NFRs early; shift quality left.
