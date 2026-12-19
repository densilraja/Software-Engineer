# HTTPS with Let's Encrypt

> **Level:** Intermediate · Free certificates with Certbot, auto renewal, and a solid TLS config.

## In one line

Point a domain at the server, run `certbot --nginx -d yourdomain`, and Certbot gets a certificate, edits your server block for port 443 and sets up renewal.

## Real-life analogy

The certificate is a passport issued by a trusted office (Let's Encrypt). Certbot is the agent who fills the forms, proves you own the address, and renews it before it expires.

## Why it exists

- Browsers mark HTTP as not secure, and passwords or tokens over HTTP can be read on the way.
- Let's Encrypt certificates are free and short lived (90 days), so renewal must be automatic.

## How it works

1. DNS A record for `shop.example.com` points to the server public IP. Ports 80 and 443 open.
2. `sudo apt install -y certbot python3-certbot-nginx` (or the snap package, which Certbot recommends).
3. `sudo certbot --nginx -d shop.example.com -d www.shop.example.com`.
4. Certbot proves control with an HTTP-01 challenge on port 80, saves certs under `/etc/letsencrypt/live/<domain>/`, and adds a 443 server plus an HTTP to HTTPS redirect.
5. A systemd timer renews certs near expiry. Test with `certbot renew --dry-run`.

Resulting config, simplified:

```nginx
server {
  listen 443 ssl;
  http2 on;
  server_name shop.example.com;
  ssl_certificate     /etc/letsencrypt/live/shop.example.com/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/shop.example.com/privkey.pem;
  ssl_protocols TLSv1.2 TLSv1.3;
  add_header Strict-Transport-Security "max-age=31536000" always;
  location / { proxy_pass http://127.0.0.1:8080; }
}
server {
  listen 80;
  server_name shop.example.com;
  return 301 https://$host$request_uri;
}
```

## Small example

A Spring Boot app on EC2 with nginx: after certbot, `https://shop.example.com` works and `http://` redirects.

## Hands-on: more code and commands

```bash
sudo certbot --nginx -d shop.example.com
sudo certbot certificates
sudo certbot renew --dry-run
systemctl list-timers | grep certbot
openssl s_client -connect shop.example.com:443 -servername shop.example.com </dev/null | openssl x509 -noout -dates
```

## Real project use

- On AWS you can instead put an ALB with an ACM certificate in front and keep nginx on HTTP inside the VPC.
- Wildcard certs need the DNS-01 challenge (a DNS plugin).

## Common mistakes

- Running certbot before DNS points at the server.
- Port 80 closed, so the challenge fails.
- Using `cert.pem` instead of `fullchain.pem`, so some clients do not trust the chain.

## Interview corner

<details><summary>Where should TLS terminate?</summary>

At the edge (nginx, ALB or CDN) for simplicity, with private network traffic behind it. If the internal network is untrusted or rules require it, re-encrypt to the backend too.
</details>

## Quick revision

- DNS first, ports 80 and 443 open, then certbot --nginx.
- 90 day certs, auto renew, test with --dry-run.
- fullchain.pem, TLS 1.2 and 1.3, redirect 80 to 443, HSTS.
