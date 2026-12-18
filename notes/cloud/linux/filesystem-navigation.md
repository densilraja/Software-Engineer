# File System & Navigation

> Everything in Linux lives under a single root `/` (Filesystem Hierarchy Standard). Know where configs, logs, binaries and kernel info live.

## Key directories

| Path | Purpose |
|---|---|
| `/etc` | System & app configuration files |
| `/var/log` | Log files (NGINX, syslog, auth) |
| `/opt` | Optional/third-party apps (e.g. your JARs) |
| `/usr/bin` | User commands and binaries |
| `/tmp` | Temporary files (cleared on reboot) |
| `/proc` | Virtual filesystem exposing live process & kernel info |
| `/home` | User home directories (`~`) |

## Runnable example

```bash
pwd && ls -lah /var/log
mkdir -p app/config && cp -r src/ dest/
ln -s /opt/app-2.0.jar /opt/app-current.jar   # symbolic link
df -h                                         # disk space per mount
du -sh * | sort -h                            # size of each folder here
```

## Common pitfalls (watch out)

- **Watch out:** A hard link shares the same inode and stays valid if the original name is deleted; a symlink (ln -s) breaks if the target moves.

## Interview questions

<details><summary>What is the difference between `df` and `du`?</summary>
`df` reports filesystem-level free/used disk space (fast, reads superblock). `du` walks directories to calculate space used by specific files.
</details>

## Quick recap

- /etc = config, /var/log = logs, /proc = live processes, /tmp = scratch.
- df -h (disk free), du -sh * (folder sizes), ls -lah (all + human sizes).
