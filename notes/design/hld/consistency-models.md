# CAP & Consistency Models

> In distributed systems, "consistency" is a spectrum. **Strong** consistency makes replicas look like one copy; **eventual** consistency lets them diverge briefly for availability and latency. Design choices depend on what users can tolerate.

## The spectrum
| Model | Guarantee | Example |
|---|---|---|
| **Linearizable (strong)** | Every read sees the latest completed write, single global order | etcd, ZooKeeper, Spanner, single-leader DB reads from leader |
| Sequential | All see the same order, not necessarily real-time | — |
| **Causal** | Causally related ops seen in order (reply after question) | Some geo-replicated stores, COPS |
| **Read-your-writes** | You see your own updates | Session guarantees |
| Monotonic reads | You never see time go backwards | Sticky replica |
| **Eventual** | If writes stop, replicas converge | DNS, Cassandra ONE, S3 (historically), caches |

## CAP refresher
During a partition choose **C** (refuse some requests) or **A** (answer, maybe stale). **PACELC**: otherwise choose **L**atency or **C**onsistency.

## Quorums
```text
N = 3 replicas, write quorum W, read quorum R
W + R > N   → read set overlaps latest write   e.g. W=2, R=2
W = 1, R = 1 → fastest, eventual
```
Plus read repair, hinted handoff, anti-entropy.

## Choosing per feature
| Feature | Needs |
|---|---|
| Bank balance, inventory decrement, unique username | Strong (or a single owner/leader) |
| Likes count, view counters, recommendations | Eventual |
| Social post then viewing own timeline | Read-your-writes |
| Chat messages in a conversation | Causal / per-conversation order |

## Consensus
Strong consistency across replicas needs consensus (**Raft**, Paxos): a leader replicates a log to a majority. Used by etcd (Kubernetes), Consul, Kafka KRaft, CockroachDB. Majority quorums tolerate ⌊(N−1)/2⌋ failures.

## Conflict resolution for eventual systems
Last-write-wins (timestamps, can lose data), vector clocks + app merge, **CRDTs** (counters, sets that merge automatically).

## Interview questions
<details><summary>Give an example where eventual consistency is fine.</summary>Like counts or follower counts: a short delay or slightly stale number doesn't harm users, and availability/latency matter more.</details>
<details><summary>How does Raft provide strong consistency?</summary>A single elected leader orders all writes in a log and commits an entry only after a majority has stored it; reads go through the leader (or with a lease/read index).</details>

## Quick recap
- Linearizable → causal → read-your-writes → eventual.
- Quorums tune the trade-off: W + R > N.
- Pick per feature; consensus for strong guarantees.
