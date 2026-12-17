# SDLC (Software Development Life Cycle)

> **Goal:** describe how software goes from idea to production, compare the main models, and speak fluently about Agile/Scrum, estimation and quality practices.

## 1. Phases
| # | Phase | Output | Who |
|---|---|---|---|
| 1 | Planning & feasibility | Scope, cost, timeline, risks | PM, stakeholders |
| 2 | Requirements analysis | SRS / user stories with acceptance criteria | BA, PO, team |
| 3 | Design | HLD (architecture), LLD (classes, APIs, DB schema) | Architects, devs |
| 4 | Implementation | Code, code reviews, unit tests | Developers |
| 5 | Testing | Test reports, defects | QA + devs |
| 6 | Deployment | Release in production | DevOps / devs |
| 7 | Maintenance | Bug fixes, enhancements, monitoring | Everyone |

**Cost of a defect grows the later it's found:** a requirements mistake fixed in production can cost 10–100× more than fixing it during analysis. That's the argument for early feedback (reviews, tests, prototypes).

## 2. Models
| Model | How it works | Pros | Cons | Fits |
|---|---|---|---|---|
| **Waterfall** | Sequential phases with sign-off gates | Simple, documented, predictable | Late feedback, change is expensive | Fixed, well-understood requirements; regulated work |
| **V-Model** | Waterfall with a matching test level for each phase | Testing planned early | Still rigid | Safety-critical (medical, automotive) |
| **Iterative / Incremental** | Build in pieces, refine each iteration | Early partial delivery | Needs good architecture up front | Large systems |
| **Spiral** | Iterations driven by risk analysis | Risk-focused | Complex, costly | High-risk, large projects |
| **Agile** (Scrum, Kanban, XP) | Short iterations, working software, continuous feedback | Adapts to change, fast value | Less predictable long-term, needs discipline | Most product development today |
| **DevOps** | Extends Agile into operations: CI/CD, automation, shared ownership | Fast, reliable releases | Culture + tooling investment | Cloud/SaaS |

V-model pairing: Requirements ↔ Acceptance testing · System design ↔ System testing · Architecture ↔ Integration testing · Module design ↔ Unit testing.

## 3. Agile
**Manifesto values:** individuals and interactions over processes and tools; working software over comprehensive documentation; customer collaboration over contract negotiation; responding to change over following a plan.

### Scrum
| Roles | Events (time-boxed) | Artifacts |
|---|---|---|
| **Product Owner**: maximises value, owns and orders the backlog | **Sprint** (1–4 weeks, usually 2) | **Product backlog** |
| **Scrum Master**: coaches, removes impediments | **Sprint planning**: what and how, sprint goal | **Sprint backlog** |
| **Developers**: build the increment, self-manage | **Daily scrum** (15 min) | **Increment** (meets the Definition of Done) |
| | **Sprint review**: demo to stakeholders | |
| | **Retrospective**: improve the process | |

- **User story:** "As a *shopper*, I want *to save my cart* so that *I can buy later*." Good stories follow **INVEST** (Independent, Negotiable, Valuable, Estimable, Small, Testable).
- **Acceptance criteria** often in Given/When/Then (Gherkin).
- **Definition of Ready** (story can enter a sprint) vs **Definition of Done** (code reviewed, tested, documented, deployed to staging…).
- **Estimation:** story points (Fibonacci 1, 2, 3, 5, 8, 13) via planning poker; **velocity** = points completed per sprint, used for forecasting, never for comparing teams.
- Charts: **burndown** (work left in sprint), burnup (scope vs done).
- **Epic → Feature → Story → Task** hierarchy.

### Kanban
Visualise work on a board (To do → In progress → Review → Done), **limit work in progress (WIP)**, optimise flow (lead time, cycle time). No fixed sprints. Great for support/ops teams.

### XP practices
Pair programming, TDD, continuous integration, refactoring, small releases, collective code ownership.

## 4. Testing in the SDLC
- **Levels:** unit → integration → system → acceptance (UAT).
- **Types:** functional, regression, smoke (does it start?), sanity (did the fix work?), performance/load, security, usability.
- **Test pyramid:** many fast unit tests, fewer integration tests, few slow end-to-end UI tests.
- **Shift-left:** test early (static analysis, unit tests in CI, reviews). **TDD**: red → green → refactor. **BDD**: behaviour specs in business language.
- Black-box (inputs/outputs) vs white-box (internal paths, coverage).

## 5. Quality and engineering practices
Code reviews · coding standards and linters · static analysis (SonarQube) · CI on every push · feature flags · trunk-based development · semantic versioning (MAJOR.MINOR.PATCH) · documentation (READMEs, ADRs for architecture decisions) · blameless postmortems.

### Environments
`Local → Dev → QA/Test → Staging (prod-like) → Production`. Promote the **same artifact**; only configuration differs.

### Maintenance types
Corrective (bugs), adaptive (new OS/regulations), perfective (performance, features), preventive (refactoring, tech debt).

## 6. Real-world workflow (matches the animation)
**Waterfall:** each phase hands a signed-off document to the next; defects found in testing travel back to development late. **Scrum:** PO orders the backlog → sprint planning picks top stories → daily stand-ups during a 2-week sprint → review demos a working increment → retro improves the process → feedback becomes new backlog items. The loop repeats every sprint.

## 7. Interview questions
<details><summary>Waterfall vs Agile: when would you still choose Waterfall?</summary>
When requirements are fixed and well understood, change is rare, and heavy documentation or regulatory sign-off is required (some government, medical, construction-like projects).
</details>
<details><summary>What happens if a sprint's work isn't finished?</summary>
Unfinished items return to the product backlog to be re-prioritised; the sprint isn't extended. The retro looks at why (over-commitment, unclear stories, interruptions).
</details>
<details><summary>What is velocity and how should it be used?</summary>
Story points completed per sprint. Use it for the team's own forecasting and capacity planning, not as a productivity target or cross-team comparison.
</details>
<details><summary>Definition of Done vs acceptance criteria?</summary>
Acceptance criteria are specific to one story. The Definition of Done applies to every item (reviewed, tested, merged, documented, deployed to staging).
</details>
<details><summary>Smoke vs sanity vs regression testing?</summary>
Smoke: broad, shallow check that the build works at all. Sanity: narrow check that a specific fix/feature works. Regression: re-run existing tests to make sure nothing else broke.
</details>

## Resources
- scrumguides.org (the official Scrum Guide), agilemanifesto.org, *Accelerate* (Forsgren, Humble, Kim)
