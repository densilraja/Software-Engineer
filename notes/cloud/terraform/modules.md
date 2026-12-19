# Modules

> **Level:** Intermediate · A module is a folder of .tf files.

## In one line

A module is a folder of .tf files.

## Real-life analogy

Think of Terraform like an architect's blueprint that can automatically build, update, or demolish your cloud rooms with one command.

## Why it exists

- **Without it:** Without **Modules**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A module is a folder of .tf files.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Wiring**

1. **main.tf** → **module.vpc** (`cidr, azs`): The root passes variables into the VPC module.
2. **module.vpc** → **outputs** (`return IDs`): The module exposes outputs.
3. **outputs** → **module.rds** (`subnet_ids`): Module.vpc.private_subnets is passed to the RDS module, also creating the dependency.
4. **outputs** → **module.orders** (`vpc_id, subnets`): And to the service module.
5. **module.rds** → **module.orders** (`db endpoint`): Modules never call each other directly; the root wires outputs to inputs.

**Upgrade a module**

6. **main.tf** → **module.rds** (`ref v2.3.0 → v2.4.0`): Pinned versions make upgrades explicit.
7. **module.rds** (`plan shows changes`): Review the plan in dev first, then promote the version to prod.
8. **module.orders** (`other modules untouched`): Only the upgraded module's resources change.

## Small example

```hcl
// Minimal example: Modules
moved {
  from = aws_vpc.main
  to   = module.vpc.aws_vpc.this[0]
}
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Modules.

## Hands-on: more code and commands

### Structure

```
modules/
  vpc/
    main.tf  variables.tf  outputs.tf  versions.tf
envs/
  prod/main.tf
```

### Calling modules

```hcl
module "vpc" {
  source  = "terraform-aws-modules/vpc/aws"     # public registry
  version = "~> 5.8"
  name            = "shop-prod"
  cidr            = "10.0.0.0/16"
  azs             = ["ap-south-1a", "ap-south-1b"]
  private_subnets = ["10.0.1.0/24", "10.0.2.0/24"]
  public_subnets  = ["10.0.101.0/24", "10.0.102.0/24"]
  enable_nat_gateway = true
}

module "orders_service" {
  source      = "git::https://github.com/acme/tf-modules.git//ecs-service?ref=v2.3.0"
  name        = "orders"
  vpc_id      = module.vpc.vpc_id                # output of another module
  subnet_ids  = module.vpc.private_subnets
}
```
Sources: local path, Terraform Registry, Git (pin a `ref` tag), S3.

## Real project use

When spinning up identical **dev, staging, and prod** AWS environments, teams store this in Git instead of clicking in the console.

## Common mistakes

- Don't configure providers inside reusable modules; pass them from the root.
- Skipping the basics of **Modules** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Modules** locally.

## Interview corner

<details><summary>How do modules communicate?</summary>
Through outputs and inputs: one module's output (module.vpc.vpc_id) is passed as a variable to another, which also creates the dependency.
</details>

<details><summary>Why pin module versions?</summary>
So an upstream change doesn't silently alter your infrastructure on the next init/plan; upgrades become deliberate.
</details>

<details><summary>Explain Modules in simple words.</summary>
A module is a folder of .tf files. Think of it like this: Think of Terraform like an architect's blueprint that can automatically build, update, or demolish your cloud rooms with one command.
</details>

## Quick revision

- **What it is:** A module is a folder of .tf files.
- Small, focused, one responsibility; sensible defaults; validated inputs.
- Expose outputs others need (IDs, ARNs, security group IDs).
- Don't configure providers inside reusable modules; pass them from the root.
- Version and tag modules; change them with semver.
