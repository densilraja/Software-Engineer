# Release & Incident Management

> Shipping doesn't end at merge. **Release management** decides how versions are numbered, packaged, rolled out and communicated. **Incident management** handles production problems quickly and learns from them with blameless **postmortems**.

## Versioning: SemVer
```text
MAJOR.MINOR.PATCH   e.g. 2.7.3
MAJOR  incompatible API changes
MINOR  new backward-compatible features
PATCH  backward-compatible bug fixes
pre-release: 3.0.0-rc.1   build metadata: 2.7.3+sha.4f2a1c
```
Services that deploy continuously often use build numbers/git SHAs internally and SemVer for public APIs and libraries.

## Release approaches
| Approach | Description |
|---|---|
| Release train | Fixed schedule (e.g. every 2 weeks); whatever is ready ships |
| Continuous delivery | Every merged change is releasable; deploy on demand |
| Continuous deployment | Every green change goes to production automatically |
| **Feature flags** | Deploy code dark; release by toggling per user/percentage |
| Progressive delivery | Canary → % rollout → all, with automated analysis |

Release notes / changelog (Conventional Commits → generated changelogs), tags (`v2.7.3`), hotfix branches for urgent patches.

## Environments
`dev → test/QA → staging (prod-like) → production`; same artifact promoted through each, config differs.

## Incident management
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

## Blameless postmortem
Timeline, impact, root cause(s) (5 whys), what went well, what didn't, action items with owners and dates. Focus on systems and processes, not individuals.

## Interview questions
<details><summary>What does each part of SemVer mean?</summary>MAJOR for breaking changes, MINOR for backward-compatible features, PATCH for backward-compatible fixes.</details>
<details><summary>First thing to do in a production incident?</summary>Mitigate user impact (roll back, disable the flag, fail over) before deep root-cause analysis, while communicating status.</details>
<details><summary>What are the DORA metrics?</summary>Deployment frequency, lead time for changes, change failure rate and time to restore service.</details>

## Quick recap
- SemVer for versions; flags and progressive delivery for safe releases.
- Incidents: mitigate first, communicate, then fix.
- Blameless postmortems and DORA metrics drive improvement.
