# Keyless CI/CD with OIDC

> **Level:** Intermediate · Let GitHub Actions or GitLab CI deploy to AWS/Azure/GCP using short-lived OIDC tokens — eliminating long-lived static cloud access keys forever.

## In one line

Let GitHub Actions or GitLab CI deploy to AWS/Azure/GCP using short-lived OIDC tokens — eliminating long-lived static cloud access keys forever.

## Real-life analogy

Instead of mailing a permanent house key to the courier company, your building guard checks the courier's live company ID badge (`OIDC JWT`) and hands them a 15-minute visitor pass.

## Why it exists

- **Without it:** You paste static `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` into 20 repositories, never rotate them, and pray nobody leaks them.
- **With it:** AWS IAM trusts GitHub's OIDC provider strictly for `repo:myorg/orders:ref:refs/heads/main`, minting a 15-minute temporary token per workflow run.

## How it works

Each numbered step below matches one move in the animation above.

1. **GitHub Actions** → **AWS STS** (`OIDC JWT (main)`): Workflow requests AssumeRoleWithWebIdentity with signed JWT.
2. **AWS STS** → **GitHub Actions** (`15m temp creds`): STS confirms repo + main branch match trust policy.
3. **GitHub Actions** → **AWS EKS / S3** (`deploy v2.5`): Deploys cleanly; token expires automatically right after.

## Small example

```yaml
# .github/workflows/deploy.yml (ZERO AWS secrets stored in GitHub!)
permissions:
  id-token: write
  contents: read
steps:
  - uses: aws-actions/configure-aws-credentials@v4
    with:
      role-to-assume: arn:aws:iam::123456789012:role/github-prod-deploy
      aws-region: ap-south-1
```

**Expected output:** GitHub mints a signed OIDC JWT, AWS STS verifies the repo & branch condition, and the job receives temporary 15-minute credentials.

## Real project use

All our Terraform and EKS deploy workflows use OIDC roles locked to `main` branch only — PRs from forks can never assume production roles.

## Common mistakes

- Setting the IAM trust policy `sub` condition to `repo:myorg/*` — lock it to the exact repo AND branch (`repo:myorg/orders:ref:refs/heads/main`)!
- Forgetting `permissions: id-token: write` in the GitHub Actions workflow.
- Leaving old static IAM user keys active after migrating to OIDC.

## Interview corner

<details><summary>How does GitHub Actions OIDC authentication with AWS work?</summary>
GitHub signs a short-lived JWT containing claims (repo, branch, actor). The action calls `sts:AssumeRoleWithWebIdentity`; AWS verifies the signature and trust policy and returns temporary STS credentials.
</details>

<details><summary>Why is OIDC safer than GitHub Secrets with IAM access keys?</summary>
There are no static keys to leak or forget to rotate, tokens expire automatically after the job, and permissions can be restricted per branch or GitHub Environment.
</details>

<details><summary>What happens if an attacker opens a PR from a fork?</summary>
Because the IAM trust policy requires `ref:refs/heads/main` (or a protected `production` environment), STS rejects the PR's token immediately.
</details>

## Quick revision

- **Zero static keys:** OIDC removes `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` from CI.
- **id-token: write:** Required workflow permission so GitHub can mint the OIDC JWT.
- **Strict sub claim:** Lock IAM trust policies to exact repo + branch/environment (`refs/heads/main`).
- **Short-lived tokens:** AWS STS credentials expire automatically (15–60 min).
- **Cross-cloud:** Works the same way on AWS IAM, Azure Federated Credentials, and GCP Workload Identity.
