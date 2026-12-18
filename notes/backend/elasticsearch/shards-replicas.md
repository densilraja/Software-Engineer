# Shards, Replicas & Cluster Health

> **Level:** Advanced · Shards split an index across nodes for scale; replicas copy them for safety and read capacity; health colours tell you which copies are missing.

## In one line

Primary shards decide how far an index can spread, replicas decide how many node failures you survive and how many searches you can serve.

## Real-life analogy

A big encyclopedia split into volumes (shards) kept in different branches of a library, with photocopies (replicas) kept in other branches. If one branch floods, the photocopies become the originals and new copies are made, and nobody loses a page.

## Why it exists

- **Without shards:** one index must fit and be searched on one machine.
- **Without replicas:** losing a node loses data, and one copy handles all reads.

## How it works

Each numbered step below matches one move in the animation above.

**Normal**

1. **Client** → **Node 1** (`search`): 3 primary shards with 1 replica each: 6 shard copies spread so no node holds both copies of the same shard.
2. **Node 1** → **Node 2** (`query shard 1`): Searches fan out to one copy of every shard; replicas also add read capacity.
3. **Node 1** → **Node 3** (`query shard 2`): Results are merged on the coordinating node.

**Node 2 dies**

4. **Node 2** (`down`): Primary P1 and replica R2 are lost with the node.
5. **Master node** → **Node 1** (`promote R1 → P1`): The master promotes the replica of shard 1 on node 1 to primary. Cluster health goes yellow (no replica for some shards).
6. **Master node** → **Node 3** (`rebuild replicas`): New replicas are copied to the remaining nodes and health returns to green. No data was lost.

## Small example

```bash
curl -XPUT localhost:9200/orders -H 'Content-Type: application/json' -d '{
  "settings": { "number_of_shards": 3, "number_of_replicas": 1 }
}'
curl -s 'localhost:9200/_cat/shards/orders?v'
curl -s localhost:9200/_cluster/health | jq '{status, number_of_nodes, unassigned_shards}'
```

**Expected output** on a 3-node cluster:

```text
index  shard prirep state   node
orders 0     p      STARTED node-1
orders 0     r      STARTED node-3
orders 1     p      STARTED node-2
orders 1     r      STARTED node-1
orders 2     p      STARTED node-3
orders 2     r      STARTED node-2
{"status":"green","number_of_nodes":3,"unassigned_shards":0}
```

## Hands-on: more code and commands

### Health colours

| Colour | Meaning |
|---|---|
| green | all primary and replica shards assigned |
| yellow | all primaries assigned, some replicas not (single-node clusters are always yellow with replicas = 1) |
| red | at least one primary missing: some data unavailable |

### Sizing rules of thumb

- Aim for shards of roughly 10 to 50 GB.
- Primary shard count is fixed at creation (change with `_split`, `_shrink` or reindex). Replica count can change any time.
- More replicas = more read throughput and safety, but slower indexing and more disk.
- For time-based data (logs), use data streams and ILM to roll over to new indices and delete old ones.

### Why is a shard unassigned?

```bash
curl -s localhost:9200/_cluster/allocation/explain | jq '.unassigned_info, .node_allocation_decisions[0].deciders'
```

Typical causes: not enough nodes for replicas, disk watermark exceeded, or allocation filtering.

### Write path in one breath

The coordinating node routes by `hash(_routing or _id) % primaries` to the primary, the primary writes to its translog and in-memory buffer, replicates to in-sync replicas, then acknowledges. A refresh (default 1s) makes it searchable; a flush commits segments to disk.

## Real project use

A logging cluster with 6 data nodes stores daily indices with 3 primaries and 1 replica, rolls over at 40 GB with ILM, moves indices older than 7 days to cheaper warm nodes, and deletes them after 30 days. A product search cluster with small data uses 1 primary and 2 replicas to maximise read throughput.

## Common mistakes

- Thousands of tiny shards (for example one index per customer per day), which exhausts heap.
- Setting replicas to 0 in production to speed up indexing and then losing a node.
- Choosing too few primaries for an index that will grow to terabytes.
- Running only two master-eligible nodes (no quorum). Use three.

## Interview corner

<details><summary>What is the difference between primary and replica shards?</summary>
Primaries receive writes first and define how data is partitioned; replicas are copies on other nodes that provide failover and serve reads.
</details>

<details><summary>Why can't you change the number of primary shards easily?</summary>
Documents are routed by hash modulo the number of primaries, so changing it would move documents. You need to split, shrink or reindex into a new index.
</details>

<details><summary>What does yellow cluster health mean?</summary>
All primary shards are allocated but at least one replica is not, so the cluster works but has less redundancy.
</details>

<details><summary>What happens when a node holding a primary fails?</summary>
The master promotes an in-sync replica on another node to primary, then allocates new replicas elsewhere to restore redundancy.
</details>

## Quick revision

- **Primaries** partition data; fixed at creation.
- **Replicas** add safety and read capacity; changeable anytime.
- **green / yellow / red** = all / replicas missing / primary missing.
- **Shard size** about 10 to 50 GB; avoid tiny shards.
- **Three master-eligible nodes** for a safe quorum.
