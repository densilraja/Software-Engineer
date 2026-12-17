# AWS

> **Goal:** know the core services, design a secure and highly available architecture, and answer "which service would you use?" questions.

## 1. Global infrastructure
- **Region** (e.g. `ap-south-1` Mumbai): an independent geographic area. Choose by latency, compliance, price, service availability.
- **Availability Zone (AZ):** one or more isolated data centers in a region, connected by low-latency links. **Design for AZ failure** by spreading across ≥ 2 AZs.
- **Edge locations:** CloudFront and Route 53 points of presence.
- **Shared responsibility model:** AWS secures *the cloud* (hardware, facilities, managed-service internals); you secure *in the cloud* (IAM, data, OS patches on EC2, security groups, encryption).

## 2. Core services map
| Category | Services | Remember |
|---|---|---|
| Compute | **EC2**, Auto Scaling, **Lambda**, ECS, **EKS**, Fargate, Elastic Beanstalk | Lambda: event-driven, 15 min max, pay per ms |
| Storage | **S3**, EBS, EFS, Glacier | S3 = objects; EBS = block disk for one EC2 (per AZ); EFS = shared NFS |
| Database | **RDS** (Postgres/MySQL…), **Aurora**, **DynamoDB**, ElastiCache, Redshift | DynamoDB: serverless key-value, single-digit ms |
| Networking | **VPC**, Route 53, CloudFront, ELB (ALB/NLB), API Gateway, Direct Connect | |
| Integration | **SQS**, **SNS**, EventBridge, Kinesis, MSK (Kafka), Step Functions | SQS = queue (pull), SNS = pub/sub (push) |
| Security | **IAM**, KMS, Secrets Manager, Cognito, WAF, Shield, GuardDuty | |
| Observability | **CloudWatch** (metrics, logs, alarms), CloudTrail (API audit), X-Ray (tracing) | |
| IaC / DevOps | CloudFormation, CDK, CodePipeline/CodeBuild | Terraform is the popular third-party option |

## 3. IAM
- **Users** (people, avoid long-lived keys), **groups**, **roles** (assumed by services/apps/federated users for temporary credentials), **policies** (JSON permissions).
- Evaluation: explicit **Deny** > explicit **Allow** > implicit deny.
- **Least privilege**, MFA on root and humans, never use root for daily work, prefer roles + SSO.
```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": ["s3:GetObject", "s3:PutObject"],
    "Resource": "arn:aws:s3:::orders-invoices/*"
  }]
}
```
- EC2 gets permissions via an **instance profile** (role); Lambda via an execution role; EKS pods via IRSA / Pod Identity.

## 4. VPC networking
- **VPC:** your private network (`10.0.0.0/16`) in a region.
- **Subnets** live in one AZ. **Public subnet** = route table has a route to an **Internet Gateway**. **Private subnet** = no direct internet route; outbound via a **NAT Gateway** in a public subnet.
- **Security groups:** stateful, attached to instances/ENIs, allow rules only. **NACLs:** stateless, subnet level, allow + deny, ordered rules.
- **VPC endpoints** reach S3/DynamoDB and other services privately without NAT.
- Connect VPCs with **peering** or **Transit Gateway**; on-premises via VPN or Direct Connect.

```text
Internet → IGW → [Public subnets: ALB, NAT GW, bastion] → [Private app subnets: EC2/ECS/EKS] → [Private DB subnets: RDS, ElastiCache]
```

## 5. Compute choices
| Need | Pick |
|---|---|
| Full control of the OS, long-running servers | EC2 (+ Auto Scaling Group + ALB) |
| Containers without managing servers | ECS/EKS on **Fargate** |
| Kubernetes ecosystem | EKS |
| Spiky, event-driven, short tasks | Lambda (watch cold starts, 15 min limit) |
| Just deploy my app | Elastic Beanstalk / App Runner |

