# Reading & Inspecting Logs

> **Level:** Beginner · Tail live logs, filter systemd journals by time and severity, and inspect rotated gzipped archives without filling disk.

## In one line

Tail live logs, filter systemd journals by time and severity, and inspect rotated gzipped archives without filling disk.

## Real-life analogy

Think of it like a CCTV camera and bell in a jewellery shop. The bell rings the moment a door is forced, and the recording shows exactly what happened.

## Why it exists

- **Without it:** Without **Reading & Inspecting Logs**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Tail live logs, filter systemd journals by time and severity, and inspect rotated gzipped archives without filling disk.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **order-service** → **app.log** (`append lines`): The app writes about 2 GB of logs a day on a busy weekend.
2. **app.log** → **logrotate** (`midnight rotate`): logrotate renames and compresses yesterday's log to about 200 MB.
3. **logrotate** → **app.log.1.gz** (`delete older than 14 days`): Disk use stays flat. Search old days with zgrep.

## Small example

```bash
tail -f -n 100 /var/log/nginx/error.log        # follow live
less +G /var/log/syslog                        # open at bottom, search with / or ?
zgrep -i "timeout" /var/log/app.log.*.gz       # search compressed logs
journalctl -u orders -p err --since today      # systemd errors only
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

When you **SSH into an EC2 server or inspect a Docker container** to debug a failing API, you run this directly.

## Common mistakes

- Never open a 10 GB log file in vim/nano: it can exhaust RAM. Use `less`, `tail`, `grep`, or `journalctl` instead.
- Skipping the basics of **Reading & Inspecting Logs** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Reading & Inspecting Logs** locally.

## Interview corner

<details><summary>Why is logrotate essential on Linux servers?</summary>
It automatically rotates, compresses and deletes old log files so runaway logs don't fill 100% of disk space and crash the database or OS.
</details>

<details><summary>Explain Reading & Inspecting Logs in simple words.</summary>
Tail live logs, filter systemd journals by time and severity, and inspect rotated gzipped archives without filling disk. Think of it like this: Think of it like a CCTV camera and bell in a jewellery shop.
</details>

<details><summary>When would you use Reading & Inspecting Logs in a real backend project?</summary>
When you SSH into an EC2 server or inspect a Docker container to debug a failing API, you run this directly. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Tail live logs, filter systemd journals by time and severity, and inspect rotated gzipped archives without filling disk.
- tail -f (live) · less +G (scroll huge files) · zgrep (gzipped) · journalctl -u <svc>.
- Never open a 10 GB log file in vim/nano: it can exhaust RAM. Use `less`, `tail`, `grep`, or `journalctl` instead.
- **Watch out:** Never open a 10 GB log file in vim/nano, it can exhaust RAM.
- **In the animation:** starts with `append lines` and finishes at `prune > 14d`.
