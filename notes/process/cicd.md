# CI/CD

> **Level:** Beginner · design a pipeline that takes every commit from push to production safely and quickly, and explain the release strategies and practices behind it.

## In one line

design a pipeline that takes every commit from push to production safely and quickly, and explain the release strategies and practices behind it.

## Real-life analogy

CI/CD is an automated assembly line in a car factory. The moment you tighten a bolt (`git push`), robots test the brakes, paint the body, and roll the car out to the showroom.

## Why it exists

- **Without it:** Without **CI/CD**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** design a pipeline that takes every commit from push to production safely and quickly, and explain the release strategies and practices behind it.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Developer** → **GitHub** (`push / PR`): Small, frequent merges to main: the core habit of Continuous Integration.
2. **GitHub** → **Build** (`workflow triggered`): A runner checks out the exact commit.
3. **Build** → **Test** (`artifact`): Compile and package once.
4. **Test** → **Quality gate** (`tests ✓`): Fail fast: unit tests first, slower integration tests (Testcontainers) next.
5. **Quality gate** → **Registry** (`docker push app:4f2c1e`): Coverage, code smells, dependency CVEs and image scan pass.
6. **Registry** → **Staging** (`deploy`): Continuous Delivery: every green build is deployable.

## Small example

```text
Trigger → Checkout → Build → Unit tests → Static analysis/security → Package (image) → Push to registry
        → Deploy to staging → Integration / e2e tests → Approval (optional) → Deploy to prod (canary)
        → Verify (metrics) → Promote or roll back
```

**Expected output:** Runs cleanly and confirms the expected behaviour for CI/CD.

## Hands-on: more code and commands

### 3. GitHub Actions example (Spring Boot → Docker → Kubernetes)

```yaml
name: ci-cd
on:
  push: { branches: [main] }
  pull_request:

permissions:
  contents: read
  id-token: write          # OIDC to AWS, no long-lived keys
  packages: write

jobs:
  build-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with: { distribution: temurin, java-version: 21, cache: maven }
      - run: ./mvnw -B verify            # compile + unit + integration tests (Testcontainers)
      - uses: actions/upload-artifact@v4
        with: { name: app-jar, path: target/*.jar }

  image:
    needs: build-test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/download-artifact@v4
        with: { name: app-jar, path: target }
      - uses: docker/login-action@v3
        with: { registry: ghcr.io, username: ${{ github.actor }}, password: ${{ secrets.GITHUB_TOKEN }} }
      - uses: docker/build-push-action@v6
        with:
          context: .
          push: true
          tags: ghcr.io/${{ github.repository }}:${{ github.sha }}
      - uses: aquasecurity/trivy-action@master
        with: { image-ref: "ghcr.io/${{ github.repository }}:${{ github.sha }}", severity: CRITICAL, exit-code: "1" }

  deploy-staging:
    needs: image
    runs-on: ubuntu-latest
    environment: staging
    steps:
      - run: kubectl set image deploy/orders orders=ghcr.io/${{ github.repository }}:${{ github.sha }} -n staging
      - run: ./scripts/smoke-test.sh https://staging.example.com

  deploy-prod:
    needs: deploy-staging
    runs-on: ubuntu-latest
    environment: production         # required reviewers = manual approval gate
    steps:
      - run: kubectl set image deploy/orders orders=ghcr.io/${{ github.repository }}:${{ github.sha }} -n prod
      - run: kubectl rollout status deploy/orders -n prod --timeout=5m
```
Concepts: **workflow** (YAML file) → **jobs** (run on runners, parallel unless `needs`) → **steps** (actions or shell). Triggers: `push`, `pull_request`, `schedule`, `workflow_dispatch`. Matrix builds test many versions at once.

Other tools: Jenkins (Jenkinsfile, self-hosted, plugins), GitLab CI (`.gitlab-ci.yml`), CircleCI, Azure DevOps, AWS CodePipeline. **GitOps** (Argo CD, Flux): the cluster pulls desired state from a Git repo; deployment = a commit.

## Real project use

Every time someone merges a PR on a **production app**, this builds, tests, and ships the new version without manual SSH uploads.

## Common mistakes

- **Fail fast:** cheap checks first (lint, compile, unit tests).
- **Secrets** come from the CI secret store or OIDC to the cloud; never in the repo.
- Skipping the basics of **CI/CD** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>Continuous delivery vs continuous deployment?</summary>
Delivery: every change is releasable, a human decides when. Deployment: every change that passes the pipeline goes to production automatically.
</details>

<details><summary>Why build the artifact only once?</summary>
So what you tested is exactly what you ship. Rebuilding per environment can pull different dependencies and invalidate earlier tests.
</details>

<details><summary>Blue/green vs canary?</summary>
Blue/green switches all traffic at once between two full environments (fast rollback, double cost). Canary shifts traffic gradually and watches metrics, limiting the blast radius.
</details>

<details><summary>How do you handle DB schema changes with zero downtime?</summary>
Backward-compatible expand/contract migrations so old and new app versions both work during the rollout; never rename or drop in the same release that changes code.
</details>

<details><summary>How do you keep a pipeline fast?</summary>
Caching, parallel jobs, test splitting, running only affected modules, incremental builds, and keeping slow e2e suites small.
</details>

## Quick revision

- **What it is:** design a pipeline that takes every commit from push to production safely and quickly, and explain the release strategies and practices behind it.
- **Fail fast:** cheap checks first (lint, compile, unit tests).
- **Build once, deploy many:** the same immutable artifact (image tagged with the commit SHA) goes to every environment; only config differs.
- **Everything as code:** pipeline, infrastructure (Terraform), configuration.
- **Fast pipelines:** cache dependencies, run jobs in parallel, aim for < 10 minutes to feedback.

<details><summary>Quick comparison table (extra reference)</summary>

| Term | Meaning |
|---|---|
| **Continuous Integration (CI)** | Developers merge small changes to the main branch often; every change is automatically built and tested |
| **Continuous Delivery** | Every green build is **releasable**; going to production is a button click (manual approval) |
| **Continuous Deployment** | Every green build goes to production **automatically**, no human gate |

</details>
