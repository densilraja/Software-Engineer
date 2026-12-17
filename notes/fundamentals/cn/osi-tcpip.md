# OSI & TCP/IP Models

> Networking is split into **layers**; each layer serves the one above and uses the one below. The **OSI** model has 7 layers (a teaching reference); the **TCP/IP** model has 4–5 and is what the internet actually runs.

## The layers
| # | OSI layer | TCP/IP | Unit | Examples | Device |
|---|---|---|---|---|---|
| 7 | Application | Application | Message | HTTP, DNS, SMTP, gRPC | — |
| 6 | Presentation | Application | | TLS, encoding, compression | — |
| 5 | Session | Application | | Sessions, RPC | — |
| 4 | **Transport** | Transport | **Segment** / datagram | TCP, UDP, QUIC | L4 load balancer |
| 3 | **Network** | Internet | **Packet** | IP, ICMP | Router |
| 2 | Data link | Link | **Frame** | Ethernet, Wi-Fi, ARP | Switch |
| 1 | Physical | Link | Bits | Cables, radio | Hub, NIC |

Mnemonic (top-down): **A**ll **P**eople **S**eem **T**o **N**eed **D**ata **P**rocessing.

## Encapsulation
```text
HTTP request  "GET /orders"                                     (L7 data)
+ TCP header  [src port 51544, dst port 443, seq, ack, flags]  → segment
+ IP header   [src 192.168.1.5, dst 13.234.1.10, TTL]          → packet
+ Ethernet    [src MAC, dst MAC (router), type] … [FCS]        → frame
→ bits on the wire
```
Each hop: switches look at L2, routers strip L2, read L3, choose next hop, add a new L2 header. Only the destination host unwraps L4 and L7.

## Addressing at each layer
| Layer | Address | Scope |
|---|---|---|
| L7 | URL / hostname | Global name |
| L4 | **Port** (0–65535) | Which process on the host |
| L3 | **IP address** | Which host, end to end |
| L2 | **MAC address** | Which NIC, one link only |

## Why layering matters for engineers
- Debugging: "Can I ping it (L3)? Is the port open (L4)? Does TLS succeed (L6)? What status code (L7)?"
- Load balancers: L4 (NLB) sees IP/port; L7 (ALB) sees HTTP paths and headers.
- Firewalls/security groups work at L3/L4; WAFs at L7.

## Interview questions
<details><summary>What happens at each layer when you send an HTTP request?</summary>The app creates the HTTP message, TCP adds ports and sequencing, IP adds source/destination addresses, Ethernet adds MACs for the next hop, and the NIC sends bits; the receiver reverses this.</details>
<details><summary>Which layer does a router work at? A switch?</summary>Router: layer 3 (IP). Switch: layer 2 (MAC), though L3 switches also route.</details>
<details><summary>Why does a MAC address change per hop but the IP doesn't?</summary>MACs only address the next device on the local link; IP addresses identify the end hosts (NAT aside).</details>

## Quick recap
- OSI 7 layers for theory, TCP/IP 4 layers in practice.
- Each layer adds a header: segment → packet → frame.
- Port → process, IP → host, MAC → next hop.
