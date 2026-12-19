# Load Balancing

> **Level:** Beginner · Load balancers distribute traffic across servers, detect failures, and give one stable entry point.

## In one line

Load balancers distribute traffic across servers, detect failures, and give one stable entry point.

## Real-life analogy

A load balancer is the usher at a multiplex counter. When 500 moviegoers arrive, the usher splits them evenly across all open ticket windows and skips any window whose computer is down.

## Why it exists

- **Without it:** Without **Load Balancing**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Load balancers distribute traffic across servers, detect failures, and give one stable entry point.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Normal**

1. **User in Pune** → **GeoDNS** (`api.example.com?`): GeoDNS picks the closest healthy region.
2. **GeoDNS** → **User in Pune** (`Mumbai LB IPs`): Pune is closest to Mumbai.
3. **User in Pune** → **LB Mumbai** (`HTTPS request`): The regional load balancer gets it.
4. **LB Mumbai** → **App C** (`health check fails`): App C is failing checks, so it is skipped.
5. **LB Mumbai** → **App A** (`least connections: A`): The least busy healthy server wins.

**Region failure**

6. **LB Mumbai** (`Mumbai region down`): A power problem takes the region down.
7. **GeoDNS** → **LB Singapore** (`now answer Singapore`): After the DNS TTL (60 s) users get Singapore.
8. **User in Pune** → **LB Singapore** (`requests`): About 60 ms slower, but the app stays up.

## Small example

```text
Users → DNS (GeoDNS / anycast) → CDN → L7 LB (ALB/Nginx) → web/app servers
                                                    ↘ internal LB / service mesh → services → DB proxy
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Load Balancing.

## Real project use

During a **Big Billion Day or IPL flash sale**, this is how your backend stays fast instead of crashing under 10× traffic.

## Common mistakes

- Connection draining on deploys; slow start for cold instances.
- **Retries** only for idempotent requests, with budgets to avoid retry storms.
- Global: GeoDNS or anycast; avoid sticky state.

## Interview corner

<details><summary>How do you load balance across regions?</summary>
Latency/geo DNS or anycast to the nearest healthy region, with health checks for failover; each region has its own LBs.
</details>

<details><summary>Why are retries dangerous at the load balancer?</summary>
Non-idempotent requests could be executed twice, and retries multiply load during an outage; use budgets and idempotency keys.
</details>

<details><summary>Explain Load Balancing in simple words.</summary>
Load balancers distribute traffic across servers, detect failures, and give one stable entry point. Think of it like this: A load balancer is the usher at a multiplex counter.
</details>

## Quick revision

- **What it is:** Load balancers distribute traffic across servers, detect failures, and give one stable entry point.
- LBs at DNS, edge and internal layers.
- Pick algorithms by workload; health checks and draining always.
- Global: GeoDNS or anycast; avoid sticky state.
- Active health checks + passive outlier detection.

<details><summary>Quick comparison table (extra reference)</summary>

| Algorithm | Use |
|---|---|
| Round robin / weighted | Homogeneous servers, canaries |
| Least connections / least response time | Variable request cost |
| IP hash / consistent hash | Cache affinity, sticky behaviour |
| Power of two choices | Large fleets, cheap and effective |

</details>
