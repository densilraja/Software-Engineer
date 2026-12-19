# Atomics, CAS & LongAdder

> **Level:** Advanced · Count 10,000 orders per second from 200 threads without a lock.

## In one line

Atomic classes (`AtomicInteger`, `AtomicLong`, `AtomicReference`) use the CPU's compare-and-swap (CAS) instruction in a retry loop to update a value without locks; `LongAdder` spreads hot counters across cells to avoid CAS contention.

## Real-life analogy

CAS is a waiter who changes a table's status only if it still says what he last saw: "if table 6 is FREE, mark it TAKEN". If someone got there first, he looks again and retries.

## Why it exists

Locks make threads wait and switch context. For a single variable, CAS is faster and never blocks.

## How it works

- `compareAndSet(expected, new)`: atomically, if the current value equals expected, set new and return true; else return false.
- `incrementAndGet`, `updateAndGet(fn)`, `accumulateAndGet` are CAS loops.
- Under heavy contention many CAS attempts fail and retry; `LongAdder` keeps several cells and sums them on `sum()`. Writes are fast; reads are slightly stale-tolerant.
- ABA: value goes A to B to A; a CAS expecting A succeeds though things changed. Use `AtomicStampedReference` (value + version) when it matters.
- `VarHandle` (Java 9+) gives the same operations on normal fields.

## Small example

```java
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;

public class AtomicDemo {
    public static void main(String[] args) throws Exception {
        int[] plain = {0};
        AtomicInteger atomic = new AtomicInteger();
        LongAdder adder = new LongAdder();
        ExecutorService pool = Executors.newFixedThreadPool(8);
        for (int i = 0; i < 100_000; i++) {
            pool.submit(() -> { plain[0]++; atomic.incrementAndGet(); adder.increment(); });
        }
        pool.shutdown();
        pool.awaitTermination(10, TimeUnit.SECONDS);
        System.out.println("plain  = " + (plain[0] == 100_000 ? "100000" : "less than 100000 (lost updates)"));
        System.out.println("atomic = " + atomic.get());
        System.out.println("adder  = " + adder.sum());
    }
}
```

Expected output (plain usually loses updates):

```text
plain  = less than 100000 (lost updates)
atomic = 100000
adder  = 100000
```

## Hands-on: more code and commands

```java
// CAS loop by hand: keep the highest order total seen
AtomicLong maxTotal = new AtomicLong();
void record(long total) {
    long cur;
    do {
        cur = maxTotal.get();
        if (total <= cur) return;
    } while (!maxTotal.compareAndSet(cur, total));
}
// same thing, shorter
maxTotal.accumulateAndGet(total, Math::max);

// Atomic swap of an immutable object
AtomicReference<PriceList> prices = new AtomicReference<>(PriceList.load());
prices.set(PriceList.load());                         // readers see old or new, never half

// ABA-safe with a stamp
AtomicStampedReference<String> slot = new AtomicStampedReference<>("FREE", 0);
int[] stamp = new int[1];
String v = slot.get(stamp);
slot.compareAndSet(v, "TAKEN", stamp[0], stamp[0] + 1);

// Per-key counters
ConcurrentHashMap<String, LongAdder> sold = new ConcurrentHashMap<>();
sold.computeIfAbsent("biryani", k -> new LongAdder()).increment();
```

## Real project use

- Request and error counters (Micrometer uses similar ideas).
- Id generators inside one JVM, max/min trackers.
- Hot-swapping configuration with AtomicReference.

## Common mistakes

- `if (a.get() == 0) a.set(1)` (check-then-act, not atomic): use compareAndSet.
- Using AtomicLong for a hot metric written by hundreds of threads (use LongAdder).
- Expecting LongAdder.sum() to be an exact snapshot during updates.
- Several atomics that must change together (use a lock or one AtomicReference to an immutable object).

## Interview corner

<details><summary>What is CAS?</summary>

A single CPU instruction that sets a memory location to a new value only if it currently holds the expected value, and reports success. Atomic classes retry it in a loop.
</details>

<details><summary>AtomicLong vs LongAdder?</summary>

AtomicLong is one variable, every thread CASes the same cache line, so it slows down under contention. LongAdder spreads increments over cells and sums on read: much faster for write-heavy counters, but sum() is not an atomic snapshot.
</details>

## Quick revision

- CAS: compare, swap, retry.
- incrementAndGet, compareAndSet, updateAndGet, accumulateAndGet.
- LongAdder for hot counters; AtomicStampedReference for ABA.
- One atomic per invariant, or a lock.
