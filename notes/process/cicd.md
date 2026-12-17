# CI/CD

> **Goal:** design a pipeline that takes every commit from push to production safely and quickly, and explain the release strategies and practices behind it.

## 1. Definitions
| Term | Meaning |
|---|---|
| **Continuous Integration (CI)** | Developers merge small changes to the main branch often; every change is automatically built and tested |
| **Continuous Delivery** | Every green build is **releasable**; going to production is a button click (manual approval) |
| **Continuous Deployment** | Every green build goes to production **automatically**, no human gate |

Why: small batches → smaller risk → faster feedback → faster recovery. DORA metrics measure it: **deployment frequency, lead time for changes, change failure rate, time to restore service**.

## 2. Anatomy of a pipeline
```text
Trigger → Checkout → Build → Unit tests → Static analysis/security → Package (image) → Push to registry
        → Deploy to staging → Integration / e2e tests → Approval (optional) → Deploy to prod (canary)
        → Verify (metrics) → Promote or roll back
```
Principles:
- **Fail fast:** cheap checks first (lint, compile, unit tests).
- **Build once, deploy many:** the same immutable artifact (image tagged with the commit SHA) goes to every environment; only config differs.
- **Everything as code:** pipeline, infrastructure (Terraform), configuration.
- **Fast pipelines:** cache dependencies, run jobs in parallel, aim for < 10 minutes to feedback.
- **Secrets** come from the CI secret store or OIDC to the cloud; never in the repo.

## 3. GitHub Actions example (Spring Boot → Docker → Kubernetes)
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

## 4. Testing in the pipeline
| Stage | Tests | Speed |
|---|---|---|
| Commit | Lint, unit, SAST (static security), secret scanning | Seconds–minutes |
| Build | Integration tests (Testcontainers), contract tests, dependency/CVE scan | Minutes |
| Staging | Smoke, end-to-end, performance, DAST | Minutes–hours |
| Production | Synthetic checks, canary analysis | Continuous |

Quality gates: coverage thresholds, no critical vulnerabilities, SonarQube gate passed.

## 5. Release strategies
| Strategy | How | Pros | Cons |
|---|---|---|---|
| **Recreate** | Stop old, start new | Simple | Downtime |
| **Rolling** | Replace instances gradually (Kubernetes default) | No downtime, no extra infra | Two versions live at once; slow rollback |
| **Blue/green** | Two identical environments; switch traffic at once | Instant switch and rollback | Double infrastructure |
| **Canary** | Small % of traffic to new version, increase while metrics stay healthy | Limits blast radius, real traffic validation | Needs good metrics and traffic routing |
| **Feature flags** | Deploy code dark, enable per user/percentage | Decouples deploy from release; kill switch | Flag debt, testing combinations |
| **A/B testing** | Variants to user segments to compare business metrics | Data-driven product decisions | Not a safety mechanism by itself |

**Database migrations** must be backward compatible during rollouts: *expand → migrate → contract* (add column, deploy code writing both, backfill, switch reads, remove old column later). Tools: Flyway, Liquibase.

## 6. Rollback and recovery
- Keep previous images; rollback = redeploy the last good tag (`kubectl rollout undo`, Argo CD sync to previous commit).
- Automated rollback when canary error rate or latency breaches thresholds (Argo Rollouts, Flagger, Spinnaker).
- Roll forward with a quick fix when rollback isn't possible (e.g. after a destructive migration).
- Blameless postmortem → action items → pipeline improvements.

## 7. DevSecOps checklist
Secret scanning · SAST (CodeQL, Sonar) · dependency scanning (Dependabot, Snyk) · container scanning (Trivy) · IaC scanning (Checkov, tfsec) · signed images (cosign) · least-privilege CI permissions · OIDC instead of static cloud keys · branch protection + required reviews.

## 8. Real-world workflow (matches the animation)
Push → webhook → build → tests → quality gate → image pushed as `app:<sha>` → staging deploy + e2e → approval → canary in production → monitoring compares error rate and latency → promote to 100% or automatically roll back to the previous image.

## 9. Interview questions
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

## Resources
- *Continuous Delivery* (Humble & Farley), *Accelerate*, docs.github.com/actions, argo-cd.readthedocs.io
