# Workspaces & Environments

> **Level:** Intermediate · You want the same infrastructure in dev, stage and prod with different sizes: but completely separate state so a dev mistake can't touch prod.

## In one line

You want the same infrastructure in dev, stage and prod with different sizes: but completely separate state so a dev mistake can't touch prod.

## Real-life analogy

Think of it like a printed birthday card template with blank lines for Name and Age: you reuse the same card and only swap the values per person.

## Why it exists

- **Without it:** Without **Workspaces & Environments**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** You want the same infrastructure in dev, stage and prod with different sizes: but completely separate state so a dev mistake can't touch prod.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Promote a change**

1. **modules/** → **envs/dev** (`module v1.3`): A module change is first used in dev.
2. **envs/dev** → **dev account** (`apply dev`): Separate state and AWS account: mistakes stay in dev.
3. **modules/** → **envs/stage** (`bump to v1.3`): Then promoted to stage.
4. **envs/stage** → **stage account** (`apply stage`): Apply stage
5. **modules/** → **envs/prod** (`bump to v1.3`): Finally prod, with approval.
6. **envs/prod** → **prod account** (`apply prod`): Each environment is sized by its own tfvars.

**Workspace mistake**

7. **envs/dev** (`workspace select prod (forgot)`): With CLI workspaces, the same directory targets any env.
8. **envs/dev** → **prod account** (`apply dev-sized changes to prod`): Easy to hit the wrong environment, why long-lived envs often use separate directories and accounts.

## Small example

```bash
# Minimal example: Workspaces & Environments
terraform workspace new dev
terraform workspace select prod
terraform workspace list
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Option 1: workspaces

Same code, one state per workspace (`env:/prod/…` key in S3).
```hcl
locals {
  size = { dev = "t3.micro", prod = "m6i.large" }[terraform.workspace]
}
```
Good for short-lived copies (feature environments). Risks: easy to apply in the wrong workspace; same backend and credentials for all.

### Option 2: directory per environment (common in production)

```
modules/        # reusable modules
envs/
  dev/   main.tf  backend.tf (key = dev/…)   dev.tfvars
  stage/ …
  prod/  main.tf  backend.tf (key = prod/…)  prod.tfvars
```
Each env calls the same modules with different variables, has its own backend, and ideally its own **AWS account** and IAM role. Promote changes by bumping module versions dev → stage → prod.

Tools such as **Terragrunt** reduce the duplication in this layout.

## Real project use

When spinning up identical **dev, staging, and prod** AWS environments, teams store this in Git instead of clicking in the console.

## Common mistakes

- Skipping the basics of **Workspaces & Environments** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Workspaces & Environments** locally.
- Copying a snippet from the internet without checking how **Workspaces & Environments** behaves under real production load.

## Interview corner

<details><summary>How do you manage multiple environments in Terraform?</summary>
Shared modules, one root configuration and state per environment (often per AWS account), environment-specific tfvars, and promotion through CI. Workspaces are fine for ephemeral environments.
</details>

<details><summary>Explain Workspaces & Environments in simple words.</summary>
You want the same infrastructure in dev, stage and prod with different sizes: but completely separate state so a dev mistake can't touch prod.
</details>

<details><summary>When would you use Workspaces & Environments in a real backend project?</summary>
When spinning up identical dev, staging, and prod AWS environments, teams store this in Git instead of clicking in the console. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** You want the same infrastructure in dev, stage and prod with different sizes: but completely separate state so a dev mistake can't touch prod.
- **Watch out:** Skipping the basics of Workspaces & Environments and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `module v1.3` and finishes at `apply dev-sized changes to prod`.
- **Remember the analogy:** Think of it like a printed birthday card template with blank lines for Name and Age: you reuse the same card and…
- Practice **Workspaces & Environments** once with a small snippet before moving to the next lesson.

<details><summary>Quick comparison table (extra reference)</summary>

| | Workspaces | Directories/accounts |
|---|---|---|
| Isolation | Same backend & creds | Separate state, creds, accounts |
| Divergence between envs | Hard (conditionals) | Easy |
| Wrong-env risk | Higher | Lower |
| Best for | Ephemeral copies | Long-lived dev/stage/prod |

</details>
