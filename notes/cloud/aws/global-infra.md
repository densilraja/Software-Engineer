# Regions, AZs & Shared Responsibility

> **Level:** Beginner · AWS runs in Regions around the world.

## In one line

AWS runs in Regions around the world.

## Real-life analogy

Think of AWS like renting a fully furnished flat with electricity and water instead of buying land and constructing a building.

## Why it exists

- **Without it:** Without **Regions, AZs & Shared Responsibility**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** AWS runs in Regions around the world.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Multi-AZ request**

1. **User in Chennai** → **Edge location** (`https://shop.example.com`): DNS and static content are served from the nearest of hundreds of edge locations.
2. **Edge location** → **AZ ap-south-1a** (`dynamic request`): API requests go to the Region.
3. **Edge location** → **AZ ap-south-1b** (`next request`): AZs are physically separate (power, cooling, network) but connected with low-latency links.
4. **AZ ap-south-1a** (`AZ outage`): A whole AZ goes down (power failure, flood).
5. **Edge location** → **AZ ap-south-1c** (`traffic shifts`): Health checks stop sending traffic to the failed AZ.
6. **AZ ap-south-1b** → **Region ap-southeast-1** (`async replication`): For disaster recovery, data is also copied to another Region (S3 CRR, Aurora Global, DynamoDB Global Tables).

**Shared responsibility**

7. **AWS** (`security OF the cloud`): AWS secures data centers, hardware, network, hypervisors and the internals of managed services.
8. **You** (`security IN the cloud`): You secure IAM, data encryption, security groups, OS patches on EC2 and your application.
9. **You** → **AZ ap-south-1a** (`EC2: you patch the OS`): On EC2 (IaaS) you own a lot: OS, runtime, app.
10. **AWS** → **AZ ap-south-1b** (`RDS: AWS patches the engine`): On managed services like RDS, Lambda and S3, AWS takes over more of the stack, so your share shrinks.

## Small example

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

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

When deploying a **real startup or enterprise backend** to the cloud, this is one of the core building blocks in your AWS account.

## Common mistakes

- Skipping the basics of **Regions, AZs & Shared Responsibility** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Regions, AZs & Shared Responsibility** locally.
- Copying a snippet from the internet without checking how **Regions, AZs & Shared Responsibility** behaves under real production load.

## Interview corner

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

## Quick revision

- **What it is:** AWS runs in Regions around the world.
- **Multi-AZ** (standard): spread instances across ≥ 2 AZs behind a load balancer; RDS Multi-AZ; subnets in each AZ. Survives an AZ outage.
- **Multi-Region** (for disaster recovery or global users): Route 53 failover/latency routing, S3 Cross-Region Replication, DynamoDB Global Tables, Aurora Global Database.
- **Watch out:** Skipping the basics of Regions, AZs & Shared Responsibility and jumping straight into advanced tuning before…
- **In the animation:** starts with `https://shop.example.com` and finishes at `RDS: AWS patches the engine`.

<details><summary>Quick comparison table (extra reference)</summary>

| Concept | What it is | Example |
|---|---|---|
| **Region** | Independent geographic area with its own services and APIs | `ap-south-1` (Mumbai), `us-east-1` (N. Virginia) |
| **Availability Zone** | One or more discrete data centers with separate power, cooling, networking, connected by low-latency links | `ap-south-1a`, `ap-south-1b`, `ap-south-1c` |
| **Local Zone** | AWS infrastructure in a metro area close to users for single-digit ms latency | `us-west-2-lax-1` |
| **Edge location / PoP** | Hundreds of sites for CloudFront, Route 53, Global Accelerator | Caches content near users |
| **Wavelength / Outposts** | AWS inside telecom 5G networks / your own data center | Low-latency mobile, on-prem |

</details>
