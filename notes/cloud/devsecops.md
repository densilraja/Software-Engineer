# DevSecOps & Supply Chain

> **Level:** Beginner · Bake automated security checks (secrets, code, Terraform, Docker images, keyless OIDC, Vault) directly into every pull request and deploy.

## In one line

Bake automated security checks (secrets, code, Terraform, Docker images, keyless OIDC, Vault) directly into every pull request and deploy.

## Real-life analogy

Checking airport luggage at the security gate *before* boarding takes 2 minutes. Checking it mid-flight is impossible. DevSecOps puts security checks right in the PR before code ever reaches production.

## Why it exists

- **Without it:** Security teams review apps once a quarter after bugs and leaked AWS keys are already sitting in production.
- **With it:** Every PR automatically blocks leaked keys, critical CVEs, and public S3 buckets in under 60 seconds.

## How it works

Each numbered step below matches one move in the animation above.

1. **Git PR** → **Gitleaks** (`scan diff`): Gitleaks confirms zero API keys or private keys in commits.
2. **Gitleaks** → **Trivy** (`scan image + TF`): Trivy finds 0 CRITICAL CVEs and 0 public S3 buckets.
3. **Trivy** → **Cosign + OIDC** (`sign & deploy`): Cosign signs image digest; OIDC deploys to EKS with zero static keys.

## Small example

```bash
# 3 fast local checks every engineer can run before pushing
gitleaks detect --source .                 # 1. check for leaked keys
trivy fs --severity HIGH,CRITICAL .        # 2. scan dependencies & Dockerfile
trivy config ./terraform                   # 3. scan Terraform for misconfigs
```

**Expected output:** Prints a clean table of any leaked keys, HIGH/CRITICAL CVEs, or public bucket rules and exits non-zero in CI.

## Real project use

In our food delivery CI pipeline, Gitleaks blocks accidental Razorpay keys in PRs, Trivy scans the Docker image, Cosign signs the digest, and GitHub Actions deploys via OIDC with zero static AWS keys.

## Common mistakes

- Failing builds on every LOW/INFO finding on day one — teams get frustrated and disable the scanner. Gate on CRITICAL/HIGH first.
- Scanning only source code while ignoring base Docker images and Terraform files.
- Storing long-lived AWS access keys in GitHub Secrets instead of using OIDC.

## Interview corner

<details><summary>What does 'Shift Left' mean in DevSecOps?</summary>
Moving security checks earlier in the lifecycle (IDE, pre-commit, PR) where fixes take minutes instead of discovering breaches in production.
</details>

<details><summary>What are the 4 main layers of a DevSecOps CI pipeline?</summary>
1) Secrets scanning (Gitleaks), 2) SAST/SCA code & dependency checks (SonarQube/Trivy), 3) Container & IaC scanning (Trivy/Checkov), 4) Signing & keyless deploy (Cosign + OIDC).
</details>

<details><summary>Why is software supply chain security important?</summary>
Modern apps pull hundreds of open-source packages and base images; one compromised library (like Log4Shell) affects every container built with it.
</details>

## Quick revision

- **Shift Left:** Catch secrets, CVEs, and cloud misconfigs in PRs instead of after production deploy.
- **Trivy:** Single fast scanner for container images, dependencies (SCA), and Terraform/K8s IaC.
- **Gitleaks:** Blocks hardcoded passwords and API keys in pre-commit hooks and CI.
- **OIDC keyless deploy:** Replaces static cloud keys in CI with short-lived federated tokens.
- **SBOM + Cosign:** Lists every package inside an image and cryptographically signs the digest.
