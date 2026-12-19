# AWS

> **Level:** Beginner · know the core services, design a secure and highly available architecture, and answer "which service would you use?" questions.

## In one line

know the core services, design a secure and highly available architecture, and answer "which service would you use?" questions.

## Real-life analogy

Buying your own servers is like buying a power plant just to run your fridge. AWS is plugging into the electricity grid and paying only for the units you use.

## Why it exists

- **Without it:** Without **AWS**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** know the core services, design a secure and highly available architecture, and answer "which service would you use?" questions.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Request path**

1. **User** → **Route 53** (`app.example.com?`): Ravi opens foodapp.in. Route 53 resolves the domain (alias record to CloudFront).
2. **User** → **CloudFront** (`HTTPS`): CloudFront edge locations terminate TLS close to the user.
3. **CloudFront** → **S3** (`GET /app.js`): Static files come from S3 (private bucket, accessed via Origin Access Control) and are cached at the edge.
4. **CloudFront** → **ALB** (`GET /api/orders`): API calls go to the Application Load Balancer in the public subnets.
5. **ALB** → **EC2 (AZ-a)** (`target group`): EC2 instances sit in private subnets: no public IP.
6. **EC2 (AZ-a)** → **IAM role** (`assume role`): The instance profile gives temporary credentials.
7. **EC2 (AZ-a)** → **ElastiCache** (`GET order:42`): Hot data from ElastiCache.
8. **EC2 (AZ-a)** → **RDS Multi-AZ** (`SELECT`): RDS in private DB subnets.
9. **RDS Multi-AZ** → **EC2 (AZ-a)** (`rows`): Data returned.
10. **EC2 (AZ-a)** → **ALB** (`200`): Response travels back through ALB and CloudFront.
11. **EC2 (AZ-a)** → **CloudWatch** (`metrics + logs`): CloudWatch collects CPU, latency and logs.

**Scaling & failover**

12. **CloudWatch** → **EC2 (AZ-a)** (`CPU > 70% alarm`): A target-tracking policy notices load rising.
13. **EC2 (AZ-b)** (`launch instance`): Auto Scaling launches new instances from the launch template across both AZs.
14. **ALB** → **EC2 (AZ-b)** (`health check ✓ → in service`): Only healthy targets receive traffic.
15. **RDS Multi-AZ** (`AZ-a outage`): The primary DB's AZ fails.
16. **RDS Multi-AZ** (`failover to standby`): RDS flips the DNS endpoint to the standby in about 60–120 s.
17. **ALB** → **EC2 (AZ-b)** (`traffic to AZ-b`): The ALB stops routing to unhealthy targets in AZ-a.

## Small example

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

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### 4. VPC networking

- **VPC:** your private network (`10.0.0.0/16`) in a region.
- **Subnets** live in one AZ. **Public subnet** = route table has a route to an **Internet Gateway**. **Private subnet** = no direct internet route; outbound via a **NAT Gateway** in a public subnet.
- **Security groups:** stateful, attached to instances/ENIs, allow rules only. **NACLs:** stateless, subnet level, allow + deny, ordered rules.
- **VPC endpoints** reach S3/DynamoDB and other services privately without NAT.
- Connect VPCs with **peering** or **Transit Gateway**; on-premises via VPN or Direct Connect.

```text
Internet → IGW → [Public subnets: ALB, NAT GW, bastion] → [Private app subnets: EC2/ECS/EKS] → [Private DB subnets: RDS, ElastiCache]
```

### 10. Useful CLI

```bash
aws sts get-caller-identity                # who am I?
aws s3 cp build/ s3://my-site --recursive
aws ec2 describe-instances --filters Name=tag:env,Values=prod
aws logs tail /aws/lambda/orders --follow
aws ecr get-login-password | docker login --username AWS --password-stdin <acct>.dkr.ecr.<region>.amazonaws.com
```

## Real project use

When deploying a **real startup or enterprise backend** to the cloud, this is one of the core building blocks in your AWS account.

## Common mistakes

- **Users** (people, avoid long-lived keys), **groups**, **roles** (assumed by services/apps/federated users for temporary credentials), **policies** (JSON permissions).
- **Least privilege**, MFA on root and humans, never use root for daily work, prefer roles + SSO.
- **VPC endpoints** reach S3/DynamoDB and other services privately without NAT.

## Interview corner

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

## Quick revision

- **What it is:** know the core services, design a secure and highly available architecture, and answer "which service would you use?" questions.
- **Region** (e.g. `ap-south-1` Mumbai): an independent geographic area. Choose by latency, compliance, price, service availability.
- **Availability Zone (AZ):** one or more isolated data centers in a region, connected by low-latency links. **Design for AZ failure** by spreading across ≥ 2 AZs.
- **Edge locations:** CloudFront and Route 53 points of presence.
- **Shared responsibility model:** AWS secures *the cloud* (hardware, facilities, managed-service internals); you secure *in the cloud* (IAM, data, OS patches on EC2, security groups, encryption).

<details><summary>Quick comparison table (extra reference)</summary>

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

</details>
