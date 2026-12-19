# ARP, DHCP & NAT

> **Level:** Intermediate · Three small protocols that make a home or office network work: DHCP hands out IP configuration, ARP maps IP addresses to MAC addresses on the LAN, and NAT lets many private…

## In one line

Three small protocols that make a home or office network work: DHCP hands out IP configuration, ARP maps IP addresses to MAC addresses on the LAN, and NAT lets many private…

## Real-life analogy

Think of networking like India Post: clear addresses, sealed envelopes, and checkpoints that make sure your message reaches the right house.

## Why it exists

- **Without it:** Without **ARP, DHCP & NAT**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Three small protocols that make a home or office network work: DHCP hands out IP configuration, ARP maps IP addresses to MAC addresses on the LAN, and NAT lets many private…

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**DHCP**

1. **Laptop** → **DHCP server** (`DISCOVER (broadcast)`): The laptop has no address, so it broadcasts.
2. **DHCP server** → **Laptop** (`OFFER 192.168.1.23`): Includes mask, gateway, DNS servers and lease time.
3. **Laptop** → **DHCP server** (`REQUEST .23`): The client accepts the offer.
4. **DHCP server** → **Laptop** (`ACK (lease 24 h)`): The laptop configures its interface.

**ARP**

5. **Laptop** (`send to 142.250.1.1 → via gateway`): The destination is outside the LAN, so the frame must go to the gateway's MAC.
6. **Laptop** → **Router 192.168.1.1** (`who has 192.168.1.1? (broadcast)`): The ARP cache is empty.
7. **Router 192.168.1.1** → **Laptop** (`192.168.1.1 is at a4:2b:b0:11:22:33`): Cached in the ARP table for a few minutes.

**NAT**

8. **Laptop** → **Router 192.168.1.1** (`src 192.168.1.23:51544`): Private source address.
9. **Router 192.168.1.1** → **NAT table** (`map → 49.37.10.5:62001`): PAT picks a free public port and records the mapping.
10. **NAT table** → **Web server** (`src 49.37.10.5:62001`): The server only sees the public address.
11. **Web server** → **NAT table** (`reply to :62001`): The response comes back to the public port.
12. **NAT table** → **Laptop** (`→ 192.168.1.23:51544`): The router translates back.

## Small example

```text
client → broadcast  DISCOVER  "I need an address"
server → OFFER      "take 192.168.1.23, mask /24, gateway .1, DNS 1.1.1.1, lease 24h"
client → REQUEST    "I accept .23"
server → ACK        "it's yours until the lease expires"
```

**Expected output:** Runs cleanly and confirms the expected behaviour for ARP, DHCP & NAT.

## Hands-on: more code and commands

### ARP

IP packets on a LAN travel inside Ethernet frames that need the **MAC** of the next hop.
```text
"Who has 192.168.1.1? Tell 192.168.1.23"   (broadcast to ff:ff:ff:ff:ff:ff)
"192.168.1.1 is at a4:2b:b0:11:22:33"      (unicast reply)
```
Results are cached in the **ARP table** (`ip neigh`). **Gratuitous ARP** announces a new mapping (used for failover of virtual IPs). **ARP spoofing** is an attack where a host lies about its MAC to intercept traffic.

### NAT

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

## Real project use

Every time a user taps **'Place Order' on a mobile app**, this is what carries their request safely across Wi-Fi/5G to your backend.

## Common mistakes

- Skipping the basics of **ARP, DHCP & NAT** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **ARP, DHCP & NAT** locally.
- Copying a snippet from the internet without checking how **ARP, DHCP & NAT** behaves under real production load.

## Interview corner

<details><summary>Why does DHCP use broadcast?</summary>
The client has no IP yet and doesn't know the server's address.
</details>

<details><summary>What does ARP resolve?</summary>
An IPv4 address on the local network to a MAC address. IPv6 uses Neighbor Discovery instead.
</details>

<details><summary>How can one public IP serve many devices?</summary>
PAT assigns each internal connection a unique source port on the public IP and keeps a translation table.
</details>

## Quick revision

- **What it is:** Three small protocols that make a home or office network work: DHCP hands out IP configuration, ARP maps IP addresses to MAC addresses on the LAN, and NAT lets many private…
- DHCP: Discover, Offer, Request, Ack.
- ARP: IP → MAC on the local link, cached.
- NAT/PAT: private:port ↔ public:port translation.
- **Watch out:** Skipping the basics of ARP, DHCP & NAT and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Type | Mapping |
|---|---|
| Static NAT | 1 private ↔ 1 public |
| **PAT / NAPT** (most common) | Many private → 1 public, distinguished by **port** |

</details>
