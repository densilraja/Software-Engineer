# OSI & TCP/IP Models

> **Level:** Beginner · Networking is split into layers; each layer serves the one above and uses the one below.

## In one line

Networking is split into layers; each layer serves the one above and uses the one below.

## Real-life analogy

Think of networking like India Post: clear addresses, sealed envelopes, and checkpoints that make sure your message reaches the right house.

## Why it exists

- **Without it:** Without **OSI & TCP/IP Models**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Networking is split into layers; each layer serves the one above and uses the one below.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **L7 Application** → **L4 Transport** (`HTTP message`): The browser builds the HTTP request (TLS would encrypt it here).
2. **L4 Transport** → **L3 Network** (`segment`): TCP adds source/destination ports, sequence numbers and flags.
3. **L3 Network** → **L2 Link** (`packet`): IP adds the source and destination IP addresses and TTL.
4. **L2 Link** → **Router** (`frame → router MAC`): Ethernet addresses the default gateway's MAC (found with ARP).
5. **Router** (`strip L2, read dst IP, TTL−1`): The router looks up its routing table and builds a new frame for the next hop.
6. **Router** → **L2 Link** (`frame (new MACs)`): After several hops the frame reaches the server's network.
7. **L2 Link** → **L3 Network** (`packet`): Layers are unwrapped in reverse.
8. **L3 Network** → **L4 Transport** (`segment`): TCP reassembles and acknowledges.
9. **L4 Transport** → **L7 Application** (`byte stream → HTTP`): The port number selects the process (nginx on 443).

## Small example

```text
HTTP request  "GET /orders"                                     (L7 data)
+ TCP header  [src port 51544, dst port 443, seq, ack, flags]  → segment
+ IP header   [src 192.168.1.5, dst 13.234.1.10, TTL]          → packet
+ Ethernet    [src MAC, dst MAC (router), type] … [FCS]        → frame
→ bits on the wire
```

**Expected output:** Runs cleanly and confirms the expected behaviour for OSI & TCP/IP Models.

## Real project use

Every time a user taps **'Place Order' on a mobile app**, this is what carries their request safely across Wi-Fi/5G to your backend.

## Common mistakes

- Skipping the basics of **OSI & TCP/IP Models** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **OSI & TCP/IP Models** locally.
- Copying a snippet from the internet without checking how **OSI & TCP/IP Models** behaves under real production load.

## Interview corner

<details><summary>What happens at each layer when you send an HTTP request?</summary>
The app creates the HTTP message, TCP adds ports and sequencing, IP adds source/destination addresses, Ethernet adds MACs for the next hop, and the NIC sends bits; the receiver reverses this.
</details>

<details><summary>Which layer does a router work at? A switch?</summary>
Router: layer 3 (IP). Switch: layer 2 (MAC), though L3 switches also route.
</details>

<details><summary>Why does a MAC address change per hop but the IP doesn't?</summary>
MACs only address the next device on the local link; IP addresses identify the end hosts (NAT aside).
</details>

## Quick revision

- **What it is:** Networking is split into layers; each layer serves the one above and uses the one below.
- OSI 7 layers for theory, TCP/IP 4 layers in practice.
- Each layer adds a header: segment → packet → frame.
- Port → process, IP → host, MAC → next hop.
- Debugging: "Can I ping it (L3)? Is the port open (L4)? Does TLS succeed (L6)? What status code (L7)?"

<details><summary>Quick comparison table (extra reference)</summary>

| # | OSI layer | TCP/IP | Unit | Examples | Device |
|---|---|---|---|---|---|
| 7 | Application | Application | Message | HTTP, DNS, SMTP, gRPC | - |
| 6 | Presentation | Application | | TLS, encoding, compression | - |
| 5 | Session | Application | | Sessions, RPC | - |
| 4 | **Transport** | Transport | **Segment** / datagram | TCP, UDP, QUIC | L4 load balancer |
| 3 | **Network** | Internet | **Packet** | IP, ICMP | Router |
| 2 | Data link | Link | **Frame** | Ethernet, Wi-Fi, ARP | Switch |
| 1 | Physical | Link | Bits | Cables, radio | Hub, NIC |

</details>
