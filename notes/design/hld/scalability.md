# Scalability Basics

> **Scalability** is the ability to handle more load by adding resources. Systems scale **vertically** (bigger machine) or **horizontally** (more machines). Horizontal scaling requires **stateless** services and moving state to shared stores.

## Vertical vs horizontal
| | Vertical (scale up) | Horizontal (scale out) |
|---|---|---|
| How | More CPU/RAM on one box | More boxes behind a load balancer |
| Limit | Hardware ceiling, cost grows steeply | Practically unlimited |
| Failure | Single point of failure | Survives node loss |
| Complexity | Low | Needs LB, stateless design, distributed data |
| Good for | Databases early on, quick fix | Web/app tiers, workers |

## Evolution of a typical system
```text
1. One server: app + DB
2. Separate DB server
3. Load balancer + N stateless app servers
4. Cache (Redis) + CDN for static content
5. DB read replicas
6. Async work via queues and workers
7. Sharding / service decomposition / multi-region
```

## Stateless services
- No user session in server memory → sessions in Redis or JWT.
- Files in S3, not local disk.
- Any instance can serve any request → autoscaling and rolling deploys are easy.

## Back-of-the-envelope numbers
| Operation | Time |
|---|---|
| L1 cache reference | ~1 ns |
| Main memory reference | ~100 ns |
| Read 1 MB sequentially from memory | ~10 µs |
| SSD random read | ~100 µs |
| Round trip within a data center | ~0.5 ms |
| Read 1 MB from SSD | ~1 ms |
| Round trip Mumbai ↔ US East | ~200 ms |

Capacity estimation: 10M DAU × 20 requests/day ≈ 200M/day ≈ **2,300 req/s average**, peak ~3–5× → ~10k req/s.

## Key qualities
| Quality | Meaning |
|---|---|
| Availability | % of time up (99.9% = 8.8 h/yr down; 99.99% = 53 min) |
| Latency | p50/p95/p99 response time |
| Throughput | Requests per second |
| Durability | Data not lost |
| Elasticity | Scale up and down automatically |

## Interview questions
<details><summary>Why must app servers be stateless to scale horizontally?</summary>So any request can go to any instance and instances can be added or removed without losing user state.</details>
<details><summary>What usually becomes the bottleneck first?</summary>The database: address it with caching, read replicas, query/index tuning, then partitioning.</details>

## Quick recap
- Scale up is simple but limited; scale out needs stateless design.
- Typical path: LB → cache/CDN → replicas → queues → sharding.
- Estimate QPS and storage before designing.
