# Pipeline Stages

> A **CI/CD pipeline** automates the path from a commit to running software. **Continuous Integration** builds and tests every change; **Continuous Delivery** keeps every change releasable (deploy by a button); **Continuous Deployment** releases every green change automatically.

## CI vs CD vs CD
| Practice | Automates up to | Human step |
|---|---|---|
| Continuous Integration | Build + test on every push/PR | Merge, release |
| Continuous Delivery | Deployable artifact + staging deploy | Approve production deploy |
| Continuous Deployment | Production deploy | None (monitoring + rollback automated) |

## Typical stages
```text
1. Trigger        push / PR / tag / schedule
2. Checkout       source + dependencies (cached)
3. Build          compile, package (mvn package, docker build)
4. Unit tests     fast feedback, coverage
5. Static checks  lint, SAST, secrets, licences
6. Package        versioned artifact / image → registry
7. Integration    Testcontainers, contract tests
8. Deploy staging prod-like environment, migrations
9. E2E / smoke    critical journeys, performance budget
10. Approval      manual gate (delivery) or automatic (deployment)
11. Deploy prod   rolling / blue-green / canary
12. Verify        health checks, SLO-based analysis, auto-rollback
```

## Principles
- **Fast feedback**: fail early; cheapest checks first; parallelise.
- **Build once, deploy many**: same artifact promoted through environments.
- Pipelines as code (YAML/Jenkinsfile) in the repo, reviewed like code.
- Reproducible builds: pinned versions, lockfiles, hermetic environments.
- Keep main green; fix or revert broken builds immediately.
- Secrets from the CI secret store or OIDC to the cloud, never in code.

## DORA metrics
Deployment frequency, lead time for changes, change failure rate, time to restore. Good pipelines improve all four.

## Interview questions
<details><summary>Continuous delivery vs continuous deployment?</summary>Delivery keeps every change ready to release with a manual go decision; deployment releases every passing change automatically.</details>
<details><summary>What does "build once, deploy many" mean?</summary>Build the artifact a single time and promote that exact artifact through test, staging and production, changing only configuration.</details>
<details><summary>How do you speed up a slow pipeline?</summary>Cache dependencies, parallelise jobs, run cheap tests first, split test suites, use incremental builds and only run what changed.</details>

## Quick recap
- CI: build + test every change; CD: always releasable / auto-released.
- Stages from fast to slow; one artifact promoted.
- Measure with DORA metrics.
