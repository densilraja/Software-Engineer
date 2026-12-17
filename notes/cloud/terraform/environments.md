# Workspaces & Environments

> You want the same infrastructure in **dev, stage and prod** with different sizes — but completely separate state so a dev mistake can't touch prod. Two common approaches: **CLI workspaces** or **separate directories (and accounts)**.

## Option 1: workspaces
```bash
terraform workspace new dev
terraform workspace select prod
terraform workspace list
```
Same code, one state per workspace (`env:/prod/…` key in S3).
```hcl
locals {
  size = { dev = "t3.micro", prod = "m6i.large" }[terraform.workspace]
}
```
Good for short-lived copies (feature environments). Risks: easy to apply in the wrong workspace; same backend and credentials for all.

## Option 2: directory per environment (common in production)
```
modules/        # reusable modules
envs/
  dev/   main.tf  backend.tf (key = dev/…)   dev.tfvars
  stage/ …
  prod/  main.tf  backend.tf (key = prod/…)  prod.tfvars
```
Each env calls the same modules with different variables, has its own backend, and ideally its own **AWS account** and IAM role. Promote changes by bumping module versions dev → stage → prod.

Tools such as **Terragrunt** reduce the duplication in this layout.

## Comparison
| | Workspaces | Directories/accounts |
|---|---|---|
| Isolation | Same backend & creds | Separate state, creds, accounts |
| Divergence between envs | Hard (conditionals) | Easy |
| Wrong-env risk | Higher | Lower |
| Best for | Ephemeral copies | Long-lived dev/stage/prod |

## Interview questions
<details><summary>How do you manage multiple environments in Terraform?</summary>Shared modules, one root configuration and state per environment (often per AWS account), environment-specific tfvars, and promotion through CI. Workspaces are fine for ephemeral environments.</details>

## Quick recap
Same modules, separate state per environment. Workspaces for quick copies; directories + accounts for real dev/stage/prod.
