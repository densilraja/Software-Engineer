# Container & IaC Scanning (Trivy, Checkov)

> **Level:** Beginner · Automatically scan Docker images for vulnerable OS/Java libraries and scan Terraform/Kubernetes YAML for cloud misconfigurations before merge.

## In one line

Automatically scan Docker images for vulnerable OS/Java libraries and scan Terraform/Kubernetes YAML for cloud misconfigurations before merge.

## Real-life analogy

Like a building inspector checking your house blueprint for missing fire exits (`Checkov`) and checking the bricks for cracks (`Trivy`) before construction starts.

## Why it exists

- **Without it:** You accidentally ship an OpenSSL CVE inside an old base image or push a Terraform change that opens port 5432 to `0.0.0.0/0`.
- **With it:** CI catches the misconfiguration in 15 seconds on the PR and tells you the exact line to fix.

## How it works

Each numbered step below matches one move in the animation above.

1. **docker build** → **Trivy Scan** (`scan image`): Trivy inspects OS libs and Spring JARs.
2. **Trivy Scan** (`exit 1 (blocked)`): Build fails before the vulnerable image can be pushed to ECR.
3. **docker build** → **Trivy Scan** (`bump base image`): Developer updates base image and re-runs.
4. **Trivy Scan** → **ECR Registry** (`push to ECR`): Clean image is pushed to the registry.

## Small example

```bash
# Scan a built Docker image and fail CI if any CRITICAL vulnerability has a fix
trivy image --exit-code 1 --severity CRITICAL --ignore-unfixed acme/order-api:1.4.2

# Scan Terraform files for open security groups, unencrypted S3, etc.
checkov -d ./terraform --compact
```

**Expected output:** Exits `0` if clean, or prints `CKV_AWS_20: S3 Bucket has an ACL defined which allows public READ access` and exits `1`.

## Real project use

Every Docker build in our GitHub Actions workflow runs `trivy image --ignore-unfixed` so known fixable CVEs never reach ECR.

## Common mistakes

- Scanning only at build time and never re-scanning production images daily (a new CVE can be announced weeks after you deployed!).
- Ignoring `--ignore-unfixed` early on and drowning in unfixable upstream OS noise.
- Using `:latest` tags in Dockerfiles so scans are not reproducible.

## Interview corner

<details><summary>What is the difference between SAST, SCA, and IaC scanning?</summary>
SAST scans your own source code (SonarQube/Semgrep). SCA scans third-party dependencies & OS packages (Trivy/Snyk). IaC scanning checks Terraform/Kubernetes YAML for cloud misconfigs (Checkov/Trivy).
</details>

<details><summary>Why should you scan images again on a schedule after deploy?</summary>
Zero-day CVEs (like Log4Shell) are discovered after images are built. Daily registry scanning alerts you when an already-running image becomes vulnerable.
</details>

<details><summary>What is the fastest way to cut container CVEs in half?</summary>
Switch from fat `ubuntu`/`debian` images to minimal `distroless` or `alpine` multi-stage runtime images so fewer OS packages exist to be vulnerable.
</details>

## Quick revision

- **Trivy image:** Scans OS packages + Java JARs inside a Docker image for known CVEs.
- **--ignore-unfixed:** Focuses CI gates on vulnerabilities that actually have a patch available.
- **Checkov / trivy config:** Catches public S3 buckets, `0.0.0.0/0` ports, and root containers in IaC.
- **Scheduled scans:** Re-scan ECR/registry images daily to catch newly disclosed CVEs.
- **Smaller base = fewer CVEs:** Distroless / minimal JRE images drastically shrink attack surface.
