# Pipeline Stages

> **Level:** Beginner · A CI/CD pipeline automates the path from a commit to running software.

## In one line

A CI/CD pipeline automates the path from a commit to running software.

## Real-life analogy

Think of it like opening a brand-new flyover next to the old road. First you send 5% of cars across to check for potholes; once it looks safe, you move everyone over.

## Why it exists

- **Without it:** Without **Pipeline Stages**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A CI/CD pipeline automates the path from a commit to running software.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Green path**

1. **git push** → **Build** (`trigger`): Every push runs the pipeline.
2. **Build** → **Unit + static** (`compiled`): Cheapest checks first for fast feedback.
3. **Unit + static** → **Package** (`green`): Build the artifact once, tagged with the commit SHA.
4. **Package** → **Deploy staging** (`promote image`): The same image goes to staging…
5. **Deploy staging** → **Approval gate** (`smoke tests pass`): Continuous delivery waits for a click; continuous deployment skips this gate.
6. **Approval gate** → **Deploy prod** (`approved`): …and then to production.
7. **Deploy prod** → **Verify** (`watch error rate & latency`): Automated checks decide to continue or roll back.

**Fail fast**

8. **git push** → **Build** (`trigger`): Another change.
9. **Build** → **Unit + static** (`compiled`): Tests run.
10. **Unit + static** (`2 tests fail`): The pipeline stops here; nothing is packaged or deployed.
11. **Unit + static** → **Developer** (`red build in 3 min`): Fast feedback while context is fresh; main stays releasable.

## Small example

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

**Expected output:** Runs cleanly and confirms the expected behaviour for Pipeline Stages.

## Real project use

Every time someone merges a PR on a **production app**, this builds, tests, and ships the new version without manual SSH uploads.

## Common mistakes

- **Fast feedback**: fail early; cheapest checks first; parallelise.
- Secrets from the CI secret store or OIDC to the cloud, never in code.
- Stages from fast to slow; one artifact promoted.

## Interview corner

<details><summary>Continuous delivery vs continuous deployment?</summary>
Delivery keeps every change ready to release with a manual go decision; deployment releases every passing change automatically.
</details>

<details><summary>What does "build once, deploy many" mean?</summary>
Build the artifact a single time and promote that exact artifact through test, staging and production, changing only configuration.
</details>

<details><summary>How do you speed up a slow pipeline?</summary>
Cache dependencies, parallelise jobs, run cheap tests first, split test suites, use incremental builds and only run what changed.
</details>

## Quick revision

- **What it is:** A CI/CD pipeline automates the path from a commit to running software.
- CI: build + test every change; CD: always releasable / auto-released.
- Stages from fast to slow; one artifact promoted.
- Measure with DORA metrics.
- **Fast feedback**: fail early; cheapest checks first; parallelise.

<details><summary>Quick comparison table (extra reference)</summary>

| Practice | Automates up to | Human step |
|---|---|---|
| Continuous Integration | Build + test on every push/PR | Merge, release |
| Continuous Delivery | Deployable artifact + staging deploy | Approve production deploy |
| Continuous Deployment | Production deploy | None (monitoring + rollback automated) |

</details>
