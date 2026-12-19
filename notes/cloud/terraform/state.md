# State & Remote Backends

> **Level:** Intermediate · Terraform's state maps each resource in your code to a real object ID (e.g.

## In one line

Terraform's state maps each resource in your code to a real object ID (e.g.

## Real-life analogy

Think of it like writing your shop's daily sales in a physical ledger (disk) instead of only keeping the total in your head (RAM): so a nap or power cut never wipes it out.

## Why it exists

- **Without it:** Without **State & Remote Backends**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Terraform's state maps each resource in your code to a real object ID (e.g.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Locked apply**

1. **Alice** → **Lock** (`acquire lock`): Before touching state, Terraform takes a lock.
2. **Alice** → **S3 state** (`read state`): Latest state: which real IDs are managed.
3. **Bob** → **Lock** (`acquire lock`): Bob's run fails fast: 'Error acquiring the state lock'.
4. **Alice** → **AWS** (`apply changes`): Apply changes
5. **Alice** → **S3 state** (`write new state (v42)`): S3 versioning keeps v41 in case you need to recover.
6. **Alice** → **Lock** (`release`): Bob can now run, and will see Alice's changes in his plan.

**Lost state**

7. **S3 state** (`state deleted`): Without state Terraform thinks nothing exists.
8. **Bob** → **AWS** (`plan: +25 to add`): It would try to create duplicates.
9. **Bob** → **S3 state** (`restore previous version`): Recover from S3 versioning, or re-import resources.

## Small example

```hcl
terraform {
  backend "s3" {
    bucket       = "acme-tf-state"
    key          = "shop/prod/terraform.tfstate"
    region       = "ap-south-1"
    encrypt      = true
    use_lockfile = true          # S3 native locking (newer); older setups use dynamodb_table
  }
}
```

**Expected output:** Runs cleanly and confirms the expected behaviour for State & Remote Backends.

## Hands-on: more code and commands

### What's in state

```json
{ "resources": [{ "type": "aws_instance", "name": "web",
    "instances": [{ "attributes": { "id": "i-0abc123", "private_ip": "10.0.1.15", ... } }] }] }
```
It can contain **secrets in plain text** (DB passwords, keys) → encrypt and restrict access.

### Locking

Two people running `apply` at once could corrupt state. The backend takes a lock first:
```
Error acquiring the state lock … Lock Info: Who: alice@laptop, Operation: OperationTypeApply
```
`terraform force-unlock <id>` only if you're sure the other run is dead.

### State commands (instead of editing JSON)

```bash
terraform state list
terraform state show aws_instance.web
terraform state mv aws_instance.web module.web.aws_instance.this   # prefer a moved block
terraform state rm aws_s3_bucket.legacy                             # stop managing, keep real bucket
terraform output -json
```

## Real project use

When spinning up identical **dev, staging, and prod** AWS environments, teams store this in Git instead of clicking in the console.

## Common mistakes

- Skipping the basics of **State & Remote Backends** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **State & Remote Backends** locally.
- Copying a snippet from the internet without checking how **State & Remote Backends** behaves under real production load.

## Interview corner

<details><summary>Why not keep state in Git?</summary>
It contains secrets, has no locking, and merges/conflicts would corrupt it. Use an encrypted, versioned remote backend with locking.
</details>

<details><summary>What happens if you lose the state file?</summary>
Terraform thinks nothing exists and would try to create everything again (conflicts/duplicates). Recover from backend versioning or re-import resources.
</details>

<details><summary>Explain State & Remote Backends in simple words.</summary>
Terraform's state maps each resource in your code to a real object ID (e.g. Think of it like this: Think of it like writing your shop's daily sales in a physical ledger (disk) instead of only keeping the total in your head (RAM): so a nap or power…
</details>

## Quick revision

- **What it is:** Terraform's state maps each resource in your code to a real object ID (e.g.
- **Watch out:** Skipping the basics of State & Remote Backends and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `acquire lock` and finishes at `restore previous version`.
- **Remember the analogy:** Think of it like writing your shop's daily sales in a physical ledger (disk) instead of only keeping the total in…
- Practice **State & Remote Backends** once with a small snippet before moving to the next lesson.
