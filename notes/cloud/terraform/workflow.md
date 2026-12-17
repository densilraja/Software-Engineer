# Core Workflow

> Terraform turns **declarative HCL** into real infrastructure. The loop is always: **write → init → plan → apply**. `plan` compares your code with the **state** and the real world and shows a diff; `apply` executes it.

## The commands
```bash
terraform init        # download providers & modules, configure backend
terraform fmt -recursive
terraform validate    # syntax and type checks, no API calls
terraform plan -out=tfplan
terraform apply tfplan
terraform destroy     # delete everything in this state
```

## What `plan` does
1. **Refresh**: read current attributes of every resource in state from the cloud APIs.
2. **Diff**: compare desired (code) vs current (refreshed state).
3. Output actions:
```
  + create
  ~ update in-place
-/+ destroy and then create replacement   (e.g. changed AMI or subnet)
  - destroy
Plan: 2 to add, 1 to change, 0 to destroy.
```
Always read `-/+` lines carefully: replacing a database means data loss.

## What `apply` does
Walks the **dependency graph**, running independent operations in parallel (default 10), and writes the new state after each resource.

## Example
```hcl
terraform {
  required_providers {
    aws = { source = "hashicorp/aws", version = "~> 5.0" }
  }
}
provider "aws" { region = "ap-south-1" }

resource "aws_s3_bucket" "notes" {
  bucket = "densil-study-notes-2026"
}
```

## Files Terraform creates
| File | Commit? |
|---|---|
| `.terraform/` (providers, modules) | No |
| `.terraform.lock.hcl` (provider versions) | **Yes** |
| `terraform.tfstate` | No — use a remote backend |
| `*.tfvars` with secrets | No |

## Interview questions
<details><summary>What does terraform plan compare?</summary>Your configuration (desired state) against the state file refreshed from the real infrastructure, producing the set of create/update/replace/destroy actions.</details>
<details><summary>Why save the plan with -out?</summary>So apply executes exactly what was reviewed, even if code or infra changed in between (apply refuses a stale plan).</details>

## Quick recap
init downloads, plan diffs code vs real world via state, apply executes the graph and updates state. Read the `-/+` lines.
