# Thread Dumps (jstack & Starvation)

> **Level:** Intermediate · A thread dump is a snapshot of every Java thread's exact stack trace right now — the fastest way to catch deadlocks, blocked DB pools, and hung HTTP calls.

## In one line

A thread dump is a snapshot of every Java thread's exact stack trace right now — the fastest way to catch deadlocks, blocked DB pools, and hung HTTP calls.

## Real-life analogy

Freezing a busy restaurant kitchen for one second and looking at every chef: if 19 out of 20 chefs are standing frozen staring at the same single microwave (`WAITING`), you immediately know why orders are late.

## Why it exists

- **Without it:** Your API stops responding while CPU is at 5%, and restarting the pod erases all evidence until it freezes again tomorrow.
- **With it:** Three thread dumps taken 5 seconds apart show the exact class and line number where all 200 Tomcat threads are stuck.

## How it works

Each numbered step below matches one move in the animation above.

1. **200 Tomcat Threads** → **Partner SMS API** (`socketRead()`): Partner API hangs; all 200 threads pile up with no read timeout.
2. **200 Tomcat Threads** → **jcmd Thread.print** (`dump x3 (5s)`): All 3 dumps show 200 threads stuck on SmsClient.java:48.
3. **200 Tomcat Threads** (`add 2s timeout`): Adding connect/read timeout frees threads immediately.

## Small example

```bash
# Capture 3 thread dumps 5 seconds apart (compare to see what is STUCK vs moving)
PID=$(jps | awk '/order-api/{print $1}')
for i in 1 2 3; do jcmd $PID Thread.print > dump_$i.txt; sleep 5; done
# Count threads by state (RUNNABLE, BLOCKED, WAITING, TIMED_WAITING)
grep "java.lang.Thread.State" dump_1.txt | sort | uniq -c
```

**Expected output:** Prints `198 TIMED_WAITING` parked in `HikariPool.getConnection` — immediately exposing connection pool starvation.

## Real project use

When our checkout API froze with 0% CPU during lunch rush, `jcmd Thread.print` showed all 200 Tomcat threads stuck in `RestTemplate.execute` calling a partner API that had no read timeout configured.

## Common mistakes

- Taking only ONE thread dump — always take 3 dumps 5 seconds apart so you can tell a momentarily busy method from a truly stuck thread.
- Restarting the frozen pod before capturing a thread dump (destroying the crime scene!).
- Forgetting HTTP client connect/read timeouts, which lets one slow external API tie up every Tomcat worker thread.

## Interview corner

<details><summary>What is the difference between `BLOCKED` and `WAITING` in a Java thread dump?</summary>
`BLOCKED` means waiting to enter a `synchronized` monitor lock held by another thread. `WAITING` / `TIMED_WAITING` means parked via `wait()`, `LockSupport.park()`, `join()`, or `Future.get()` (e.g. HikariCP pool wait).
</details>

<details><summary>How does `jstack` report a deadlock?</summary>
At the very bottom of the dump, it prints `Found one Java-level deadlock:` along with the exact two threads and the two lock addresses each is holding and waiting on.
</details>

<details><summary>Why take 3 thread dumps 5 seconds apart?</summary>
A single snapshot could catch a healthy thread mid-query. If the same thread sits on the exact same line across all 3 dumps, it is genuinely hung.
</details>

## Quick revision

- **Capture command:** `jcmd <pid> Thread.print` or `jstack <pid>` (always take 3 dumps, 5s apart).
- **Before restarting:** Always grab a thread dump before killing a hung pod.
- **BLOCKED:** Waiting for a `synchronized` lock; check the lock owner thread.
- **TIMED_WAITING in HikariPool:** Connection pool exhausted (slow SQL or leaked connection).
- **Deadlock section:** Jump to the bottom of the dump — JVM detects and prints deadlocks automatically.
