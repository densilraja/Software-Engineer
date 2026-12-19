# Load Balancing with Upstreams

> **Level:** Intermediate · Spread requests over several app servers and stop sending to the ones that fail.

## In one line

An `upstream` block lists backend servers; `proxy_pass http://name` then spreads requests across them using a method you choose.

## Real-life analogy

Supermarket checkouts. Round robin sends shoppers to each till in turn, least_conn sends them to the shortest queue, ip_hash always sends the same shopper to the same till.

## Why it exists

One server is a single point of failure and has a ceiling. Several behind nginx give more capacity and survive one dying.

## How it works

```nginx
upstream shop_backend {
  least_conn;                              # or ip_hash; or hash $cookie_id; default is round robin
  server 10.0.1.11:8080 weight=3;
  server 10.0.1.12:8080 max_fails=3 fail_timeout=30s;
  server 10.0.1.13:8080 backup;             # only used if others are down
  keepalive 32;
}
server {
  listen 80;
  location / {
    proxy_pass http://shop_backend;
    proxy_http_version 1.1;
    proxy_set_header Connection "";
    proxy_next_upstream error timeout http_502;
  }
}
```

| Method | Picks | Good for |
| --- | --- | --- |
| round robin | each in turn | equal servers, stateless apps |
| weight | more to bigger servers | mixed sizes |
| least_conn | fewest active connections | uneven request times |
| ip_hash / hash | same client to same server | old session apps (sticky) |

Open source nginx uses passive health checks: after `max_fails` errors within `fail_timeout`, the server is skipped for that time. Active health checks are an NGINX Plus feature.

## Small example

Two Tomcats on 8080 and 8081 on one lab box behind one nginx on port 80, then stop one and watch traffic shift.

## Hands-on: more code and commands

```bash
for i in $(seq 1 6); do curl -s http://localhost/whoami; echo; done
sudo systemctl stop tomcat2
for i in $(seq 1 4); do curl -s -o /dev/null -w '%{http_code}\n' http://localhost/; done
```

## Real project use

- Keep apps stateless (sessions in Redis or JWT) so plain round robin works.
- In AWS an ALB usually does this, with nginx inside each instance or not at all.

## Common mistakes

- Using ip_hash behind another proxy or ALB, so every request looks like one IP.
- No keepalive to upstreams, wasting a new TCP connection per request.

## Interview corner

<details><summary>How does nginx know a backend is down?</summary>

In open source nginx, passively: when proxied requests fail (connect error, timeout) max_fails times in fail_timeout, it marks the server unavailable for fail_timeout and retries later.
</details>

## Quick revision

- upstream + proxy_pass http://name.
- round robin default, weight, least_conn, ip_hash, backup.
- max_fails / fail_timeout passive health.
