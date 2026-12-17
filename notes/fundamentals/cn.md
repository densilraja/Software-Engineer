# Computer Networks

> **Goal:** follow a request from your browser to a server and back, layer by layer, and answer the standard TCP/UDP, HTTP, DNS and security questions.

## 1. Models
| OSI layer | Job | Examples | Unit |
|---|---|---|---|
| 7 Application | App protocols | HTTP, DNS, SMTP, gRPC | Message |
| 6 Presentation | Encoding, encryption | TLS, JSON, compression | |
| 5 Session | Session management | RPC sessions | |
| 4 Transport | Process-to-process, reliability | TCP, UDP, QUIC | Segment / datagram |
| 3 Network | Routing across networks | IP, ICMP, routers | Packet |
| 2 Data link | Node to node on a link | Ethernet, Wi-Fi, ARP, switches | Frame |
| 1 Physical | Bits on the wire | Cables, radio | Bit |

**TCP/IP model** collapses this into 4: Application (5–7), Transport, Internet, Link.

**Encapsulation:** each layer wraps the data with its own header (HTTP → TCP segment → IP packet → Ethernet frame) and the receiver unwraps in reverse.

## 2. Addressing
- **MAC address:** 48-bit hardware address, local link only. **ARP** maps IP → MAC on a LAN.
- **IPv4:** 32-bit. CIDR `10.0.0.0/16` = 65,536 addresses; `/24` = 256.
- Private ranges: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`. **NAT** maps many private addresses to one public IP.
- **IPv6:** 128-bit, no NAT needed, `::1` is loopback.
- **Ports:** 16-bit, identify the process. Well-known: 22 SSH, 53 DNS, 80 HTTP, 443 HTTPS, 3306 MySQL, 5432 Postgres, 6379 Redis, 9092 Kafka.
- **Socket** = IP + port + protocol. A TCP connection is identified by the 4-tuple (src IP, src port, dst IP, dst port).
- **DHCP** assigns IP, subnet mask, gateway and DNS to a host.

### Subnetting example
`192.168.1.0/26` → mask `255.255.255.192`, 64 addresses per subnet, 62 usable hosts, subnets at .0, .64, .128, .192.

## 3. TCP vs UDP
| TCP | UDP |
|---|---|
| Connection-oriented (handshake) | Connectionless |
| Reliable, ordered, retransmits | Best-effort, may lose or reorder |
| Flow control + congestion control | None built-in |
| 20+ byte header | 8 byte header |
| HTTP/1.1, HTTP/2, SSH, DB connections | DNS, video/voice, gaming, QUIC (HTTP/3) |

### Three-way handshake and teardown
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

## 4. HTTP
### Methods
| Method | Safe | Idempotent | Typical use |
|---|---|---|---|
| GET | ✓ | ✓ | Read |
| POST | ✗ | ✗ | Create / action |
| PUT | ✗ | ✓ | Replace |
| PATCH | ✗ | ✗ (usually) | Partial update |
| DELETE | ✗ | ✓ | Delete |

### Status codes
`2xx` success (200, 201 Created, 204 No Content) · `3xx` redirect (301 permanent, 302/307 temporary, 304 Not Modified) · `4xx` client error (400, 401 unauthenticated, 403 forbidden, 404, 409 conflict, 429 too many requests) · `5xx` server error (500, 502 bad gateway, 503 unavailable, 504 gateway timeout).

### Versions
| HTTP/1.1 | HTTP/2 | HTTP/3 |
|---|---|---|
| Text, keep-alive, one request at a time per connection | Binary frames, **multiplexing** many streams, header compression (HPACK), server push | Over **QUIC** (UDP): no TCP head-of-line blocking, 0-RTT resumption, connection migration |

### Caching and cookies
- `Cache-Control: max-age=3600, public`, `ETag` + `If-None-Match` → `304`.
- Cookies: `Set-Cookie: sid=…; HttpOnly; Secure; SameSite=Lax`.
- **CORS:** browser blocks cross-origin reads unless the server sends `Access-Control-Allow-Origin`; non-simple requests trigger an `OPTIONS` preflight.

## 5. HTTPS / TLS
1. Client Hello: TLS version, cipher suites, key share.
2. Server Hello + **certificate** (public key signed by a CA) + its key share.
3. Client verifies the certificate chain against trusted root CAs and the hostname.
4. Both derive the same **symmetric session key** with (EC)DHE, giving forward secrecy.
5. Data is encrypted with fast symmetric crypto (AES-GCM / ChaCha20).

TLS 1.3 takes **1 RTT** (0-RTT on resumption). Asymmetric crypto is only used to agree on keys; bulk data uses symmetric crypto because it's much faster.

## 6. DNS
- Hierarchy: root `.` → TLD `.com` → authoritative for `example.com`.
- **Recursive resolver** does the work for clients; authoritative servers only answer for their zones.
- Records: `A` (IPv4), `AAAA` (IPv6), `CNAME` (alias), `MX` (mail), `NS` (name servers), `TXT` (verification, SPF), `SRV`.
- Every answer has a **TTL** and is cached at many layers (browser, OS, resolver).
- Uses UDP 53 (TCP for large responses and zone transfers).
- Used for load balancing (multiple A records, GeoDNS) and failover.

## 7. What happens when you type a URL (the classic)
1. Browser parses URL, checks HSTS list (force HTTPS).
2. **DNS** resolution through caches → resolver → root → TLD → authoritative.
3. **TCP handshake** with the IP (via default gateway; ARP for its MAC; NAT on the router).
4. **TLS handshake**, certificate validation.
5. **HTTP request** sent; may hit a CDN, load balancer, reverse proxy, then app server, DB, cache.
6. **Response** with HTML; browser parses, builds DOM/CSSOM, fetches sub-resources (often over the same HTTP/2 connection), runs JS, layout, paint.

## 8. Devices and other concepts
- **Hub** (L1, broadcasts), **switch** (L2, MAC table), **router** (L3, routing table), **L4 load balancer** (TCP/UDP), **L7 load balancer / reverse proxy** (HTTP-aware routing, TLS termination).
- **Forward proxy** acts for clients; **reverse proxy** acts for servers (nginx, Envoy).
- Routing protocols: **OSPF** inside an organisation, **BGP** between ISPs/autonomous systems.
- **ICMP:** `ping`, `traceroute` (TTL expiry).
- **WebSocket:** upgrade an HTTP connection into a full-duplex channel (chat, live dashboards). **SSE** is one-way server → client. Long polling is the fallback.
- **REST vs gRPC:** JSON over HTTP vs Protobuf over HTTP/2 with streaming and generated clients.

### Common attacks
| Attack | Mitigation |
|---|---|
| MITM | TLS, HSTS, certificate pinning (mobile) |
| DDoS / SYN flood | SYN cookies, rate limiting, CDN/WAF |
| DNS spoofing | DNSSEC |
| XSS | Output encoding, CSP, HttpOnly cookies |
| CSRF | SameSite cookies, CSRF tokens |
| SQL injection | Parameterized queries |

## 9. Handy commands
```bash
dig example.com +trace         # follow DNS resolution
curl -v https://example.com    # see TLS + headers
traceroute example.com         # path through routers
ss -tanp | grep 8080           # sockets and their states (TIME_WAIT, ESTABLISHED)
tcpdump -i any port 443        # capture packets
nslookup / ping / netstat
```

## 10. Interview questions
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
<details><summary>L4 vs L7 load balancer?</summary>
L4 routes by IP/port without reading payloads (fast). L7 understands HTTP, so it can route by path, header or cookie, terminate TLS and retry.
</details>

## Resources
- *Computer Networking: A Top-Down Approach* (Kurose & Ross)
- hpbn.co (High Performance Browser Networking, free)
