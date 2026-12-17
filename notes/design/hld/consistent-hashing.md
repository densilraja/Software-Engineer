# Consistent Hashing

> **Consistent hashing** maps both servers and keys onto a **hash ring**; each key belongs to the next server clockwise. Adding or removing a server moves only about **1/N** of the keys, instead of nearly all of them with `hash % N`.

## Problem with modulo hashing
```text
3 servers: server = hash(key) % 3
add a 4th: server = hash(key) % 4   → ~75% of keys change server → cache miss storm / mass data movement
```

## The ring
```text
hash space 0 … 2^32-1 arranged in a circle
place servers: hash("cache-A"), hash("cache-B"), hash("cache-C")
key → hash(key) → walk clockwise → first server
```
- Add server D between B and C → only keys in (B, D] move from C to D.
- Remove B → only B's keys move to the next server.

## Virtual nodes
With few servers, ranges are uneven. Give each physical server many points (e.g. 100–200 **vnodes**): `hash("A#1")`, `hash("A#2")`, … → smoother distribution, and a failed server's load spreads over many others. Weight bigger servers with more vnodes.

## Replication on the ring
Store each key on the next **R distinct** servers clockwise (Dynamo, Cassandra) for fault tolerance.

## Where it's used
| System | Use |
|---|---|
| Amazon Dynamo / DynamoDB, Cassandra, Riak | Data partitioning + replication |
| Memcached clients (ketama), Redis client sharding | Cache key distribution |
| Load balancers (Envoy ring hash, Maglev) | Session/cache affinity |
| CDNs | Mapping URLs to cache servers |
(Redis Cluster uses fixed **16,384 hash slots** instead: a related idea where slots move between nodes.)

## Sketch
```java
class HashRing {
  private final TreeMap<Long, String> ring = new TreeMap<>();
  void add(String node, int vnodes) { for (int i = 0; i < vnodes; i++) ring.put(hash(node + "#" + i), node); }
  void remove(String node, int vnodes) { for (int i = 0; i < vnodes; i++) ring.remove(hash(node + "#" + i)); }
  String nodeFor(String key) {
    var e = ring.ceilingEntry(hash(key));
    return (e != null ? e : ring.firstEntry()).getValue();   // wrap around
  }
}
```

## Interview questions
<details><summary>Why are virtual nodes needed?</summary>To balance load: with few positions per server some get much larger arcs; many vnodes average this out and spread a failed node's keys across many servers.</details>
<details><summary>How many keys move when a node is added?</summary>About K/N for K keys and N nodes: only the keys in the new node's arcs.</details>

## Quick recap
- Ring of hashes; key → next node clockwise.
- Membership changes move ~1/N keys.
- Virtual nodes for balance; next R nodes for replicas.
