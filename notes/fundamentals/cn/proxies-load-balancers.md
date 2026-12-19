# Proxies & Load Balancers

> **Level:** Intermediate · A proxy sits between clients and servers.

## In one line

A proxy sits between clients and servers.

## Real-life analogy

A load balancer is the token usher standing outside a bank. Instead of everyone crowding counter 1, the usher sends each person to whichever counter is free.

## Why it exists

- **Without it:** Without **Proxies & Load Balancers**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A proxy sits between clients and servers.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Balance**

1. **Client** → **Nginx (reverse proxy)** (`GET /api/orders`): The client only knows api.acme.com; the reverse proxy hides the servers.
2. **Nginx (reverse proxy)** (`terminate TLS, add X-Forwarded-For`): The original client IP is passed in a header.
3. **Nginx (reverse proxy)** → **App 3** (`health check fails`): App 3 is out of rotation.
4. **Nginx (reverse proxy)** (`least_conn: App 2 (3) < App 1 (12)`): Long-running requests on App 1 make round robin unfair.
5. **Nginx (reverse proxy)** → **App 2** (`proxy_pass`): The least busy healthy server gets the request.
6. **Nginx (reverse proxy)** → **Static files** (`/static/* served locally`): Reverse proxies also cache and serve static content.

**Forward proxy**

7. **Corporate proxy** → **Client** (`employee browser configured`): Inside a company, browsers send all outbound traffic to the forward proxy.
8. **Corporate proxy** → **Nginx (reverse proxy)** (`request on behalf of employee`): The site sees the company's proxy IP, not the employee's machine.
9. **Corporate proxy** (`block / log / cache`): Forward proxies enforce policies for clients; reverse proxies protect servers.

## Small example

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

**Expected output:** Runs cleanly and confirms the expected behaviour for Proxies & Load Balancers.

## Real project use

Every time a user taps **'Place Order' on a mobile app**, this is what carries their request safely across Wi-Fi/5G to your backend.

## Common mistakes

- Skipping the basics of **Proxies & Load Balancers** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Proxies & Load Balancers** locally.
- Copying a snippet from the internet without checking how **Proxies & Load Balancers** behaves under real production load.

## Interview corner

<details><summary>Forward vs reverse proxy?</summary>
A forward proxy is chosen by clients to reach the internet; a reverse proxy is deployed by the service owner in front of their servers.
</details>

<details><summary>When choose least connections over round robin?</summary>
When request durations vary widely, so connection count reflects actual load better than turn order.
</details>

<details><summary>How does the backend learn the real client IP?</summary>
From X-Forwarded-For (or the PROXY protocol at L4), trusting it only from known proxies.
</details>

## Quick revision

- **What it is:** A proxy sits between clients and servers.
- Forward proxy = for clients; reverse proxy = for servers.
- L4 routes connections; L7 understands HTTP.
- Pick algorithms by workload; health checks + draining for safety.
- Active checks (`GET /health` every 5 s) and passive (count failures).

<details><summary>Quick comparison table (extra reference)</summary>

| | Forward proxy | Reverse proxy |
|---|---|---|
| Represents | Clients | Servers |
| Client knows about it? | Yes (configured) | No (looks like the server) |
| Uses | Corporate egress filtering, caching, anonymity | TLS termination, load balancing, caching, compression, WAF, routing |
| Examples | Squid, corporate proxy | Nginx, HAProxy, Envoy, AWS ALB, Cloudflare |

</details>
