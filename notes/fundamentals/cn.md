# Computer Networks

> **Level:** Beginner · follow a request from your browser to a server and back, layer by layer, and answer the standard TCP/UDP, HTTP, DNS and security questions.

## In one line

follow a request from your browser to a server and back, layer by layer, and answer the standard TCP/UDP, HTTP, DNS and security questions.

## Real-life analogy

Computer networking is like India Post. You write a pin code and address (IP), put your letter in an envelope (packet), and post offices forward it hop by hop until it reaches the door.

## Why it exists

- **Without it:** Without **Computer Networks**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** follow a request from your browser to a server and back, layer by layer, and answer the standard TCP/UDP, HTTP, DNS and security questions.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Browser** (`check caches`): Browser cache, then OS cache and /etc/hosts.
2. **Browser** → **DNS Resolver** (`A example.com?`): A recursive query over UDP port 53 to the configured resolver.
3. **DNS Resolver** → **Root server** (`example.com?`): The resolver iterates.
4. **Root server** → **DNS Resolver** (`ask .com TLD`): Referral to the .com TLD name servers.
5. **DNS Resolver** → **TLD server** (`example.com?`): Next hop of the iterative lookup.
6. **TLD server** → **DNS Resolver** (`ask ns1.example.com`): Referral to the domain's authoritative name servers (the NS records).

## Small example

```bash
dig example.com +trace         # follow DNS resolution
curl -v https://example.com    # see TLS + headers
traceroute example.com         # path through routers
ss -tanp | grep 8080           # sockets and their states (TIME_WAIT, ESTABLISHED)
tcpdump -i any port 443        # capture packets
nslookup / ping / netstat
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### 3. TCP vs UDP

| TCP | UDP |
|---|---|
| Connection-oriented (handshake) | Connectionless |
| Reliable, ordered, retransmits | Best-effort, may lose or reorder |
| Flow control + congestion control | None built-in |
| 20+ byte header | 8 byte header |
| HTTP/1.1, HTTP/2, SSH, DB connections | DNS, video/voice, gaming, QUIC (HTTP/3) |

#### Three-way handshake and teardown
```text
Client                     Server
  SYN (seq=x)        →
                     ←  SYN-ACK (seq=y, ack=x+1)
  ACK (ack=y+1)      →     connection ESTABLISHED

  FIN                →
                     ←  ACK
                     ←  FIN
  ACK                →     client waits in TIME_WAIT (2×MSL)
```
- **Flow control:** receiver advertises a window so the sender doesn't overflow it.
- **Congestion control:** slow start (exponential), congestion avoidance (linear), fast retransmit on 3 duplicate ACKs, fast recovery. Modern: CUBIC, BBR.
- **Head-of-line blocking:** one lost TCP segment stalls everything behind it, which is why HTTP/3 moved to QUIC over UDP.

## Real project use

Every time a user taps **'Place Order' on a mobile app**, this is what carries their request safely across Wi-Fi/5G to your backend.

## Common mistakes

- **Congestion control:** slow start (exponential), congestion avoidance (linear), fast retransmit on 3 duplicate ACKs, fast recovery. Modern: CUBIC, BBR.
- Skipping the basics of **Computer Networks** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Computer Networks** locally.

## Interview corner

<details><summary>Why does TCP need a 3-way and not a 2-way handshake?</summary>
Both sides must confirm the other's initial sequence number. Three messages are the minimum for both to send and acknowledge an ISN, and it protects against stale duplicate SYNs.
</details>

<details><summary>Why is there a TIME_WAIT state?</summary>
To make sure the final ACK arrives (retransmit if the FIN is resent) and to let old duplicate segments expire before the same 4-tuple is reused.
</details>

<details><summary>401 vs 403?</summary>
401: not authenticated (who are you?). 403: authenticated but not allowed.
</details>

<details><summary>PUT vs PATCH vs POST?</summary>
PUT replaces the full resource and is idempotent; PATCH partially updates; POST creates or triggers an action and is not idempotent.
</details>

<details><summary>How does HTTPS stop a man-in-the-middle?</summary>
The server proves its identity with a CA-signed certificate for that hostname, and keys are exchanged with ephemeral Diffie-Hellman, so an interceptor can neither impersonate nor decrypt.
</details>

## Quick revision

- **What it is:** follow a request from your browser to a server and back, layer by layer, and answer the standard TCP/UDP, HTTP, DNS and security questions.
- **MAC address:** 48-bit hardware address, local link only. **ARP** maps IP → MAC on a LAN.
- **IPv4:** 32-bit. CIDR `10.0.0.0/16` = 65,536 addresses; `/24` = 256.
- Private ranges: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`. **NAT** maps many private addresses to one public IP.
- **IPv6:** 128-bit, no NAT needed, `::1` is loopback.

<details><summary>Quick comparison table (extra reference)</summary>

| OSI layer | Job | Examples | Unit |
|---|---|---|---|
| 7 Application | App protocols | HTTP, DNS, SMTP, gRPC | Message |
| 6 Presentation | Encoding, encryption | TLS, JSON, compression | |
| 5 Session | Session management | RPC sessions | |
| 4 Transport | Process-to-process, reliability | TCP, UDP, QUIC | Segment / datagram |
| 3 Network | Routing across networks | IP, ICMP, routers | Packet |
| 2 Data link | Node to node on a link | Ethernet, Wi-Fi, ARP, switches | Frame |
| 1 Physical | Bits on the wire | Cables, radio | Bit |

</details>
