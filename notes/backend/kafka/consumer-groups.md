# Consumer Groups & Rebalancing

> **Level:** Intermediate · Consumers with the same group.id form a consumer group.

## In one line

Consumers with the same group.id form a consumer group.

## Real-life analogy

Think of it like a newspaper subscription. The publisher prints edition #42 once; every reader keeps their own bookmark (offset) of which page they read last.

## Why it exists

- **Without it:** Without **Consumer Groups & Rebalancing**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Consumers with the same group.id form a consumer group.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **billing-1** → **Group coordinator** (`join group billing`): Consumers with the same group.id join one group.
2. **billing-2** → **Group coordinator** (`join group billing`): Join group billing
3. **P0** → **billing-1** (`P0, P1 → billing-1`): Each partition is owned by exactly one consumer in the group.
4. **P2** → **billing-2** (`P2, P3 → billing-2`): Work is split; ordering per partition holds.
5. **P0** → **analytics-1** (`all partitions`): A different group gets its own full copy of the stream.
6. **billing-2** (`no heartbeat (session timeout)`): Billing-2 dies.

## Small example

```java
// Minimal example: Consumer Groups & Rebalancing
@KafkaListener(topics = "orders", groupId = "billing", concurrency = "3")
public void onOrder(OrderCreated e) {
    billing.charge(e);
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

When a user places an order on **Swiggy**, the Order service drops an event into Kafka so Billing, Kitchen, and Notification services each react independently.

## Common mistakes

- Slow processing > `max.poll.interval.ms` → consumer kicked out → rebalance loop. Fix: smaller `max.poll.records`, faster handlers, async hand-off.
- Skipping the basics of **Consumer Groups & Rebalancing** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Consumer Groups & Rebalancing** locally.

## Interview corner

<details><summary>Can two consumers in the same group read the same partition?</summary>
No. Within a group each partition is owned by one consumer at a time — that's how ordering per partition is preserved.
</details>

<details><summary>What causes frequent rebalances?</summary>
Processing longer than max.poll.interval.ms, missed heartbeats (GC pauses, network), frequent deploys without static membership, or autoscaling churn.
</details>

<details><summary>Explain Consumer Groups & Rebalancing in simple words.</summary>
Consumers with the same group.id form a consumer group. Think of it like this: Think of it like a newspaper subscription.
</details>

## Quick revision

- **What it is:** Consumers with the same group.id form a consumer group.
- Slow processing > `max.poll.interval.ms` → consumer kicked out → rebalance loop. Fix: smaller `max.poll.records`, faster handlers, async hand-off.
- More consumers than partitions → idle consumers.
- Lag growing → scale consumers (up to partitions) or speed up processing.
- **Watch out:** Slow processing > max.poll.interval.ms → consumer kicked out → rebalance loop.

<details><summary>Quick comparison table (extra reference)</summary>

| Consumers in group | Partitions each |
|---|---|
| 1 | 6 |
| 3 | 2 |
| 6 | 1 |
| 8 | 6 get 1, **2 idle** |

</details>
