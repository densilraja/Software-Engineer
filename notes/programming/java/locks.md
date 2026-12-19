# ReentrantLock, ReadWriteLock & StampedLock

> **Level:** Advanced · When `synchronized` is not enough: timeouts, fairness, several conditions, and many readers with few writers.

## In one line

`ReentrantLock` is an explicit lock with `tryLock(timeout)`, interruptible waits, optional fairness and multiple `Condition`s; `ReentrantReadWriteLock` lets many readers in at once but writers alone; `StampedLock` adds optimistic reads for read-mostly data.

## Real-life analogy

synchronized is a single key on a hook. ReentrantLock is a smart lock: you can wait only 2 seconds and leave, and there's a queue. A read-write lock is a museum: many visitors can look at once, but the room closes when staff rearrange it.

## Why it exists

`synchronized` waits forever, can't be interrupted, has one wait set and no read/write distinction. Production code often needs timeouts (avoid stuck threads) and better throughput for read-heavy data.

## How it works

- Always unlock in `finally`.
- Reentrant: the same thread can lock again; it must unlock the same number of times.
- `tryLock()` returns at once; `tryLock(2, SECONDS)` waits at most 2 s; `lockInterruptibly()` can be interrupted.
- Fair lock (`new ReentrantLock(true)`) serves waiters in order; slower but no starvation.
- `Condition` (`lock.newCondition()`) replaces wait/notify and you can have several (notFull, notEmpty).
- ReadWriteLock: readers share, writer is exclusive; a reader can't upgrade to writer (deadlock); a writer can downgrade.
- StampedLock: `tryOptimisticRead()` returns a stamp with no locking; after reading, `validate(stamp)`; if it fails, fall back to a read lock. Not reentrant.

## Small example

```java
import java.util.concurrent.TimeUnit;
import java.util.concurrent.locks.ReentrantLock;

public class WalletDemo {
    private final ReentrantLock lock = new ReentrantLock();
    private long balance = 1_000;

    boolean pay(long amount) throws InterruptedException {
        if (!lock.tryLock(2, TimeUnit.SECONDS)) return false;   // don't hang forever
        try {
            if (balance < amount) return false;
            balance -= amount;
            return true;
        } finally {
            lock.unlock();
        }
    }

    public static void main(String[] args) throws Exception {
        WalletDemo w = new WalletDemo();
        System.out.println(w.pay(598) + " " + w.balance);
        System.out.println(w.pay(598) + " " + w.balance);
    }
}
```

Expected output:

```text
true 402
false 402
```

## Hands-on: more code and commands

```java
// Read-mostly menu: many readers, rare writers
class MenuStore {
    private final ReentrantReadWriteLock rw = new ReentrantReadWriteLock();
    private Map<Long, Integer> prices = new HashMap<>();

    int price(long dishId) {
        rw.readLock().lock();
        try { return prices.get(dishId); } finally { rw.readLock().unlock(); }
    }
    void update(long dishId, int p) {
        rw.writeLock().lock();
        try { prices.put(dishId, p); } finally { rw.writeLock().unlock(); }
    }
}

// Optimistic read with StampedLock
class RiderPosition {
    private final StampedLock sl = new StampedLock();
    private double lat, lng;
    double[] read() {
        long stamp = sl.tryOptimisticRead();
        double a = lat, b = lng;
        if (!sl.validate(stamp)) {                     // a writer got in
            stamp = sl.readLock();
            try { a = lat; b = lng; } finally { sl.unlockRead(stamp); }
        }
        return new double[]{a, b};
    }
    void move(double newLat, double newLng) {
        long stamp = sl.writeLock();
        try { lat = newLat; lng = newLng; } finally { sl.unlockWrite(stamp); }
    }
}

// Two conditions on one lock
final Condition notFull = lock.newCondition(), notEmpty = lock.newCondition();
```

```bash
jcmd <pid> Thread.print | grep -A5 "waiting on condition\|parking to wait"
```

## Real project use

- Wallet or seat updates with a timeout instead of a hung request.
- In-memory caches and rate-limit tables that are read far more than written.
- Rider GPS positions read by many, written every few seconds.

## Common mistakes

- Unlock outside `finally`, so an exception leaves the lock held forever.
- Trying to upgrade a read lock to a write lock.
- Using fair locks everywhere (much slower).
- Reentrancy assumptions with StampedLock (it is not reentrant).
- Locking inside one JVM when you have 5 pods (use the database or a distributed lock).

## Interview corner

<details><summary>synchronized vs ReentrantLock?</summary>

Both are reentrant and give mutual exclusion and visibility. ReentrantLock adds tryLock with timeout, interruptible locking, fairness and multiple Conditions, but you must unlock in finally. synchronized is simpler and released automatically.
</details>

<details><summary>When is ReadWriteLock worth it?</summary>

When reads are frequent, take some time, and writes are rare. For tiny critical sections or write-heavy data the extra bookkeeping can make it slower than a plain lock.
</details>

## Quick revision

- lock / try / finally unlock.
- tryLock(timeout), lockInterruptibly, fairness, Condition.
- ReadWriteLock: shared reads, exclusive write, no upgrade.
- StampedLock: optimistic read, validate, fall back.
