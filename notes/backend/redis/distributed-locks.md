# Distributed Locks

> When several app instances must not do the same thing at once (charge a payment, run a cron job), they can coordinate through a lock key in Redis. Getting it right needs **atomic acquire**, an **expiry**, and **safe release**.

## Acquire
```bash
SET lock:order:1001 <random-token> NX PX 30000
```
- `NX` → only if not exists (one winner).
- `PX 30000` → auto-expires so a crashed holder doesn't block forever.
- Random token identifies the owner.

## Release safely (Lua: check-and-delete atomically)
```lua
if redis.call("GET", KEYS[1]) == ARGV[1] then
  return redis.call("DEL", KEYS[1])
else
  return 0
end
```
Without the check, client A (whose lock already expired) could delete client B's lock.

## Java with Redisson
```java
RLock lock = redisson.getLock("lock:order:" + orderId);
if (lock.tryLock(2, 30, TimeUnit.SECONDS)) {   // wait 2s, lease 30s
    try { chargePayment(orderId); }
    finally { lock.unlock(); }
}
```
Redisson's watchdog extends the lease while the holder is alive (when no lease time is given).

## The hard part: expiry while still working
A GC pause longer than the TTL → lock expires → another client acquires → both work. Fix with **fencing tokens**: each acquire gets an increasing number; the protected resource (DB) rejects writes with an older token.
```sql
UPDATE orders SET status='PAID', fence=42 WHERE id=1001 AND fence < 42;
```

## Redlock
Acquire the lock on a majority (3 of 5) of independent Redis masters within a time bound. Tolerates a node failure, but its safety depends on timing assumptions (debated by Martin Kleppmann vs antirez). For correctness-critical locks, prefer a consensus system (ZooKeeper, etcd) or DB constraints, and use fencing.

## Interview questions
<details><summary>Why must a Redis lock have an expiry?</summary>If the holder crashes, the lock would never be released. The TTL guarantees eventual release — but you must handle the case where work outlives the TTL.</details>
<details><summary>Why compare the token before deleting?</summary>So a client only releases its own lock, not one that another client acquired after the first one's lock expired.</details>

## Quick recap
SET NX PX + random token to acquire, Lua compare-and-delete to release, fencing tokens for safety, Redlock/etcd for stronger guarantees.
