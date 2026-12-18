# Caching Patterns

> **Level:** Beginner · Redis most often sits in front of a database to cut latency and load.

## In one line

Redis most often sits in front of a database to cut latency and load.

## Real-life analogy

Think of it like keeping your favourite spice jar right next to the stove instead of walking to the storeroom every time you cook. When the shelf is full, you put the least-used jar back.

## Why it exists

- **Without it:** Without **Caching Patterns**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Redis most often sits in front of a database to cut latency and load.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Product service** → **PostgreSQL** (`UPDATE price`): Write to the source of truth first.
2. **Product service** → **Redis** (`DEL product:42`): Invalidate instead of updating: the next read reloads fresh data.
3. **Redis** (`hot key expires`): 1000 concurrent requests miss at once.
4. **Product service** → **rebuild lock** (`SET lock NX PX 5000`): Only one request wins the rebuild lock.
5. **Product service** → **PostgreSQL** (`one query`): The winner loads and refills; others wait briefly or serve stale data.
6. **Client** → **Product service** (`GET /products/42`): GET /products/42

## Small example

```java
public Product get(long id) {
    String key = "product:" + id;
    String cached = redis.get(key);
    if (cached != null) return json.read(cached, Product.class);   // hit
    Product p = repo.findById(id).orElseThrow();                    // miss → DB
    redis.setex(key, 300, json.write(p));                            // fill with TTL
    return p;
}

public void update(Product p) {
    repo.save(p);                     // 1. write DB
    redis.del("product:" + p.getId()); // 2. invalidate (don't update) the cache
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

In a **Swiggy or Flipkart app**, Redis sits in front of Postgres to serve trending menus, carts, and sessions in under a millisecond.

## Common mistakes

- Skipping the basics of **Caching Patterns** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Caching Patterns** locally.
- Copying a snippet from the internet without checking how **Caching Patterns** behaves under real production load.

## Interview corner

<details><summary>Why delete instead of update the cache on writes?</summary>
Concurrent updates can write cache values in the wrong order; deleting is idempotent and the next read loads the fresh value.
</details>

<details><summary>How do you prevent a cache stampede?</summary>
Let only one request rebuild a key (lock with SET NX or in-process single-flight), serve stale while refreshing, and add jitter to TTLs.
</details>

<details><summary>Explain Caching Patterns in simple words.</summary>
Redis most often sits in front of a database to cut latency and load. Think of it like this: Think of it like keeping your favourite spice jar right next to the stove instead of walking to the storeroom every time you cook.
</details>

## Quick revision

- **What it is:** Redis most often sits in front of a database to cut latency and load.
- **Watch out:** Skipping the basics of Caching Patterns and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `UPDATE price` and finishes at `hit (<1 ms)`.
- **Remember the analogy:** Think of it like keeping your favourite spice jar right next to the stove instead of walking to the storeroom…
- Practice **Caching Patterns** once with a small snippet before moving to the next lesson.

<details><summary>Quick comparison table (extra reference)</summary>

| Pattern | Write path | Pros / cons |
|---|---|---|
| **Read-through** | Cache library loads from DB on miss | Simpler app code |
| **Write-through** | Write cache + DB synchronously | Cache always fresh, slower writes |
| **Write-behind** | Write cache, flush to DB async | Fast writes, risk of loss |
| **Refresh-ahead** | Refresh hot keys before expiry | No miss latency for hot keys |

</details>
