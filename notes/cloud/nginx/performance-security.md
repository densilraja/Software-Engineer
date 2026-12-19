# Caching, Gzip, Rate Limits and Headers

> **Level:** Advanced · The handful of directives that make nginx faster and safer in production.

## In one line

Compress text with gzip, cache static files in browsers and API responses in nginx, limit requests per IP, and add security headers.

## Real-life analogy

A busy reception that vacuum packs parcels (gzip), keeps copies of common forms ready (cache), and only lets each visitor ask a few questions a minute (rate limit).

## Why it exists

- Smaller responses load faster on phones.
- Caching cuts load on the app.
- Rate limits stop brute force logins and scrapers.

## How it works

```nginx
http {
  gzip on;
  gzip_types text/css application/javascript application/json image/svg+xml;
  gzip_min_length 1024;

  limit_req_zone $binary_remote_addr zone=login:10m rate=5r/m;
  limit_conn_zone $binary_remote_addr zone=perip:10m;

  proxy_cache_path /var/cache/nginx levels=1:2 keys_zone=api:10m max_size=1g inactive=10m;

  server {
    server_tokens off;
    add_header X-Content-Type-Options nosniff always;
    add_header X-Frame-Options DENY always;
    add_header Referrer-Policy strict-origin-when-cross-origin always;

    location ~* \.(js|css|png|svg|woff2)$ { expires 30d; add_header Cache-Control "public, immutable"; }

    location = /api/auth/login {
      limit_req zone=login burst=3 nodelay;
      limit_req_status 429;
      proxy_pass http://app;
    }
    location /api/products {
      proxy_cache api;
      proxy_cache_valid 200 60s;
      add_header X-Cache $upstream_cache_status;
      proxy_pass http://app;
    }
    location / { limit_conn perip 20; proxy_pass http://app; }
  }
}
```

- `rate=5r/m` with `burst=3 nodelay`: up to 3 extra at once, then 429.
- `X-Cache: HIT` or `MISS` tells you if the cache worked.

## Small example

Login brute force: the 9th login attempt in a minute from one IP gets 429 before reaching Spring Boot.

## Hands-on: more code and commands

```bash
for i in $(seq 1 10); do curl -s -o /dev/null -w '%{http_code} ' -X POST http://localhost/api/auth/login; done
curl -sI -H 'Accept-Encoding: gzip' http://localhost/app.js | grep -i content-encoding
curl -sI http://localhost/api/products | grep -i x-cache
```

## Real project use

- Coarse limits at nginx, fine per user limits in the app with Redis.
- Hashed file names for JS and CSS so a 30 day cache is safe.

## Common mistakes

- Caching responses that depend on the logged in user.
- Rate limiting by IP behind a load balancer without `real_ip` setup, so everyone shares one limit.
- `add_header` in a location replaces the ones from server level.

## Interview corner

<details><summary>How does nginx rate limiting work?</summary>

limit_req uses a leaky bucket per key (usually client IP) kept in shared memory. Requests over the rate are delayed or, with nodelay and past the burst, rejected with 503 or the status you set.
</details>

## Quick revision

- gzip text types, expires on static assets.
- limit_req_zone + limit_req (429), limit_conn.
- proxy_cache with X-Cache, security headers, server_tokens off.
