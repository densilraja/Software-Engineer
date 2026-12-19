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

**Write**

1. **Product service** → **Database** (`UPDATE price ₹1,999`): A phone's price drops for a sale.
2. **Product service** → **Redis** (`DEL product:42`): Delete the cached copy; the next read loads the new price.

**Stampede**

3. **Redis** (`hot key expires at 12:00`): The sale starts at noon and the cache entry expires at the same moment.
4. **5,000 requests** → **Redis** (`5,000 misses at once`): Without protection all of them query the database.
5. **5,000 requests** → **Single-flight lock** (`only 1 gets the lock`): One request rebuilds, the others wait 50 ms or get the old copy.
6. **Single-flight lock** → **Database** (`1 query`): The database sees 1 query, not 5,000.
7. **Single-flight lock** → **Redis** (`SET with random TTL`): 600 s plus a random 0 to 60 s, so popular keys do not all expire together.

**Miss then hit**

8. **Product service** → **Redis** (`GET product:42`): A shopper opens the phone page.
9. **Redis** → **Product service** (`nil (miss)`): Not cached yet.
10. **Product service** → **Database** (`SELECT id=42`): 20 ms from the database.
11. **Product service** → **Redis** (`SET product:42 EX 600`): Cache it.
12. **Product service** → **Redis** (`GET product:42`): The next shopper...
13. **Redis** → **Product service** (`hit, 0.3 ms`): ...gets it from memory.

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