EC2 pricing: **On-Demand**, **Reserved / Savings Plans** (1–3 years, up to ~72% off), **Spot** (up to ~90% off, can be reclaimed with 2 min notice: batch, CI, stateless workers).

## 6. Storage and databases
- **S3:** 11 nines durability; storage classes Standard → Intelligent-Tiering → Standard-IA → Glacier (lifecycle rules move data automatically); versioning; pre-signed URLs for temporary access; block public access by default; event notifications to Lambda/SQS.
- **RDS Multi-AZ** = synchronous standby for **availability** (automatic failover). **Read replicas** = async copies for **read scaling** (can be cross-region).
- **Aurora:** AWS's cloud-native MySQL/Postgres, storage replicated 6 ways across 3 AZs, up to 15 replicas.
- **DynamoDB:** partition key (+ sort key) design is everything; on-demand or provisioned capacity; GSIs for other access patterns; DAX cache; Streams for change events.

## 7. Messaging
| Service | Model | Use |
|---|---|---|
| SQS Standard | Queue, at-least-once, best-effort order | Decouple workers |
| SQS FIFO | Exactly-once processing, ordered per group | Ordered workflows |
| SNS | Pub/sub fan-out | Notify many subscribers (SNS → many SQS queues) |
| EventBridge | Event bus with routing rules | Event-driven integrations, SaaS events |
| Kinesis / MSK | Streams with replay | Real-time analytics, Kafka workloads |

## 8. Well-Architected Framework (6 pillars)
Operational excellence · Security · **Reliability** · Performance efficiency · Cost optimisation · Sustainability.

## 9. Reference architecture (matches the animation)
Route 53 → CloudFront (+WAF) → static files from S3 / API to an **ALB** in public subnets → **Auto Scaling** EC2 (or ECS/EKS) in private subnets across 2 AZs → **ElastiCache** for hot reads → **RDS Multi-AZ** in DB subnets. IAM roles for credentials, Secrets Manager for DB passwords, CloudWatch alarms drive scaling, CloudTrail audits API calls. Losing one AZ: ALB routes to healthy targets, RDS fails over to the standby.

## 10. Useful CLI
```bash
aws sts get-caller-identity                # who am I?
aws s3 cp build/ s3://my-site --recursive
aws ec2 describe-instances --filters Name=tag:env,Values=prod
aws logs tail /aws/lambda/orders --follow
aws ecr get-login-password | docker login --username AWS --password-stdin <acct>.dkr.ecr.<region>.amazonaws.com
```

## 11. Interview questions
<details><summary>Security group vs NACL?</summary>
Security groups are stateful, instance-level, allow-only. NACLs are stateless (need rules both directions), subnet-level, support deny and are evaluated in order.
</details>
<details><summary>RDS Multi-AZ vs read replica?</summary>
Multi-AZ: synchronous standby for automatic failover (availability), not readable (classic). Read replica: asynchronous, readable, for scaling reads.
</details>
<details><summary>SQS vs SNS vs Kafka (MSK)?</summary>
SQS: point-to-point queue, message deleted after processing. SNS: push fan-out to many subscribers. Kafka: durable, replayable log with consumer groups and ordering per partition.
</details>
<details><summary>How does an EC2 instance in a private subnet download updates?</summary>
Through a NAT Gateway in a public subnet (outbound only), or VPC endpoints for AWS services.
</details>
<details><summary>How would you cut AWS costs?</summary>
Right-size instances, Savings Plans/Reserved for steady load, Spot for interruptible work, auto-scaling, S3 lifecycle tiers, delete idle resources, use Graviton, watch NAT and data-transfer charges.
</details>
<details><summary>Lambda vs containers?</summary>
Lambda for short, event-driven, spiky workloads with zero ops. Containers for long-running, steady, latency-sensitive services or when you need more control and longer runtimes.
</details>

## Resources
- AWS Well-Architected Framework, AWS Skill Builder, *AWS Certified Solutions Architect Associate* study guides
