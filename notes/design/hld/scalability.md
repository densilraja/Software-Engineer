# Scalability Basics

> **Level:** Beginner · Scalability is the ability to handle more load by adding resources.

## In one line

Scalability is the ability to handle more load by adding resources.

## Real-life analogy

If your chai stall gets too crowded, you can either buy one giant stove with a super-fast master (scale up), or open four normal stalls side by side (scale out).

## Why it exists

- **Without it:** Without **Scalability Basics**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Scalability is the ability to handle more load by adding resources.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Users** → **One big server** (`all traffic`): Simple: one machine does everything.
2. **One big server** (`CPU 95%, max instance size`): There's a hardware ceiling, and if this box dies, everything is down.
3. **Users** → **Load balancer** (`traffic`): A load balancer becomes the entry point.
4. **Load balancer** → **App 1, App 2** (`spread requests`): Any instance can serve any request.
5. **App 1** → **Redis** (`session lookup`): State moved out of the app servers.
6. **App 2** → **Database** (`queries`): The database is now the shared bottleneck to watch.

## Small example

```text
1. One server: app + DB
2. Separate DB server
3. Load balancer + N stateless app servers
4. Cache (Redis) + CDN for static content
5. DB read replicas
6. Async work via queues and workers
7. Sharding / service decomposition / multi-region
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Scalability Basics.

## Real project use

During a **Big Billion Day or IPL flash sale**, this is how your backend stays fast instead of crashing under 10× traffic.

## Common mistakes

- Skipping the basics of **Scalability Basics** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Scalability Basics** locally.
- Copying a snippet from the internet without checking how **Scalability Basics** behaves under real production load.

## Interview corner

<details><summary>Why must app servers be stateless to scale horizontally?</summary>
So any request can go to any instance and instances can be added or removed without losing user state.
</details>

<details><summary>What usually becomes the bottleneck first?</summary>
The database: address it with caching, read replicas, query/index tuning, then partitioning.
</details>

<details><summary>Explain Scalability Basics in simple words.</summary>
Scalability is the ability to handle more load by adding resources. Think of it like this: If your chai stall gets too crowded, you can either buy one giant stove with a super-fast master (scale up), or open four normal stalls side by side…
</details>

## Quick revision

- **What it is:** Scalability is the ability to handle more load by adding resources.
- Scale up is simple but limited; scale out needs stateless design.
- Typical path: LB → cache/CDN → replicas → queues → sharding.
- Estimate QPS and storage before designing.
- No user session in server memory → sessions in Redis or JWT.

<details><summary>Quick comparison table (extra reference)</summary>

| | Vertical (scale up) | Horizontal (scale out) |
|---|---|---|
| How | More CPU/RAM on one box | More boxes behind a load balancer |
| Limit | Hardware ceiling, cost grows steeply | Practically unlimited |
| Failure | Single point of failure | Survives node loss |
| Complexity | Low | Needs LB, stateless design, distributed data |
| Good for | Databases early on, quick fix | Web/app tiers, workers |

</details>
