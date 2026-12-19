# File System & Navigation

> **Level:** Beginner · Everything in Linux lives under a single root / (Filesystem Hierarchy Standard).

## In one line

Everything in Linux lives under a single root / (Filesystem Hierarchy Standard).

## Real-life analogy

Think of the Linux shell like a chef's sharp knife: a few short moves get work done faster than clicking through ten menus.

## Why it exists

- **Without it:** Without **File System & Navigation**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Everything in Linux lives under a single root / (Filesystem Hierarchy Standard).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **/ (root)** → **/etc** (`/etc`): nginx config, SSH settings and the systemd unit for order-service.
2. **/ (root)** → **/var/log** (`/var`): Logs (/var/log/nginx, journal) and MySQL data (/var/lib/mysql).
3. **/ (root)** → **/opt**, **/proc** (`/opt and /proc`): The app jar lives in /opt/order-service; /proc shows live processes, like the Java PID's memory.

## Small example

```bash
pwd && ls -lah /var/log
mkdir -p app/config && cp -r src/ dest/
ln -s /opt/app-2.0.jar /opt/app-current.jar   # symbolic link
df -h                                         # disk space per mount
du -sh * | sort -h                            # size of each folder here
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

When you **SSH into an EC2 server or inspect a Docker container** to debug a failing API, you run this directly.

## Common mistakes

- Skipping the basics of **File System & Navigation** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **File System & Navigation** locally.
- Copying a snippet from the internet without checking how **File System & Navigation** behaves under real production load.

## Interview corner

<details><summary>What is the difference between df and du?</summary>
df reports filesystem-level free/used disk space (fast, reads superblock). du walks directories to calculate space used by specific files.
</details>

<details><summary>Explain File System & Navigation in simple words.</summary>
Everything in Linux lives under a single root / (Filesystem Hierarchy Standard). Think of it like this: Think of the Linux shell like a chef's sharp knife, a few short moves get work done faster than clicking through ten menus.
</details>

<details><summary>When would you use File System & Navigation in a real backend project?</summary>
When you SSH into an EC2 server or inspect a Docker container to debug a failing API, you run this directly. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Everything in Linux lives under a single root / (Filesystem Hierarchy Standard).
- /etc = config, /var/log = logs, /proc = live processes, /tmp = scratch.
- df -h (disk free), du -sh * (folder sizes), ls -lah (all + human sizes).
- A hard link shares the same inode and stays valid if the original name is deleted; a symlink (ln -s) breaks if the target moves.
- **Watch out:** Skipping the basics of File System & Navigation and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Path | Purpose |
|---|---|
| `/etc` | System & app configuration files |
| `/var/log` | Log files (NGINX, syslog, auth) |
| `/opt` | Optional/third-party apps (e.g. your JARs) |
| `/usr/bin` | User commands and binaries |
| `/tmp` | Temporary files (cleared on reboot) |
| `/proc` | Virtual filesystem exposing live process & kernel info |
| `/home` | User home directories (`~`) |

</details>
