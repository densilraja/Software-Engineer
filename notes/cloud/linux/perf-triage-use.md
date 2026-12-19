# Linux Performance Triage (USE Method)

> **Level:** Advanced · Follow Brendan Gregg's 60-second checklist (Utilization, Saturation, Errors) using `uptime`, `dmesg`, `vmstat`, `iostat`, `free`, and `sar` to spot whether CPU, RAM, Disk, or Network is the bottleneck.

## In one line

Follow Brendan Gregg's 60-second checklist (Utilization, Saturation, Errors) using `uptime`, `dmesg`, `vmstat`, `iostat`, `free`, and `sar` to spot whether CPU, RAM, Disk, or Network is the bottleneck.

## Real-life analogy

When a car slows down, a mechanic checks 4 gauges in 60 seconds: engine RPM (`CPU`), coolant (`RAM`), tire drag (`Disk I/O`), and fuel line (`Network`).

## Why it exists

- **Without it:** You stare at `top` for 20 minutes guessing why requests are slow when `dmesg` already printed `Out of memory: Killed process java` 5 minutes ago.
- **With it:** In 60 seconds you know the exact saturated resource and jump straight to the fix.

## How it works

Each numbered step below matches one move in the animation above.

1. **1. dmesg -T** → **2. vmstat 1** (`no OOM`): dmesg shows no kernel OOM kills.
2. **2. vmstat 1** → **3. iostat -xz** (`wa = 72%`): vmstat reveals CPU waiting 72% on disk I/O.
3. **3. iostat -xz** → **Root Cause** (`%util = 99%`): iostat confirms EBS gp3 IOPS maxed out -> bump IOPS online.

## Small example

```bash
uptime                       # 1) load averages vs CPU cores (nproc)
dmesg -T | tail -20          # 2) kernel errors & OOM killer events!
vmstat 1 5                   # 3) r (run queue), si/so (swap!), wa (I/O wait)
iostat -xz 1 3               # 4) disk await latency & %util
free -m                      # 5) real available RAM (ignore buff/cache!)
```

**Expected output:** `vmstat` shows `wa = 68%` and `iostat` shows `await = 120ms, %util = 99%` — proving disk I/O saturation, not CPU.

## Real project use

During a nightly analytics export on our Postgres EC2 host, `vmstat 1` showed `wa = 72%` and `iostat` showed EBS IOPS maxed out — moving the export to a read replica fixed prod latency immediately.

## Common mistakes

- Panicking because `free -m` shows low `free` RAM — Linux uses spare RAM as fast disk cache! Always read the **`available`** column.
- Forgetting to check `dmesg -T | grep -i oom` when a service mysteriously disappears without leaving an app log.
- Running `strace -p <pid>` blindly on a busy prod server (it slows syscalls down significantly — use briefly or prefer `perf`/`eBPF`).

## Interview corner

<details><summary>What is the USE method in performance analysis?</summary>
For every resource (CPU, memory, disk, network), check **Utilization** (% busy), **Saturation** (queue length / waiting work), and **Errors** (hardware/kernel/drop counts).
</details>

<details><summary>What does high `wa` (iowait) in `top`/`vmstat` mean?</summary>
CPU cores are sitting idle waiting for slow disk or EBS I/O to finish — check `iostat -xz 1`.
</details>

<details><summary>What does a Linux load average of 8.0 mean on a 4-core vs 16-core machine?</summary>
On 4 cores, 8.0 means severe saturation (2× runnable/waiting tasks per core). On 16 cores, 8.0 is only ~50% busy.
</details>

## Quick revision

- **USE method:** Check Utilization, Saturation, and Errors for CPU, RAM, Disk, and Network.
- **dmesg -T:** Always check first for kernel OOM kills and hardware/disk errors.
- **vmstat 1:** Watch `r` (CPU queue), `si/so` (swapping), and `wa` (disk I/O wait).
- **free -m:** Look at `available` memory, NOT `free` (Linux caches files in unused RAM).
- **iostat -xz 1:** Shows disk `await` (ms) and `%util` to confirm I/O bottlenecks.
