# nginx

> **Level:** Beginner · A fast, event driven web server that also works as a reverse proxy, load balancer and TLS terminator.

## In one line

nginx sits at the front door of your servers: it serves static files itself and forwards everything else to your apps, spreading load and handling HTTPS.

## Real-life analogy

nginx is the receptionist at a big office. Simple questions (static files) it answers itself. Other visitors it signs in (TLS), checks (limits) and sends to the right department (upstream app), picking whichever desk is free.

## Why it exists

- App servers like Tomcat or Node are not great at thousands of slow client connections, gzip or TLS.
- nginx uses a few worker processes with an event loop, so one worker can hold thousands of connections with little memory.

## How it works

| Role | What it does | Directive |
| --- | --- | --- |
| Web server | Serves HTML, JS, images from disk | `root`, `try_files` |
| Reverse proxy | Forwards requests to an app | `proxy_pass` |
| Load balancer | Spreads requests over servers | `upstream` |
| TLS terminator | Handles HTTPS certificates | `listen 443 ssl` |
| Cache / limiter | Caches responses, limits abuse | `proxy_cache`, `limit_req` |

Config lives in `/etc/nginx/nginx.conf`, with site files in `/etc/nginx/sites-available/` linked into `sites-enabled/` (Debian and Ubuntu) or in `conf.d/*.conf`.

Structure: `http { server { location { } } }`. A **server** block is one site (matched by `listen` and `server_name`), a **location** block is one URL path inside it.

## Small example

```nginx
server {
  listen 80;
  server_name shop.example.com;
  root /var/www/shop;
  location / { try_files $uri /index.html; }
  location /api/ { proxy_pass http://127.0.0.1:8080; }
}
```

## Hands-on: more code and commands

```bash
sudo apt install -y nginx
sudo nginx -t && sudo systemctl reload nginx
curl -I http://localhost
```

## Real project use

- React build served by nginx, `/api` proxied to Spring Boot on the same domain (no CORS).
- In front of two Tomcats for simple load balancing.

## Common mistakes

- Restarting instead of `nginx -t` then reload: a typo takes the site down.
- Missing trailing slash rules in proxy_pass (see the reverse proxy page).

## Interview corner

<details><summary>Why put nginx in front of Spring Boot?</summary>

It handles TLS, gzip, static files, slow clients, rate limiting and load balancing, so the app only does business logic. It also lets you change backends without clients noticing.
</details>

## Quick revision

- Web server, reverse proxy, load balancer, TLS terminator.
- http > server > location.
- `nginx -t` then `systemctl reload nginx`.
