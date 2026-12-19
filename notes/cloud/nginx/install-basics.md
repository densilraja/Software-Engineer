# Install and Config Basics

> **Level:** Beginner · Get nginx running on Ubuntu and learn where everything lives.

## In one line

`apt install nginx` gives you a running server on port 80; the main file is nginx.conf, sites go in sites-available and are enabled with a symlink.

## Real-life analogy

nginx.conf is the building rulebook, each site file is one tenant's lease, and the symlink in sites-enabled is the tenant's name on the door.

## Why it exists

Knowing the layout saves you from editing the wrong file or wondering why a change did nothing.

## How it works

| Path | Purpose |
| --- | --- |
| /etc/nginx/nginx.conf | Global settings: user, worker_processes, events, http |
| /etc/nginx/sites-available/ | One file per site |
| /etc/nginx/sites-enabled/ | Symlinks to active sites |
| /etc/nginx/conf.d/ | Extra `*.conf` included in http |
| /var/www/html | Default web root |
| /var/log/nginx/access.log, error.log | Logs |

Key global directives:

```nginx
user www-data;
worker_processes auto;          # one per CPU core
events { worker_connections 1024; }
http {
  include mime.types;
  sendfile on;
  keepalive_timeout 65;
  include /etc/nginx/conf.d/*.conf;
  include /etc/nginx/sites-enabled/*;
}
```

Max clients is roughly worker_processes times worker_connections.

## Small example

```bash
sudo tee /etc/nginx/sites-available/hello <<'CONF'
server {
  listen 80;
  server_name _;
  root /var/www/hello;
  index index.html;
}
CONF
sudo mkdir -p /var/www/hello && echo '<h1>Hello</h1>' | sudo tee /var/www/hello/index.html
sudo ln -s /etc/nginx/sites-available/hello /etc/nginx/sites-enabled/
sudo rm /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx
```

## Hands-on: more code and commands

```bash
sudo apt update && sudo apt install -y nginx
systemctl status nginx
sudo ufw allow 'Nginx Full'
nginx -v
sudo nginx -T | less            # full merged config
tail -f /var/log/nginx/access.log /var/log/nginx/error.log
```

## Real project use

- One site file per app or domain, under version control or Ansible templates.
- Custom log format with request time: `log_format timed '$remote_addr "$request" $status $request_time';`

## Common mistakes

- Editing sites-available and forgetting the symlink.
- Leaving the default site on, which catches requests you meant for your site.
- Files not readable by www-data: 403 Forbidden.

## Interview corner

<details><summary>How does nginx handle many connections with few processes?</summary>

A master process reads config and manages workers. Each worker runs a non blocking event loop (epoll) and can juggle thousands of connections, instead of one thread per connection.
</details>

## Quick revision

- nginx.conf global, sites-available + symlink, conf.d.
- worker_processes auto, worker_connections.
- Logs in /var/log/nginx.
