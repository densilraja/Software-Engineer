# VPC Peering, Transit Gateway & PrivateLink

> **Level:** Advanced · Connect multiple VPCs privately: use VPC Peering for 2–3 VPCs, Transit Gateway as a central hub for 10+ VPCs, and PrivateLink to expose one specific service securely.

## In one line

Connect multiple VPCs privately: use VPC Peering for 2–3 VPCs, Transit Gateway as a central hub for 10+ VPCs, and PrivateLink to expose one specific service securely.

## Real-life analogy

**VPC Peering** is a private bridge between 2 houses. **Transit Gateway** is a central roundabout connecting 20 streets. **PrivateLink** is a locked service window handing out coffee without letting anyone enter your kitchen.

## Why it exists

- **Without it:** Microservices in different AWS accounts call each other over the public internet or create an unmanageable spiderweb of 45 VPC peering links.
- **With it:** Traffic stays 100% on the private AWS network with clean routing and zero overlapping-CIDR nightmares (with PrivateLink).

## How it works

Each numbered step below matches one move in the animation above.

1. **Orders VPC** → **Transit Gateway** (`private IP`): Orders VPC sends traffic to Transit Gateway hub.
2. **Transit Gateway** → **Shared VPC** (`route to Shared`): Transit Gateway routes across 15 VPCs cleanly.
3. **Orders VPC** → **PrivateLink** (`PrivateLink call`): Calls partner payments NLB privately even if CIDRs overlap.

## Small example

```text
Pattern            | Best for                          | Transitive? | Overlapping CIDRs?
-------------------|-----------------------------------|-------------|-------------------
VPC Peering        | 2-3 VPCs (lowest cost/latency)    | No          | Not allowed
Transit Gateway    | Hub-and-spoke (10+ VPCs + VPN)    | Yes         | Not allowed
AWS PrivateLink    | Expose 1 service to other VPCs    | N/A (1-way) | Allowed!
```

**Expected output:** Picks the right multi-VPC AWS networking primitive in seconds.

## Real project use

Our payments team exposes only its internal NLB via **AWS PrivateLink** so the orders VPC can call `/v1/charge` privately without peering entire networks or worrying about CIDR clashes.

## Common mistakes

- Assuming VPC Peering is transitive (if A peers with B and B peers with C, A CANNOT talk to C — use Transit Gateway!).
- Assigning the exact same `10.0.0.0/16` CIDR block to dev, staging, and prod VPCs and discovering later you cannot peer them.
- Using NAT Gateways for internal AWS APIs (Secrets Manager, ECR, SQS) instead of Interface VPC Endpoints (PrivateLink).

## Interview corner

<details><summary>Why isn't VPC Peering enough when a company has 15 AWS VPCs?</summary>
VPC Peering is non-transitive, so a full mesh needs `N*(N-1)/2` = 105 peering links! A **Transit Gateway** acts as a central hub needing only 15 attachments.
</details>

<details><summary>When is AWS PrivateLink better than VPC Peering?</summary>
When you want to expose only ONE specific service (behind an NLB) one-way to another VPC or SaaS customer — even if both VPCs have overlapping CIDR ranges.
</details>

<details><summary>What is the difference between Gateway Endpoints and Interface Endpoints?</summary>
Gateway Endpoints are **free** route-table entries (only for S3 and DynamoDB). Interface Endpoints (PrivateLink) place a private ENI IP inside your subnet for most other AWS services (SQS, ECR, Secrets Manager).
</details>

## Quick revision

- **VPC Peering:** 1-to-1 private link; cheap and fast, but non-transitive and no overlapping CIDRs.
- **Transit Gateway:** Central hub-and-spoke router for many VPCs plus on-prem VPN/Direct Connect.
- **PrivateLink:** Exposes one specific service privately across VPCs/accounts even with overlapping CIDRs.
- **Plan CIDRs early:** Give every VPC a unique non-overlapping CIDR (e.g. `10.1.0.0/16`, `10.2.0.0/16`).
- **Gateway vs Interface:** S3/DynamoDB use free Gateway Endpoints; ECR/SQS/Secrets use Interface Endpoints.
