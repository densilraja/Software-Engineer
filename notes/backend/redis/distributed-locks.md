# Distributed Locks

> **Level:** Advanced · When several app instances must not do the same thing at once (charge a payment, run a cron job), they can coordinate through a lock key in Redis.

## In one line

When several app instances must not do the same thing at once (charge a payment, run a cron job), they can coordinate through a lock key in Redis.

## Real-life analogy

Think of a lock like the latch on a train washroom door. Only one person enters at a time; the next waits until it clicks open.

## Why it exists

- **Without it:** Without **Distributed Locks**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** When several app instances must not do the same thing at once (charge a payment, run a cron job), they can coordinate through a lock key in Redis.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Instance A** → **Redis** (`SET lock t-A NX PX 30000 → OK`): A wins the lock.
2. **Instance B** → **Redis** (`SET lock t-B NX → nil`): B fails and retries later.
3. **Instance A** → **Payments DB** (`charge order 1001`): Critical section.
4. **Instance A** → **Redis** (`Lua: if GET==t-A then DEL`): Atomic compare-and-delete releases only A's own lock.
5. **Instance A** → **Redis** (`lock (fence 41)`): A acquires with fencing token 41.
6. **Instance A** (`40s GC pause`): The lock's 30s TTL runs out while A is frozen.

## Small example

```lua
// Minimal example: Distributed Locks
if redis.call("GET", KEYS[1]) == ARGV[1] then
  return redis.call("DEL", KEYS[1])
else
  return 0
end
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Distributed Locks.

## Hands-on: more code and commands

### Acquire

```bash
SET lock:order:1001 <random-token> NX PX 30000
```
- `NX` → only if not exists (one winner).
- `PX 30000` → auto-expires so a crashed holder doesn't block forever.
- Random token identifies the owner.

### Java with Redisson

```java
RLock lock = redisson.getLock("lock:order:" + orderId);
if (lock.tryLock(2, 30, TimeUnit.SECONDS)) {   // wait 2s, lease 30s
    try { chargePayment(orderId); }
    finally { lock.unlock(); }
}
```
Redisson's watchdog extends the lease while the holder is alive (when no lease time is given).

### The hard part: expiry while still working

A GC pause longer than the TTL → lock expires → another client acquires → both work. Fix with **fencing tokens**: each acquire gets an increasing number; the protected resource (DB) rejects writes with an older token.
```sql
UPDATE orders SET status='PAID', fence=42 WHERE id=1001 AND fence < 42;
```

## Real project use

In a **Swiggy or Flipkart app**, Redis sits in front of Postgres to serve trending menus, carts, and sessions in under a millisecond.

## Common mistakes

- `NX` → only if not exists (one winner).
- Skipping the basics of **Distributed Locks** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Distributed Locks** locally.

## Interview corner

<details><summary>Why must a Redis lock have an expiry?</summary>
If the holder crashes, the lock would never be released. The TTL guarantees eventual release: but you must handle the case where work outlives the TTL.
</details>

<details><summary>Why compare the token before deleting?</summary>
So a client only releases its own lock, not one that another client acquired after the first one's lock expired.
</details>

<details><summary>Explain Distributed Locks in simple words.</summary>
When several app instances must not do the same thing at once (charge a payment, run a cron job), they can coordinate through a lock key in Redis. Think of it like this: Think of a lock like the latch on a train washroom door.
</details>

## Quick revision

- **What it is:** When several app instances must not do the same thing at once (charge a payment, run a cron job), they can coordinate through a lock key in Redis.
- `NX` → only if not exists (one winner).
- `PX 30000` → auto-expires so a crashed holder doesn't block forever.
- Random token identifies the owner.
- **Watch out:** NX → only if not exists (one winner).
