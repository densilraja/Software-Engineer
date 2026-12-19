# Flow & Congestion Control

> **Level:** Advanced · Flow control stops a fast sender from overwhelming a slow receiver (receive window).

## In one line

Flow control stops a fast sender from overwhelming a slow receiver (receive window).

## Real-life analogy

Think of networking like India Post: clear addresses, sealed envelopes, and checkpoints that make sure your message reaches the right house.

## Why it exists

- **Without it:** Without **Flow & Congestion Control**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Flow control stops a fast sender from overwhelming a slow receiver (receive window).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Congestion control**

1. **Sender** → **Receiver** (`cwnd 10 segments`): Slow start begins with ~10 segments in flight.
2. **Receiver** → **Sender** (`ACKs`): Every ACK grows cwnd, so it doubles each RTT.
3. **Sender** → **cwnd** (`20 → 40 → 80`): Exponential growth until ssthresh, then +1 per RTT.
4. **Sender** → **Bottleneck router** (`cwnd 90: too fast`): The bottleneck queue overflows.
5. **Bottleneck router** (`drop`): A packet is lost.
6. **Receiver** → **Sender** (`3 dup ACKs`): Loss is detected.
7. **Sender** → **cwnd** (`cwnd 90 → 45`): Multiplicative decrease halves the window, then linear growth resumes: the sawtooth.

**Flow control**

8. **Sender** → **Receiver** (`data`): The network is fine, but the receiving app is slow.
9. **Slow app** → **Receiver** (`not reading`): The receive buffer fills.
10. **Receiver** → **Sender** (`ACK, rwnd = 0`): Zero window: the sender must stop.
11. **Sender** → **Receiver** (`window probe`): Periodic probes check whether space opened.
12. **Slow app** → **Receiver** (`reads 32 KB`): The app catches up.
13. **Receiver** → **Sender** (`rwnd = 32 KB`): Sending resumes.

## Small example

```text
receiver advertises rwnd = 64 KB (free buffer space)
sender may have up to 64 KB "in flight" (sent but not acked)
ACKs slide the window forward; rwnd = 0 → sender pauses (zero window probes)
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Flow & Congestion Control.

## Hands-on: more code and commands

### Congestion control (Reno-style)

| Phase | Rule |
|---|---|
| **Slow start** | Start cwnd ≈ 10 segments; **double** every RTT (exponential) until `ssthresh` |
| **Congestion avoidance** | +1 segment per RTT (linear: **additive increase**) |
| **Loss by 3 dup ACKs** | `ssthresh = cwnd/2`, cwnd = ssthresh (**multiplicative decrease**), fast recovery |
| **Loss by timeout** | ssthresh = cwnd/2, cwnd = 1 → slow start again |

```text
cwnd: 10 → 20 → 40 → 80 (ssthresh) → 81 → 82 → … loss → 41 → 42 …   (sawtooth)
```

## Real project use

Every time a user taps **'Place Order' on a mobile app**, this is what carries their request safely across Wi-Fi/5G to your backend.

## Common mistakes

- **BBR** (Google): models bottleneck bandwidth and RTT instead of reacting to loss; high throughput with low queueing.
- Slow start (exponential) → congestion avoidance (linear) → halve on loss.
- Skipping the basics of **Flow & Congestion Control** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>Flow control vs congestion control?</summary>
Flow control protects the receiver using its advertised window; congestion control protects the network using a sender-side congestion window inferred from loss/delay.
</details>

<details><summary>What is AIMD?</summary>
Additive increase, multiplicative decrease: grow cwnd slowly, halve it on loss. It converges to fair sharing between flows.
</details>

<details><summary>Why is a new TCP connection slow at first?</summary>
Slow start begins with a small cwnd and ramps up over several RTTs.
</details>

## Quick revision

- **What it is:** Flow control stops a fast sender from overwhelming a slow receiver (receive window).
- Send ≤ min(rwnd, cwnd).
- Slow start (exponential) → congestion avoidance (linear) → halve on loss.
- CUBIC and BBR are modern variants.
- **CUBIC** (Linux default): cubic growth function, better on high-bandwidth, high-latency links.

<details><summary>Quick comparison table (extra reference)</summary>

| Phase | Rule |
|---|---|
| **Slow start** | Start cwnd ≈ 10 segments; **double** every RTT (exponential) until `ssthresh` |
| **Congestion avoidance** | +1 segment per RTT (linear: **additive increase**) |
| **Loss by 3 dup ACKs** | `ssthresh = cwnd/2`, cwnd = ssthresh (**multiplicative decrease**), fast recovery |
| **Loss by timeout** | ssthresh = cwnd/2, cwnd = 1 → slow start again |

</details>
