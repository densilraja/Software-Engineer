# VNets, Subnets and NSGs

> **Level:** Intermediate · Azure's VPC and security groups.

## In one line

A Virtual Network (VNet) is your private IP space split into subnets; Network Security Groups (NSGs) are allow and deny rules on subnets or NICs.

## Real-life analogy

The VNet is a gated campus, subnets are buildings, and NSGs are the guards at each building door checking a list.

## Why it exists

Keep databases private, expose only the web tier, and connect to on premise networks.

## How it works

- VNet address space like 10.10.0.0/16, subnets like 10.10.1.0/24 (Azure reserves 5 IPs per subnet).
- NSG rules have priority (100 to 4096, lower wins), direction, source, destination, port and allow or deny. Default rules allow VNet to VNet and deny other inbound.
- NSGs are stateful: return traffic is allowed automatically.
- **Peering** joins VNets; **VPN Gateway** or **ExpressRoute** joins on premise.
- **Azure Bastion** gives browser SSH without public IPs.
- Load balancers: Azure Load Balancer (layer 4), Application Gateway (layer 7, WAF), Front Door (global).

## Small example

```bash
az network vnet create -g rg-demo -n vnet-shop --address-prefix 10.10.0.0/16 --subnet-name web --subnet-prefix 10.10.1.0/24
az network vnet subnet create -g rg-demo --vnet-name vnet-shop -n db --address-prefix 10.10.2.0/24
az network nsg create -g rg-demo -n nsg-web
az network nsg rule create -g rg-demo --nsg-name nsg-web -n allow-http --priority 100 --destination-port-ranges 80 443 --access Allow --protocol Tcp
az network vnet subnet update -g rg-demo --vnet-name vnet-shop -n web --network-security-group nsg-web
```

## Hands-on: more code and commands

```bash
az network nsg rule list -g rg-demo --nsg-name nsg-web -o table
az network watcher test-ip-flow -g rg-demo --vm web1 --direction Inbound --protocol TCP --local 10.10.1.4:22 --remote 1.2.3.4:5000
```

## Real project use

web subnet with an NSG allowing 80/443, db subnet allowing 3306 only from the web subnet, Bastion for admin access.

## Common mistakes

- Overlapping address spaces that later block peering.
- A deny rule with a lower number than your allow rule.

## Interview corner

<details><summary>NSG vs AWS security group?</summary>

Both are stateful. NSGs have numbered priorities and explicit deny rules and can attach to a subnet or a NIC. AWS security groups only allow, attach to ENIs, and AWS NACLs do the subnet level stateless rules.
</details>

## Quick revision

- VNet = VPC, NSG = security group with priorities and deny.
- Peering, VPN Gateway, ExpressRoute, Bastion.
- LB layer 4, App Gateway layer 7.
