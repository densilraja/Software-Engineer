# State & Remote Backends

> Terraform's **state** maps each resource in your code to a real object ID (e.g. `aws_instance.web` → `i-0abc…`) and caches its attributes. Without state Terraform can't know what it manages. Teams keep it in a **remote backend** with **locking**.

## What's in state
```json
{ "resources": [{ "type": "aws_instance", "name": "web",
    "instances": [{ "attributes": { "id": "i-0abc123", "private_ip": "10.0.1.15", ... } }] }] }
```
It can contain **secrets in plain text** (DB passwords, keys) → encrypt and restrict access.

## Remote backend (AWS)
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
Turn on bucket **versioning** so you can recover a bad state.

## Locking
Two people running `apply` at once could corrupt state. The backend takes a lock first:
```
Error acquiring the state lock … Lock Info: Who: alice@laptop, Operation: OperationTypeApply
```
`terraform force-unlock <id>` only if you're sure the other run is dead.

## State commands (instead of editing JSON)
```bash
terraform state list
terraform state show aws_instance.web
terraform state mv aws_instance.web module.web.aws_instance.this   # prefer a moved block
terraform state rm aws_s3_bucket.legacy                             # stop managing, keep real bucket
terraform output -json
```

## Splitting state
One giant state = slow plans and a big blast radius. Split by **layer** (network, data, apps) and **environment**. Read other layers' outputs with `terraform_remote_state` or data sources.

## Interview questions
<details><summary>Why not keep state in Git?</summary>It contains secrets, has no locking, and merges/conflicts would corrupt it. Use an encrypted, versioned remote backend with locking.</details>
<details><summary>What happens if you lose the state file?</summary>Terraform thinks nothing exists and would try to create everything again (conflicts/duplicates). Recover from backend versioning or re-import resources.</details>

## Quick recap
State = code↔reality mapping. Remote, encrypted, versioned, locked. Use state commands or moved/import blocks, never hand edits.
