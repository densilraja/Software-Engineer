# AWS vs Azure vs GCP Cheat Sheet

> **Level:** Beginner · One side-by-side table mapping compute, Kubernetes, storage, databases, queues, IAM, and secrets across AWS, Azure, and GCP so you can switch clouds effortlessly.

## In one line

One side-by-side table mapping compute, Kubernetes, storage, databases, queues, IAM, and secrets across AWS, Azure, and GCP so you can switch clouds effortlessly.

## Real-life analogy

Driving a Maruti, Hyundai, or Tata — the logos change, but the steering wheel, clutch, brake, and accelerator are in the exact same places.

## Why it exists

- **Without it:** You know AWS cold, walk into an interview at a GCP or Azure shop, and freeze when they mention AKS, Entra ID, or Pub/Sub.
- **With it:** You mentally translate every service in 1 second and talk architecture confidently across all three clouds.

## How it works

Each numbered step below matches one move in the animation above.

1. **AWS** (`ALB + EKS + RDS + S3`): Core AWS 3-tier blueprint.
2. **Azure** (`AppGW + AKS + PG + Blob`): Exact same architecture in Azure.
3. **GCP** (`CLB + GKE + SQL + GCS`): Exact same architecture in GCP — concepts transfer 100%.

## Small example

```text
Category        | AWS                 | Azure                  | GCP
----------------|---------------------|------------------------|---------------------
VMs             | EC2                 | Virtual Machines       | Compute Engine
Kubernetes      | EKS                 | AKS                    | GKE
Serverless Apps | Lambda / Fargate    | Functions / Container  | Cloud Functions / Run
Object Storage  | S3                  | Blob Storage           | Cloud Storage (GCS)
Managed SQL     | RDS / Aurora        | Azure SQL / Postgres   | Cloud SQL / AlloyDB
NoSQL           | DynamoDB            | Cosmos DB              | Firestore / Bigtable
Network         | VPC + SG            | VNet + NSG             | Global VPC + Firewall
Load Balancer   | ALB / NLB           | App Gateway / Azure LB | Cloud Load Balancing
Messaging       | SQS / SNS           | Service Bus / EventGrid| Cloud Pub/Sub
IAM / Pod Auth  | IAM + IRSA          | Entra ID + Workload ID | IAM + Workload ID
Secrets         | Secrets Manager     | Key Vault              | Secret Manager
Registry        | ECR                 | ACR                    | Artifact Registry
Monitoring      | CloudWatch          | Azure Monitor          | Cloud Monitoring
```

**Expected output:** One-screen translation dictionary for multi-cloud interviews and migrations.

## Real project use

When migrating a client from AWS to Azure or GCP, this exact table maps every Terraform module 1-to-1.

## Common mistakes

- Assuming service names map 100% identically in behaviour — e.g. GCP VPC is global while AWS VPC and Azure VNet are regional!
- Trying to memorize 200 services per cloud instead of mastering the 12 core primitives above.
- Writing cloud-specific SDK calls deep inside domain classes instead of keeping a thin adapter interface.

## Interview corner

<details><summary>What is the biggest architectural difference between AWS VPC and GCP VPC?</summary>
AWS VPCs (and Azure VNets) are regional — connecting Mumbai to Singapore requires peering/Transit Gateway. A GCP VPC is global by default, with regional subnets.
</details>

<details><summary>What are the managed Kubernetes services on AWS, Azure, and GCP?</summary>
AWS EKS, Azure AKS, and Google GKE.
</details>

<details><summary>What are the keyless pod-to-cloud auth features across all 3 clouds?</summary>
AWS IRSA / EKS Pod Identity, Azure Workload Identity (Entra ID), and GCP Workload Identity.
</details>

## Quick revision

- **Compute/K8s:** EC2 / VMs / Compute Engine · EKS / AKS / GKE.
- **Storage/DB:** S3 / Blob / GCS · RDS / Azure SQL / Cloud SQL · DynamoDB / Cosmos DB / Firestore.
- **Networking:** VPC (regional) / VNet (regional) / GCP VPC (global).
- **Identity:** IAM+IRSA (AWS) · Entra ID (Azure) · IAM+Workload Identity (GCP).
- **Messaging:** SQS+SNS (AWS) · Service Bus (Azure) · Cloud Pub/Sub (GCP).
