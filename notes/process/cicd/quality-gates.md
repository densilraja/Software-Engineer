# Quality & Security Gates

> **Level:** Intermediate · A gate is a pipeline check that must pass before a change moves forward.

## In one line

A gate is a pipeline check that must pass before a change moves forward.

## Real-life analogy

Think of CI/CD like an automated toll plaza and quality gate: every change gets checked the same way before reaching users.

## Why it exists

- **Without it:** Without **Quality & Security Gates**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A gate is a pipeline check that must pass before a change moves forward.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **Pull request** → **Tests gate** (`run`): All tests pass.
2. **Pull request** → **Sonar gate** (`analyse`): No new bugs; coverage on new code 86%.
3. **Pull request** → **SCA gate** (`scan dependencies`): Dependency tree checked against vulnerability databases.
4. **SCA gate** → **Developer** (`CRITICAL CVE in transitive lib`): The new library version pulls a vulnerable JSON parser.
5. **Developer** → **Pull request** (`override transitive version`): Fix guidance shows the patched version.
6. **Pull request** → **Image scan** (`image scan`): Base image and layers clean.
7. **Image scan** → **Merge allowed** (`all gates green`): Only now can the PR merge.

## Small example

```yaml
- uses: aquasecurity/trivy-action@master
  with:
    image-ref: ghcr.io/acme/orders:${{ github.sha }}
    severity: CRITICAL,HIGH
    exit-code: '1'          # fail the job
    ignore-unfixed: true
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Real project use

Every time someone merges a PR on a **production app**, this builds, tests, and ships the new version without manual SSH uploads.

## Common mistakes

- Fail on **new** issues (ratchet), not years of legacy debt.
- Skipping the basics of **Quality & Security Gates** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Quality & Security Gates** locally.

## Interview corner

<details><summary>SAST vs DAST vs SCA?</summary>
SAST analyses your source code without running it; DAST attacks the running application; SCA checks third-party dependencies for known vulnerabilities and licences.
</details>

<details><summary>How do you introduce gates into a legacy codebase?</summary>
Gate only on new code (Sonar's "new code" period, baseline files) so the team isn't blocked by historic issues, and pay debt down gradually.
</details>

<details><summary>What is DevSecOps?</summary>
Integrating security practices and automated checks into the whole delivery pipeline rather than a final manual review.
</details>

## Quick revision

- **What it is:** A gate is a pipeline check that must pass before a change moves forward.
- Gates automate standards: tests, quality, security, performance.
- SAST, SCA, secrets, container and IaC scans.
- Gate on new issues, keep feedback fast and actionable.
- uses: aquasecurity/trivy-action@master

<details><summary>Quick comparison table (extra reference)</summary>

| Gate | Tooling | Fails when |
|---|---|---|
| Compile + unit tests | Maven/Gradle, JUnit | Any test fails |
| Code style / lint | Checkstyle, Spotless, ESLint | Violations |
| Static analysis / quality | SonarQube quality gate | New bugs, smells, duplication, coverage on new code < 80% |
| **SAST** | CodeQL, Semgrep, SonarQube | Injection, XSS, unsafe crypto in your code |
| **SCA** (dependencies) | Dependabot, Snyk, OWASP Dependency-Check, Trivy | Known CVEs above threshold |
| Secret scanning | gitleaks, GitHub push protection | Keys/tokens in code |
| **Container scanning** | Trivy, Grype, ECR scanning | Critical CVEs in image layers |
| IaC scanning | Checkov, tfsec, kube-linter | Open security groups, privileged pods |
| **DAST** | OWASP ZAP | Runtime vulnerabilities in staging |
| Performance budget | k6, Gatling, Lighthouse | p95 latency / bundle size regressions |
| Licence compliance | FOSSA, ORT | Forbidden licences |

</details>
