# Linux Commands for Engineers

> The OS concepts (processes, threads, scheduling, memory, files, I/O) become real through Linux commands. These are the ones you'll use on servers and in containers.

## Processes & threads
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

## CPU & load
```bash
uptime                       # load average 1/5/15 min (compare with CPU count)
nproc                        # number of CPUs
lscpu
mpstat -P ALL 1              # per-CPU usage (sysstat)
vmstat 1                     # r (run queue), cs (context switches), us/sy/wa
pidstat -w -p 4242 1         # voluntary/involuntary context switches
```

## Memory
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

## Disk & files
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

## Permissions & users
```bash
ls -l                       # -rwxr-x--- owner/group/others
chmod 750 deploy.sh         chmod u+x deploy.sh
chown app:app /opt/orders -R
id                          whoami        sudo -u app id
umask
useradd -r -s /sbin/nologin app
```

## Text & logs
```bash
tail -f /var/log/app.log
grep -n "ERROR" app.log | tail
grep -c "HTTP/1.1\" 500" access.log
awk '{print $9}' access.log | sort | uniq -c | sort -rn     # count status codes
sed -n '100,120p' app.log
less +F app.log
journalctl -u orders -f --since "10 min ago"
```

## Services (systemd)
```bash
systemctl status orders
systemctl start|stop|restart|reload orders
systemctl enable --now orders
systemctl list-units --type=service --state=failed
systemctl cat orders                   # unit file
```

## System calls & tracing
```bash
strace -f -e trace=network,file -p 4242     # which syscalls a process makes
strace -c ls                                  # syscall summary
ltrace ./app                                  # library calls
perf top                                      # CPU hotspots
cat /proc/4242/limits
```

## Interview questions
<details><summary>Load average is 8 on a 4-core box. What does it mean?</summary>On average 8 tasks were running or waiting (runnable or in uninterruptible I/O), about twice the CPU capacity. Check vmstat (r and wa), top, and iostat to see whether it's CPU or I/O bound.</details>
<details><summary>Disk is full but du doesn't show large files. Why?</summary>A process is still holding a deleted file open. lsof +L1 finds it; restart the process or truncate the file descriptor.</details>
<details><summary>What is a zombie process?</summary>A process that exited but whose parent hasn't read its exit status (state Z). It uses no resources except a process table slot; fix the parent or kill it so init reaps the child.</details>

## Quick recap
ps/top/kill for processes, uptime/vmstat/mpstat for CPU, free/dmesg for memory, df/du/iostat/lsof for disk, chmod/chown for permissions, systemctl/journalctl for services, strace for syscalls.
