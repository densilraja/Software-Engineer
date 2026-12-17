# Variables, Locals & Outputs

> **Variables** are a module's inputs, **locals** are computed names inside it, **outputs** are what it returns. Combined with **count** and **for_each** they make configuration reusable.

## Variables
```hcl
variable "env" {
  type        = string
  description = "Environment name"
  validation {
    condition     = contains(["dev", "stage", "prod"], var.env)
    error_message = "env must be dev, stage or prod."
  }
}
variable "instance_count" { type = number, default = 2 }
variable "db_password"    { type = string, sensitive = true }
variable "subnets"        { type = map(string) }   # { a = "10.0.1.0/24", b = "10.0.2.0/24" }
```
Ways to set them, lowest → highest precedence: `default` → env var `TF_VAR_env` → `terraform.tfvars` → `*.auto.tfvars` → `-var-file=prod.tfvars` / `-var env=prod` on the command line (later flags win). In practice: one tfvars file per environment.

## Locals
```hcl
locals {
  name_prefix = "shop-${var.env}"
  common_tags = { Env = var.env, Owner = "platform" }
}
```

## count vs for_each
```hcl
resource "aws_instance" "web" {
  count         = var.instance_count            # web[0], web[1]
  ami           = data.aws_ami.al2023.id
  instance_type = "t3.micro"
  tags          = merge(local.common_tags, { Name = "${local.name_prefix}-web-${count.index}" })
}

resource "aws_subnet" "private" {
  for_each   = var.subnets                       # private["a"], private["b"]
  vpc_id     = aws_vpc.main.id
  cidr_block = each.value
  tags       = { Name = "${local.name_prefix}-${each.key}" }
}
```
Prefer **for_each** for anything keyed: removing the middle item from a `count` list shifts indexes and **recreates** later resources.

## Outputs
```hcl
output "web_ips"   { value = aws_instance.web[*].private_ip }
output "subnet_ids" { value = { for k, s in aws_subnet.private : k => s.id } }
output "db_url"    { value = local.db_url, sensitive = true }
```

## Useful expressions
`for` expressions, `conditional ? a : b`, `try()`, `lookup()`, `merge()`, `dynamic` blocks for repeated nested blocks.

## Interview questions
<details><summary>count vs for_each?</summary>count uses numeric indexes (fine for N identical things). for_each uses map/set keys, so adding or removing one item doesn't shift and recreate others.</details>
<details><summary>Does sensitive = true encrypt the value?</summary>No. It only hides it in CLI output; it's still stored in plain text in state.</details>

## Quick recap
Variables in, locals for naming, outputs out. Validate inputs, mark secrets sensitive, use for_each for keyed collections.
