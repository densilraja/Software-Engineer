# Consistent Hashing

> **Level:** Advanced · Consistent hashing maps both servers and keys onto a hash ring; each key belongs to the next server clockwise.

## In one line

Consistent hashing maps both servers and keys onto a hash ring; each key belongs to the next server clockwise.

## Real-life analogy

Imagine 4 friends sitting in a circle sharing locker keys. When a 5th friend joins, only the neighbour next to them hands over a few keys: nobody else moves.

## Why it exists

- **Without it:** Without **Consistent Hashing**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Consistent hashing maps both servers and keys onto a hash ring; each key belongs to the next server clockwise.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Lookup**

1. **key user:7** → **Node B** (`33, next clockwise is B(40)`): Each key and node sits on a 0 to 100 ring (simplified).
2. **key cart:9** → **Node C** (`52, goes to C(75)`): Walk clockwise to the first node.
3. **key img:5** → **Node C** (`66, goes to C(75)`): C owns (40, 75].
4. **key sess:3** → **Node A** (`90, wraps to A(10)`): Past the top, wrap around.

**Add node D for the sale**

5. **Node D (new)** (`D joins at 58`): Ops add a cache node before a big sale.
6. **key cart:9** → **Node D (new)** (`52 now on D`): Only keys in (40, 58] move to D.
7. **key img:5** → **Node C** (`66 still on C`): Everything else stays.
8. **key user:7** → **Node B** (`33 still on B`): About 1/N of keys move. With hash % N, about 75% would move and the cache would be cold during the sale.

## Small example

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

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Problem with modulo hashing

```text
3 servers: server = hash(key) % 3
add a 4th: server = hash(key) % 4   → ~75% of keys change server → cache miss storm / mass data movement
```

### The ring

```text
hash space 0 … 2^32-1 arranged in a circle
place servers: hash("cache-A"), hash("cache-B"), hash("cache-C")
key → hash(key) → walk clockwise → first server
```
- Add server D between B and C → only keys in (B, D] move from C to D.
- Remove B → only B's keys move to the next server.

## Real project use

During a **Big Billion Day or IPL flash sale**, this is how your backend stays fast instead of crashing under 10× traffic.

## Common mistakes

- Skipping the basics of **Consistent Hashing** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Consistent Hashing** locally.
- Copying a snippet from the internet without checking how **Consistent Hashing** behaves under real production load.

## Interview corner

<details><summary>Why are virtual nodes needed?</summary>
To balance load: with few positions per server some get much larger arcs; many vnodes average this out and spread a failed node's keys across many servers.
</details>

<details><summary>How many keys move when a node is added?</summary>
About K/N for K keys and N nodes: only the keys in the new node's arcs.
</details>

<details><summary>Explain Consistent Hashing in simple words.</summary>
Consistent hashing maps both servers and keys onto a hash ring; each key belongs to the next server clockwise. Think of it like this: Imagine 4 friends sitting in a circle sharing locker keys.
</details>

## Quick revision

- **What it is:** Consistent hashing maps both servers and keys onto a hash ring; each key belongs to the next server clockwise.
- Ring of hashes; key → next node clockwise.
- Membership changes move ~1/N keys.
- Virtual nodes for balance; next R nodes for replicas.
- Add server D between B and C → only keys in (B, D] move from C to D.

<details><summary>Quick comparison table (extra reference)</summary>

| System | Use |
|---|---|
| Amazon Dynamo / DynamoDB, Cassandra, Riak | Data partitioning + replication |
| Memcached clients (ketama), Redis client sharding | Cache key distribution |
| Load balancers (Envoy ring hash, Maglev) | Session/cache affinity |
| CDNs | Mapping URLs to cache servers |

</details>
