# TCP vs UDP

> **Level:** Beginner · TCP gives a reliable, ordered, congestion-controlled byte stream over a connection.

## In one line

TCP gives a reliable, ordered, congestion-controlled byte stream over a connection.

## Real-life analogy

TCP is like Registered Post: signed, numbered, and resent if lost. UDP is like shouting across a room or streaming live cricket: if one frame drops, you don't pause the match to replay it.

## Why it exists

- **Without it:** Without **TCP vs UDP**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** TCP gives a reliable, ordered, congestion-controlled byte stream over a connection.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**TCP**

1. **Sender** → **Network** (`1 2 3 4`): Four segments are sent.
2. **Network** (`#2 lost`): A router drops segment 2.
3. **Network** → **TCP receiver** (`1, 3, 4`): Segments 3 and 4 arrive but are buffered: the app can't see them yet.
4. **TCP receiver** (`head-of-line blocked`): Delivery must be in order, so the app waits for 2.
5. **TCP receiver** → **Sender** (`dup ACK 2 ×3`): The receiver keeps requesting 2.
6. **Sender** → **TCP receiver** (`retransmit 2`): Now 1–4 are delivered in order.

**UDP**

7. **Sender** → **Network** (`frames 1 2 3 4`): Datagrams are sent with no handshake.
8. **Network** (`#2 lost`): Same drop.
9. **Network** → **UDP receiver** (`1, 3, 4`): Each datagram is delivered to the app as it arrives.
10. **UDP receiver** (`conceal glitch, play on`): Frame 2 would be late anyway.

## Small example

```java
// TCP
try (Socket s = new Socket("api.acme.com", 443)) { s.getOutputStream().write(bytes); }
// UDP
try (DatagramSocket ds = new DatagramSocket()) {
  ds.send(new DatagramPacket(bytes, bytes.length, InetAddress.getByName("10.0.0.5"), 9999));
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### UDP header

```text
| source port (16) | destination port (16) |
| length (16)      | checksum (16)         |
```

## Real project use

Every time a user taps **'Place Order' on a mobile app**, this is what carries their request safely across Wi-Fi/5G to your backend.

## Common mistakes

- Skipping the basics of **TCP vs UDP** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **TCP vs UDP** locally.
- Copying a snippet from the internet without checking how **TCP vs UDP** behaves under real production load.

## Interview corner

<details><summary>Why does DNS use UDP?</summary>
Queries are small and a single round trip without handshake is faster; the client retries on loss. Large responses and zone transfers use TCP.
</details>

<details><summary>What is head-of-line blocking in TCP?</summary>
Because delivery is in order, a lost segment holds back all later received data until it is retransmitted, even if it belongs to independent streams (HTTP/2).
</details>

<details><summary>Why is HTTP/3 built on UDP?</summary>
To implement independent streams (no TCP HOL blocking), faster 0/1-RTT setup and connection migration in user space with QUIC.
</details>

## Quick revision

- **What it is:** TCP gives a reliable, ordered, congestion-controlled byte stream over a connection.
- TCP: reliable ordered stream; UDP: fast datagrams.
- Use UDP when timeliness matters more than completeness.
- QUIC = reliability and security on top of UDP.
- **Must arrive, in order**: payments, files, APIs → TCP.

<details><summary>Quick comparison table (extra reference)</summary>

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

</details>
