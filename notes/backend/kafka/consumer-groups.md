# Consumer Groups & Rebalancing

> Consumers with the same `group.id` form a **consumer group**. Kafka assigns each partition to **exactly one** consumer in the group, so the group shares the work. Different groups each get **all** the data.

## Assignment
Topic with 6 partitions:
| Consumers in group | Partitions each |
|---|---|
| 1 | 6 |
| 3 | 2 |
| 6 | 1 |
| 8 | 6 get 1, **2 idle** |

So partitions cap the parallelism of a group.

## Rebalancing
Triggered when a consumer joins, leaves, crashes (no heartbeat within `session.timeout.ms`) or takes too long between polls (`max.poll.interval.ms`), or partitions are added.
1. The **group coordinator** (a broker) notices the change.
2. Partitions are reassigned by the **assignor**.
3. Consumers commit offsets for revoked partitions and start reading new ones from committed offsets.

Assignors: `range`, `roundrobin`, `sticky`, **`cooperative-sticky`** (incremental — only moved partitions pause instead of stop-the-world). Kafka 4.0's new consumer protocol (KIP-848) moves assignment to the broker and makes rebalances incremental by default.

**Static membership** (`group.instance.id`) avoids rebalances on quick restarts (rolling deploys).

## Spring Kafka
```java
@KafkaListener(topics = "orders", groupId = "billing", concurrency = "3")
public void onOrder(OrderCreated e) {
    billing.charge(e);
}
```
`concurrency = 3` → 3 consumer threads in group `billing`.

## Common issues
- Slow processing > `max.poll.interval.ms` → consumer kicked out → rebalance loop. Fix: smaller `max.poll.records`, faster handlers, async hand-off.
- More consumers than partitions → idle consumers.
- Lag growing → scale consumers (up to partitions) or speed up processing.

## Interview questions
<details><summary>Can two consumers in the same group read the same partition?</summary>No. Within a group each partition is owned by one consumer at a time — that's how ordering per partition is preserved.</details>
<details><summary>What causes frequent rebalances?</summary>Processing longer than max.poll.interval.ms, missed heartbeats (GC pauses, network), frequent deploys without static membership, or autoscaling churn.</details>

## Quick recap
Group shares partitions 1-to-1; groups are independent. Rebalance on membership changes; use cooperative-sticky and static membership.
