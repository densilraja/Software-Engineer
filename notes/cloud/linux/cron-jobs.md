# Cron Jobs & Scheduling

> Cron runs commands on a recurring schedule defined by five fields: minute, hour, day-of-month, month, day-of-week.

## 5-field syntax

```text
┌───────── minute (0-59)
│ ┌─────── hour (0-23)
│ │ ┌───── day of month (1-31)
│ │ │ ┌─── month (1-12)
│ │ │ │ ┌─ day of week (0-7, Sun=0 or 7)
* * * * *  command
```

## Runnable example

```bash
crontab -e                                  # edit your crontab
# Every day at 02:30 AM
30 2 * * * /opt/scripts/backup.sh >> /var/log/backup.log 2>&1
# Every 15 minutes
*/15 * * * * /usr/bin/curl -fsS https://hc-ping.com/abc
```

## Common pitfalls (watch out)

- **Watch out:** Cron runs with a tiny default PATH (no /usr/local/bin) — always use full paths to binaries and scripts, and redirect stdout/stderr to a log file.

## Interview questions

<details><summary>How do you prevent two runs of a slow cron job from overlapping?</summary>
Wrap the command with `flock -n /tmp/job.lock /opt/job.sh` so a second instance exits immediately if the first is still running.
</details>

## Quick recap

- m h dom mon dow (e.g. `0 9 * * 1-5` = weekdays at 9 AM).
- Use absolute paths, log `>> file 2>&1`, and guard with `flock`.
