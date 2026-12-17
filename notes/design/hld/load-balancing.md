# Load Balancing

> Load balancers distribute traffic across servers, detect failures, and give one stable entry point. In system design they appear at several layers: **DNS/global**, **edge (L7)**, and **internal service-to-service**.

## Where they sit
```text
Users → DNS (GeoDNS / anycast) → CDN → L7 LB (ALB/Nginx) → web/app servers
                                                    ↘ internal LB / service mesh → services → DB proxy
```

## Algorithms (quick reference)
| Algorithm | Use |
|---|---|
| Round robin / weighted | Homogeneous servers, canaries |
| Least connections / least response time | Variable request cost |
| IP hash / consistent hash | Cache affinity, sticky behaviour |
| Power of two choices | Large fleets, cheap and effective |

## Health and resilience
- Active health checks + passive outlier detection.
- Connection draining on deploys; slow start for cold instances.
- **Retries** only for idempotent requests, with budgets to avoid retry storms.
- Timeouts at every hop.

## Global load balancing
| Technique | How |
|---|---|
| GeoDNS / latency routing | DNS answers with the nearest region (Route 53) |
| Anycast | Same IP announced from many locations; BGP picks nearest (Cloudflare, Global Accelerator) |
| Failover | Health-checked DNS records |

## Client-side vs server-side
| | Server-side LB | Client-side LB |
|---|---|---|
| Example | ALB, Nginx | Spring Cloud LoadBalancer, gRPC, Envoy sidecar |
| Pros | Simple clients | No extra hop, smarter per-request decisions |
| Cons | Extra hop, needs HA | Client libraries / sidecars needed |

## Avoiding the LB as a single point of failure
Managed LBs are multi-AZ; self-hosted use active-passive pairs with a floating IP (keepalived) or multiple LBs behind DNS/anycast.

## Sticky sessions
Possible (cookie-based) but hurts even distribution and failover; prefer stateless services.

## Interview questions
<details><summary>How do you load balance across regions?</summary>Latency/geo DNS or anycast to the nearest healthy region, with health checks for failover; each region has its own LBs.</details>
<details><summary>Why are retries dangerous at the load balancer?</summary>Non-idempotent requests could be executed twice, and retries multiply load during an outage; use budgets and idempotency keys.</details>

## Quick recap
- LBs at DNS, edge and internal layers.
- Pick algorithms by workload; health checks and draining always.
- Global: GeoDNS or anycast; avoid sticky state.
