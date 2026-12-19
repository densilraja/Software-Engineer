# Variables, Locals & Outputs

> **Level:** Beginner · Variables are a module's inputs, locals are computed names inside it, outputs are what it returns.

## In one line

Variables are a module's inputs, locals are computed names inside it, outputs are what it returns.

## Real-life analogy

Think of it like a printed birthday card template with blank lines for Name and Age: you reuse the same card and only swap the values per person.

## Why it exists

- **Without it:** Without **Variables, Locals & Outputs**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Variables are a module's inputs, locals are computed names inside it, outputs are what it returns.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**With count**

1. **subnets** → **count[0]** (`index 0 = a`): Unchanged.
2. **subnets** → **count[1]** (`index 1 now = c`): Index 1 was b, now it's c → replace.
3. **count[2]** (`index 2 gone → destroy`): Removing one middle item recreates two resources!

**With for_each**

4. **subnets** → **each["a"]** (`key a unchanged`): Instances are keyed by name.
5. **subnets** → **each["b"]** (`key b removed → destroy`): Only the removed item is destroyed.
6. **subnets** → **each["c"]** (`key c unchanged`): Nothing else moves.
7. **each["c"]** → **output subnet_ids** (`for k, s in … : k => s.id`): Outputs expose IDs for other modules.

## Small example

```hcl
// Minimal example: Variables, Locals & Outputs
locals {
  name_prefix = "shop-${var.env}"
  common_tags = { Env = var.env, Owner = "platform" }
}
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Variables, Locals & Outputs.

## Hands-on: more code and commands

### Variables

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

### count vs for_each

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

### Outputs

```hcl
output "web_ips"   { value = aws_instance.web[*].private_ip }
output "subnet_ids" { value = { for k, s in aws_subnet.private : k => s.id } }
output "db_url"    { value = local.db_url, sensitive = true }
```

## Real project use

When spinning up identical **dev, staging, and prod** AWS environments, teams store this in Git instead of clicking in the console.

## Common mistakes

- Skipping the basics of **Variables, Locals & Outputs** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Variables, Locals & Outputs** locally.
- Copying a snippet from the internet without checking how **Variables, Locals & Outputs** behaves under real production load.

## Interview corner

<details><summary>count vs for_each?</summary>
count uses numeric indexes (fine for N identical things). for_each uses map/set keys, so adding or removing one item doesn't shift and recreate others.
</details>

<details><summary>Does sensitive = true encrypt the value?</summary>
No. It only hides it in CLI output; it's still stored in plain text in state.
</details>

<details><summary>Explain Variables, Locals & Outputs in simple words.</summary>
Variables are a module's inputs, locals are computed names inside it, outputs are what it returns. Think of it like this: Think of it like a printed birthday card template with blank lines for Name and Age: you reuse the same card and only swap the values per person.
</details>

## Quick revision

- **What it is:** Variables are a module's inputs, locals are computed names inside it, outputs are what it returns.
- **Watch out:** Skipping the basics of Variables, Locals & Outputs and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `index 0 = a` and finishes at `for k, s in … : k => s.id`.
- **Remember the analogy:** Think of it like a printed birthday card template with blank lines for Name and Age: you reuse the same card and…
- Practice **Variables, Locals & Outputs** once with a small snippet before moving to the next lesson.
