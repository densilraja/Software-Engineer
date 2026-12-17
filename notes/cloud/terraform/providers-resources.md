# Providers & Resources

> **Providers** are plugins that talk to an API (AWS, Kubernetes, GitHub). **Resources** are things Terraform creates and manages; **data sources** read things that already exist. References between them form a **dependency graph**.

## Blocks
```hcl
provider "aws" {
  region = "ap-south-1"
  default_tags { tags = { Project = "shop", ManagedBy = "terraform" } }
}

data "aws_ami" "al2023" {                    # read-only lookup
  most_recent = true
  owners      = ["amazon"]
  filter { name = "name", values = ["al2023-ami-*-x86_64"] }
}

resource "aws_security_group" "web" {
  name   = "web-sg"
  vpc_id = var.vpc_id
  ingress { from_port = 443, to_port = 443, protocol = "tcp", cidr_blocks = ["0.0.0.0/0"] }
}

resource "aws_instance" "web" {
  ami                    = data.aws_ami.al2023.id          # implicit dependency
  instance_type          = "t3.micro"
  vpc_security_group_ids = [aws_security_group.web.id]     # implicit dependency
  lifecycle { create_before_destroy = true }
}
```
Address format: `<type>.<name>` → `aws_instance.web`.

## Dependency graph
- References (`aws_security_group.web.id`) create **implicit** dependencies → SG is created before the instance and destroyed after.
- `depends_on = [...]` for hidden dependencies (e.g. IAM policy must exist before Lambda runs).
- Independent resources are created in parallel. `terraform graph` prints the DAG.

## Meta-arguments
| Argument | Use |
|---|---|
| `count` / `for_each` | Multiple instances |
| `depends_on` | Explicit ordering |
| `provider` | Pick an aliased provider (e.g. another region) |
| `lifecycle` | `create_before_destroy`, `prevent_destroy`, `ignore_changes` |

Multiple regions:
```hcl
provider "aws" { alias = "us", region = "us-east-1" }
resource "aws_acm_certificate" "cf" { provider = aws.us, domain_name = "shop.example.com", validation_method = "DNS" }
```

## Interview questions
<details><summary>Resource vs data source?</summary>A resource is created, updated and destroyed by Terraform. A data source only reads existing information (an AMI, a VPC created elsewhere) and is never modified.</details>
<details><summary>How does Terraform know the order?</summary>From references between blocks, building a DAG; depends_on adds edges for dependencies Terraform can't see.</details>

## Quick recap
Provider = API plugin, resource = managed object, data = lookup. References build a DAG; lifecycle tunes replacement behaviour.
