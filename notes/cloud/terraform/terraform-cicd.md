# Terraform in CI/CD

> Running Terraform from laptops leads to unreviewed changes and leaked credentials. The standard flow: **plan on pull request**, a human reviews the plan, **apply on merge** with short-lived **OIDC** credentials.

## Pipeline
1. PR opened → `fmt -check`, `validate`, `tflint`, security scan (Checkov/tfsec/Trivy).
2. `terraform plan` → post plan summary as a PR comment.
3. Optional **policy as code** on the plan JSON (OPA/Conftest, Sentinel): "no public S3", "only approved instance types".
4. Review + approve.
5. Merge to main → `terraform apply` of the reviewed plan (protected environment with required reviewers for prod).

## GitHub Actions example
```yaml
name: terraform
on:
  pull_request: { paths: ["infra/**"] }
  push: { branches: [main], paths: ["infra/**"] }
permissions: { id-token: write, contents: read, pull-requests: write }
jobs:
  tf:
    runs-on: ubuntu-latest
    defaults: { run: { working-directory: infra/envs/prod } }
    steps:
      - uses: actions/checkout@v4
      - uses: aws-actions/configure-aws-credentials@v4
        with: { role-to-assume: arn:aws:iam::123456789012:role/gh-terraform, aws-region: ap-south-1 }
      - uses: hashicorp/setup-terraform@v3
      - run: terraform init -input=false
      - run: terraform fmt -check && terraform validate
      - run: terraform plan -input=false -out=tfplan
      - if: github.ref == 'refs/heads/main'
        run: terraform apply -input=false tfplan
```

## OIDC instead of keys
GitHub issues a signed token → AWS STS `AssumeRoleWithWebIdentity` → temporary credentials. The IAM role trusts only `repo:acme/infra:ref:refs/heads/main`. No long-lived access keys in secrets.

## Tools
Atlantis (plan/apply via PR comments), Terraform Cloud/HCP, Spacelift, env0.

## Interview questions
<details><summary>How do you make Terraform changes safe in a team?</summary>Remote locked state, PR-based plans reviewed by humans, policy checks, apply only from CI with least-privilege OIDC roles, and protected prod environments.</details>

## Quick recap
PR = lint + plan + policy, merge = apply, OIDC credentials, approvals for prod.
