# IP Addressing & Subnetting

> An **IPv4 address** is 32 bits written as four octets (`192.168.10.37`). A **subnet mask / CIDR prefix** (`/24`) says how many leading bits identify the **network**; the rest identify the **host**.

## CIDR basics
```text
192.168.10.37/24
network bits: 24  → mask 255.255.255.0
network:   192.168.10.0
broadcast: 192.168.10.255
usable hosts: 2^(32-24) - 2 = 254   (192.168.10.1 – .254)
```

| Prefix | Mask | Addresses | Usable (classic) |
|---|---|---|---|
| /32 | 255.255.255.255 | 1 | single host |
| /30 | 255.255.255.252 | 4 | 2 (point-to-point) |
| /28 | 255.255.255.240 | 16 | 14 |
| /24 | 255.255.255.0 | 256 | 254 |
| /20 | 255.255.240.0 | 4,096 | 4,094 |
| /16 | 255.255.0.0 | 65,536 | 65,534 |

(AWS reserves 5 addresses per subnet, so a /24 there gives 251.)

## Splitting a network
Split `10.0.0.0/16` into four equal subnets: borrow 2 bits → `/18`
```text
10.0.0.0/18    10.0.0.0   – 10.0.63.255
10.0.64.0/18   10.0.64.0  – 10.0.127.255
10.0.128.0/18  10.0.128.0 – 10.0.191.255
10.0.192.0/18  10.0.192.0 – 10.0.255.255
```

## Same subnet or not?
Host A `10.0.1.20/24`, host B `10.0.2.30/24` → networks `10.0.1.0` vs `10.0.2.0` → different → traffic goes via the **default gateway** (router). Same network → delivered directly on the LAN (ARP for the MAC).

## Special ranges
| Range | Use |
|---|---|
| `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16` | **Private** (RFC 1918), need NAT to reach internet |
| `127.0.0.0/8` | Loopback |
| `169.254.0.0/16` | Link-local (also AWS metadata 169.254.169.254) |
| `100.64.0.0/10` | Carrier-grade NAT |
| `0.0.0.0/0` | "Everything" in routes/rules |

## IPv6
128-bit addresses (`2001:db8:85a3::8a2e:370:7334`), `::` compresses zeros, typical subnet `/64`, no broadcast (multicast instead), SLAAC autoconfiguration, no NAT needed thanks to the huge space.

## Real-world view
VPC design: `10.0.0.0/16` per environment, `/20` or `/24` subnets per AZ and tier, non-overlapping ranges so VPCs and on-prem networks can be peered. Kubernetes pod CIDRs must not overlap with VPC or office ranges.

## Interview questions
<details><summary>How many usable hosts in a /27?</summary>2^5 = 32 addresses, minus network and broadcast = 30.</details>
<details><summary>Why can't two peered VPCs both use 10.0.0.0/16?</summary>Routing would be ambiguous: the same destination address would exist in both networks.</details>
<details><summary>What is the default gateway?</summary>The router a host sends packets to when the destination is outside its own subnet.</details>

## Quick recap
- Prefix length = network bits; hosts = 2^(32−prefix) − 2.
- Same network → direct; else → default gateway.
- Plan non-overlapping private ranges; IPv6 removes scarcity.
