# IP Addressing & Subnetting

> **Level:** Beginner · An IPv4 address is 32 bits written as four octets (192.168.10.37).

## In one line

An IPv4 address is 32 bits written as four octets (192.168.10.37).

## Real-life analogy

Think of it like a gated apartment colony with a public lobby (public subnet) for visitors, private flats behind a second gate, and a security guard checking every entry.

## Why it exists

- **Without it:** Without **IP Addressing & Subnetting**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** An IPv4 address is 32 bits written as four octets (192.168.10.37).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Same subnet**

1. **Host A** (`10.0.1.45 AND 255.255.255.0 = 10.0.1.0`): A masks the destination with its own mask.
2. **Host A** (`= my network → direct`): Both are in 10.0.1.0/24.
3. **Host A** → **Switch** (`frame to B's MAC`): A finds B's MAC with ARP and sends on the LAN.
4. **Switch** → **Host B** (`delivered`): No router involved.

**Different subnet**

5. **Host A** (`10.0.2.30 → network 10.0.2.0 ≠ 10.0.1.0`): The destination is outside A's subnet.
6. **Host A** → **Switch** (`frame to gateway MAC`): A sends the packet to its default gateway 10.0.1.1 (dst IP is still C).
7. **Switch** → **Router / gateway** (`IP packet dst 10.0.2.30`): The router checks its routing table: 10.0.2.0/24 is directly connected on its other interface.
8. **Router / gateway** → **Switch** (`new frame to C's MAC`): The router rewrites the L2 header.
9. **Switch** → **Host C** (`delivered`): Subnetting decides whether a router is needed.

## Small example

```text
192.168.10.37/24
network bits: 24  → mask 255.255.255.0
network:   192.168.10.0
broadcast: 192.168.10.255
usable hosts: 2^(32-24) - 2 = 254   (192.168.10.1 – .254)
```

**Expected output:** Runs cleanly and confirms the expected behaviour for IP Addressing & Subnetting.

## Hands-on: more code and commands

### Splitting a network

Split `10.0.0.0/16` into four equal subnets: borrow 2 bits → `/18`
```text
10.0.0.0/18    10.0.0.0   – 10.0.63.255
10.0.64.0/18   10.0.64.0  – 10.0.127.255
10.0.128.0/18  10.0.128.0 – 10.0.191.255
10.0.192.0/18  10.0.192.0 – 10.0.255.255
```

## Real project use

Every time a user taps **'Place Order' on a mobile app**, this is what carries their request safely across Wi-Fi/5G to your backend.

## Common mistakes

- Skipping the basics of **IP Addressing & Subnetting** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **IP Addressing & Subnetting** locally.
- Copying a snippet from the internet without checking how **IP Addressing & Subnetting** behaves under real production load.

## Interview corner

<details><summary>How many usable hosts in a /27?</summary>
2^5 = 32 addresses, minus network and broadcast = 30.
</details>

<details><summary>Why can't two peered VPCs both use 10.0.0.0/16?</summary>
Routing would be ambiguous: the same destination address would exist in both networks.
</details>

<details><summary>What is the default gateway?</summary>
The router a host sends packets to when the destination is outside its own subnet.
</details>

## Quick revision

- **What it is:** An IPv4 address is 32 bits written as four octets (192.168.10.37).
- Prefix length = network bits; hosts = 2^(32−prefix) − 2.
- Same network → direct; else → default gateway.
- Plan non-overlapping private ranges; IPv6 removes scarcity.
- **Watch out:** Skipping the basics of IP Addressing & Subnetting and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Prefix | Mask | Addresses | Usable (classic) |
|---|---|---|---|
| /32 | 255.255.255.255 | 1 | single host |
| /30 | 255.255.255.252 | 4 | 2 (point-to-point) |
| /28 | 255.255.255.240 | 16 | 14 |
| /24 | 255.255.255.0 | 256 | 254 |
| /20 | 255.255.240.0 | 4,096 | 4,094 |
| /16 | 255.255.0.0 | 65,536 | 65,534 |

</details>
