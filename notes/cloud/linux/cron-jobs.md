# Cron Jobs & Scheduling

> **Level:** Intermediate · Cron runs commands on a recurring schedule defined by five fields: minute, hour, day-of-month, month, day-of-week.

## In one line

Cron runs commands on a recurring schedule defined by five fields: minute, hour, day-of-month, month, day-of-week.

## Real-life analogy

Cron is the alarm clock on your phone set to 'ring every weekday at 7:00 AM', except instead of waking you up, it runs a backup script.

## Why it exists

- **Without it:** Without **Cron Jobs & Scheduling**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Cron runs commands on a recurring schedule defined by five fields: minute, hour, day-of-month, month, day-of-week.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **crond** → **flock** (`30 2 * * *`): cron starts the job at 2:30 AM, when order traffic is lowest.
2. **flock** → **backup.sh** (`lock taken`): flock makes sure last night's run is not still going, so two backups never overlap.
3. **backup.sh** → **backup.log** (`write output to backup.log`): The dump goes to S3 and the log says how big and how long.

## Small example

```bash
crontab -e                                  # edit your crontab
# Every day at 02:30 AM
30 2 * * * /opt/scripts/backup.sh >> /var/log/backup.log 2>&1
# Every 15 minutes
*/15 * * * * /usr/bin/curl -fsS https://hc-ping.com/abc
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

When you **SSH into an EC2 server or inspect a Docker container** to debug a failing API, you run this directly.

## Common mistakes

- Skipping the basics of **Cron Jobs & Scheduling** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Cron Jobs & Scheduling** locally.
- Copying a snippet from the internet without checking how **Cron Jobs & Scheduling** behaves under real production load.

## Interview corner

<details><summary>How do you prevent two runs of a slow cron job from overlapping?</summary>
Wrap the command with flock -n /tmp/job.lock /opt/job.sh so a second instance exits immediately if the first is still running.
</details>

<details><summary>Explain Cron Jobs & Scheduling in simple words.</summary>
Cron runs commands on a recurring schedule defined by five fields: minute, hour, day-of-month, month, day-of-week. Think of it like this: Cron is the alarm clock on your phone set to 'ring every weekday at 7:00 AM', except instead of waking you up, it runs a backup script.
</details>

<details><summary>When would you use Cron Jobs & Scheduling in a real backend project?</summary>
When you SSH into an EC2 server or inspect a Docker container to debug a failing API, you run this directly. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Cron runs commands on a recurring schedule defined by five fields: minute, hour, day-of-month, month, day-of-week.
- m h dom mon dow (e.g. `0 9 * * 1-5` = weekdays at 9 AM).
- Use absolute paths, log `>> file 2>&1`, and guard with `flock`.
- Cron runs with a tiny default PATH (no /usr/local/bin): always use full paths to binaries and scripts, and redirect stdout/stderr to a log file.
- **Watch out:** Skipping the basics of Cron Jobs & Scheduling and jumping straight into advanced tuning before measuring.
