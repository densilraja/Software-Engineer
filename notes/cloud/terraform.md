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

Follow along with the animation above: each numbered step matches one move in the diagram:

**First apply**

1. **main.tf** → **terraform CLI** (`terraform init`): Init reads required_providers and the backend block.
2. **Registry** → **terraform CLI** (`download hashicorp/aws`): Provider plugins and modules are downloaded into .terraform and pinned in .terraform.lock.hcl.
3. **terraform CLI** → **State (S3)** (`configure S3 backend`): Remote state so the whole team (and CI) share one source of truth.
4. **terraform CLI** → **DynamoDB lock** (`acquire lock`): Locking prevents two people applying at the same time and corrupting state.
5. **State (S3)** → **terraform CLI** (`current state (empty)`): Nothing exists yet.
6. **terraform CLI** → **AWS provider** (`refresh`): The provider reads real infrastructure to detect drift (changes made outside Terraform).
7. **terraform CLI** (`build dependency graph`): References like aws_subnet.a.id create a DAG, so Terraform knows to create the VPC before the subnet and runs independent resources in parallel.
8. **terraform CLI** → **Plan** (`diff desired vs actual`): Plan: 5 to add, 0 to change, 0 to destroy.
9. **Plan** → **AWS provider** (`terraform apply`): Apply executes exactly the saved plan.
10. **AWS provider** → **AWS APIs** (`CreateVpc, RunInstances…`): The provider translates resources into API calls.
11. **AWS APIs** → **State (S3)** (`ids + attributes`): Results (vpc-0ab…, i-07c…) are written to state, which maps code to real resources.
12. **terraform CLI** → **DynamoDB lock** (`release lock`): Done.

**Change + drift**

13. **main.tf** (`instance_type t3.micro → t3.small`): You edit the desired state.
14. **terraform CLI** → **AWS provider** (`refresh`): Someone also added a tag in the console (drift).
15. **terraform CLI** → **Plan** (`~ update in-place`): Plan shows the type change and that the manual tag will be removed.
16. **Plan** → **AWS APIs** (`apply`): Use lifecycle { create_before_destroy = true } to avoid downtime on replacement.
17. **AWS APIs** → **State (S3)** (`updated`): State matches reality again.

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

## Hands-on: more code and commands

### 2. Language (HCL) building blocks

```hcl
terraform {
  required_version = ">= 1.6"
  required_providers {
    aws = { source = "hashicorp/aws", version = "~> 5.0" }
  }
  backend "s3" {                          # remote state
    bucket         = "acme-tf-state"
    key            = "prod/network.tfstate"
    region         = "ap-south-1"
    dynamodb_table = "tf-locks"           # state locking
    encrypt        = true
  }
}

provider "aws" { region = var.region }

variable "region" {
  type    = string
  default = "ap-south-1"
}
variable "env" {
  type = string
}

locals {
  tags = { env = var.env, owner = "platform", managed_by = "terraform" }
}

data "aws_availability_zones" "available" {}          # read existing info

resource "aws_vpc" "main" {
  cidr_block = "10.0.0.0/16"
  tags       = merge(local.tags, { Name = "${var.env}-vpc" })
}

resource "aws_subnet" "private" {
  count             = 2
  vpc_id            = aws_vpc.main.id                    # implicit dependency
  cidr_block        = cidrsubnet(aws_vpc.main.cidr_block, 8, count.index)
  availability_zone = data.aws_availability_zones.available.names[count.index]
  tags              = local.tags
}

output "vpc_id" { value = aws_vpc.main.id }
```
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

### 5. Modules

```hcl
module "vpc" {
  source  = "terraform-aws-modules/vpc/aws"   # registry module, pin version
  version = "~> 5.0"
  name    = "${var.env}-vpc"
  cidr    = "10.0.0.0/16"
  azs             = ["ap-south-1a", "ap-south-1b"]
  private_subnets = ["10.0.1.0/24", "10.0.2.0/24"]
  public_subnets  = ["10.0.101.0/24", "10.0.102.0/24"]
  enable_nat_gateway = true
}

module "app" {
  source     = "./modules/ecs-service"        # your own module
  vpc_id     = module.vpc.vpc_id
  subnet_ids = module.vpc.private_subnets
}
```
Typical repo layout:
```text
modules/            # reusable building blocks (vpc, rds, ecs-service)
envs/
  dev/   main.tf  terraform.tfvars  backend.tf
  prod/  main.tf  terraform.tfvars  backend.tf
```
Environments via separate directories (clear isolation) or workspaces (same code, separate state; simpler but easier to mix up).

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
