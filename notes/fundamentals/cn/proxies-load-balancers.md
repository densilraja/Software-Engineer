# Proxies & Load Balancers

> A **proxy** sits between clients and servers. A **forward proxy** acts for clients (going out); a **reverse proxy** acts for servers (coming in). A **load balancer** is a reverse proxy that spreads traffic across many servers and removes unhealthy ones.

## Forward vs reverse proxy
| | Forward proxy | Reverse proxy |
|---|---|---|
| Represents | Clients | Servers |
| Client knows about it? | Yes (configured) | No (looks like the server) |
| Uses | Corporate egress filtering, caching, anonymity | TLS termination, load balancing, caching, compression, WAF, routing |
| Examples | Squid, corporate proxy | Nginx, HAProxy, Envoy, AWS ALB, Cloudflare |

## L4 vs L7 load balancing
| | L4 (transport) | L7 (application) |
|---|---|---|
| Sees | IP, port | HTTP method, path, headers, cookies |
| Can | Forward TCP/UDP connections | Route `/api` vs `/static`, rewrite, retry, auth |
| Speed | Faster, simpler | More CPU, more features |
| Examples | AWS NLB, LVS | AWS ALB, Nginx, Envoy |

## Algorithms
| Algorithm | Idea | Good for |
|---|---|---|
| Round robin | In turn | Equal servers, similar requests |
| Weighted round robin | More to bigger servers | Mixed instance sizes, canaries |
| **Least connections** | Fewest active connections | Long/variable requests |
| Least response time | Fastest + fewest | Latency sensitive |
| **IP hash / consistent hashing** | Same client → same server | Caches, sticky state |
| Random with two choices | Pick 2 random, choose less loaded | Large fleets |

## Health checks and resilience
- Active checks (`GET /health` every 5 s) and passive (count failures).
- Remove unhealthy targets, **connection draining** on deploys.
- Retries with budgets, timeouts, circuit breaking (Envoy).

## Headers you'll see
`X-Forwarded-For` (original client IP), `X-Forwarded-Proto` (https), `X-Request-Id`. Apps behind proxies must trust these only from known proxies (`server.forward-headers-strategy=framework` in Spring).

## Nginx reverse proxy
```nginx
upstream orders {
    least_conn;
    server 10.0.1.10:8080 max_fails=3 fail_timeout=10s;
    server 10.0.1.11:8080;
}
server {
    listen 443 ssl http2;
    server_name api.acme.com;
    location /api/orders/ { proxy_pass http://orders; proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for; }
    location /static/     { root /var/www; expires 30d; }
}
```

## Avoiding a single point of failure
Run LBs in pairs (VRRP/keepalived floating IP), use managed LBs (multi-AZ), or DNS/anycast in front of multiple LBs.

## Interview questions
<details><summary>Forward vs reverse proxy?</summary>A forward proxy is chosen by clients to reach the internet; a reverse proxy is deployed by the service owner in front of their servers.</details>
<details><summary>When choose least connections over round robin?</summary>When request durations vary widely, so connection count reflects actual load better than turn order.</details>
<details><summary>How does the backend learn the real client IP?</summary>From X-Forwarded-For (or the PROXY protocol at L4), trusting it only from known proxies.</details>

## Quick recap
- Forward proxy = for clients; reverse proxy = for servers.
- L4 routes connections; L7 understands HTTP.
- Pick algorithms by workload; health checks + draining for safety.
