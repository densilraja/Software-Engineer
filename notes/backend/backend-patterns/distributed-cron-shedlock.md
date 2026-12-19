# Multi-Pod Cron (ShedLock & Spring Batch)

> **Level:** Beginner · When you run 5 replicas of a Spring Boot app, `@Scheduled` fires 5 times — wrap it in ShedLock (Redis/DB lock) or use a Kubernetes CronJob so it runs exactly once.

## In one line

When you run 5 replicas of a Spring Boot app, `@Scheduled` fires 5 times — wrap it in ShedLock (Redis/DB lock) or use a Kubernetes CronJob so it runs exactly once.

## Real-life analogy

If 5 roommates all set an alarm to turn off the milk stove at 7:00 AM, whoever grabs the kitchen key (`ShedLock`) first turns it off while the other 4 go back to sleep.

## Why it exists

- **Without it:** Your 'send daily order summary email' job runs 5 times at 8:00 AM, spamming every customer with 5 duplicate emails.
- **With it:** Pod 1 inserts a lock row in Postgres/Redis (`lock_until = now + 10m`); Pods 2–5 see the lock and skip cleanly.

## How it works

Each numbered step below matches one move in the animation above.

1. **Pod 1** → **shedlock table** (`INSERT lock`): Pod 1 acquires dailyPayoutJob for 15 minutes.
2. **Pod 2 & 3** → **shedlock table** (`already locked`): Pods 2 & 3 see valid lock_until and exit immediately.
3. **Pod 1** → **Payout Job** (`settle payouts`): Payouts run exactly once with zero duplicate transfers.

## Small example

```java
@Scheduled(cron = "0 0 2 * * *") // 2:00 AM daily
@SchedulerLock(name = "dailyPayoutJob", lockAtLeastFor = "2m", lockAtMostFor = "15m")
public void runDailyPayouts() {
  // Only ONE pod across the whole cluster enters here!
  payoutService.settlePendingOrders();
}
```

**Expected output:** Pod 1 acquires `shedlock.name = 'dailyPayoutJob'` and runs payouts; Pods 2–5 log nothing and skip.

## Real project use

In our food delivery backend, ShedLock guards the 5-minute 'cancel unpaid UPI orders older than 15m' job across 6 EKS pods — and heavy millions-of-rows settlements use **Spring Batch** (chunked reads/writes + restartability).

## Common mistakes

- Setting `lockAtMostFor` shorter than the job's real duration — if the job takes 12 min and the lock expires at 5 min, Pod 2 starts a duplicate run mid-way!
- Forgetting `lockAtLeastFor` on super-fast 1-second jobs — slight clock skew between pods can let Pod 2 run 2 seconds later.
- Thinking ShedLock is a full job orchestrator — for complex multi-step retries/chunking, use Spring Batch or K8s CronJobs.

## Interview corner

<details><summary>How does ShedLock work under the hood?</summary>
It uses a shared store (Postgres `shedlock` table with PRIMARY KEY on `name`, or Redis `SET NX PX`). Whichever pod atomically inserts/updates `lock_until` wins and executes; others skip.
</details>

<details><summary>When should you use a Kubernetes CronJob instead of `@Scheduled` + ShedLock?</summary>
When the job is heavy/bursty (e.g. nightly PDF reports or ML batch) — a K8s CronJob spawns a dedicated pod with its own CPU/RAM and deletes it when done, keeping API pods unaffected.
</details>

<details><summary>What does `lockAtLeastFor` prevent?</summary>
If a job finishes in 200ms and releases the lock immediately, another pod whose system clock is 1 second behind would acquire the lock and run the job a second time.
</details>

## Quick revision

- **Multi-pod trap:** Plain `@Scheduled` runs simultaneously on every replica pod.
- **ShedLock:** Uses a shared DB table or Redis key so only 1 pod executes the scheduled task.
- **lockAtMostFor:** Safety TTL in case the winning pod crashes mid-job (must exceed max runtime).
- **lockAtLeastFor:** Prevents clock-skew duplicate runs on very fast jobs.
- **Heavy batch jobs:** Prefer Spring Batch (chunking/restarts) or dedicated Kubernetes CronJobs.
