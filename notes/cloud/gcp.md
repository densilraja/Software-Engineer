# Google Cloud (GCP)

> **Level:** Beginner · GCP shines at Kubernetes (GKE), serverless containers (Cloud Run), global networking, and BigQuery — organized cleanly under Projects instead of sprawling accounts.

## In one line

GCP shines at Kubernetes (GKE), serverless containers (Cloud Run), global networking, and BigQuery — organized cleanly under Projects instead of sprawling accounts.

## Real-life analogy

If AWS is a giant hardware hypermarket with 200 aisles, GCP is a sleek minimalist store famous for the best Kubernetes cranes (`GKE`) and pay-per-request containers (`Cloud Run`).

## Why it exists

- **Without it:** If an employer or client runs on GCP instead of AWS, unfamiliar names like Projects, Cloud Run, and Workload Identity slow you down.
- **With it:** You immediately map every AWS/Azure concept you already know onto GCP and run `gcloud` comfortably.

## How it works

Each numbered step below matches one move in the animation above.

1. **gcloud / CI** → **Artifact Registry** (`push image`): Image pushed to GCP Artifact Registry.
2. **Artifact Registry** → **Cloud Run** (`gcloud run deploy`): Cloud Run starts container with managed TLS URL.
3. **Cloud Run** → **Cloud SQL** (`private SQL`): Connects to Cloud SQL Postgres as its own service account through the Cloud SQL connector (no passwords in code).

## Small example

```bash
gcloud auth login
gcloud config set project foodapp-prod
gcloud run deploy order-api --image asia-south1-docker.pkg.dev/foodapp-prod/apps/order-api:1.0 --region asia-south1
```

**Expected output:** Deploys your container to Mumbai (`asia-south1`) with automatic HTTPS and scale-to-zero in ~30 seconds.

## Real project use

Many startups run Spring Boot APIs on **Cloud Run** (zero cluster ops, scales to zero in dev) or **GKE Autopilot** for full Kubernetes workloads.

## Common mistakes

- Forgetting that GCP **Projects** are the billing and IAM isolation boundary (create separate projects for dev, staging, and prod!).
- Creating service account JSON key files instead of using **Workload Identity**.
- Confusing GCP's **global VPC** with AWS's regional VPC (in GCP, a single VPC spans all regions globally, while subnets are regional).

## Interview corner

<details><summary>How does a GCP VPC differ from an AWS VPC?</summary>
An AWS VPC is bound to one region. A GCP VPC is **global** — subnets inside it are regional, and VMs in Mumbai and Singapore in the same VPC can talk over private IPs without VPC peering!
</details>

<details><summary>Why do developers love Google Cloud Run?</summary>
Give it any stateless Docker container and it handles HTTPS, autoscaling, concurrency, and scale-to-zero automatically with zero Kubernetes management.
</details>

<details><summary>What is a GCP Project?</summary>
The core resource container in GCP — every VM, bucket, DB, IAM binding, and bill belongs to exactly one Project.
</details>

## Quick revision

- **Projects:** Core isolation & billing unit in GCP (separate projects for dev/stage/prod).
- **Global VPC:** One GCP VPC spans all regions; subnets are regional.
- **Cloud Run:** Serverless containers with auto-HTTPS and scale-to-zero.
- **GKE:** Google's managed Kubernetes (Standard or hands-off Autopilot).
- **Workload Identity:** Keyless IAM for GKE pods (Workload Identity) and for GitHub Actions (Workload Identity Federation), like IRSA/OIDC on AWS.
