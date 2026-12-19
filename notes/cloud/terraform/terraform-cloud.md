# Terraform Cloud and Remote State

> **Level:** Advanced · Keep state off laptops: HCP Terraform (Terraform Cloud) or an S3 backend.

## In one line

A `cloud` block points Terraform at an HCP Terraform organization and workspace, which stores state, locks it, keeps history, and can run plans and applies remotely.

## Real-life analogy

Local state is one notebook in one person's bag. Remote state is a shared ledger in a bank vault that only one person can write in at a time.

## Why it exists

- Local `terraform.tfstate` gets lost, is not shared, and contains secrets in plain text.
- Two people applying at once can corrupt it. Remote backends lock.

## How it works

```hcl
terraform {
  cloud {
    organization = "example-org"
    workspaces { name = "shop-dev" }
  }
  required_providers { aws = { source = "hashicorp/aws", version = "~> 5.0" } }
}
```

1. Create an account and organization in HCP Terraform, then a workspace (CLI driven, VCS driven or API driven).
2. `terraform login` saves an API token in `~/.terraform.d/credentials.tfrc.json`.
3. `terraform init` connects; `terraform init -migrate-state` moves existing local state up.
4. Set variables in the workspace: Terraform variables and environment variables (mark secrets as sensitive). Better: dynamic provider credentials (OIDC to AWS) so no keys are stored.
5. Plans and applies run remotely; logs stream to your terminal. VCS driven workspaces plan on every pull request.

Execution mode "Local" keeps runs on your machine but still stores state remotely.

Self managed alternative, S3 backend:

```hcl
terraform {
  backend "s3" {
    bucket       = "example-tf-state"
    key          = "shop/dev/terraform.tfstate"
    region       = "ap-south-1"
    encrypt      = true
    use_lockfile = true      # S3 native locking (newer Terraform); older setups use dynamodb_table
  }
}
```

## Small example

```bash
terraform login
terraform init
terraform plan        # runs in HCP Terraform, output streams back
terraform apply
```

## Hands-on: more code and commands

```bash
terraform state list
terraform state pull > backup.tfstate
terraform force-unlock <LOCK_ID>     # only when you are sure the run died
terraform workspace list
```

Read another stack's outputs: `data "tfe_outputs" "net" { organization = "example-org"; workspace = "network-dev" }` or `terraform_remote_state` with the S3 backend.

## Real project use

Workspaces per environment (shop-dev, shop-prod), VCS driven, plan on PR, apply after approval, with policy checks (Sentinel or OPA) on prod.

## Common mistakes

- Committing terraform.tfstate to git.
- Different people using different backends for the same stack.
- force-unlock while someone is still applying.

## Interview corner

<details><summary>Why use remote state with locking?</summary>

So the team shares one source of truth, state is encrypted and versioned, and only one apply can run at a time, which prevents corruption and conflicting changes.
</details>

## Quick revision

- cloud block + terraform login + init (-migrate-state).
- Workspace variables, sensitive values, OIDC credentials.
- Or S3 backend with encrypt and locking.
