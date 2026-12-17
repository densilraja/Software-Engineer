# Architecture

> Kafka is a **distributed, replicated commit log**. **Producers** append records to **topics**; topics are split into **partitions** spread across **brokers**; **consumers** read at their own pace by **offset**. Records are kept for a retention period, not deleted on read.

## Pieces
| Piece | Role |
|---|---|
| **Broker** | Server storing partitions on disk and serving clients |
| **Topic** | Named stream of records (`orders`) |
| **Partition** | Ordered, append-only log; unit of parallelism and replication |
| **Leader / followers** | Each partition has one leader broker (reads & writes) and follower replicas |
| **Controller (KRaft)** | Quorum of controller nodes holding cluster metadata (replaced ZooKeeper in Kafka 4.0) |
| **Producer / Consumer** | Client libraries |
| **Consumer group** | Set of consumers sharing a topic's partitions |

## How a client connects
1. Client connects to any **bootstrap** broker.
2. Fetches **metadata**: which broker leads each partition.
3. Talks directly to partition leaders afterwards; refreshes metadata on errors (`NOT_LEADER_OR_FOLLOWER`).

## Why it's fast
- Sequential disk appends + OS page cache.
- **Zero-copy** (`sendfile`) from page cache to socket.
- Batching and compression (lz4/zstd) end-to-end.
- Partitions spread load across brokers and disks.

## Record anatomy
`key` (for partitioning/compaction), `value`, `headers`, `timestamp`, and the **offset** assigned by the broker.

## When to use Kafka
Event streaming between microservices, activity tracking, log/metrics pipelines, CDC, stream processing. Not ideal for: request/response, per-message routing complexity (RabbitMQ), or tiny workloads (operational overhead — consider managed MSK/Confluent).

## Interview questions
<details><summary>How is Kafka different from a traditional queue?</summary>Messages aren't deleted when consumed; they're retained by time/size. Many consumer groups can read the same data independently and replay by resetting offsets. Ordering is per partition.</details>
<details><summary>What replaced ZooKeeper?</summary>KRaft: a Raft quorum of controller nodes inside Kafka stores metadata; ZooKeeper support was removed in Kafka 4.0.</details>

## Quick recap
Topics → partitions → replicated across brokers. Clients bootstrap, learn leaders, and talk to them directly. Durable log, read by offset.
