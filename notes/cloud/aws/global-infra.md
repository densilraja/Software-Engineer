# Regions, Availability Zones & the Shared Responsibility Model

> AWS runs in **Regions** around the world. Each Region has several isolated **Availability Zones (AZs)**. Designing across AZs is how you survive data-center failures. Security is **shared**: AWS secures the cloud, you secure what you put in it.

## Building blocks
| Concept | What it is | Example |
|---|---|---|
| **Region** | Independent geographic area with its own services and APIs | `ap-south-1` (Mumbai), `us-east-1` (N. Virginia) |
| **Availability Zone** | One or more discrete data centers with separate power, cooling, networking, connected by low-latency links | `ap-south-1a`, `ap-south-1b`, `ap-south-1c` |
| **Local Zone** | AWS infrastructure in a metro area close to users for single-digit ms latency | `us-west-2-lax-1` |
| **Edge location / PoP** | Hundreds of sites for CloudFront, Route 53, Global Accelerator | Caches content near users |
| **Wavelength / Outposts** | AWS inside telecom 5G networks / your own data center | Low-latency mobile, on-prem |

Most Regions have **3+ AZs**. AZ names are mapped per account (your `1a` may be another account's `1b`); use AZ IDs (`aps1-az1`) to compare.

## Choosing a Region
1. **Compliance / data residency** (e.g. Indian data must stay in India).
2. **Latency** to your users.
3. **Service availability** (new services launch in some Regions first).
4. **Price** (varies by Region).

## Scope of services
| Global | Regional | AZ-scoped |
|---|---|---|
| IAM, Route 53, CloudFront, WAF (for CloudFront), Organizations | S3 buckets*, DynamoDB, Lambda, SQS, VPC, RDS (as a service) | EC2 instances, EBS volumes, subnets |
\* S3 namespace is global, but each bucket lives in one Region.

## High availability patterns
- **Multi-AZ** (standard): spread instances across ≥ 2 AZs behind a load balancer; RDS Multi-AZ; subnets in each AZ. Survives an AZ outage.
- **Multi-Region** (for disaster recovery or global users): Route 53 failover/latency routing, S3 Cross-Region Replication, DynamoDB Global Tables, Aurora Global Database.

### Disaster recovery strategies (cheapest → fastest)
| Strategy | RTO / RPO | Idea |
|---|---|---|
| Backup & restore | Hours | Backups copied to another Region |
| Pilot light | Tens of minutes | Core (DB replica) always running, scale the rest on demand |
| Warm standby | Minutes | Scaled-down full copy running |
| Multi-site active/active | Near zero | Full capacity in multiple Regions |
**RTO** = how long to recover; **RPO** = how much data you can lose.

## Shared Responsibility Model
| AWS is responsible for (security **of** the cloud) | You are responsible for (security **in** the cloud) |
|---|---|
| Physical data centers, hardware, network | IAM users, roles, MFA, least privilege |
| Hypervisor and host OS | Guest OS patches on EC2 |
| Managed service internals (RDS engine patching, S3 durability) | Security groups, NACLs, network design |
| Global infrastructure | Encrypting data at rest and in transit |
| | Application code, data classification, backups you configure |
The line moves with the service: on **EC2** you manage much more than on **Lambda** or **S3**.

## Well-Architected Framework (6 pillars)
Operational Excellence · Security · Reliability · Performance Efficiency · Cost Optimization · Sustainability.

## Hands-on: set up your account safely
**Console steps**
1. Sign up at aws.amazon.com, then sign in as the **root user** once.
2. IAM → Dashboard → enable **MFA** on the root user, and never use root again for daily work.
3. Billing → **Budgets** → Create budget → "Zero spend" or a monthly budget (e.g. $5) with email alerts.
4. IAM Identity Center (or IAM → Users) → create an admin user for yourself with MFA.
5. Top-right region selector → choose your home Region (e.g. **ap-south-1 Mumbai**).

**AWS CLI**
```bash
aws configure sso                     # or: aws configure (access key for a lab user)
aws sts get-caller-identity           # who am I?
aws ec2 describe-regions --query "Regions[].RegionName" --output table
aws ec2 describe-availability-zones --region ap-south-1 \
  --query "AvailabilityZones[].ZoneName" --output text
aws budgets create-budget --account-id 123456789012 --budget '{
  "BudgetName":"monthly-5usd","BudgetLimit":{"Amount":"5","Unit":"USD"},
  "TimeUnit":"MONTHLY","BudgetType":"COST"}'
```

## Interview questions
<details><summary>Region vs Availability Zone?</summary>
A Region is a geographic area containing multiple isolated AZs; an AZ is one or more data centers with independent power and networking. Deploy across AZs for high availability, across Regions for DR or global reach.
</details>
<details><summary>How do you make an app survive a data-center failure?</summary>
Run it in at least two AZs: instances in an Auto Scaling group across AZs behind an ALB, RDS Multi-AZ, and stateless app servers.
</details>
<details><summary>Under shared responsibility, who patches the OS of an EC2 instance? Of RDS?</summary>
EC2: you. RDS: AWS patches the OS and database engine (within your maintenance window).
</details>
<details><summary>RTO vs RPO?</summary>
RTO is the acceptable downtime to restore service; RPO is the acceptable amount of data loss measured in time.
</details>

## Quick recap
Region ⊃ AZs ⊃ data centers · edge locations for CDN/DNS · pick Region by compliance, latency, services, price · Multi-AZ for HA, Multi-Region for DR · AWS secures the cloud, you secure what's in it.
