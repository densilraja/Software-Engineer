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

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **main.tf** → **module.vpc** (`cidr, azs`): The root passes variables into the VPC module.
2. **module.vpc** → **outputs** (`return IDs`): The module exposes outputs.
3. **outputs** → **module.rds** (`subnet_ids`): Module.vpc.private_subnets is passed to the RDS module — also creating the dependency.
4. **outputs** → **module.orders** (`vpc_id, subnets`): And to the service module.
5. **module.rds** → **module.orders** (`db endpoint`): Modules never call each other directly; the root wires outputs to inputs.
6. **main.tf** → **module.rds** (`ref v2.3.0 → v2.4.0`): Pinned versions make upgrades explicit.

## Small example

```hcl
// Minimal example: Modules
moved {
  from = aws_vpc.main
  to   = module.vpc.aws_vpc.this[0]
}
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Modules.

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
