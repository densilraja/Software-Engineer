# nginx: SPA Hosting and Reverse Proxy

> nginx serves the React build and forwards `/api` and `/uploads` to the backend, so the browser sees a single origin.

## In one line

`location /api/` proxies to `${BACKEND_URL}` with forwarded headers, `/assets/` is cached for a year (hashed filenames), `/` falls back to `index.html` for client-side routes, and every response gets CSP and security headers.

## The config

```nginx
server {
    listen 8080;
    root /usr/share/nginx/html;
    server_tokens off;                    # hide nginx version
    client_max_body_size 6m;              # images up to 5 MB

    location = /healthz { return 200 "ok"; }

    location /api/ {
        proxy_pass ${BACKEND_URL};
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-Host $host;
        proxy_read_timeout 30s;
    }

    location /uploads/ {
        proxy_pass ${BACKEND_URL};
        expires 7d;                       # product images
    }

    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable" always;
        try_files $uri =404;
    }

    location / {
        add_header Cache-Control "no-cache" always;   # always get the newest index.html
        try_files $uri /index.html;                   # React Router paths
    }
}
```

## Why each part matters

| Part | Without it |
| --- | --- |
| Same-origin `/api` proxy | the `SameSite=Strict` refresh cookie would not be sent; CORS needed |
| `X-Forwarded-For` | the backend sees nginx's IP; rate limiting puts everyone in one bucket |
| `X-Forwarded-Proto` | the backend thinks it is HTTP; secure cookies and redirects break |
| `try_files $uri /index.html` | refreshing `/orders/42` gives a 404 |
| `/assets/` immutable | users re-download JS on every visit |
| `index.html` no-cache | users keep an old build after a deploy |
| `client_max_body_size 6m` | image uploads fail with 413 |
| `proxy_read_timeout 30s` | a stuck backend call hangs the browser |

Note for SSE: long-lived `/api/v1/orders/{id}/events` streams work through this proxy; for heavy use add `proxy_buffering off;` and a longer `proxy_read_timeout` on that location so events are flushed immediately.

## Interview corner

<details><summary>What is the difference between a forward proxy and a reverse proxy?</summary>

A forward proxy sits in front of clients and talks to the internet for them (corporate proxy). A reverse proxy sits in front of servers and receives requests for them (nginx here): it hides the backend, terminates TLS, serves static files, caches and load balances.
</details>

<details><summary>How would you add HTTPS?</summary>

Put TLS in front: an AWS ALB with an ACM certificate, or nginx (or Caddy) on the host with Let's Encrypt certificates, listening on 443 and proxying to the frontend container. HSTS is already sent by the backend in prod.
</details>

## Quick revision

- nginx serves the SPA and proxies `/api` + `/uploads`: one origin, strict cookie works.
- Forwarded headers for real IP and scheme; SPA fallback to index.html.
- Hashed assets cached 1 year, index.html no-cache, 6 MB body limit, 30 s proxy timeout, CSP headers.
