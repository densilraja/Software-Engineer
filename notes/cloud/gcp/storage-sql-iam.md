# Cloud Storage, Cloud SQL & IAM

> **Level:** Beginner · Store blobs in Cloud Storage (S3), run managed Postgres/MySQL in Cloud SQL (RDS), and grant least-privilege roles via IAM + Workload Identity (zero JSON key files).

## In one line

Store blobs in Cloud Storage (S3), run managed Postgres/MySQL in Cloud SQL (RDS), and grant least-privilege roles via IAM + Workload Identity (zero JSON key files).

## Real-life analogy

Just like AWS: Cloud Storage is your warehouse (`S3`), Cloud SQL is your managed ledger (`RDS`), and IAM Roles are your employee badges.

## Why it exists

- **Without it:** Developers download permanent `service-account-key.json` files onto laptops and accidentally commit them to Git.
- **With it:** Workload Identity binds GKE/Cloud Run/GitHub Actions directly to a GCP Service Account with zero downloaded key files.

## How it works

Each numbered step below matches one move in the animation above.

1. **Cloud Run** → **GCP IAM** (`attached SA`): Cloud Run runs as orders@ SA with zero JSON keys.
2. **GCP IAM** → **Cloud Storage, Cloud SQL** (`authorized`): Accesses bucket and Cloud SQL privately with least privilege.

## Small example

```bash
# Upload a file to Cloud Storage (GCS)
gcloud storage cp receipt.pdf gs://foodapp-receipts/2026/
# Grant least-privilege read access to a Service Account
gcloud storage buckets add-iam-policy-binding gs://foodapp-receipts \
  --member="serviceAccount:orders@foodapp-prod.iam.gserviceaccount.com" \
  --role="roles/storage.objectViewer"
```

**Expected output:** Uploads `receipt.pdf` and grants read-only access scoped to that single bucket.

## Real project use

In GCP production, our Cloud Run services connect to Cloud SQL via the Cloud SQL Auth Proxy over private IP with zero public DB exposure.

## Common mistakes

- Assigning broad primitive roles (`roles/owner` or `roles/editor`) instead of predefined least-privilege roles (`roles/storage.objectViewer`).
- Creating static JSON service account keys when Workload Identity Federation works natively.
- Opening Cloud SQL to `0.0.0.0/0` instead of using Private Service Connect / Cloud SQL Auth Proxy.

## Interview corner

<details><summary>What are the 3 types of IAM roles in GCP?</summary>
1) Basic/Primitive (`Owner`, `Editor`, `Viewer` — avoid in prod!), 2) Predefined (granular, Google-managed like `roles/storage.objectViewer`), 3) Custom roles.
</details>

<details><summary>What is GCP Workload Identity?</summary>
GCP's equivalent of AWS IRSA/OIDC: lets GKE pods or GitHub Actions impersonate a GCP Service Account using short-lived tokens with zero JSON key files.
</details>

<details><summary>What are Cloud Storage's 4 storage classes?</summary>
Standard (hot), Nearline (30d), Coldline (90d), and Archive (365d) — moved automatically via lifecycle rules.
</details>

## Quick revision

- **Cloud Storage (GCS):** Object storage (`gs://bucket`) with Standard/Nearline/Coldline/Archive tiers.
- **Cloud SQL:** Managed PostgreSQL, MySQL, and SQL Server with HA and automated PITR backups.
- **IAM least privilege:** Use Predefined roles, never `Owner`/`Editor` for apps.
- **Workload Identity:** Replaces static service-account JSON key files for pods and CI.
- **Cloud SQL Auth Proxy:** Encrypts and authenticates DB connections without static IP allowlists.
