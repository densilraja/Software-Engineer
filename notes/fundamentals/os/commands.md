# Linux Commands for Engineers

> **Level:** Beginner · The OS concepts (processes, threads, scheduling, memory, files, I/O) become real through Linux commands.

## In one line

The OS concepts (processes, threads, scheduling, memory, files, I/O) become real through Linux commands.

## Real-life analogy

Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two seconds.

## Why it exists

- **Without it:** Without **Linux Commands for Engineers**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** The OS concepts (processes, threads, scheduling, memory, files, I/O) become real through Linux commands.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **ssh / SSM** → **CPU** (`uptime → load 9 on 4 cores`): High load: CPU or I/O?
2. **ssh / SSM** → **Memory** (`free -h → available ok`): Not memory.
3. **ssh / SSM** → **Disk** (`vmstat wa=60%, df -h → / 100%`): High I/O wait and a full disk.
4. **ssh / SSM** → **Process** (`du -sh /var/log/*; lsof +L1`): Find who is writing / holding deleted files.
5. **Disk** → **Root cause** (`huge debug log`): Rotate/truncate logs, fix log level, add logrotate.

## Small example

```bash
tail -f /var/log/app.log
grep -n "ERROR" app.log | tail
grep -c "HTTP/1.1\" 500" access.log
awk '{print $9}' access.log | sort | uniq -c | sort -rn     # count status codes
sed -n '100,120p' app.log
less +F app.log
journalctl -u orders -f --since "10 min ago"
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Processes & threads

```bash
ps aux --sort=-%cpu | head                # top CPU processes
ps -ef | grep java
ps -o pid,ppid,stat,ni,pri,cmd -p 4242    # state (R,S,D,Z,T), nice, priority
ps -T -p 4242                             # threads of a process
pstree -p 1 | head
top            # P sort by CPU, M by memory, H show threads, 1 per-CPU
htop
pgrep -fl orders
kill 4242          # SIGTERM (graceful)
kill -9 4242       # SIGKILL (cannot be caught)
kill -l            # list signals
nice -n 10 ./batch.sh      renice +5 -p 4242      # scheduling priority
nohup ./job.sh > job.log 2>&1 &     jobs     fg %1     bg %1
```

## Real project use

When a **production Spring Boot server** suddenly hits 100% CPU or runs out of RAM at 2 AM, this explains what the kernel is doing.

## Common mistakes

- Skipping the basics of **Linux Commands for Engineers** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Linux Commands for Engineers** locally.
- Copying a snippet from the internet without checking how **Linux Commands for Engineers** behaves under real production load.

## Interview corner

<details><summary>Load average is 8 on a 4-core box. What does it mean?</summary>
On average 8 tasks were running or waiting (runnable or in uninterruptible I/O), about twice the CPU capacity. Check vmstat (r and wa), top, and iostat to see whether it's CPU or I/O bound.
</details>

<details><summary>Disk is full but du doesn't show large files. Why?</summary>
A process is still holding a deleted file open. lsof +L1 finds it; restart the process or truncate the file descriptor.
</details>

<details><summary>What is a zombie process?</summary>
A process that exited but whose parent hasn't read its exit status (state Z). It uses no resources except a process table slot; fix the parent or kill it so init reaps the child.
</details>

## Quick revision

- **What it is:** The OS concepts (processes, threads, scheduling, memory, files, I/O) become real through Linux commands.
- **Watch out:** Skipping the basics of Linux Commands for Engineers and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `uptime → load 9 on 4 cores` and finishes at `huge debug log`.
- **Remember the analogy:** Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every…
- Practice **Linux Commands for Engineers** once with a small snippet before moving to the next lesson.

## Full command reference

```bash
uptime                       # load average 1/5/15 min (compare with CPU count)
nproc                        # number of CPUs
lscpu
mpstat -P ALL 1              # per-CPU usage (sysstat)
vmstat 1                     # r (run queue), cs (context switches), us/sy/wa
pidstat -w -p 4242 1         # voluntary/involuntary context switches
```

```bash
free -h                      # used, free, buff/cache, available
cat /proc/meminfo | head
vmstat -s
cat /proc/4242/status | grep -E 'VmRSS|VmSize|Threads'
pmap -x 4242 | tail -1
dmesg -T | grep -i -E 'killed process|out of memory'   # OOM killer
swapon --show
cat /sys/fs/cgroup/memory.max            # container memory limit (cgroup v2)
```

```bash
df -h                        # free space per filesystem
df -i                        # inodes
du -sh /var/log/* | sort -h | tail
lsblk
iostat -xz 1                 # disk utilization, await
lsof -p 4242 | wc -l         # open files of a process
lsof +L1                     # deleted-but-open files still using disk
ulimit -n                    # max open files
find / -xdev -size +500M -type f 2>/dev/null
stat file.txt                # inode, permissions, timestamps
ln -s target link            # symlink     ln target hardlink
```

```bash
ls -l                       # -rwxr-x--- owner/group/others
chmod 750 deploy.sh         chmod u+x deploy.sh
chown app:app /opt/orders -R
id                          whoami        sudo -u app id
umask
useradd -r -s /sbin/nologin app
```

```bash
tail -f /var/log/app.log
grep -n "ERROR" app.log | tail
grep -c "HTTP/1.1\" 500" access.log
awk '{print $9}' access.log | sort | uniq -c | sort -rn     # count status codes
sed -n '100,120p' app.log
less +F app.log
journalctl -u orders -f --since "10 min ago"
```

```bash
systemctl status orders
systemctl start|stop|restart|reload orders
systemctl enable --now orders
systemctl list-units --type=service --state=failed
systemctl cat orders                   # unit file
```

```bash
strace -f -e trace=network,file -p 4242     # which syscalls a process makes
strace -c ls                                  # syscall summary
ltrace ./app                                  # library calls
perf top                                      # CPU hotspots
cat /proc/4242/limits
```
