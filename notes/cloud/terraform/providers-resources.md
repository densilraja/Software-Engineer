# Providers & Resources

> **Level:** Beginner · Providers are plugins that talk to an API (AWS, Kubernetes, GitHub).

## In one line

Providers are plugins that talk to an API (AWS, Kubernetes, GitHub).

## Real-life analogy

Think of Terraform like an architect's blueprint that can automatically build, update, or demolish your cloud rooms with one command.

## Why it exists

- **Without it:** Without **Providers & Resources**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Providers are plugins that talk to an API (AWS, Kubernetes, GitHub).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Create order**

1. **data.aws_ami** → **AWS** (`read AMI id (data)`): Data sources are read first; they never create anything.
2. **var.vpc_id** → **aws_security_group.web** (`vpc_id = var.vpc_id`): Inputs flow into resources.
3. **aws_security_group.web** → **AWS** (`create SG (parallel)`): SG and AMI lookup don't depend on each other, so they run in parallel.
4. **aws_security_group.web** → **aws_instance.web** (`sg.id → instance`): Aws_security_group.web.id is referenced → implicit dependency.
5. **data.aws_ami** → **aws_instance.web** (`ami.id → instance`): Ami.id → instance
6. **aws_instance.web** → **aws_eip.web** (`instance.id → EIP`): Instance is created next, then the EIP that references it.

**Destroy order**

7. **aws_eip.web** (`destroy first`): Destroy walks the graph in reverse.
8. **aws_eip.web** → **aws_instance.web** (`then instance`): Then instance
9. **aws_instance.web** → **aws_security_group.web** (`then SG`): An SG can't be deleted while an instance uses it, so the order matters.

## Small example

```hcl
// Minimal example: Providers & Resources
provider "aws" { alias = "us", region = "us-east-1" }
resource "aws_acm_certificate" "cf" { provider = aws.us, domain_name = "shop.example.com", validation_method = "DNS" }
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Providers & Resources.

## Hands-on: more code and commands

### Blocks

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

## Real project use

When spinning up identical **dev, staging, and prod** AWS environments, teams store this in Git instead of clicking in the console.

## Common mistakes

- Skipping the basics of **Providers & Resources** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Providers & Resources** locally.
- Copying a snippet from the internet without checking how **Providers & Resources** behaves under real production load.

## Interview corner

<details><summary>Resource vs data source?</summary>
A resource is created, updated and destroyed by Terraform. A data source only reads existing information (an AMI, a VPC created elsewhere) and is never modified.
</details>

<details><summary>How does Terraform know the order?</summary>
From references between blocks, building a DAG; depends_on adds edges for dependencies Terraform can't see.
</details>

<details><summary>Explain Providers & Resources in simple words.</summary>
Providers are plugins that talk to an API (AWS, Kubernetes, GitHub). Think of it like this: Think of Terraform like an architect's blueprint that can automatically build, update, or demolish your cloud rooms with one command.
</details>

## Quick revision

- **What it is:** Providers are plugins that talk to an API (AWS, Kubernetes, GitHub).
- References (`aws_security_group.web.id`) create **implicit** dependencies → SG is created before the instance and destroyed after.
- `depends_on = [...]` for hidden dependencies (e.g. IAM policy must exist before Lambda runs).
- Independent resources are created in parallel. `terraform graph` prints the DAG.
- **Watch out:** Skipping the basics of Providers & Resources and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Argument | Use |
|---|---|
| `count` / `for_each` | Multiple instances |
| `depends_on` | Explicit ordering |
| `provider` | Pick an aliased provider (e.g. another region) |
| `lifecycle` | `create_before_destroy`, `prevent_destroy`, `ignore_changes` |

</details>
