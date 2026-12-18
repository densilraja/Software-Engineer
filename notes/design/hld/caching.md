# Caching Strategies

> **Level:** Intermediate · A cache keeps frequently used data in fast storage (memory) to cut latency and load on slower systems.

## In one line

A cache keeps frequently used data in fast storage (memory) to cut latency and load on slower systems.

## Real-life analogy

A cache is keeping your most-used masala box right next to the stove instead of walking to the storeroom every time you cook.

## Why it exists

- **Without it:** Without **Caching Strategies**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A cache keeps frequently used data in fast storage (memory) to cut latency and load on slower systems.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Product service** → **Database** (`UPDATE price`): Write the database first.
2. **Product service** → **Redis** (`DEL product:42`): Invalidate; the next read reloads fresh data.
3. **Redis** (`hot key expires`): A very popular product's entry times out.
4. **5,000 requests** → **Redis** (`5,000 misses at once`): Without protection all of them would query the database.
5. **5,000 requests** → **Single-flight lock** (`only 1 acquires lock`): Single-flight: one request rebuilds, others wait briefly or get stale data.
6. **Single-flight lock** → **Database** (`1 query`): The database sees one query instead of 5,000.

## Small example

```java
Product get(long id) {
  Product p = redis.get("product:" + id);
  if (p != null) return p;                         // hit
  p = repo.findById(id).orElseThrow();             // miss → DB
  redis.set("product:" + id, p, Duration.ofMinutes(10));
  return p;
}
void update(Product p) { repo.save(p); redis.del("product:" + p.id()); }   // invalidate after write
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

During a **Big Billion Day or IPL flash sale**, this is how your backend stays fast instead of crashing under 10× traffic.

## Common mistakes

- **TTL** on everything (with jitter so keys don't expire together).
- Skipping the basics of **Caching Strategies** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Caching Strategies** locally.

## Interview corner

<details><summary>Cache-aside vs write-through?</summary>
Cache-aside loads on read misses and invalidates on writes; write-through updates the cache on every write so reads are always fresh but writes are slower.
</details>

<details><summary>How do you prevent a cache stampede?</summary>
Let one request rebuild the value (mutex/single-flight) while others wait or get stale data; refresh hot keys before expiry; add TTL jitter.
</details>

<details><summary>Why delete instead of update the cache on writes?</summary>
Concurrent updates can write an older value last; deleting forces the next read to load the latest from the database.
</details>

## Quick revision

- **What it is:** A cache keeps frequently used data in fast storage (memory) to cut latency and load on slower systems.
- Cache-aside + TTL + delete-on-write covers most needs.
- Plan for stampede, penetration and avalanche.
- Measure hit ratio and latency.
- **TTL** on everything (with jitter so keys don't expire together).

<details><summary>Quick comparison table (extra reference)</summary>

| Pattern | How | Pros | Cons |
|---|---|---|---|
| **Cache-aside** (lazy) | App reads cache; on miss reads DB and populates | Simple, only hot data cached | First request slow, possible stale data |
| **Read-through** | Cache library loads from DB on miss | Cleaner app code | Needs cache-provider support |
| **Write-through** | Write cache and DB synchronously | Cache always fresh | Slower writes, caches unused data |
| **Write-behind (back)** | Write cache, flush to DB async | Very fast writes | Data loss risk, complexity |
| **Write-around** | Write DB only; cache on later read | Avoids caching write-once data | First read misses |

</details>
