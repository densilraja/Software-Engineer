# FinOps & AWS Cost Optimization

> **Level:** Intermediate · Cut 30–60% off your AWS bill without hurting performance by using Spot/Savings Plans, S3 lifecycle tiers, rightsizing idle boxes, and fixing NAT Gateway egress traps.

## In one line

Cut 30–60% off your AWS bill without hurting performance by using Spot/Savings Plans, S3 lifecycle tiers, rightsizing idle boxes, and fixing NAT Gateway egress traps.

## Real-life analogy

Leaving 10 unused EC2 boxes and an unoptimized NAT Gateway running is like leaving the AC on in every empty room of your house — FinOps installs timers and shuts off leaks.

## Why it exists

- **Without it:** A startup's AWS bill quietly doubles from $4k to $9k/month because of unattached EBS volumes, cross-AZ Kafka traffic, and S3 reads going through a NAT Gateway ($0.045/GB!).
- **With it:** S3 Gateway Endpoints make S3 traffic free, Spot/Savings Plans slash compute 50%, and AWS Budgets alerts you the same day a bill spikes.

## How it works

Each numbered step below matches one move in the animation above.

1. **Private Pod** → **NAT Gateway** (`10 TB traffic`): Private subnet routes S3 traffic out via NAT Gateway.
2. **NAT Gateway** → **Amazon S3** (`$0.045/GB`): Paying per-GB processing fee just to reach S3 in the same region.
3. **Private Pod** → **S3 VPC Endpoint** (`route table rule`): S3 Gateway Endpoint routes privately inside AWS backbone.
4. **S3 VPC Endpoint** → **Amazon S3** (`direct + free`): Zero NAT fee, lower latency, and stays off public internet.

## Small example

```bash
# 1. Find unattached ('available') EBS volumes silently billing you every month
aws ec2 describe-volumes --filters Name=status,Values=available \
  --query "Volumes[*].[VolumeId,Size,VolumeType]" --output table
# 2. Add a FREE S3 Gateway VPC Endpoint so private pods stop paying NAT Gateway per-GB fees!
```

**Expected output:** Lists orphan EBS disks you can snapshot and delete immediately, saving hundreds per month.

## Real project use

Adding a free **S3 Gateway VPC Endpoint** and switching stateless EKS workers to **Karpenter Spot + Savings Plans** cut our monthly AWS bill by 44%.

## Common mistakes

- Routing S3 or DynamoDB traffic from private subnets through a NAT Gateway instead of a **free Gateway VPC Endpoint**.
- Ignoring cross-AZ data transfer ($0.01/GB each way) on high-volume Kafka/Redis clusters.
- Forgetting to set an AWS Budgets email/Slack alert at 80% of monthly spend.

## Interview corner

<details><summary>What are the 3 biggest hidden AWS bill traps?</summary>
1) NAT Gateway per-GB processing charges (fix with free S3/DynamoDB Gateway Endpoints), 2) Cross-AZ data transfer, 3) Orphaned EBS volumes, old snapshots, and idle RDS/NAT instances in dev.
</details>

<details><summary>When should you use Spot Instances vs Savings Plans / Reserved Instances?</summary>
Use **Savings Plans** (1–3 yr commitment) for steady baseline compute (RDS, core API pods). Use **Spot** (up to 70–90% off) for stateless, fault-tolerant workloads (EKS worker pools with Karpenter, batch jobs).
</details>

<details><summary>How do S3 Lifecycle rules save storage money automatically?</summary>
They move older objects (e.g. logs/backups >30 days) from S3 Standard to Standard-IA or Glacier Instant/Deep Archive automatically, cutting storage cost up to 80%.
</details>

## Quick revision

- **Free Gateway Endpoints:** Add S3 & DynamoDB Gateway Endpoints to bypass NAT Gateway per-GB fees.
- **Compute pricing:** On-Demand (spiky) · Savings Plans (steady baseline) · Spot (stateless, 70%+ off).
- **S3 Lifecycle:** Auto-transition old logs/backups to IA/Glacier and expire temp files.
- **Tag everything:** Mandatory `env`, `service`, `owner` tags let Cost Explorer show who spends what.
- **AWS Budgets:** Alert at 50%, 80%, and 100% forecasted monthly spend.
