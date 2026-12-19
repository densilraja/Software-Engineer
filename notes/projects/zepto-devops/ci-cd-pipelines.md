# CI/CD with GitHub Actions

> Five workflows keep the Zepto clone green: backend CI, frontend CI, a fast sanity gate, CodeQL, and a tag-driven release.

## In one line

Path-filtered CI runs `./mvnw verify` and the npm gates on every push and PR; `v*.*.*` tags build both Docker images, push them to GHCR with SBOM and provenance, and draft GitHub release notes.

## ci-backend.yml

```yaml
name: CI backend
on:
  push:
    branches: [main]
    paths: ['zepto-backend/**', '.github/workflows/ci-backend.yml']
  pull_request:
    paths: ['zepto-backend/**', '.github/workflows/ci-backend.yml']
  schedule:
    - cron: '17 4 * * 1'          # weekly, catches newly published CVEs
jobs:
  build:
    name: Build, static analysis and tests
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@v5
      - uses: actions/setup-java@v5
        with: { distribution: temurin, java-version: '21' }
      - name: Download Maven
        run: for i in 1 2 3 4 5; do ./mvnw -B -v && exit 0; sleep $((i * 10)); done; exit 1
      - name: Verify
        run: ./mvnw -B -ntp verify
      - uses: actions/upload-artifact@v4      # JaCoCo report + test reports
  dependency-check:                            # OWASP, needs NVD_API_KEY secret
  docker:
    steps:
      - uses: docker/setup-buildx-action@v3
      - uses: docker/build-push-action@v6       # build only, proves the Dockerfile works
```

What `./mvnw verify` runs: Spotless (format), Checkstyle, PMD, SpotBugs, unit tests (Surefire), integration tests with Testcontainers (Failsafe), JaCoCo merge and thresholds, Javadoc doclint.

The "Download Maven" retry loop exists because the Maven wrapper download occasionally failed on runners; five tries with growing sleeps fixed flaky red builds.

## ci-frontend.yml

```yaml
- run: npm ci
- run: npm run format:check     # Prettier
- run: npm run lint             # ESLint strict type-checked + jsx-a11y, 0 warnings
- run: npm run typecheck        # tsc -b --noEmit
- run: npm run test:coverage    # Vitest, 80% thresholds
- run: npm run build            # tsc -b && vite build
```

## ci-sanity.yml

A quick gate: backend `./mvnw -B test -Dgroups=sanity -Djacoco.skip=true` (tests tagged `@Tag("sanity")`) and frontend `npm run test:sanity`, giving a signal in a minute or two before the full suites finish.

## release.yml

```yaml
on:
  push:
    tags: ['v*.*.*']
jobs:
  images:
    strategy:
      matrix:
        include:
          - { name: backend,  context: zepto-backend }
          - { name: frontend, context: Zepto-Frontend }
    steps:
      - uses: docker/login-action@v3          # ghcr.io with GITHUB_TOKEN
      - uses: docker/metadata-action@v5        # tags: 1.2.0, 1.2, latest
        with: { images: 'ghcr.io/${{ github.repository_owner }}/zepto-${{ matrix.name }}' }
      - uses: docker/build-push-action@v6
        with: { provenance: true, sbom: true, push: true }
  release:
    needs: images
    steps:
      - uses: softprops/action-gh-release@v2
        with: { generate_release_notes: true }
```

## Supply chain

- CodeQL scans Java and TypeScript for vulnerabilities.
- Dependabot opens PRs for Maven, npm, Docker base images and Actions versions.
- SBOM (software bill of materials) and provenance attestations are attached to every image.

## What CD would add

Today a release produces images; deploying them is manual (`docker compose pull && up -d`). A deploy job could SSH to the server (or use AWS SSM) after the images job, or ECS could watch the image tag. Add a smoke test (`/actuator/health/readiness`) and roll back on failure.

## Interview corner

<details><summary>Why path filters on the workflows?</summary>

The repo has backend and frontend in one place. A CSS change should not run 10 minutes of Testcontainers tests. Path filters run only the pipeline for what changed, while the workflow file itself is included so editing CI triggers it.
</details>

<details><summary>CI vs CD vs continuous deployment?</summary>

CI: every change is built and tested automatically. Continuous delivery: every passing change is packaged and ready to release with one click (our tagged images). Continuous deployment: every passing change goes to production automatically with no human step.
</details>

## Quick revision

- ci-backend: `./mvnw verify` (format, static analysis, unit + IT, JaCoCo), OWASP, Docker build; weekly cron.
- ci-frontend: format, lint, typecheck, coverage, build.
- ci-sanity: `@Tag("sanity")` fast suite; CodeQL + Dependabot.
- release on `v*.*.*`: GHCR images with SBOM + provenance, release notes.
