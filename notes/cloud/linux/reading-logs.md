# Reading & Inspecting Logs

> Tail live logs, filter systemd journals by time and severity, and inspect rotated gzipped archives without filling disk.

## Runnable example

```bash
tail -f -n 100 /var/log/nginx/error.log        # follow live
less +G /var/log/syslog                        # open at bottom, search with / or ?
zgrep -i "timeout" /var/log/app.log.*.gz       # search compressed logs
journalctl -u orders -p err --since today      # systemd errors only
```

## Common pitfalls (watch out)

- **Watch out:** Never open a 10 GB log file in vim/nano — it can exhaust RAM. Use `less`, `tail`, `grep`, or `journalctl` instead.

## Interview questions

<details><summary>Why is `logrotate` essential on Linux servers?</summary>
It automatically rotates, compresses and deletes old log files so runaway logs don't fill 100% of disk space and crash the database or OS.
</details>

## Quick recap

- tail -f (live) · less +G (scroll huge files) · zgrep (gzipped) · journalctl -u <svc>.
