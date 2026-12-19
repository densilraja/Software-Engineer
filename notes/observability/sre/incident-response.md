# Incident Response & Runbooks

> **Level:** Beginner · During an outage, assign one Incident Commander, mitigate customer impact FIRST (rollback/failover), and follow pre-written runbooks.

## In one line

During an outage, assign one Incident Commander, mitigate customer impact FIRST (rollback/failover), and follow pre-written runbooks.

## Real-life analogy

When a kitchen catches fire, one person grabs the extinguisher (`mitigate`) while another calls the fire brigade (`comms`) — nobody stops mid-fire to debate why the oil overheated (`root cause`).

## Why it exists

- **Without it:** Ten engineers talk over each other in one Slack channel, someone tries to push an untested hotfix instead of rolling back, and customers hear nothing for an hour.
- **With it:** Mitigation happens in minutes, status page updates go out every 15 minutes, and deep debugging happens calmly after users are safe.

## How it works

Each numbered step below matches one move in the animation above.

1. **PagerDuty** → **Incident Cmdr** (`page + runbook`): Sev1 fires: checkout errors > 5%.
2. **Incident Cmdr** → **Responder, Status Page** (`assign roles`): IC tells responder to rollback and comms to post status update.
3. **Responder** (`rollout undo`): Previous healthy version restored in 4 minutes.

## Small example

```markdown
# Runbook: Checkout 5xx Spike (Sev1)
1. Check Grafana -> Checkout Dashboard -> DB pool & error codes.
2. If a deploy happened in the last 30m: ROLL BACK immediately (`kubectl rollout undo deploy/order-api`).
3. If DB CPU > 90%: check `pg_stat_activity` for blocked queries.
4. Post status update every 15 min in #incidents.
```

**Expected output:** Any on-call engineer — even at 3 AM on their first week — can mitigate a Sev1 cleanly without guessing.

## Real project use

Every PagerDuty alert in our Prometheus rules includes a `runbook_url` annotation pointing straight to the exact Git Markdown playbook.

## Common mistakes

- Spending 45 minutes trying to diagnose root cause before rolling back a bad release — **mitigate first, investigate second**.
- Letting the Incident Commander also be the person typing terminal commands (their job is coordination, time-keeping, and comms).
- Writing alerts without a linked runbook.

## Interview corner

<details><summary>What is the #1 rule during a Sev1 production outage?</summary>
Restore service for users as fast as possible (rollback, feature flag off, failover, scale up). Deep root-cause analysis comes AFTER mitigation.
</details>

<details><summary>What are the 3 core roles in a major incident?</summary>
1) Incident Commander (owns decisions & coordination), 2) Operations/Responders (execute fixes), 3) Communications Lead (updates stakeholders & status page).
</details>

<details><summary>How do Sev1, Sev2, Sev3, and Sev4 differ?</summary>
Sev1 = full outage / revenue stopped (page immediately, all hands). Sev2 = major feature degraded (page on-call). Sev3 = minor issue with workaround (business hours). Sev4 = cosmetic/low priority.
</details>

## Quick revision

- **Mitigate first:** Rollback, flip feature flag, or fail over before hunting root cause.
- **Incident Commander:** One coordinator keeps the channel calm and prevents duplicate work.
- **Sev1–Sev4:** Clear severity levels decide who gets paged and how fast updates go out.
- **Actionable runbooks:** Every paging alert should link directly to a step-by-step runbook.
- **Regular comms:** Post crisp updates every 15–30 minutes even if the update is 'still investigating'.
