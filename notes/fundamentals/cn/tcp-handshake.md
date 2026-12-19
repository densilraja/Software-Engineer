# TCP Handshake & Teardown

> **Level:** Intermediate · TCP sets up a connection with a 3-way handshake so both sides agree on initial sequence numbers and options, transfers data reliably with sequence and acknowledgement…

## In one line

TCP sets up a connection with a 3-way handshake so both sides agree on initial sequence numbers and options, transfers data reliably with sequence and acknowledgement…

## Real-life analogy

TCP's 3-way handshake is starting a phone call: 'Hello, can you hear me?' (SYN) → 'Yes, I can! Can you hear me?' (SYN-ACK) → 'Yes, let's talk!' (ACK).

## Why it exists

- **Without it:** Without **TCP Handshake & Teardown**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** TCP sets up a connection with a 3-way handshake so both sides agree on initial sequence numbers and options, transfers data reliably with sequence and acknowledgement…

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**3-way handshake**

1. **Client** → **Server** (`SYN seq=1000`): The client picks a random initial sequence number and advertises MSS/window scaling.
2. **Server** → **Client** (`SYN-ACK seq=5000 ack=1001`): The server acknowledges and sends its own ISN.
3. **Client** → **Server** (`ACK ack=5001`): Both sides are ESTABLISHED after one round trip.
4. **Client** → **Server** (`data seq=1001 (500 B)`): Application data can now flow (TLS handshake would start here).
5. **Server** → **Client** (`ACK 1501`): Cumulative ACK: all bytes up to 1500 received.

**Loss & retransmit**

6. **Client** → **Network** (`seq=1501 (500 B)`): This segment is dropped by a congested router.
7. **Network** (`dropped`): The server never sees bytes 1501–2000.
8. **Client** → **Server** (`seq=2001 (500 B)`): The next segment arrives out of order.
9. **Server** → **Client** (`dup ACK 1501 ×3`): The server keeps asking for 1501.
10. **Client** → **Server** (`fast retransmit seq=1501`): Three duplicate ACKs trigger retransmission before the timer expires.
11. **Server** → **Client** (`ACK 2501`): The gap is filled; the stream is delivered in order to the app.

**Teardown**

12. **Client** → **Server** (`FIN`): The client is done sending (active close).
13. **Server** → **Client** (`ACK`): The server enters CLOSE_WAIT until its app calls close().
14. **Server** → **Client** (`FIN`): The server app closes its side.
15. **Client** → **Server** (`ACK`): The server is CLOSED.
16. **Client state** (`TIME_WAIT 60 s`): The active closer waits 2×MSL before reusing the port pair.

## Small example

```bash
# Minimal example: TCP Handshake & Teardown
ss -tan state time-wait | wc -l
ss -tanp | grep CLOSE-WAIT
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### 3-way handshake

```text
client                              server (LISTEN)
SYN  seq=x                    →
                              ←     SYN-ACK  seq=y, ack=x+1
ACK  ack=y+1                  →
ESTABLISHED                         ESTABLISHED
```
- Random initial sequence numbers prevent confusion with old packets and spoofing.
- Options negotiated: MSS, window scaling, SACK, timestamps.
- Costs **one round trip** before data (TLS adds more; TCP Fast Open / QUIC reduce it).

### Data transfer

```text
client: seq=1001, 500 bytes →
server: ack=1501            ←   "I have everything up to byte 1500"
```
Lost segment → no ACK (or duplicate ACKs) → **retransmission**. Receiver reorders out-of-order segments.

### 4-way teardown

```text
active closer                      passive closer
FIN               →
                  ←  ACK            (CLOSE_WAIT: app still may send)
                  ←  FIN            (app called close)
ACK               →
TIME_WAIT (2×MSL, e.g. 60 s)        CLOSED
```
**TIME_WAIT** ensures the final ACK can be resent and that delayed packets from this connection die before the same 4-tuple is reused.

## Real project use

Every time a user taps **'Place Order' on a mobile app**, this is what carries their request safely across Wi-Fi/5G to your backend.

## Common mistakes

- FIN/ACK each direction; TIME_WAIT on the closer; CLOSE_WAIT = app bug.
- Skipping the basics of **TCP Handshake & Teardown** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **TCP Handshake & Teardown** locally.

## Interview corner

<details><summary>Why three messages and not two?</summary>
Both sides must announce and acknowledge their own initial sequence number; the third message confirms the server's ISN was received.
</details>

<details><summary>Why does TIME_WAIT exist?</summary>
To retransmit the last ACK if it was lost and to let old duplicate segments expire before the same port pair is reused.
</details>

<details><summary>Many CLOSE_WAIT sockets mean what?</summary>
The remote side closed but your application never called close() on the socket: usually a resource leak.
</details>

## Quick revision

- **What it is:** TCP sets up a connection with a 3-way handshake so both sides agree on initial sequence numbers and options, transfers data reliably with sequence and acknowledgement…
- SYN, SYN-ACK, ACK: one RTT before data.
- Sequence + ACK numbers give reliability and ordering.
- FIN/ACK each direction; TIME_WAIT on the closer; CLOSE_WAIT = app bug.
- Random initial sequence numbers prevent confusion with old packets and spoofing.

<details><summary>Quick comparison table (extra reference)</summary>

| State | Meaning | Problem if many |
|---|---|---|
| `SYN_RECV` | Half-open | **SYN flood** attack → SYN cookies |
| `ESTABLISHED` | Active | Connection limits |
| `CLOSE_WAIT` | Peer closed, **our app didn't close** | Socket leak in your code |
| `TIME_WAIT` | We closed first | Ephemeral port exhaustion on busy clients |

</details>
