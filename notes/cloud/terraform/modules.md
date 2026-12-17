# Modules

> A **module** is a folder of `.tf` files. Every configuration is the *root module*; it can call **child modules** to reuse building blocks like "a VPC" or "an ECS service". Modules take variables and return outputs.

## Structure
```
modules/
  vpc/
    main.tf  variables.tf  outputs.tf  versions.tf
envs/
  prod/main.tf
```

## Calling modules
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

## Good module design
- Small, focused, one responsibility; sensible defaults; validated inputs.
- Expose outputs others need (IDs, ARNs, security group IDs).
- Don't configure providers inside reusable modules; pass them from the root.
- Version and tag modules; change them with semver.
- Keep composition (wiring modules together) in the root module.

## Refactoring into a module
```hcl
moved {
  from = aws_vpc.main
  to   = module.vpc.aws_vpc.this[0]
}
```
Without a `moved` block Terraform would destroy and recreate.

## Interview questions
<details><summary>How do modules communicate?</summary>Through outputs and inputs: one module's output (module.vpc.vpc_id) is passed as a variable to another, which also creates the dependency.</details>
<details><summary>Why pin module versions?</summary>So an upstream change doesn't silently alter your infrastructure on the next init/plan; upgrades become deliberate.</details>

## Quick recap
Module = folder with inputs/outputs. Pin versions, keep them focused, wire them in the root, use moved blocks when refactoring.
