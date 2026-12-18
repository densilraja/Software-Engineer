# Import, Drift & Refactoring

> **Level:** Advanced · Real life: some resources were created by hand, someone changes things in the console, and you rename code.

## In one line

Real life: some resources were created by hand, someone changes things in the console, and you rename code.

## Real-life analogy

Think of Terraform like an architect's blueprint that can automatically build, update, or demolish your cloud rooms with one command.

## Why it exists

- **Without it:** Without **Import, Drift & Refactoring**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Real life: some resources were created by hand, someone changes things in the console, and you rename code.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Console user** → **Security group** (`add 22 from 0.0.0.0/0`): A manual change outside Terraform.
2. **terraform plan** → **Security group** (`refresh`): Plan reads the real security group.
3. **Code** → **terraform plan** (`desired: 443 only`): Desired: 443 only
4. **terraform plan** → **State** (`~ ingress: - port 22`): The diff shows the rule will be removed.
5. **terraform plan** → **Security group** (`apply → back to code`): Apply restores the declared state.
6. **Code** → **terraform plan** (`import { to = aws_s3_bucket.logs }`): Declare which existing object to adopt.

## Small example

```hcl
moved {
  from = aws_instance.web
  to   = aws_instance.app
}
removed {
  from = aws_s3_bucket.old
  lifecycle { destroy = false }   # stop managing, keep the bucket
}
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Import, Drift & Refactoring.

## Real project use

When spinning up identical **dev, staging, and prod** AWS environments, teams store this in Git instead of clicking in the console.

## Common mistakes

- Skipping the basics of **Import, Drift & Refactoring** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Import, Drift & Refactoring** locally.
- Copying a snippet from the internet without checking how **Import, Drift & Refactoring** behaves under real production load.

## Interview corner

<details><summary>What is drift and how do you handle it?</summary>
Differences between real infrastructure and code/state, usually from manual changes. Detect with plan (scheduled), then either apply to revert or update the code to match; lock down console access.
</details>

<details><summary>How do you rename a resource without recreating it?</summary>
Add a moved block (or terraform state mv) so the state address changes and plan shows no destroy.
</details>

<details><summary>Explain Import, Drift & Refactoring in simple words.</summary>
Real life: some resources were created by hand, someone changes things in the console, and you rename code. Think of it like this: Think of Terraform like an architect's blueprint that can automatically build, update, or demolish your cloud rooms with one command.
</details>

## Quick revision

- **What it is:** Real life: some resources were created by hand, someone changes things in the console, and you rename code.
- **Watch out:** Skipping the basics of Import, Drift & Refactoring and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `add 22 from 0.0.0.0/0` and finishes at `add to state`.
- **Remember the analogy:** Think of Terraform like an architect's blueprint that can automatically build, update, or demolish your cloud…
- Practice **Import, Drift & Refactoring** once with a small snippet before moving to the next lesson.
