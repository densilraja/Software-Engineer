# Replication & ISR

> Each partition is copied to `replication.factor` brokers. One replica is the **leader**; others are **followers** that fetch from it. Followers that are caught up form the **ISR (in-sync replicas)**. Only ISR members can become leader without data loss.

## How it works
1. Producer writes to the leader.
2. Followers fetch new records continuously.
3. The **high watermark** = highest offset replicated to all ISR members. Consumers only see records up to the high watermark.
4. A follower falling behind more than `replica.lag.time.max.ms` (30s) is removed from the ISR; it rejoins when caught up.

## Durability settings
```
replication.factor=3
min.insync.replicas=2      # topic/broker config
acks=all                   # producer
```
With these, a write succeeds only when ≥2 replicas have it. Lose 1 broker → still writable and no data loss. Lose 2 → producers get `NOT_ENOUGH_REPLICAS` (availability sacrificed for safety).

## Leader failover
1. Controller detects broker failure.
2. Picks a new leader from the ISR for each affected partition.
3. Clients refresh metadata and continue.

`unclean.leader.election.enable=false` (default): never elect an out-of-sync replica — avoids silent data loss, may mean unavailability.

## Rack awareness
`broker.rack=ap-south-1a` → replicas spread across AZs, so losing an AZ doesn't lose all copies. Consumers can fetch from the nearest replica (`client.rack`) to cut cross-AZ cost.

## Interview questions
<details><summary>What is the ISR?</summary>The set of replicas (leader included) that are fully caught up with the leader within a time bound. acks=all waits for them, and only they can become leader cleanly.</details>
<details><summary>RF=3, min.insync=2, acks=all — what if two brokers die?</summary>Writes to affected partitions fail (not enough in-sync replicas) but no acknowledged data is lost; reads of committed data can continue from the remaining replica.</details>

## Quick recap
Leader + followers; ISR = caught-up replicas; acks=all + min.insync.replicas=2 + RF=3 = survive one broker loss without losing data.
