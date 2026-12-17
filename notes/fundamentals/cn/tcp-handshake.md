# TCP Handshake & Teardown

> TCP sets up a connection with a **3-way handshake** so both sides agree on initial sequence numbers and options, transfers data reliably with **sequence and acknowledgement numbers**, and closes with a **4-way teardown**.

## 3-way handshake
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

## Data transfer
```text
client: seq=1001, 500 bytes →
server: ack=1501            ←   "I have everything up to byte 1500"
```
Lost segment → no ACK (or duplicate ACKs) → **retransmission**. Receiver reorders out-of-order segments.

## 4-way teardown
```text
active closer                      passive closer
FIN               →
                  ←  ACK            (CLOSE_WAIT: app still may send)
                  ←  FIN            (app called close)
ACK               →
TIME_WAIT (2×MSL, e.g. 60 s)        CLOSED
```
**TIME_WAIT** ensures the final ACK can be resent and that delayed packets from this connection die before the same 4-tuple is reused.

## Connection states to know
| State | Meaning | Problem if many |
|---|---|---|
| `SYN_RECV` | Half-open | **SYN flood** attack → SYN cookies |
| `ESTABLISHED` | Active | Connection limits |
| `CLOSE_WAIT` | Peer closed, **our app didn't close** | Socket leak in your code |
| `TIME_WAIT` | We closed first | Ephemeral port exhaustion on busy clients |

```bash
ss -tan state time-wait | wc -l
ss -tanp | grep CLOSE-WAIT
```

## RST
A reset aborts immediately: connecting to a closed port, an app crash, a firewall/LB killing idle connections.

## Real-world view
Connection pooling (HTTP keep-alive, JDBC pools) avoids paying the handshake on every request. Load balancers' idle timeouts must be longer than clients' keep-alive to avoid surprise resets.

## Interview questions
<details><summary>Why three messages and not two?</summary>Both sides must announce and acknowledge their own initial sequence number; the third message confirms the server's ISN was received.</details>
<details><summary>Why does TIME_WAIT exist?</summary>To retransmit the last ACK if it was lost and to let old duplicate segments expire before the same port pair is reused.</details>
<details><summary>Many CLOSE_WAIT sockets mean what?</summary>The remote side closed but your application never called close() on the socket: usually a resource leak.</details>

## Quick recap
- SYN, SYN-ACK, ACK: one RTT before data.
- Sequence + ACK numbers give reliability and ordering.
- FIN/ACK each direction; TIME_WAIT on the closer; CLOSE_WAIT = app bug.
