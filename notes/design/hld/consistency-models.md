# CAP & Consistency Models

> **Level:** Advanced · In distributed systems, "consistency" is a spectrum.

## In one line

In distributed systems, "consistency" is a spectrum.

## Real-life analogy

Think of HLD like planning a metro network for a growing city: start with one line, then add stations, express tracks, and extra trains as crowds grow.

## Why it exists

- **Without it:** Without **CAP & Consistency Models**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** In distributed systems, "consistency" is a spectrum.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Quorum (W + R > N)**

1. **Payment** → **Coordinator** (`balance 600 to 500`): N = 3 copies of the data.
2. **Coordinator** → **Replica 1**, **Replica 2** (`write to 2`): Replica 3 is slow right now.
3. **Coordinator** → **Payment** (`ok after 2 (W=2)`): The write counts once 2 copies have it.
4. **Ravi's app** → **Coordinator** (`read balance`): Ravi opens his wallet.
5. **Coordinator** → **Replica 2**, **Replica 3** (`ask 2 (R=2)`): Even if replica 3 still says ₹600, 2 + 2 > 3 means at least one reply has ₹500.
6. **Coordinator** → **Ravi's app** (`₹500 (newest)`): The newest version wins and replica 3 is repaired in the background.

**Eventual (R=1)**

7. **Ravi's app** → **Coordinator** (`read with R=1`): The fastest setting.
8. **Coordinator** → **Replica 3** (`ask the nearest`): It happens to be the stale one.
9. **Coordinator** → **Ravi's app** (`₹600`): Wrong for a wallet. Fine for a like counter where a slightly old number does no harm.

## Small example

```text
N = 3 replicas, write quorum W, read quorum R
W + R > N   → read set overlaps latest write   e.g. W=2, R=2
W = 1, R = 1 → fastest, eventual
```

**Expected output:** Runs cleanly and confirms the expected behaviour for CAP & Consistency Models.

## Real project use

During a **Big Billion Day or IPL flash sale**, this is how your backend stays fast instead of crashing under 10× traffic.

## Common mistakes

- Skipping the basics of **CAP & Consistency Models** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **CAP & Consistency Models** locally.
- Copying a snippet from the internet without checking how **CAP & Consistency Models** behaves under real production load.

## Interview corner

<details><summary>Give an example where eventual consistency is fine.</summary>
Like counts or follower counts: a short delay or slightly stale number doesn't harm users, and availability/latency matter more.
</details>

<details><summary>How does Raft provide strong consistency?</summary>
A single elected leader orders all writes in a log and commits an entry only after a majority has stored it; reads go through the leader (or with a lease/read index).
</details>

<details><summary>Explain CAP & Consistency Models in simple words.</summary>
In distributed systems, "consistency" is a spectrum. Think of it like this: Think of HLD like planning a metro network for a growing city: start with one line, then add stations, express tracks, and extra trains as crowds grow.
</details>

## Quick revision

- **What it is:** In distributed systems, "consistency" is a spectrum.
- Linearizable → causal → read-your-writes → eventual.
- Quorums tune the trade-off: W + R > N.
- Pick per feature; consensus for strong guarantees.
- **Watch out:** Skipping the basics of CAP & Consistency Models and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Model | Guarantee | Example |
|---|---|---|
| **Linearizable (strong)** | Every read sees the latest completed write, single global order | etcd, ZooKeeper, Spanner, single-leader DB reads from leader |
| Sequential | All see the same order, not necessarily real-time | - |
| **Causal** | Causally related ops seen in order (reply after question) | Some geo-replicated stores, COPS |
| **Read-your-writes** | You see your own updates | Session guarantees |
| Monotonic reads | You never see time go backwards | Sticky replica |
| **Eventual** | If writes stop, replicas converge | DNS, Cassandra ONE, S3 (historically), caches |

</details>
