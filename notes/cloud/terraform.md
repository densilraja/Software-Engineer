# Terraform

> **Goal:** provision cloud infrastructure as code, understand state and the plan/apply cycle, structure code with modules, and run it safely in a team and in CI.

## 1. Infrastructure as Code (IaC)
- Infra is defined in versioned files → reviewable, repeatable, auditable, easy to recreate.
- **Declarative** (Terraform, CloudFormation): describe the end state. **Imperative** (scripts): describe steps.
- **Provisioning** (Terraform: create VPCs, servers, DBs) vs **configuration management** (Ansible: install and configure software on servers). They're often used together.
- Terraform is cloud-agnostic via **providers** (AWS, Azure, GCP, Kubernetes, GitHub, Datadog…). OpenTofu is the open-source fork with the same language.

## 2. Language (HCL) building blocks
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

## 3. Workflow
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
Terraform builds a **dependency graph (DAG)** from references, creates independent resources in parallel and in the right order.

## 4. State
- `terraform.tfstate` maps your code addresses (`aws_vpc.main`) to real IDs (`vpc-0ab…`) and caches attributes. Without it Terraform can't know what it manages.
- **Remote backend** (S3 + DynamoDB lock, Terraform Cloud, GCS) so teams and CI share one state with **locking**.
- State can contain **secrets**: encrypt it, restrict access, never commit it to git.
- **Drift:** someone changed infra manually; `plan` shows it (refresh) and apply reverts it, or use `ignore_changes` deliberately.
- Split state by blast radius: network, data, apps; per environment. Share values between states with `terraform_remote_state` data sources or SSM parameters.

## 5. Modules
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

## 6. Terraform in CI/CD
1. On PR: `fmt -check`, `validate`, `tflint`, security scan (Checkov/tfsec), `plan` posted as a PR comment.
2. On merge to main: `apply` the reviewed plan, with an approval for prod.
3. Authenticate with **OIDC** roles, not static keys.
4. Detect drift with a scheduled `plan`.
Tools: Atlantis, Terraform Cloud/HCP, Spacelift, GitHub Actions.

## 7. Best practices
Pin provider and module versions · remote state with locking · small states per component/environment · `prevent_destroy` on databases · tag everything · no hardcoded secrets (use Secrets Manager/SSM data sources) · review every plan, especially `-/+` replacements · use `moved {}` blocks when refactoring addresses · keep modules small and composable.

## 8. Real-world workflow (matches the animation)
`init` downloads the AWS provider and configures the S3 backend → acquire DynamoDB lock → read state → refresh real resources → build the graph → `plan` shows the diff → `apply` makes API calls through the provider → new IDs written to state → lock released. On later changes, plan reveals updates, replacements and drift before anything is touched.

## 9. Interview questions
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

## Resources
- developer.hashicorp.com/terraform, *Terraform: Up & Running* (Yevgeniy Brikman), registry.terraform.io
