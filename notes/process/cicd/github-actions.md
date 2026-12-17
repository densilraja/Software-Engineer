# GitHub Actions

> **GitHub Actions** runs workflows defined in YAML under `.github/workflows/`. Workflows are triggered by events, contain **jobs** that run on **runners**, and jobs contain **steps** (shell commands or reusable **actions**).

## Anatomy
```yaml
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
      - uses: actions/setup-java@v4
        with: { distribution: temurin, java-version: ${{ matrix.java }}, cache: maven }
      - run: ./mvnw -B verify
      - uses: actions/upload-artifact@v4
        if: failure()
        with: { name: surefire-${{ matrix.java }}, path: target/surefire-reports }

  image:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    permissions: { contents: read, packages: write, id-token: write }
    steps:
      - uses: actions/checkout@v4
      - uses: docker/login-action@v3
        with: { registry: ghcr.io, username: ${{ github.actor }}, password: ${{ secrets.GITHUB_TOKEN }} }
      - uses: docker/build-push-action@v6
        with: { push: true, tags: ghcr.io/${{ github.repository }}:${{ github.sha }} }
```

## Concepts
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

## Security tips
- Least-privilege `permissions`; default token read-only.
- Pin third-party actions to a commit SHA.
- Be careful with `pull_request_target` and untrusted input in `run:` (script injection).
- Use environments with approvals for production deploys.

## This site's own pipeline
`.github/workflows/pages.yml` validates every note and animation, then deploys to GitHub Pages with `actions/upload-pages-artifact` and `actions/deploy-pages`.

## Interview questions
<details><summary>How do jobs share data?</summary>Jobs run on separate runners, so they pass files via artifacts (or caches) and values via job outputs.</details>
<details><summary>How do you deploy to AWS without storing access keys?</summary>Use GitHub's OIDC provider: the workflow requests an id-token and assumes an IAM role trusted for that repo/branch.</details>
<details><summary>What does a matrix do?</summary>Runs the same job for each combination of values, e.g. multiple Java versions or OSes, in parallel.</details>

## Quick recap
- Workflow → jobs → steps; triggered by events.
- needs, matrix, cache, artifacts, environments.
- Least privilege, pinned actions, OIDC for cloud.
