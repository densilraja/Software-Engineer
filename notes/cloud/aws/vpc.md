# VPC, Subnets, Internet Gateway & NAT

> A **VPC (Virtual Private Cloud)** is your own isolated network in a Region. You split it into **subnets** (each in one AZ) and control traffic with **route tables**, **gateways**, security groups and NACLs.

## Building blocks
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

## Public vs private subnet
It's all about the route table:
```text
Public subnet route table             Private subnet route table
10.0.0.0/16  → local                  10.0.0.0/16  → local
0.0.0.0/0    → igw-123                0.0.0.0/0    → nat-abc   (or no internet route at all)
```
Resources in a public subnet still need a **public IP** to be reachable.

## Standard 3-tier layout (2 AZs)
```text
VPC 10.0.0.0/16
├── AZ-a: public 10.0.0.0/24 (ALB, NAT-a) · private-app 10.0.10.0/24 (EC2/ECS) · private-db 10.0.20.0/24 (RDS)
└── AZ-b: public 10.0.1.0/24 (ALB, NAT-b) · private-app 10.0.11.0/24           · private-db 10.0.21.0/24
```
- Only the **load balancer** (and NAT) is public.
- App servers in private subnets: reachable only from the ALB's security group; outbound via NAT.
- Databases in private subnets with **no** internet route.
- One NAT Gateway **per AZ** to avoid cross-AZ dependency (and cross-AZ data charges).

## CIDR planning
- Use RFC 1918 ranges; make the VPC big enough (`/16`) and **don't overlap** with on-prem or other VPCs you'll connect.
- `/24` subnet = 256 addresses − 5 reserved = 251 usable.
- EKS pods consume VPC IPs (AWS VPC CNI): plan larger subnets.

## Connecting networks
| Need | Use |
|---|---|
| VPC ↔ VPC (few) | **VPC peering** (non-transitive) |
| Many VPCs + on-prem hub | **Transit Gateway** |
| Expose one service privately to other VPCs/accounts | **PrivateLink** (interface endpoint service) |
| Office/data center ↔ AWS | **Site-to-Site VPN** (quick) or **Direct Connect** (dedicated line) |
| Laptops ↔ VPC | Client VPN, or avoid with SSM Session Manager |

## Cost notes
NAT Gateway charges per hour **and** per GB processed; S3/DynamoDB traffic through NAT is a common surprise → use gateway endpoints. Cross-AZ traffic is billed per GB.

## Hands-on: create a VPC with public and private subnets
**Console steps (fastest way)**
1. VPC console → **Create VPC** → choose **VPC and more**.
2. Name `shop`, IPv4 CIDR `10.0.0.0/16`.
3. Number of AZs: **2**, public subnets: **2**, private subnets: **2**.
4. NAT gateways: **1 per AZ** (production) or **In 1 AZ** (cheaper lab). VPC endpoints: **S3 Gateway**.
5. Create → the wizard builds subnets, Internet Gateway, NAT, route tables and associations. Check the preview diagram.

**AWS CLI (manual, to understand each piece)**
```bash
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

EIP=$(aws ec2 allocate-address --domain vpc --query AllocationId --output text)
NAT=$(aws ec2 create-nat-gateway --subnet-id $PUB --allocation-id $EIP --query NatGateway.NatGatewayId --output text)
aws ec2 wait nat-gateway-available --nat-gateway-ids $NAT
RT_PRIV=$(aws ec2 create-route-table --vpc-id $VPC --query RouteTable.RouteTableId --output text)
aws ec2 create-route --route-table-id $RT_PRIV --destination-cidr-block 0.0.0.0/0 --nat-gateway-id $NAT
aws ec2 associate-route-table --route-table-id $RT_PRIV --subnet-id $PRIV
```
A NAT gateway costs money per hour. Delete it after a lab.

## Interview questions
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

## Quick recap
VPC = your network (CIDR) · subnet = one AZ · route table decides public vs private · IGW for public, NAT for private outbound · endpoints for private AWS access · ALB public, apps and DBs private · plan CIDRs that never overlap.
