# SRE, Incidents & DR

> **Level:** Beginner · Site Reliability Engineering treats operations as a software problem: define SLOs, plan for disasters (RPO/RTO), run calm incidents, and learn without blame.

## In one line

Site Reliability Engineering treats operations as a software problem: define SLOs, plan for disasters (RPO/RTO), run calm incidents, and learn without blame.

## Real-life analogy

An airline doesn't just hope engines never fail — it trains pilots on emergency checklists (`runbooks`), carries backup systems (`DR`), practices in simulators (`chaos/GameDays`), and investigates every snag (`blameless postmortem`).

## Why it exists

- **Without it:** Outages turn into chaotic 4-hour Slack panic, nobody knows who is in charge, backups turn out to be corrupted, and the exact same bug repeats next month.
- **With it:** Clear severity levels, tested backups, calm incident roles, and blameless postmortems steadily drive MTTR down.

## How it works

Each numbered step below matches one move in the animation above.

1. **SLO Alert** → **Incident** (`Sev1 paged`): Checkout 5xx rate crosses burn-rate threshold.
2. **Incident** (`mitigate (rollback)`): IC coordinates rollback in 6 minutes; orders recover.
3. **Incident** → **Postmortem** (`blameless review`): Team traces root cause with 5 Whys without blaming anyone.
4. **Postmortem** → **Guardrail** (`add CI guardrail`): Adds automated check so this failure class can't repeat.

## Small example

```text
Reliability formula:
SLI (what users feel) -> SLO (internal target) -> Error Budget (100% - SLO)
If Error Budget > 0: ship features fast.
If Error Budget == 0: freeze risky launches, fix reliability.
```

**Expected output:** Gives product and engineering one objective rule to balance shipping speed against stability.

## Real project use

When our checkout service burned 60% of its monthly error budget in one week, the team paused new promo features for 3 days to fix DB connection leaks and add circuit breakers.

## Common mistakes

- Aiming for 100% uptime — 100% is the wrong target because the cost of the last 0.01% is astronomical and leaves zero budget for deployments.
- Treating 'toil' (repetitive manual restarts/tickets) as normal instead of automating it away.
- Blaming the engineer who clicked 'Deploy' instead of fixing the missing automated guardrail.

## Interview corner

<details><summary>What is 'toil' in SRE?</summary>
Manual, repetitive, interrupt-driven operational work that scales linearly with traffic and adds no lasting engineering value (e.g. manually restarting stuck services). SRE caps toil below 50%.
</details>

<details><summary>How do DevOps and SRE relate?</summary>
DevOps is the broader culture of breaking down dev/ops silos. SRE is Google's concrete implementation of DevOps using SLOs, error budgets, toil limits, and blameless postmortems.
</details>

<details><summary>Why is 100% reliability almost always the wrong target?</summary>
Users can't distinguish 99.99% from 100% over shaky mobile networks, while chasing 100% freezes releases and multiplies infrastructure cost.
</details>

## Quick revision

- **Error budget:** `100% - SLO` — objectively balances feature velocity vs reliability work.
- **RPO & RTO:** How much data you can lose (RPO) and how fast you must recover (RTO).
- **Incident roles:** Incident Commander coordinates; responders debug; comms lead updates users.
- **Blameless postmortem:** Fix missing guardrails and runbooks, never punish individuals.
- **DORA metrics:** Deploy Frequency, Lead Time, MTTR, and Change Failure Rate.
