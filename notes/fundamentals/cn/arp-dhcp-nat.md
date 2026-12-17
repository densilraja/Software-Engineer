# ARP, DHCP & NAT

> Three small protocols that make a home or office network work: **DHCP** hands out IP configuration, **ARP** maps IP addresses to MAC addresses on the LAN, and **NAT** lets many private addresses share one public IP.

## DHCP (DORA)
```text
client → broadcast  DISCOVER  "I need an address"
server → OFFER      "take 192.168.1.23, mask /24, gateway .1, DNS 1.1.1.1, lease 24h"
client → REQUEST    "I accept .23"
server → ACK        "it's yours until the lease expires"
```
Client renews at 50% of the lease. Static reservations bind a MAC to a fixed IP. In AWS the VPC's DHCP options set provides DNS servers and domain name.

## ARP
IP packets on a LAN travel inside Ethernet frames that need the **MAC** of the next hop.
```text
"Who has 192.168.1.1? Tell 192.168.1.23"   (broadcast to ff:ff:ff:ff:ff:ff)
"192.168.1.1 is at a4:2b:b0:11:22:33"      (unicast reply)
```
Results are cached in the **ARP table** (`ip neigh`). **Gratuitous ARP** announces a new mapping (used for failover of virtual IPs). **ARP spoofing** is an attack where a host lies about its MAC to intercept traffic.

## NAT
Private addresses (10/8, 172.16/12, 192.168/16) aren't routable on the internet. A NAT router rewrites them:

| Type | Mapping |
|---|---|
| Static NAT | 1 private ↔ 1 public |
| **PAT / NAPT** (most common) | Many private → 1 public, distinguished by **port** |

```text
inside: 192.168.1.23:51544 → 142.250.1.1:443
NAT table: public 49.37.10.5:62001 ↔ 192.168.1.23:51544
outside sees: 49.37.10.5:62001 → 142.250.1.1:443
reply to 49.37.10.5:62001 → translated back to 192.168.1.23:51544
```
Side effects: inbound connections need port forwarding; peer-to-peer apps need STUN/TURN; NAT gateways can run out of ports under heavy outbound load.

## Real-world view
In AWS, private subnets reach the internet through a **NAT gateway** (PAT) in a public subnet; instances in public subnets use an Internet Gateway, which does 1:1 NAT for their public IPs.

## Interview questions
<details><summary>Why does DHCP use broadcast?</summary>The client has no IP yet and doesn't know the server's address.</details>
<details><summary>What does ARP resolve?</summary>An IPv4 address on the local network to a MAC address. IPv6 uses Neighbor Discovery instead.</details>
<details><summary>How can one public IP serve many devices?</summary>PAT assigns each internal connection a unique source port on the public IP and keeps a translation table.</details>

## Quick recap
- DHCP: Discover, Offer, Request, Ack.
- ARP: IP → MAC on the local link, cached.
- NAT/PAT: private:port ↔ public:port translation.
