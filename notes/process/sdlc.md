# SDLC

> **Level:** Beginner · describe how software goes from idea to production, compare the main models, and speak fluently about Agile/Scrum, estimation and quality practices.

## In one line

describe how software goes from idea to production, compare the main models, and speak fluently about Agile/Scrum, estimation and quality practices.

## Real-life analogy

SDLC is the step-by-step playbook for building a house: decide what you want, draw the plan, build it, inspect it, hand over keys, and maintain it.

## Why it exists

- **Without it:** Without **SDLC**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** describe how software goes from idea to production, compare the main models, and speak fluently about Agile/Scrum, estimation and quality practices.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Classic SDLC (Waterfall)**

1. **Requirements** (`gather & analyse`): Talk to stakeholders, write the SRS, check feasibility.
2. **Requirements** → **Design** (`signed-off SRS`): In Waterfall each phase finishes before the next starts, with a sign-off gate.
3. **Design** → **Development** (`architecture + LLD`): Architecture, data model, APIs and class design.
4. **Development** → **Testing** (`build`): Code is written, reviewed and handed to QA.
5. **Testing** → **Development** (`defects`): Bugs go back to development.
6. **Development** → **Testing** (`fixed build`): Retest and regression test.
7. **Testing** → **Deployment** (`UAT passed`): The customer accepts and the release is deployed.
8. **Deployment** → **Maintenance** (`go-live`): Maintenance (corrective, adaptive, perfective) is usually the longest phase.

**Scrum sprint**

9. **Product backlog** (`prioritise stories`): The Product Owner orders the backlog by value.
10. **Product backlog** → **Sprint planning** (`top stories`): Sprint planning: the team picks what it can finish, based on velocity, and sets a Sprint Goal.
11. **Sprint planning** → **Sprint (2 wks)** (`sprint backlog`): The team self-organises.
12. **Sprint (2 wks)** (`daily stand-up`): 15 minutes: progress toward the goal and blockers.
13. **Sprint (2 wks)** → **Review + Retro** (`potentially shippable increment`): Sprint review demos working software to stakeholders and gathers feedback.
14. **Review + Retro** (`retrospective`): What went well, what to improve, and one concrete action for next sprint.
15. **Review + Retro** → **Product backlog** (`feedback → new stories`): Feedback flows back every 2 weeks instead of at the end of the project.

## Small example

```bash
# Quick check command for SDLC
echo "Testing SDLC" # runs cleanly in your shell
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

Every two-week sprint on a **real product team** uses this to turn a PM's idea into a tested feature in production.

## Common mistakes

- **Estimation:** story points (Fibonacci 1, 2, 3, 5, 8, 13) via planning poker; **velocity** = points completed per sprint, used for forecasting, never for comparing teams.
- **Test pyramid:** many fast unit tests, fewer integration tests, few slow end-to-end UI tests.
- Skipping the basics of **SDLC** and jumping straight into advanced tuning before measuring.

## Interview corner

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

## Quick revision

- **What it is:** describe how software goes from idea to production, compare the main models, and speak fluently about Agile/Scrum, estimation and quality practices.
- **User story:** "As a *shopper*, I want *to save my cart* so that *I can buy later*." Good stories follow **INVEST** (Independent, Negotiable, Valuable, Estimable, Small, Testable).
- **Acceptance criteria** often in Given/When/Then (Gherkin).
- **Definition of Ready** (story can enter a sprint) vs **Definition of Done** (code reviewed, tested, documented, deployed to staging…).
- **Estimation:** story points (Fibonacci 1, 2, 3, 5, 8, 13) via planning poker; **velocity** = points completed per sprint, used for forecasting, never for comparing teams.

<details><summary>Quick comparison table (extra reference)</summary>

| # | Phase | Output | Who |
|---|---|---|---|
| 1 | Planning & feasibility | Scope, cost, timeline, risks | PM, stakeholders |
| 2 | Requirements analysis | SRS / user stories with acceptance criteria | BA, PO, team |
| 3 | Design | HLD (architecture), LLD (classes, APIs, DB schema) | Architects, devs |
| 4 | Implementation | Code, code reviews, unit tests | Developers |
| 5 | Testing | Test reports, defects | QA + devs |
| 6 | Deployment | Release in production | DevOps / devs |
| 7 | Maintenance | Bug fixes, enhancements, monitoring | Everyone |

</details>
