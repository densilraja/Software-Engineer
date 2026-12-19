# Reverse Proxy

> **Level:** Intermediate · Forward requests to apps on other ports or servers, and pass the right headers so the app knows the real client.

## In one line

`proxy_pass` sends the request to a backend and returns its answer; you add headers like X-Forwarded-For so the app sees the client IP and scheme.

## Real-life analogy

A personal assistant who takes calls for the boss. Callers never get the boss's direct line, but the assistant passes on who called (headers).

## Why it exists

- Hide app ports, run apps without root, one domain for many services.
- Apps behind a proxy otherwise log nginx's IP for every user and build wrong http:// links.

## How it works

```nginx
location /api/ {
  proxy_pass http://127.0.0.1:8080;     # no trailing slash: /api/x goes as /api/x
  proxy_set_header Host $host;
  proxy_set_header X-Real-IP $remote_addr;
  proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  proxy_set_header X-Forwarded-Proto $scheme;
  proxy_connect_timeout 5s;
  proxy_read_timeout 60s;
  client_max_body_size 10m;
}
```

Trailing slash rule: `proxy_pass http://app:8080/;` (with slash) strips the matched location, so `/api/x` becomes `/x`.

WebSockets and SSE need upgrade headers or no buffering:

```nginx
location /ws/ {
  proxy_pass http://127.0.0.1:8080;
  proxy_http_version 1.1;
  proxy_set_header Upgrade $http_upgrade;
  proxy_set_header Connection "upgrade";
}
location /api/stream { proxy_pass http://127.0.0.1:8080; proxy_buffering off; }
```

Spring Boot: set `server.forward-headers-strategy=native` so it trusts these headers.

## Small example

React on `/`, Spring Boot on `/api/`, Grafana on `/grafana/` all under one domain, three backends.

## Hands-on: more code and commands

```bash
curl -i http://localhost/api/health
sudo tail -f /var/log/nginx/error.log      # "connect() failed (111: Connection refused)" = app is down
```

## Real project use

- 502 Bad Gateway: backend down or wrong port. 504: backend too slow, raise proxy_read_timeout or fix the app.
- Upload limits: `client_max_body_size` defaults to 1 MB, so bigger uploads get 413.

## Common mistakes

- Getting the trailing slash wrong and the app sees double /api/api.
- Not passing X-Forwarded-Proto, so redirects go to http.
- Buffering on SSE, so events arrive in bursts.

## Interview corner

<details><summary>What is the difference between a forward proxy and a reverse proxy?</summary>

A forward proxy acts for clients (a company proxy that employees go out through). A reverse proxy acts for servers, sitting in front of them so clients only see the proxy.
</details>

<details><summary>502 vs 504 from nginx?</summary>

502 means nginx could not get a valid response (connection refused, app crashed). 504 means the app accepted but did not answer within the timeout.
</details>

## Quick revision

- proxy_pass + Host, X-Real-IP, X-Forwarded-For, X-Forwarded-Proto.
- Trailing slash strips the location prefix.
- Upgrade headers for WebSockets, buffering off for SSE.
