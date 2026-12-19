# nginx Commands Cheat Sheet

> **Level:** Beginner · The commands you use every day with nginx.

## In one line

Always test with `nginx -t`, apply with reload, and read error.log when something breaks.

## Real-life analogy

A pilot's pre flight checklist: check, then go.

## Why it exists

So changes are safe and fast to debug.

## How it works

```bash
sudo nginx -t                      # syntax and file check
sudo nginx -T                      # print the full merged config
sudo systemctl reload nginx        # apply config, no downtime
sudo systemctl restart nginx       # full restart
systemctl status nginx
nginx -v; nginx -V                 # version, build modules
sudo ln -s /etc/nginx/sites-available/app /etc/nginx/sites-enabled/
sudo rm /etc/nginx/sites-enabled/app
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log
awk '{print $9}' /var/log/nginx/access.log | sort | uniq -c | sort -rn   # count status codes
awk '{print $1}' /var/log/nginx/access.log | sort | uniq -c | sort -rn | head  # top IPs
curl -I http://localhost
curl -H 'Host: shop.example.com' http://127.0.0.1/
sudo ss -tlpn | grep nginx
sudo certbot renew --dry-run
docker run -d -p 8080:80 -v $PWD/site:/usr/share/nginx/html:ro nginx:stable
```

## Small example

403 Forbidden: `namei -l /var/www/site/index.html` shows which folder www-data cannot read.

## Hands-on: more code and commands

```bash
sudo nginx -s reload
sudo nginx -s quit
```

## Real project use

Wire `nginx -t` into your Ansible handler or CI before reloading.

## Common mistakes

Running `systemctl restart` without testing, which leaves the site down on a typo.

## Interview corner

<details><summary>reload vs restart?</summary>

reload starts new workers with the new config and lets old ones finish, so no connections drop. restart stops everything and starts again.
</details>

## Quick revision

- nginx -t, reload, error.log.
