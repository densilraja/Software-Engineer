# VPC, Subnets, IGW & NAT

> **Level:** Beginner · A VPC (Virtual Private Cloud) is your own isolated network in a Region.

## In one line

A VPC (Virtual Private Cloud) is your own isolated network in a Region.

## Real-life analogy

Think of it like a gated apartment colony with a public lobby (public subnet) for visitors, private flats behind a second gate, and a security guard checking every entry.

## Why it exists

- **Without it:** Without **VPC, Subnets, IGW & NAT**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A VPC (Virtual Private Cloud) is your own isolated network in a Region.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Inbound request**

1. **Internet** → **Internet GW** (`HTTPS to ALB IP`): Traffic from the internet enters the VPC only through the Internet Gateway.
2. **Internet GW** → **ALB** (`public subnet`): The ALB sits in a public subnet (its route table has 0.0.0.0/0 → IGW) and has public IPs.
3. **ALB** → **App EC2** (`10.0.10.25:8080`): It forwards to the app instance's PRIVATE IP via the 'local' route.
4. **App EC2** → **RDS** (`5432`): The app reaches the database in the DB subnet, which has no internet route at all.
5. **Internet** → **App EC2** (`direct to 10.0.10.25?`): Impossible: private IPs aren't routable from the internet.

**Outbound from private**

6. **App EC2** → **NAT GW** (`POST api.stripe.com`): The private app needs to call an external API.
7. **NAT GW** → **Internet GW** (`source NAT → Elastic IP`): The NAT Gateway (in a public subnet) replaces the private source IP with its own Elastic IP.
8. **Internet GW** → **Payment API** (`request`): Out to the internet.
9. **Payment API** → **App EC2** (`response (via NAT)`): Responses come back through the NAT, but nobody on the internet can START a connection to the app.
10. **App EC2** → **S3 gateway endpoint** (`GetObject`): For S3, a gateway endpoint in the route table keeps traffic on the AWS network and avoids NAT processing charges.
11. **S3 gateway endpoint** → **S3** (`private path`): Bucket policies can even require this endpoint (aws:SourceVpce).

## Small example

```bash
# Minimal example: VPC, Subnets, IGW & NAT
VPC=$(aws ec2 create-vpc --cidr-block 10.0.0.0/16 --query Vpc.VpcId --output text)
aws ec2 create-tags --resources $VPC --tags Key=Name,Value=shop

PUB=$(aws ec2 create-subnet --vpc-id $VPC --cidr-block 10.0.1.0/24 --availability-zone ap-south-1a --query Subnet.SubnetId --output text)
PRIV=$(aws ec2 create-subnet --vpc-id $VPC --cidr-block 10.0.11.0/24 --availability-zone ap-south-1a --query Subnet.SubnetId --output text)

IGW=$(aws ec2 create-internet-gateway --query InternetGateway.InternetGatewayId --output text)
aws ec2 attach-internet-gateway --internet-gateway-id $IGW --vpc-id $VPC

RT_PUB=$(aws ec2 create-route-table --vpc-id $VPC --query RouteTable.RouteTableId --output text)
aws ec2 create-route --route-table-id $RT_PUB --destination-cidr-block 0.0.0.0/0 --gateway-id $IGW
aws ec2 associate-route-table --route-table-id $RT_PUB --subnet-id $PUB
aws ec2 modify-subnet-attribute --subnet-id $PUB --map-public-ip-on-launch

```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Public vs private subnet

It's all about the route table:
```text
Public subnet route table             Private subnet route table
10.0.0.0/16  → local                  10.0.0.0/16  → local
0.0.0.0/0    → igw-123                0.0.0.0/0    → nat-abc   (or no internet route at all)
```
Resources in a public subnet still need a **public IP** to be reachable.

### Standard 3-tier layout (2 AZs)

```text
VPC 10.0.0.0/16
├── AZ-a: public 10.0.0.0/24 (ALB, NAT-a) · private-app 10.0.10.0/24 (EC2/ECS) · private-db 10.0.20.0/24 (RDS)
└── AZ-b: public 10.0.1.0/24 (ALB, NAT-b) · private-app 10.0.11.0/24           · private-db 10.0.21.0/24
```
- Only the **load balancer** (and NAT) is public.
- App servers in private subnets: reachable only from the ALB's security group; outbound via NAT.
- Databases in private subnets with **no** internet route.
- One NAT Gateway **per AZ** to avoid cross-AZ dependency (and cross-AZ data charges).

## Real project use

When deploying a **real startup or enterprise backend** to the cloud, this is one of the core building blocks in your AWS account.

## Common mistakes

- One NAT Gateway **per AZ** to avoid cross-AZ dependency (and cross-AZ data charges).
- Use RFC 1918 ranges; make the VPC big enough (`/16`) and **don't overlap** with on-prem or other VPCs you'll connect.
- Skipping the basics of **VPC, Subnets, IGW & NAT** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>What makes a subnet public?</summary>
Its route table has a 0.0.0.0/0 route to an Internet Gateway. Instances also need a public or Elastic IP to be reachable.
</details>

<details><summary>NAT Gateway vs Internet Gateway?</summary>
An IGW allows two-way internet access for resources with public IPs. A NAT Gateway lets private resources initiate outbound connections only; inbound connections from the internet aren't possible.
</details>

<details><summary>How does a private EC2 instance reach S3 without NAT?</summary>
Through an S3 gateway VPC endpoint added to the private route table.
</details>

<details><summary>Is VPC peering transitive?</summary>
No. If A peers with B and B with C, A can't reach C through B. Use Transit Gateway for hub-and-spoke.
</details>

<details><summary>Why put a NAT Gateway in each AZ?</summary>
For availability (an AZ failure won't cut outbound access for other AZs) and to avoid cross-AZ data charges.
</details>

## Quick revision

- **What it is:** A VPC (Virtual Private Cloud) is your own isolated network in a Region.
- Only the **load balancer** (and NAT) is public.
- App servers in private subnets: reachable only from the ALB's security group; outbound via NAT.
- Databases in private subnets with **no** internet route.
- One NAT Gateway **per AZ** to avoid cross-AZ dependency (and cross-AZ data charges).

<details><summary>Quick comparison table (extra reference)</summary>

| Component | What it does |
|---|---|
| **VPC** | Private IP range (CIDR), e.g. `10.0.0.0/16` (65,536 addresses) in one Region |
| **Subnet** | A slice of the VPC in **one AZ**, e.g. `10.0.1.0/24`. AWS reserves 5 IPs per subnet |
| **Route table** | Rules: destination CIDR → target (local, IGW, NAT, peering, endpoint). One per subnet (explicit or main) |
| **Internet Gateway (IGW)** | Lets resources with public IPs talk to the internet (both directions). One per VPC |
| **NAT Gateway** | Lets **private** subnets make **outbound** internet calls (updates, APIs) while staying unreachable from outside. Lives in a public subnet, per AZ |
| **Elastic IP** | Static public IPv4 address |
| **VPC endpoints** | Private access to AWS services: **gateway** (S3, DynamoDB, free) or **interface** (PrivateLink ENIs for SQS, Secrets Manager, ECR…) |
| **Security group / NACL** | Instance-level stateful / subnet-level stateless firewalls (see next page) |
| **VPC Flow Logs** | Record accepted/rejected traffic for troubleshooting and security |

</details>
