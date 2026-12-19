# GitLab CI/CD Pipelines

> **Level:** Intermediate · Define your entire build, test, security scan, and deploy pipeline in one `.gitlab-ci.yml` file executed by GitLab Runners.

## In one line

Define your entire build, test, security scan, and deploy pipeline in one `.gitlab-ci.yml` file executed by GitLab Runners.

## Real-life analogy

Just like GitHub Actions, `.gitlab-ci.yml` is a factory conveyor belt written in YAML — each stage (`build → test → deploy`) only starts when the previous stage passes.

## Why it exists

- **Without it:** Enterprise teams running self-hosted GitLab still trigger manual Jenkins clicks instead of version-controlled, merge-request-integrated pipelines.
- **With it:** Every Merge Request automatically runs tests, caches Maven dependencies, shows JUnit/JaCoCo reports right in the MR UI, and deploys to staging/prod with manual approval gates.

## How it works

Each numbered step below matches one move in the animation above.

1. **Merge Request** → **K8s Runner** (`trigger pipeline`): Runner spins up maven:3.9 container.
2. **K8s Runner** → **Artifacts** (`save JAR + JUnit`): Tests pass; JAR stored as artifact.
3. **Artifacts** → **Prod Deploy** (`manual approve`): Lead clicks Approve on main -> deploys to prod.

## Small example

```yaml
# .gitlab-ci.yml
stages: [build, test, deploy]

build_app:
  stage: build
  image: maven:3.9-eclipse-temurin-21
  script: ["mvn -B package -DskipTests"]
  artifacts: { paths: ["target/*.jar"], expire_in: 1 day }

deploy_prod:
  stage: deploy
  script: ["./scripts/deploy.sh"]
  environment: { name: production }
  rules: [{ if: '$CI_COMMIT_BRANCH == "main"', when: manual }]
```

**Expected output:** Runs `build_app` in a clean Docker container, passes the JAR artifact forward, and waits for a one-click manual approval before `deploy_prod`.

## Real project use

Many enterprises host private code on GitLab + self-hosted Kubernetes GitLab Runners, pairing `needs:` (DAG execution) to run lint, unit tests, and Trivy scans in parallel.

## Common mistakes

- Confusing `cache` (speeds up `.m2` downloads, best-effort) with `artifacts` (passes built JARs/reports reliably between stages).
- Forgetting `expire_in` on artifacts and filling up GitLab server disk storage.
- Using legacy `only`/`except` instead of modern `rules:`.

## Interview corner

<details><summary>What is the difference between `cache` and `artifacts` in GitLab CI?</summary>
`cache` stores downloaded dependencies (like `.m2` or `node_modules`) to speed up future pipelines. `artifacts` pass build outputs (JARs, test reports) from one stage to the next.
</details>

<details><summary>What does `needs:` do in `.gitlab-ci.yml`?</summary>
It builds a Directed Acyclic Graph (DAG) so a job can start as soon as its specific upstream dependency finishes instead of waiting for the entire previous stage.
</details>

<details><summary>How do GitLab Runners execute jobs?</summary>
Runners poll GitLab for jobs and run them in isolated executors (typically Docker or Kubernetes pods), scaling up on demand.
</details>

## Quick revision

- **.gitlab-ci.yml:** Single YAML file at repo root defining stages, jobs, images, and rules.
- **cache vs artifacts:** Cache = reusable deps (`.m2`); Artifacts = build outputs passed to next stage.
- **rules + when: manual:** Gate production deploys behind explicit human approval on `main`.
- **needs: (DAG):** Run independent jobs early without waiting for slow sibling jobs.
- **GitLab Runners:** Execute jobs cleanly inside ephemeral Docker/Kubernetes containers.
