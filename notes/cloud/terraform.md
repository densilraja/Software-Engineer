# Terraform

> **Level:** Beginner · provision cloud infrastructure as code, understand state and the plan/apply cycle, structure code with modules, and run it safely in a team and in CI.

## In one line

provision cloud infrastructure as code, understand state and the plan/apply cycle, structure code with modules, and run it safely in a team and in CI.

## Real-life analogy

Terraform is a recipe written in code for your entire cloud setup. Instead of clicking 50 buttons in the AWS console, you run `terraform apply` and get the exact same VPC, servers, and DB every time.

## Why it exists

- **Without it:** Without **Terraform**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** provision cloud infrastructure as code, understand state and the plan/apply cycle, structure code with modules, and run it safely in a team and in CI.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **main.tf** → **terraform CLI** (`terraform init`): Init reads required_providers and the backend block.
2. **Registry** → **terraform CLI** (`download hashicorp/aws`): Provider plugins and modules are downloaded into .terraform and pinned in .terraform.lock.hcl.
3. **terraform CLI** → **State (S3)** (`configure S3 backend`): Remote state so the whole team (and CI) share one source of truth.
4. **terraform CLI** → **DynamoDB lock** (`acquire lock`): Locking prevents two people applying at the same time and corrupting state.
5. **State (S3)** → **terraform CLI** (`current state (empty)`): Nothing exists yet.
6. **terraform CLI** → **AWS provider** (`refresh`): The provider reads real infrastructure to detect drift (changes made outside Terraform).

## Small example

```bash
terraform init          # download providers/modules, configure backend
terraform fmt -recursive && terraform validate
terraform plan -out=tfplan    # show + save the diff: + create  ~ update  -/+ replace  - destroy
terraform apply tfplan        # apply exactly what was reviewed
terraform destroy             # tear down (careful!)
terraform output
terraform state list / show <addr> / mv <old> <new>
terraform import aws_s3_bucket.logs my-existing-bucket   # or an import {} block (1.5+)
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

When spinning up identical **dev, staging, and prod** AWS environments, teams store this in Git instead of clicking in the console.

## Common mistakes

- `terraform.tfstate` maps your code addresses (`aws_vpc.main`) to real IDs (`vpc-0ab…`) and caches attributes. Without it Terraform can't know what it manages.
- State can contain **secrets**: encrypt it, restrict access, never commit it to git.
- Skipping the basics of **Terraform** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>What is Terraform state and why is remote state important?</summary>
It maps configuration to real resources and stores their attributes. Remote state gives a single shared source of truth with locking, so concurrent applies don't corrupt it.
</details>

<details><summary>count vs for_each?</summary>
count creates indexed copies; removing one from the middle shifts indexes and causes replacements. for_each keys instances by map/set keys, so changes are stable.
</details>

<details><summary>How do you bring existing infrastructure under Terraform?</summary>
Write the resource block and run terraform import (or an import block with plan -generate-config-out), then plan until there's no diff.
</details>

<details><summary>Terraform vs Ansible?</summary>
Terraform provisions infrastructure declaratively and tracks it in state. Ansible configures servers and apps procedurally over SSH, without state. Use Terraform to create servers and Ansible (or images) to configure them.
</details>

<details><summary>What does -/+ mean in a plan?</summary>
The resource must be destroyed and recreated because an immutable attribute changed. Use create_before_destroy to avoid downtime and double-check data resources.
</details>

## Quick revision

- **What it is:** provision cloud infrastructure as code, understand state and the plan/apply cycle, structure code with modules, and run it safely in a team and in CI.
- Infra is defined in versioned files → reviewable, repeatable, auditable, easy to recreate.
- **Declarative** (Terraform, CloudFormation): describe the end state. **Imperative** (scripts): describe steps.
- **Provisioning** (Terraform: create VPCs, servers, DBs) vs **configuration management** (Ansible: install and configure software on servers). They're often used together.
- Terraform is cloud-agnostic via **providers** (AWS, Azure, GCP, Kubernetes, GitHub, Datadog…). OpenTofu is the open-source fork with the same language.

<details><summary>Quick comparison table (extra reference)</summary>

| Block | Meaning |
|---|---|
| `provider` | Plugin + its config (region, credentials) |
| `resource` | Something Terraform creates and manages |
| `data` | Read-only lookup of something existing |
| `variable` / `output` / `locals` | Inputs, exported values, computed helpers |
| `module` | Reusable group of resources |
| `count` / `for_each` | Create many; prefer `for_each` with maps (stable keys, no index shifting) |
| `lifecycle` | `create_before_destroy`, `prevent_destroy`, `ignore_changes` |
| `depends_on` | Explicit dependency when references don't express it |

</details>
