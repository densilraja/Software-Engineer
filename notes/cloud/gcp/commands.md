# GCP Commands (gcloud)

> **Level:** Beginner · The gcloud, gsutil/gcloud storage and kubectl commands you reach for every day.

## In one line

`gcloud` manages almost everything (configs, compute, GKE, Cloud Run, SQL, IAM, logs); `gcloud storage` handles buckets; `kubectl` talks to GKE after `get-credentials`.

## Real-life analogy

One universal remote for the whole house: lights, TV and AC. You learn the buttons once.

## Why it exists

The console is fine for exploring; repeatable work and scripts need the CLI.

## How it works

- Configurations hold account, project, region and zone; switch with `gcloud config configurations activate`.
- `gcloud auth login` for you; `gcloud auth application-default login` for local SDK code (ADC).
- Most commands take `--project`, `--region`/`--zone` and `--format=json|value(...)`.

## Small example

```bash
gcloud auth login
gcloud config set project foodapp-prod
gcloud config set compute/region asia-south1
gcloud config list
gcloud services enable run.googleapis.com sqladmin.googleapis.com container.googleapis.com
```

## Hands-on: more code and commands

```bash
# Compute
gcloud compute instances list
gcloud compute ssh order-vm-1 --zone=asia-south1-a --tunnel-through-iap

# GKE
gcloud container clusters create-auto foodapp-gke --region=asia-south1
gcloud container clusters get-credentials foodapp-gke --region=asia-south1
kubectl get nodes

# Cloud Run
gcloud run deploy order-api --image=asia-south1-docker.pkg.dev/foodapp-prod/apps/order-api:1.4 \
  --region=asia-south1 --service-account=order-api@foodapp-prod.iam.gserviceaccount.com
gcloud run services describe order-api --region=asia-south1 --format='value(status.url)'

# Artifact Registry
gcloud artifacts repositories create apps --repository-format=docker --location=asia-south1
gcloud auth configure-docker asia-south1-docker.pkg.dev

# Storage
gcloud storage buckets create gs://foodapp-invoices --location=asia-south1
gcloud storage cp invoice-48213.pdf gs://foodapp-invoices/2026/12/
gcloud storage ls gs://foodapp-invoices/2026/12/

# Cloud SQL
gcloud sql instances create orders-db --database-version=POSTGRES_16 --region=asia-south1 --tier=db-custom-2-7680
gcloud sql connect orders-db --user=postgres

# IAM
gcloud iam service-accounts create order-api
gcloud projects add-iam-policy-binding foodapp-prod \
  --member=serviceAccount:order-api@foodapp-prod.iam.gserviceaccount.com --role=roles/cloudsql.client

# Logs
gcloud logging read 'resource.type="cloud_run_revision" AND severity>=ERROR' --limit=20 --freshness=1h
```

## Real project use

- CI uses Workload Identity Federation (no JSON keys) and runs `gcloud run deploy`.
- On-call uses `gcloud logging read` and `kubectl` during incidents.

## Common mistakes

- Working in the wrong project (check `gcloud config list`).
- Downloading service-account JSON keys instead of using ADC or Workload Identity Federation.
- Forgetting to enable an API before using it.
- Opening SSH to the internet instead of IAP tunnelling.

## Interview corner

<details><summary>What are Application Default Credentials?</summary>

The way Google client libraries find credentials automatically: an env var key file, your gcloud ADC login, or the attached service account on GCE, GKE or Cloud Run. Code doesn't hard-code keys.
</details>

<details><summary>How do you avoid service-account keys in CI?</summary>

Workload Identity Federation: GitHub Actions' OIDC token is exchanged for short-lived GCP credentials for a specific service account.
</details>

## Quick revision

- auth login, config set project/region, services enable.
- compute, container get-credentials, run deploy, storage cp, sql connect.
- IAM bindings, logging read, ADC and WIF instead of keys.
