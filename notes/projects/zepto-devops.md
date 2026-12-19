# Docker, CI/CD & Testing: Overview

> The path every change takes: tests and quality gates in CI, Docker images, and one `docker compose up` to run the whole stack.

## In one line

Push a commit: GitHub Actions runs the full Maven and npm gates; tag a release: images are built and pushed to GHCR with SBOM and provenance; on a server: `docker compose up` starts MySQL, Redis, backend, nginx frontend and Mailpit.

## The pieces

| Stage | Tool | Detail |
| --- | --- | --- |
| Local run | Docker Compose | 5 services + optional Prometheus and Grafana |
| Backend build | Maven wrapper, multi-stage Dockerfile | JDK 21 build stage, JRE 21 runtime, non-root, layered jar |
| Frontend build | Node 22, Vite, nginx-unprivileged | static files + reverse proxy |
| CI backend | `ci-backend.yml` | `./mvnw verify`, coverage upload, OWASP check, Docker build |
| CI frontend | `ci-frontend.yml` | format, lint, typecheck, test with coverage, build |
| Sanity | `ci-sanity.yml` | fast `@Tag("sanity")` suites |
| Security | `codeql.yml`, Dependabot | code scanning, dependency updates |
| Release | `release.yml` on tag `v*.*.*` | images to `ghcr.io/<owner>/zepto-backend` and `zepto-frontend`, GitHub release notes |

## Test pyramid in numbers

- 64 backend test classes: unit tests for every service, `@WebMvcTest`-style controller tests, and 11 Testcontainers integration tests on real MySQL 8.4.
- Frontend: Vitest + Testing Library + MSW (mocked API) with 80% thresholds, Playwright end-to-end with axe accessibility checks.
- Gates: JaCoCo 80% lines and 70% branches overall, 90% for services, security and payment.

## Interview corner

<details><summary>How do you make sure a broken change never reaches main?</summary>

Pull requests run CI: formatting, Checkstyle, PMD, SpotBugs, unit tests, integration tests on real MySQL and coverage thresholds for the backend; lint, typecheck, tests and build for the frontend. Any failure blocks the merge. Releases are only built from tags, so what runs in production is exactly a tested commit.
</details>

## Quick revision

- Compose for running, multi-stage Dockerfiles for images, GitHub Actions for CI and releases.
- Backend gates: `./mvnw verify`; frontend gates: format, lint, typecheck, coverage, build.
- Release on `v*.*.*` tags to GHCR with SBOM + provenance.
