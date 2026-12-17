# Flow & Congestion Control

> **Flow control** stops a fast sender from overwhelming a slow **receiver** (receive window). **Congestion control** stops senders from overwhelming the **network** (congestion window). TCP sends at most `min(rwnd, cwnd)` unacknowledged bytes.

## Sliding window (flow control)
```text
receiver advertises rwnd = 64 KB (free buffer space)
sender may have up to 64 KB "in flight" (sent but not acked)
ACKs slide the window forward; rwnd = 0 → sender pauses (zero window probes)
```
Throughput limit: `window / RTT`. With 64 KB and 100 ms RTT → 5.2 Mbit/s, which is why **window scaling** allows windows up to 1 GB. Bandwidth-delay product: `bandwidth × RTT` = bytes needed in flight to fill the pipe.

## Congestion control (Reno-style)
| Phase | Rule |
|---|---|
| **Slow start** | Start cwnd ≈ 10 segments; **double** every RTT (exponential) until `ssthresh` |
| **Congestion avoidance** | +1 segment per RTT (linear: **additive increase**) |
| **Loss by 3 dup ACKs** | `ssthresh = cwnd/2`, cwnd = ssthresh (**multiplicative decrease**), fast recovery |
| **Loss by timeout** | ssthresh = cwnd/2, cwnd = 1 → slow start again |

```text
cwnd: 10 → 20 → 40 → 80 (ssthresh) → 81 → 82 → … loss → 41 → 42 …   (sawtooth)
```

## Modern algorithms
- **CUBIC** (Linux default): cubic growth function, better on high-bandwidth, high-latency links.
- **BBR** (Google): models bottleneck bandwidth and RTT instead of reacting to loss; high throughput with low queueing.

## Retransmission timer
RTO computed from smoothed RTT and its variance; doubles on each timeout (exponential backoff).

## Related problems
- **Bufferbloat**: oversized router buffers cause huge latency; AQM (CoDel) and BBR help.
- **Nagle's algorithm** batches small writes; disable (`TCP_NODELAY`) for latency-sensitive RPC.
- **Silly window syndrome**: tiny windows/segments; avoided by sender and receiver heuristics.

## Real-world view
Cross-region transfers tune socket buffers; CDNs and Google use BBR; new connections start slow, which is another reason to reuse connections (keep-alive, HTTP/2).

## Interview questions
<details><summary>Flow control vs congestion control?</summary>Flow control protects the receiver using its advertised window; congestion control protects the network using a sender-side congestion window inferred from loss/delay.</details>
<details><summary>What is AIMD?</summary>Additive increase, multiplicative decrease: grow cwnd slowly, halve it on loss. It converges to fair sharing between flows.</details>
<details><summary>Why is a new TCP connection slow at first?</summary>Slow start begins with a small cwnd and ramps up over several RTTs.</details>

## Quick recap
- Send ≤ min(rwnd, cwnd).
- Slow start (exponential) → congestion avoidance (linear) → halve on loss.
- CUBIC and BBR are modern variants.
