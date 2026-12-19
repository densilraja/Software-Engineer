# Disk, Mounts, LVM & Inodes

> **Level:** Intermediate · Grow a full cloud disk live without downtime using LVM/growpart, persist mounts in `/etc/fstab`, and check `df -i` when disk says 50% free yet writes fail with 'No space left'.

## In one line

Grow a full cloud disk live without downtime using LVM/growpart, persist mounts in `/etc/fstab`, and check `df -i` when disk says 50% free yet writes fail with 'No space left'.

## Real-life analogy

Disk space (`df -h`) is how many pages are left in a register. **Inodes** (`df -i`) are how many index-card slots exist — if you create 5 million tiny 1-byte files, you run out of slots even with half the pages blank!

## Why it exists

- **Without it:** Your production EC2 disk hits 100% during peak traffic, Postgres crashes, and you don't know how to expand the EBS volume without rebooting.
- **With it:** You resize EBS in AWS, run `growpart` + `resize2fs`/`xfs_growfs` live in 10 seconds with zero downtime.

## How it works

Each numbered step below matches one move in the animation above.

1. **AWS EBS** → **growpart** (`modify volume`): Expand EBS volume online in AWS console or CLI.
2. **growpart** → **resize2fs / XFS** (`growpart + resize2fs`): Partition and ext4/XFS expand immediately while apps keep writing.
3. **resize2fs / XFS** → **df -h** (`verified`): Disk drops from 98% to 49% with zero reboot.

## Small example

```bash
lsblk                                      # list disks & partitions
df -h && df -i                             # check BOTH bytes AND inodes!
# After expanding an AWS EBS volume in console, grow filesystem LIVE:
sudo growpart /dev/nvme0n1 1               # expand partition 1
sudo resize2fs /dev/nvme0n1p1              # ext4 (or: sudo xfs_growfs / for XFS)
```

**Expected output:** `Filesystem at /dev/nvme0n1p1 is now 26214400 blocks long` — expanded from 50 GB to 100 GB with zero downtime.

## Real project use

When a runaway debug job created 2 million tiny temp files on `/var`, `df -h` showed 40% free while Nginx threw `No space left on device`. Running `df -i` showed `100% IUse` immediately.

## Common mistakes

- Checking only `df -h` and ignoring `df -i` (inodes) when seeing `No space left on device`.
- Editing `/etc/fstab` without running `sudo mount -a` to test it — a typo in `/etc/fstab` can stop the Linux server from booting!
- Deleting a huge open log file with `rm` and wondering why `df -h` didn't drop — the running process still holds the file descriptor (`lsof +L1`); truncate with `: > app.log` or restart the process.

## Interview corner

<details><summary>Why does `df -h` still show 100% full right after you `rm` a 20 GB log file?</summary>
The app process still holds an open file descriptor to the deleted inode (`lsof +L1` shows `(deleted)`). Space is freed only when the process closes it (restart/reload) or if you truncated it with `truncate -s 0 file.log`.
</details>

<details><summary>What is LVM (Logical Volume Manager)?</summary>
A flexible layer between physical disks and filesystems letting you pool multiple disks into a Volume Group and resize Logical Volumes online.
</details>

<details><summary>How can a disk report 'No space left on device' when `df -h` says 40 GB free?</summary>
Inode exhaustion (`df -i` is at 100%) caused by millions of tiny files (e.g. session/cache/temp files).
</details>

## Quick revision

- **df -h & df -i:** Always check BOTH disk space (`-h`) and inode count (`-i`).
- **Live EBS expand:** Resize in AWS → `growpart` → `resize2fs` (ext4) or `xfs_growfs` (XFS).
- **Deleted open file:** `lsof +L1` finds deleted files still holding disk space; truncate with `: > file`.
- **/etc/fstab:** Persists mounts across reboots — always test with `sudo mount -a`.
- **LVM:** Lets you add disks and grow logical volumes online without moving data.
