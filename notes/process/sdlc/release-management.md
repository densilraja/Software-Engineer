# Release & Incident Management

> **Level:** Intermediate · Shipping doesn't end at merge.

## In one line

Shipping doesn't end at merge.

## Real-life analogy

Think of it like opening a brand-new flyover next to the old road. First you send 5% of cars across to check for potholes; once it looks safe, you move everyone over.

## Why it exists

- **Without it:** Without **Release & Incident Management**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Shipping doesn't end at merge.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **Tag v2.8.0** → **Staging** (`deploy artifact`): The same build is promoted through environments.
2. **Staging** → **Production** (`deploy, flag at 10%`): Code is live, feature exposed to 10% of users.
3. **Production** → **Alert** (`checkout errors ↑`): Monitoring detects the problem (MTTD).
4. **Alert** → **Incident commander** (`page on-call, declare SEV2`): Roles assigned: commander, tech lead, comms.
5. **Incident commander** → **Production** (`mitigate: flag off`): Restore service first; root cause later (MTTR: 9 min).
6. **Incident commander** → **Status page** (`update customers`): Communicate early and regularly.
7. **Incident commander** → **Postmortem** (`within 48 h`): Timeline, impact, 5 whys: a missing null check + no alert on payment provider timeouts.
8. **Postmortem** → **Action items** (`fix, add test, add alert`): Systems improve; nobody is blamed.

## Small example

```text
MAJOR.MINOR.PATCH   e.g. 2.7.3
MAJOR  incompatible API changes
MINOR  new backward-compatible features
PATCH  backward-compatible bug fixes
pre-release: 3.0.0-rc.1   build metadata: 2.7.3+sha.4f2a1c
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Release & Incident Management.

## Hands-on: more code and commands

### Incident management

```text
Detect (alert/user report) → Triage severity (SEV1–SEV4) → Assemble (incident commander, comms lead)
→ Mitigate first (rollback, flag off, scale up, failover) → Resolve root cause → Postmortem
```
| Role | Job |
|---|---|
| Incident commander | Coordinates, decides, keeps focus |
| Ops/tech lead | Investigates and applies fixes |
| Communications | Status page, stakeholder updates |

Key metrics: **MTTD** (detect), **MTTR** (restore), change failure rate, deployment frequency, lead time (**DORA metrics**).

## Real project use

Every two-week sprint on a **real product team** uses this to turn a PM's idea into a tested feature in production.

## Common mistakes

- Skipping the basics of **Release & Incident Management** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Release & Incident Management** locally.
- Copying a snippet from the internet without checking how **Release & Incident Management** behaves under real production load.

## Interview corner

<details><summary>What does each part of SemVer mean?</summary>
MAJOR for breaking changes, MINOR for backward-compatible features, PATCH for backward-compatible fixes.
</details>

<details><summary>First thing to do in a production incident?</summary>
Mitigate user impact (roll back, disable the flag, fail over) before deep root-cause analysis, while communicating status.
</details>

<details><summary>What are the DORA metrics?</summary>
Deployment frequency, lead time for changes, change failure rate and time to restore service.
</details>

## Quick revision

- **What it is:** Shipping doesn't end at merge.
- SemVer for versions; flags and progressive delivery for safe releases.
- Incidents: mitigate first, communicate, then fix.
- Blameless postmortems and DORA metrics drive improvement.
- **Watch out:** Skipping the basics of Release & Incident Management and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Approach | Description |
|---|---|
| Release train | Fixed schedule (e.g. every 2 weeks); whatever is ready ships |
| Continuous delivery | Every merged change is releasable; deploy on demand |
| Continuous deployment | Every green change goes to production automatically |
| **Feature flags** | Deploy code dark; release by toggling per user/percentage |
| Progressive delivery | Canary → % rollout → all, with automated analysis |

</details>
