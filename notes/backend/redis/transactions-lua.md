# Transactions, Pipelining & Lua

> **Level:** Advanced · Redis runs commands one at a time, so each is atomic.

## In one line

Redis runs commands one at a time, so each is atomic.

## Real-life analogy

Think of Redis like a quick notepad on your desk: way faster than walking to the filing cabinet every single time.

## Why it exists

- **Without it:** Without **Transactions, Pipelining & Lua**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Redis runs commands one at a time, so each is atomic.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**WATCH (optimistic)**

1. **Meera** → **Redis** (`WATCH stock:mutton; GET 1`): Both read: 1 portion left.
2. **Kiran** → **Redis** (`WATCH; GET 1`): Kiran's request reads the same.
3. **Kiran** → **Redis** (`MULTI DECR EXEC, [0]`): Kiran's transaction commits first.
4. **Meera** → **Redis** (`MULTI DECR EXEC, nil`): The watched key changed, so Meera's transaction is thrown away.
5. **Meera** → **Redis** (`retry: GET 0, sold out`): Meera sees "sold out". Nobody is sold a portion that does not exist.

**Lua (one atomic step)**

6. **Meera** → **Redis** (`EVALSHA reserve stock:mutton`): Send check and decrement as one script.
7. **Redis** → **Lua script** (`run atomically`): Nothing else runs while the script runs.
8. **Lua script** → **Meera** (`0 = reserved`): Meera gets it.
9. **Kiran** → **Lua script** (`same script`): Kiran's request runs next.
10. **Lua script** → **Kiran** (`-1 = sold out`): One round trip, no retries.

## Small example

```lua
-- reserve stock: KEYS[1]=stock key, ARGV[1]=qty
local s = tonumber(redis.call('GET', KEYS[1]) or '0')
if s >= tonumber(ARGV[1]) then
  return redis.call('DECRBY', KEYS[1], ARGV[1])
end
return -1
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Transactions, Pipelining & Lua.

## Hands-on: more code and commands

### MULTI / EXEC

```bash
MULTI
DECRBY stock:sku9 1
LPUSH orders:new 1001
EXEC          # both run back-to-back, nothing interleaves
```
- No rollback: if one command fails at run time (wrong type), others still apply.
- You can't read a value and decide inside the transaction.

### WATCH (check-and-set)

```bash
WATCH stock:sku9
GET stock:sku9            # → 3 (client decides it's > 0)
MULTI
DECR stock:sku9
EXEC                      # nil if stock:sku9 changed since WATCH → retry
```

### Pipelining

Send many commands without waiting for each reply → one round trip.
```java
List<Object> res = redisTemplate.executePipelined((RedisCallback<Object>) c -> {
    for (long id : ids) c.stringCommands().get(("product:" + id).getBytes());
    return null;
});
```
Huge speed-up for bulk operations; other clients' commands can interleave.

### Lua scripts

Run read-decide-write logic atomically on the server:
```bash
EVAL "<script>" 1 stock:sku9 2
EVALSHA <sha1> 1 stock:sku9 2      # after SCRIPT LOAD
```
Redis 7 **Functions** (`FUNCTION LOAD`, `FCALL`) persist scripts as named libraries. Keep scripts short: they block the server while running. In Cluster, all keys must be in one slot.

## Real project use

In a **Swiggy or Flipkart app**, Redis sits in front of Postgres to serve trending menus, carts, and sessions in under a millisecond.

## Common mistakes

- No rollback: if one command fails at run time (wrong type), others still apply.
- Skipping the basics of **Transactions, Pipelining & Lua** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Transactions, Pipelining & Lua** locally.

## Interview corner

<details><summary>Does MULTI/EXEC roll back?</summary>
No. Syntax errors abort before EXEC, but runtime errors in one command don't undo the others.
</details>

<details><summary>Pipelining vs transaction?</summary>
Pipelining batches network round trips without atomicity; MULTI/EXEC guarantees the queued commands run consecutively.
</details>

<details><summary>Explain Transactions, Pipelining & Lua in simple words.</summary>
Redis runs commands one at a time, so each is atomic. Think of it like this: Think of Redis like a quick notepad on your desk, way faster than walking to the filing cabinet every single time.
</details>

## Quick revision

- **What it is:** Redis runs commands one at a time, so each is atomic.
- No rollback: if one command fails at run time (wrong type), others still apply.
- You can't read a value and decide inside the transaction.
- **Watch out:** No rollback: if one command fails at run time (wrong type), others still apply.
- **In the animation:** starts with `WATCH stock; GET → 1` and finishes at `-1 (sold out)`.

<details><summary>Quick comparison table (extra reference)</summary>

| Need | Use |
|---|---|
| Bulk speed | Pipelining |
| Several writes together | MULTI/EXEC |
| Read then conditional write, rare conflicts | WATCH |
| Conditional logic, atomic | Lua / Functions |

</details>
