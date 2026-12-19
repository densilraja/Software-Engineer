# Blameless Postmortems & DORA Metrics

> **Level:** Intermediate · After every Sev1/Sev2, write a blameless postmortem using 5 Whys to fix system flaws — and track the 4 DORA metrics to measure engineering health.

## In one line

After every Sev1/Sev2, write a blameless postmortem using 5 Whys to fix system flaws — and track the 4 DORA metrics to measure engineering health.

## Real-life analogy

In aviation, when a pilot flips the wrong switch, investigators ask 'why did two critical switches look identical in the dark?' — redesigning the cockpit protects every future pilot.

## Why it exists

- **Without it:** Engineers hide mistakes out of fear, nobody documents what really happened, and the same outage hits again 3 months later.
- **With it:** Honest timelines turn every outage into permanent automated guardrails, while DORA metrics show whether speed and stability are both improving.

## How it works

Each numbered step below matches one move in the animation above.

1. **Outage** → **5 Whys** (`timeline`): Team reconstructs exact timestamps without blame.
2. **5 Whys** → **Action Items** (`3 tickets`): Root cause: missing lock timeout on migration -> add automated check.
3. **Action Items** → **DORA** (`ship fixes`): Next quarter's Change Failure Rate drops below 5%.

## Small example

```text
The 4 DORA Metrics (Elite benchmarks):
1. Deployment Frequency   : Multiple deploys per day
2. Lead Time for Changes  : Commit -> Production in < 1 day
3. Change Failure Rate    : < 15% of deploys cause an incident
4. Mean Time to Recovery  : MTTR < 1 hour
```

**Expected output:** Tracks both velocity (Deploy Frequency, Lead Time) and stability (CFR, MTTR) together so neither is gamed.

## Real project use

After a 12-minute payment outage, our blameless postmortem produced 3 tracked Jira tickets: add a Flyway lock timeout, add a Testcontainers migration test, and add a Grafana alert on lock waits.

## Common mistakes

- Writing 'action item: engineer will be more careful next time' — human memory is NOT a fix! Action items must be code, tests, alerts, or automation.
- Writing a postmortem and never tracking its action items in sprint planning.
- Optimizing only Deploy Frequency while letting Change Failure Rate spike.

## Interview corner

<details><summary>Why must postmortems be blameless?</summary>
Assume engineers acted with good intent based on the information they had. Blaming people makes them hide errors; fixing systems (tests, flags, limits) prevents the mistake for everyone.
</details>

<details><summary>What are the 4 DORA metrics?</summary>
Deployment Frequency, Lead Time for Changes (speed), Change Failure Rate, and Mean Time to Recovery / MTTR (stability).
</details>

<details><summary>How does the '5 Whys' technique work?</summary>
Keep asking 'why did that happen?' until you move past the surface symptom ('pod crashed') to the systemic root cause ('no memory limit check in load test CI').
</details>

## Quick revision

- **Blameless culture:** Fix missing guardrails and tools, never blame individuals.
- **5 Whys:** Dig past surface symptoms to the systemic root cause.
- **Concrete actions:** Every postmortem action item must have an owner, due date, and automated fix.
- **DORA speed metrics:** Deployment Frequency and Lead Time for Changes.
- **DORA stability metrics:** Change Failure Rate (CFR) and Mean Time to Recovery (MTTR).
