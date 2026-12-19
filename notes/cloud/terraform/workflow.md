# Core Workflow

> **Level:** Beginner · Terraform turns declarative HCL into real infrastructure.

## In one line

Terraform turns declarative HCL into real infrastructure.

## Real-life analogy

Think of Terraform like an architect's blueprint that can automatically build, update, or demolish your cloud rooms with one command.

## Why it exists

- **Without it:** Without **Core Workflow**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Terraform turns declarative HCL into real infrastructure.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**init & plan**

1. **You** → **terraform** (`terraform init`): Reads required_providers and backend config.
2. **Registry** → **terraform** (`download aws ~> 5.0`): Providers are downloaded and versions pinned in .terraform.lock.hcl.
3. **terraform** → **State** (`read state`): Terraform plan loads the last known state.
4. **AWS provider** → **AWS APIs** (`refresh: describe resources`): Current attributes are read from the real cloud.
5. **terraform** → **Plan** (`diff code vs reality`): The plan lists create (+), update (~), replace (-/+) and destroy (-).

**apply**

6. **Plan** → **terraform** (`apply tfplan`): Exactly the reviewed plan is executed.
7. **terraform** → **AWS provider** (`walk dependency graph`): Independent resources run in parallel.
8. **AWS provider** → **AWS APIs** (`CreateBucket, RunInstances…`): The provider calls the cloud APIs.
9. **terraform** → **State** (`save new IDs`): State records each resource's real ID and attributes.
10. **AWS APIs** (`plan again → No changes`): Code, state and reality now match.

## Small example

```bash
terraform init        # download providers & modules, configure backend
terraform fmt -recursive
terraform validate    # syntax and type checks, no API calls
terraform plan -out=tfplan
terraform apply tfplan
terraform destroy     # delete everything in this state
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### What `plan` does

1. **Refresh**: read current attributes of every resource in state from the cloud APIs.
2. **Diff**: compare desired (code) vs current (refreshed state).
3. Output actions:
```
  + create
  ~ update in-place
-/+ destroy and then create replacement   (e.g. changed AMI or subnet)
  - destroy
Plan: 2 to add, 1 to change, 0 to destroy.
```
Always read `-/+` lines carefully: replacing a database means data loss.

### Example

```hcl
terraform {
  required_providers {
    aws = { source = "hashicorp/aws", version = "~> 5.0" }
  }
}
provider "aws" { region = "ap-south-1" }

resource "aws_s3_bucket" "notes" {
  bucket = "densil-study-notes-2026"
}
```

## Real project use

When spinning up identical **dev, staging, and prod** AWS environments, teams store this in Git instead of clicking in the console.

## Common mistakes

- Skipping the basics of **Core Workflow** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Core Workflow** locally.
- Copying a snippet from the internet without checking how **Core Workflow** behaves under real production load.

## Interview corner

<details><summary>What does terraform plan compare?</summary>
Your configuration (desired state) against the state file refreshed from the real infrastructure, producing the set of create/update/replace/destroy actions.
</details>

<details><summary>Why save the plan with -out?</summary>
So apply executes exactly what was reviewed, even if code or infra changed in between (apply refuses a stale plan).
</details>

<details><summary>Explain Core Workflow in simple words.</summary>
Terraform turns declarative HCL into real infrastructure. Think of it like this: Think of Terraform like an architect's blueprint that can automatically build, update, or demolish your cloud rooms with one command.
</details>

## Quick revision

- **What it is:** Terraform turns declarative HCL into real infrastructure.
- **Watch out:** Skipping the basics of Core Workflow and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `terraform init` and finishes at `plan again → No changes`.
- **Remember the analogy:** Think of Terraform like an architect's blueprint that can automatically build, update, or demolish your cloud…
- Practice **Core Workflow** once with a small snippet before moving to the next lesson.

<details><summary>Quick comparison table (extra reference)</summary>

| File | Commit? |
|---|---|
| `.terraform/` (providers, modules) | No |
| `.terraform.lock.hcl` (provider versions) | **Yes** |
| `terraform.tfstate` | No: use a remote backend |
| `*.tfvars` with secrets | No |

</details>
