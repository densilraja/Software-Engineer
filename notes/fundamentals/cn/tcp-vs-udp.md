# TCP vs UDP

> **TCP** gives a reliable, ordered, congestion-controlled byte stream over a connection. **UDP** sends independent datagrams with no connection, no retransmission and no ordering: minimal overhead and latency.

## Comparison
| | TCP | UDP |
|---|---|---|
| Connection | Handshake required | Connectionless |
| Reliability | ACKs + retransmission | None (app decides) |
| Ordering | Guaranteed | Not guaranteed |
| Boundaries | **Byte stream** (no message boundaries) | **Messages** preserved |
| Flow / congestion control | Yes | No |
| Header | 20–60 bytes | **8 bytes** |
| Head-of-line blocking | Yes: one lost segment stalls later data | No |
| Broadcast / multicast | No | Yes |
| Examples | HTTP/1.1, HTTP/2, SSH, SMTP, DB protocols, Kafka | DNS, DHCP, VoIP, video calls, games, QUIC/HTTP/3 |

## UDP header
```text
| source port (16) | destination port (16) |
| length (16)      | checksum (16)         |
```

## Choosing
- **Must arrive, in order**: payments, files, APIs → TCP.
- **Fresh beats complete**: live voice/video, game positions → UDP (a late packet is useless; just use the next one).
- **Tiny request/response**: DNS over UDP (falls back to TCP for big answers).
- **Want reliability but no HOL blocking and faster setup**: **QUIC** builds streams, reliability and TLS 1.3 on top of UDP.

## Code sketch (Java)
```java
// TCP
try (Socket s = new Socket("api.acme.com", 443)) { s.getOutputStream().write(bytes); }
// UDP
try (DatagramSocket ds = new DatagramSocket()) {
  ds.send(new DatagramPacket(bytes, bytes.length, InetAddress.getByName("10.0.0.5"), 9999));
}
```

## TCP stream gotcha
TCP doesn't preserve message boundaries: one `write` of 1 KB may arrive as two reads, two writes may arrive in one read. Protocols add **framing** (length prefix, delimiters, HTTP Content-Length).

## Interview questions
<details><summary>Why does DNS use UDP?</summary>Queries are small and a single round trip without handshake is faster; the client retries on loss. Large responses and zone transfers use TCP.</details>
<details><summary>What is head-of-line blocking in TCP?</summary>Because delivery is in order, a lost segment holds back all later received data until it is retransmitted, even if it belongs to independent streams (HTTP/2).</details>
<details><summary>Why is HTTP/3 built on UDP?</summary>To implement independent streams (no TCP HOL blocking), faster 0/1-RTT setup and connection migration in user space with QUIC.</details>

## Quick recap
- TCP: reliable ordered stream; UDP: fast datagrams.
- Use UDP when timeliness matters more than completeness.
- QUIC = reliability and security on top of UDP.
