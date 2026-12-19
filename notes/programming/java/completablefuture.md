# CompletableFuture in Depth

> **Level:** Advanced · Build Ravi's order screen from 3 services in parallel, with a fallback when one is slow.

## In one line

`CompletableFuture` is a promise you can chain (`thenApply`, `thenCompose`), combine (`thenCombine`, `allOf`, `anyOf`), recover (`exceptionally`, `handle`) and bound (`orTimeout`, `completeOnTimeout`), running each stage on an executor you choose.

## Real-life analogy

Ordering at a food court: you place three orders at three stalls at once, get buzzers, and sit down. When all buzzers ring you eat. If one stall is too slow you take a sandwich instead.

## Why it exists

`Future.get()` blocks and can't be chained. Calling 3 services one after another takes the sum of their times; in parallel it takes the slowest.

## How it works

| Method | Use |
|---|---|
| supplyAsync(fn, executor) | start async work that returns a value |
| thenApply(fn) | map the result (T to U) |
| thenCompose(fn) | chain another async call (flatMap) |
| thenCombine(other, fn) | combine two independent results |
| allOf(...) / anyOf(...) | wait for all / the first |
| exceptionally(fn) | fallback value on failure |
| handle((v, ex) -> ...) | see value or error, return something |
| whenComplete | side effect (logging), passes result through |
| orTimeout(d) / completeOnTimeout(v, d) | fail or use a default after a timeout |
| join() / get() | block for the result (join throws unchecked) |

Threads: `xxxAsync` without an executor uses `ForkJoinPool.commonPool()` (shared, sized to CPU count; bad for blocking I/O). Non-async `thenApply` runs on whichever thread completed the previous stage. Always pass your own executor for I/O.

Exceptions are wrapped in `CompletionException`; `join()` rethrows it.

## Small example

```java
import java.util.concurrent.*;

public class OrderScreen {
    static String sleepy(String v, long ms) {
        try { Thread.sleep(ms); } catch (InterruptedException e) { Thread.currentThread().interrupt(); }
        return v;
    }
    public static void main(String[] args) {
        ExecutorService io = Executors.newFixedThreadPool(4);
        long start = System.currentTimeMillis();
        var order  = CompletableFuture.supplyAsync(() -> sleepy("order 48213", 120), io);
        var rider  = CompletableFuture.supplyAsync(() -> sleepy("rider Suresh, 6 min", 150), io);
        var offers = CompletableFuture.supplyAsync(() -> sleepy("20% off", 3_000), io)
                .completeOnTimeout("no offers", 200, TimeUnit.MILLISECONDS);
        String screen = order.thenCombine(rider, (o, r) -> o + " | " + r)
                .thenCombine(offers, (s, f) -> s + " | " + f)
                .join();
        System.out.println(screen);
        System.out.println(System.currentTimeMillis() - start < 1_000 ? "fast (parallel + timeout)" : "slow");
        io.shutdownNow();
    }
}
```

Expected output:

```text
order 48213 | rider Suresh, 6 min | no offers
fast (parallel + timeout)
```

## Hands-on: more code and commands

```java
// thenCompose: the second call needs the first result
CompletableFuture<Rider> rider = orderClient.getAsync(id)
    .thenCompose(o -> riderClient.getAsync(o.riderId()));

// allOf for a list
List<CompletableFuture<Price>> calls = dishIds.stream()
    .map(d -> CompletableFuture.supplyAsync(() -> priceClient.get(d), io))
    .toList();
List<Price> prices = CompletableFuture.allOf(calls.toArray(CompletableFuture[]::new))
    .thenApply(v -> calls.stream().map(CompletableFuture::join).toList())
    .join();

// Recover and log
CompletableFuture<Offers> offers = offerClient.getAsync(userId)
    .orTimeout(300, TimeUnit.MILLISECONDS)
    .whenComplete((v, ex) -> { if (ex != null) log.warn("offers failed", ex); })
    .exceptionally(ex -> Offers.none());
```

## Real project use

- Aggregating several downstream services for one screen (BFF pattern).
- Parallel price or stock lookups for a cart.
- @Async methods returning CompletableFuture.

## Common mistakes

- Using the common pool for blocking HTTP or JDBC calls.
- Calling `join()` immediately after each `supplyAsync` (that's sequential again).
- No timeout, so one slow service hangs the request.
- Swallowing errors with `exceptionally` without logging.
- Confusing thenApply with thenCompose (you end up with a future of a future).

## Interview corner

<details><summary>thenApply vs thenCompose?</summary>

thenApply transforms the value with a normal function (T to U). thenCompose takes a function that returns another CompletableFuture and flattens it, for dependent async calls.
</details>

<details><summary>Which thread runs my callbacks?</summary>

Async variants run on the given executor (or the common pool). Non-async variants run on the thread that completed the previous stage, or the calling thread if it was already complete.
</details>

## Quick revision

- supplyAsync with your executor.
- thenApply, thenCompose, thenCombine, allOf.
- exceptionally, handle, whenComplete.
- orTimeout, completeOnTimeout; join at the end only.
