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

**Normal**

1. **dispatch pod A** → **Redis** (`SET lock:rider:77 t-A NX PX 30000`): Pod A wants to assign rider Arjun to Ravi's order. It gets the lock.
2. **dispatch pod B** → **Redis** (`SET lock:rider:77 t-B NX`): Pod B wants Arjun for another order. Lock taken, so it picks another rider.
3. **dispatch pod A** → **Assignments DB** (`assign rider 77 to #48213`): Only A changes Arjun's assignment.
4. **dispatch pod A** → **Redis** (`Lua: delete only if value is t-A`): A releases only its own lock, never someone else's.

**Long GC pause**

5. **dispatch pod A** → **Redis** (`lock, fencing token 41`): A gets the lock with token 41.
6. **dispatch pod A** (`40 s GC pause`): A freezes. The 30 s lock expires while it sleeps.
7. **dispatch pod B** → **Redis** (`lock, token 42`): B correctly takes the free lock.
8. **dispatch pod B** → **Assignments DB** (`assign with token 42`): B assigns Arjun to order #48290.
9. **dispatch pod A** → **Assignments DB** (`late write with token 41`): A wakes up and tries to write. The DB rejects it because 41 is older than 42. Arjun is not double booked.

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
