# Server Blocks and Locations

> **Level:** Intermediate · How nginx decides which site and which rule handles a request.

## In one line

nginx first picks a server block by port and Host header (`server_name`), then picks the best matching location block by the URL path.

## Real-life analogy

A mall: the server block is which shop you walked into (by the sign), the location block is which counter inside the shop you go to (by what you want).

## Why it exists

One server with one IP can host many domains and route each path differently.

## How it works

Location match order:

1. `location = /exact` exact match wins straight away.
2. `location ^~ /static/` longest prefix with ^~ stops regex checks.
3. `location ~ \.php$` and `~*` (case insensitive) regex, first match in file order.
4. Otherwise the longest plain prefix `location /api/`.

`try_files $uri $uri/ /index.html;` checks files in order, then falls back. Needed for single page apps.

`root` adds the path to the folder, `alias` replaces the location part:

- `location /img/ { root /data; }` serves /data/img/a.png
- `location /img/ { alias /data/pics/; }` serves /data/pics/a.png

## Small example

```nginx
server {
  listen 80;
  server_name shop.example.com;
  root /var/www/shop;
  location / { try_files $uri $uri/ /index.html; }
  location ^~ /assets/ { expires 30d; access_log off; }
  location = /health { return 200 'ok'; }
}
server {
  listen 80;
  server_name admin.example.com;
  root /var/www/admin;
}
server {
  listen 80 default_server;
  server_name _;
  return 444;      # drop requests for unknown hosts
}
```

## Hands-on: more code and commands

```bash
curl -H 'Host: admin.example.com' http://SERVER_IP/
curl -i http://SERVER_IP/health
sudo nginx -T | grep -n server_name
```

## Real project use

- `www` to bare domain redirect: `return 301 https://example.com$request_uri;`
- A default server that returns 444 so random scanners do not hit your app.

## Common mistakes

- Expecting regex locations to beat `^~` or `=`.
- Using root inside location with alias style paths, giving 404s.
- SPA refresh on /orders/5 returns 404 without try_files fallback.

## Interview corner

<details><summary>How does nginx choose a location?</summary>

Exact `=` first. Then it finds the longest prefix; if that prefix has `^~` it stops. Otherwise regex locations are tried in order and the first match wins; if none match, the longest prefix is used.
</details>

## Quick revision

- server picked by listen + server_name, location by path.
- = then ^~ then regex then longest prefix.
- try_files for SPAs, root vs alias.
