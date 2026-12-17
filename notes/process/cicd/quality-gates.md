# Quality & Security Gates

> A **gate** is a pipeline check that must pass before a change moves forward. Gates turn team standards (tests pass, no critical vulnerabilities, coverage not dropping) into automatic, consistent decisions: **DevSecOps** builds security into every stage.

## Common gates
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

## Example: Trivy gate in GitHub Actions
```yaml
- uses: aquasecurity/trivy-action@master
  with:
    image-ref: ghcr.io/acme/orders:${{ github.sha }}
    severity: CRITICAL,HIGH
    exit-code: '1'          # fail the job
    ignore-unfixed: true
```

## Designing good gates
- Fail on **new** issues (ratchet), not years of legacy debt.
- Fast gates on PRs, deeper scans nightly.
- Clear output and fix guidance; triage false positives with documented suppressions and expiry.
- Shift left: IDE plugins and pre-commit hooks catch issues even earlier.
- Gates are code-reviewed config, not ad-hoc clicks.

## Interview questions
<details><summary>SAST vs DAST vs SCA?</summary>SAST analyses your source code without running it; DAST attacks the running application; SCA checks third-party dependencies for known vulnerabilities and licences.</details>
<details><summary>How do you introduce gates into a legacy codebase?</summary>Gate only on new code (Sonar's "new code" period, baseline files) so the team isn't blocked by historic issues, and pay debt down gradually.</details>
<details><summary>What is DevSecOps?</summary>Integrating security practices and automated checks into the whole delivery pipeline rather than a final manual review.</details>

## Quick recap
- Gates automate standards: tests, quality, security, performance.
- SAST, SCA, secrets, container and IaC scans.
- Gate on new issues, keep feedback fast and actionable.
