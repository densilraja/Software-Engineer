# Terraform in CI/CD

> **Level:** Advanced · Running Terraform from laptops leads to unreviewed changes and leaked credentials.

## In one line

Running Terraform from laptops leads to unreviewed changes and leaked credentials.

## Real-life analogy

Think of Terraform like an architect's blueprint that can automatically build, update, or demolish your cloud rooms with one command.

## Why it exists

- **Without it:** Without **Terraform in CI/CD**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Running Terraform from laptops leads to unreviewed changes and leaked credentials.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Pull request**

1. **Engineer** → **GitHub Actions** (`push branch`): Changes under infra/ trigger the workflow.
2. **GitHub Actions** → **AWS STS** (`OIDC token → read-only role`): No stored keys: GitHub's signed token is exchanged for temporary credentials.
3. **GitHub Actions** → **Policy check** (`fmt · validate · plan`): The plan JSON is checked against policies (no public buckets, etc.).
4. **Policy check** → **PR comment** (`post plan`): Reviewers see exactly what will change.
5. **Reviewer** → **PR comment** (`approve`): Approve

**Merge**

6. **Reviewer** → **GitHub Actions** (`merge to main`): The prod environment requires approval in GitHub.
7. **GitHub Actions** → **AWS STS** (`assume apply role`): The role trusts only main branch of this repo.
8. **GitHub Actions** → **AWS prod** (`terraform apply`): Only CI changes prod; humans don't apply from laptops.

## Small example

```yaml
# Minimal example: Terraform in CI/CD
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
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Real project use

When spinning up identical **dev, staging, and prod** AWS environments, teams store this in Git instead of clicking in the console.

## Common mistakes

- Skipping the basics of **Terraform in CI/CD** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Terraform in CI/CD** locally.
- Copying a snippet from the internet without checking how **Terraform in CI/CD** behaves under real production load.

## Interview corner

<details><summary>How do you make Terraform changes safe in a team?</summary>
Remote locked state, PR-based plans reviewed by humans, policy checks, apply only from CI with least-privilege OIDC roles, and protected prod environments.
</details>

<details><summary>Explain Terraform in CI/CD in simple words.</summary>
Running Terraform from laptops leads to unreviewed changes and leaked credentials. Think of it like this: Think of Terraform like an architect's blueprint that can automatically build, update, or demolish your cloud rooms with one command.
</details>

<details><summary>When would you use Terraform in CI/CD in a real backend project?</summary>
When spinning up identical dev, staging, and prod AWS environments, teams store this in Git instead of clicking in the console. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Running Terraform from laptops leads to unreviewed changes and leaked credentials.
- **Watch out:** Skipping the basics of Terraform in CI/CD and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `push branch` and finishes at `terraform apply`.
- **Remember the analogy:** Think of Terraform like an architect's blueprint that can automatically build, update, or demolish your cloud…
- Practice **Terraform in CI/CD** once with a small snippet before moving to the next lesson.
