# GitHub Actions

> **Level:** Beginner · GitHub Actions runs workflows defined in YAML under .github/workflows/.

## In one line

GitHub Actions runs workflows defined in YAML under .github/workflows/.

## Real-life analogy

Think of CI/CD like an automated toll plaza and quality gate: every change gets checked the same way before reaching users.

## Why it exists

- **Without it:** Without **GitHub Actions**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** GitHub Actions runs workflows defined in YAML under .github/workflows/.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Run**

1. **push to main** → **Workflow ci.yml** (`trigger`): The push event matches on: push branches: [main].
2. **Workflow ci.yml** → **test (java 17)**, **test (java 21)** (`matrix → 2 parallel jobs`): Each job gets a fresh runner VM.
3. **Maven cache** → **test (java 17)** (`restore dependencies`): Cache hit: builds skip downloading the internet.
4. **test (java 21)** (`mvnw verify ✓`): Both versions pass.
5. **test (java 17)** → **image job** (`needs satisfied`): The image job waits for all test jobs.
6. **image job** → **GHCR** (`build & push :sha`): Uses GITHUB_TOKEN with packages: write only for this job.

**Failure**

7. **test (java 21)** (`test fails on 21`): A behaviour change in the newer JDK.
8. **test (java 21)** → **Workflow ci.yml** (`upload surefire reports`): If: failure() keeps reports as artifacts for debugging.
9. **image job** (`skipped`): Needs: test blocks the image job; nothing broken gets published.

## Small example

```yaml
# Minimal example: GitHub Actions
name: ci
on:
  push: { branches: [main] }
  pull_request:
permissions: { contents: read }
concurrency: { group: ci-${{ github.ref }}, cancel-in-progress: true }

jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix: { java: [17, 21] }
    steps:
      - uses: actions/checkout@v4
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Real project use

Every time someone merges a PR on a **production app**, this builds, tests, and ships the new version without manual SSH uploads.

## Common mistakes

- Be careful with `pull_request_target` and untrusted input in `run:` (script injection).
- Skipping the basics of **GitHub Actions** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **GitHub Actions** locally.

## Interview corner

<details><summary>How do jobs share data?</summary>
Jobs run on separate runners, so they pass files via artifacts (or caches) and values via job outputs.
</details>

<details><summary>How do you deploy to AWS without storing access keys?</summary>
Use GitHub's OIDC provider: the workflow requests an id-token and assumes an IAM role trusted for that repo/branch.
</details>

<details><summary>What does a matrix do?</summary>
Runs the same job for each combination of values, e.g. multiple Java versions or OSes, in parallel.
</details>

## Quick revision

- **What it is:** GitHub Actions runs workflows defined in YAML under .github/workflows/.
- Workflow → jobs → steps; triggered by events.
- needs, matrix, cache, artifacts, environments.
- Least privilege, pinned actions, OIDC for cloud.
- Least-privilege `permissions`; default token read-only.

<details><summary>Quick comparison table (extra reference)</summary>

| Concept | Notes |
|---|---|
| Triggers (`on`) | push, pull_request, schedule (cron), workflow_dispatch (manual), release, tags |
| Jobs | Run in parallel by default; `needs` creates order |
| Runners | GitHub-hosted (Ubuntu/Windows/macOS) or self-hosted |
| Matrix | Same job across versions/OSes |
| Caching | `actions/cache` or setup-* `cache:` |
| Artifacts | Pass files between jobs / keep reports |
| Secrets & vars | Repo/org/environment level; masked in logs |
| Environments | Protection rules, required reviewers, env secrets |
| **OIDC** | `id-token: write` → short-lived cloud credentials (no stored AWS keys) |
| Reusable workflows / composite actions | Share pipelines across repos |

</details>
