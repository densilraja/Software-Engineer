# Storage Accounts

> **Level:** Beginner · One storage account holds blobs (like S3), file shares, queues and tables.

## In one line

A storage account is a globally named container for Blob containers, Azure Files shares, Queue and Table storage, with redundancy and access tiers you choose.

## Real-life analogy

A warehouse (storage account) with different rooms: shelves of boxes (blobs), a shared office drive (files), a ticket line (queues) and a simple ledger (tables).

## Why it exists

Cheap, durable storage for backups, images, logs and static websites.

## How it works

| Service | AWS look alike | Use |
| --- | --- | --- |
| Blob (containers) | S3 | files, backups, images |
| Azure Files | EFS / FSx | SMB or NFS shares |
| Queue | SQS | simple messages |
| Table | DynamoDB (simple) | key value |
| Managed disks | EBS | VM disks |

Redundancy: LRS (3 copies one datacentre), ZRS (across zones), GRS (copy to the paired region), GZRS.
Blob tiers: Hot, Cool, Cold, Archive. Lifecycle rules move data between them.
Access: Entra ID RBAC (preferred), SAS tokens (time limited URLs), or account keys (avoid).

## Small example

```bash
az storage account create -n stshop$RANDOM -g rg-demo -l centralindia --sku Standard_LRS
az storage container create --account-name <acct> -n backups --auth-mode login
az storage blob upload --account-name <acct> -c backups -f db.sql.gz -n 2026/db.sql.gz --auth-mode login
```

## Hands-on: more code and commands

```bash
az storage blob list --account-name <acct> -c backups --auth-mode login -o table
az storage blob generate-sas --account-name <acct> -c backups -n 2026/db.sql.gz --permissions r --expiry 2026-12-31 --auth-mode login --as-user
azcopy copy ./site 'https://<acct>.blob.core.windows.net/$web' --recursive
```

## Real project use

VM backups to a Cool tier container with a lifecycle rule to Archive, accessed by the VM's managed identity.

## Common mistakes

- Sharing account keys in scripts.
- Archive tier for data you need quickly (rehydration takes hours).

## Interview corner

<details><summary>How do you give a VM access to blob storage without keys?</summary>

Turn on a managed identity for the VM and give it the Storage Blob Data Contributor role on the container. Tools then sign in with `az login --identity`.
</details>

## Quick revision

- Blob, Files, Queue, Table in one account.
- LRS, ZRS, GRS. Hot, Cool, Cold, Archive.
- RBAC and managed identity over keys.
