# @Async and @Scheduled

> **Level:** Intermediate · Send the receipt email without making Ravi wait, and cancel unpaid orders every minute.

## In one line

`@EnableAsync` + `@Async` runs a method on a thread pool and returns immediately (optionally a `CompletableFuture`); `@EnableScheduling` + `@Scheduled` runs a method on a fixed rate, fixed delay or cron.

## Real-life analogy

@Async is handing a parcel to a courier and carrying on with your work. @Scheduled is the alarm that reminds the shop to clean the kitchen every night at 11.

## Why it exists

Slow side work (emails, PDFs, calls to third parties) shouldn't hold the HTTP thread. Periodic jobs (expire holds, send reports) need a timer inside the app.

## How it works

- @Async works through a proxy: calling it from the same class runs synchronously.
- Return `void` or `CompletableFuture<T>`. Exceptions from void methods go to an `AsyncUncaughtExceptionHandler`.
- Spring Boot creates a `ThreadPoolTaskExecutor` (bean `applicationTaskExecutor`) configurable with `spring.task.execution.pool.*`. Define your own executor per workload.
- @Scheduled: `fixedRate` (start every N ms), `fixedDelay` (N ms after the previous run ends), `cron` (6 fields: second minute hour day month weekday), `zone`.
- Scheduler pool size defaults to 1: one slow job delays the others. Set `spring.task.scheduling.pool.size`.
- With several pods every pod runs the job: use ShedLock (see Production Backend Patterns) or a single scheduler.

## Small example

```java
@Configuration
@EnableAsync
@EnableScheduling
class AsyncConfig {
    @Bean("mailExecutor")
    ThreadPoolTaskExecutor mailExecutor() {
        var ex = new ThreadPoolTaskExecutor();
        ex.setCorePoolSize(4);
        ex.setMaxPoolSize(8);
        ex.setQueueCapacity(500);
        ex.setThreadNamePrefix("mail-");
        ex.setRejectedExecutionHandler(new ThreadPoolExecutor.CallerRunsPolicy());
        ex.initialize();
        return ex;
    }
}

@Service
class ReceiptMailer {
    @Async("mailExecutor")
    public CompletableFuture<Void> send(long orderId) {
        mail.send(render(orderId));            // takes 800 ms, caller doesn't wait
        return CompletableFuture.completedFuture(null);
    }
}

@Component
class HoldExpiryJob {
    @Scheduled(fixedDelay = 60_000)
    void expireUnpaid() {
        int n = orders.cancelUnpaidOlderThan(Duration.ofMinutes(10));
        log.info("cancelled {} unpaid orders", n);
    }

    @Scheduled(cron = "0 0 23 * * *", zone = "Asia/Kolkata")
    void dailySalesReport() { reports.sendDaily(); }
}
```

## Hands-on: more code and commands

```yaml
spring:
  task:
    execution:
      pool: { core-size: 8, max-size: 16, queue-capacity: 1000 }
      thread-name-prefix: async-
    scheduling:
      pool: { size: 4 }
      thread-name-prefix: sched-
```

```java
// Pass MDC (traceId) into async threads
ex.setTaskDecorator(r -> {
    Map<String, String> ctx = MDC.getCopyOfContextMap();
    return () -> { try { if (ctx != null) MDC.setContextMap(ctx); r.run(); } finally { MDC.clear(); } };
});
```

## Real project use

- Receipt emails, invoice PDFs, push notifications after an order.
- Expiring seat or stock holds, nightly reports, cache warm-up.

## Common mistakes

- Self-invocation, so @Async silently runs synchronously.
- Unbounded queues hiding overload until memory runs out.
- @Async on a method that needs the caller's transaction (it runs in another thread, outside it).
- One scheduler thread for many jobs.
- Running a "once per day" job on 6 pods.

## Interview corner

<details><summary>fixedRate vs fixedDelay?</summary>

fixedRate starts every N ms regardless of the last run's duration (runs can queue up). fixedDelay waits N ms after the previous run finishes.
</details>

<details><summary>Why did my @Async method run on the request thread?</summary>

It was called from inside the same class, so the proxy was skipped, or @EnableAsync is missing, or the method is not public.
</details>

## Quick revision

- @EnableAsync, @Async with a named bounded executor, CompletableFuture.
- @EnableScheduling, fixedRate, fixedDelay, cron with zone.
- Proxy rules, pool sizes, ShedLock for many pods.
