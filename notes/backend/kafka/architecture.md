# Architecture

> **Level:** Beginner · Kafka is a distributed, replicated commit log.

## In one line

Kafka is a distributed, replicated commit log.

## Real-life analogy

Think of Kafka like a high-speed airport luggage belt with multiple lanes: bags drop on fast and every flight crew picks up its own at its own pace.

## Why it exists

- **Without it:** Without **Architecture**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Kafka is a distributed, replicated commit log.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **KRaft controllers** → **Broker 1** (`partition leadership`): Controllers keep metadata: which broker leads which partition.
2. **Producer** → **Broker 1** (`bootstrap: metadata?`): The client connects to any bootstrap broker.
3. **Broker 1** → **Producer** (`orders-0 → B1, orders-1 → B2`): Metadata response lists partition leaders.
4. **Producer** → **Broker 2** (`produce to orders-1`): The producer sends batches straight to the leader.
5. **Broker 2** → **Broker 3** (`followers replicate`): Followers fetch from the leader.
6. **Consumer group** → **Broker 2** (`fetch orders-1 from offset 812`): Consumers pull at their own pace; records remain on disk after reading.

## Small example

```bash
# Quick check command for Architecture
echo "Testing Architecture" # runs cleanly in your shell
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

When a user places an order on **Swiggy**, the Order service drops an event into Kafka so Billing, Kitchen, and Notification services each react independently.

## Common mistakes

- Skipping the basics of **Architecture** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Architecture** locally.
- Copying a snippet from the internet without checking how **Architecture** behaves under real production load.

## Interview corner

<details><summary>How is Kafka different from a traditional queue?</summary>
Messages aren't deleted when consumed; they're retained by time/size. Many consumer groups can read the same data independently and replay by resetting offsets. Ordering is per partition.
</details>

<details><summary>What replaced ZooKeeper?</summary>
KRaft: a Raft quorum of controller nodes inside Kafka stores metadata; ZooKeeper support was removed in Kafka 4.0.
</details>

<details><summary>Explain Architecture in simple words.</summary>
Kafka is a distributed, replicated commit log. Think of it like this: Think of Kafka like a high-speed airport luggage belt with multiple lanes: bags drop on fast and every flight crew picks up its own at its own pace.
</details>

## Quick revision

- **What it is:** Kafka is a distributed, replicated commit log.
- Sequential disk appends + OS page cache.
- **Zero-copy** (`sendfile`) from page cache to socket.
- Batching and compression (lz4/zstd) end-to-end.
- Partitions spread load across brokers and disks.

<details><summary>Quick comparison table (extra reference)</summary>

| Piece | Role |
|---|---|
| **Broker** | Server storing partitions on disk and serving clients |
| **Topic** | Named stream of records (`orders`) |
| **Partition** | Ordered, append-only log; unit of parallelism and replication |
| **Leader / followers** | Each partition has one leader broker (reads & writes) and follower replicas |
| **Controller (KRaft)** | Quorum of controller nodes holding cluster metadata (replaced ZooKeeper in Kafka 4.0) |
| **Producer / Consumer** | Client libraries |
| **Consumer group** | Set of consumers sharing a topic's partitions |

</details>
