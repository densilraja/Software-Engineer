# Transactions, Pipelining & Lua

> Redis runs commands one at a time, so each is atomic. For **groups** of commands you have: **MULTI/EXEC** (queued, run together), **WATCH** (optimistic locking), **pipelining** (fewer round trips, not atomic), and **Lua scripts / functions** (atomic logic on the server).

## MULTI / EXEC
```bash
MULTI
DECRBY stock:sku9 1
LPUSH orders:new 1001
EXEC          # both run back-to-back, nothing interleaves
```
- No rollback: if one command fails at run time (wrong type), others still apply.
- You can't read a value and decide inside the transaction.

## WATCH (check-and-set)
```bash
WATCH stock:sku9
GET stock:sku9            # → 3 (client decides it's > 0)
MULTI
DECR stock:sku9
EXEC                      # nil if stock:sku9 changed since WATCH → retry
```

## Pipelining
Send many commands without waiting for each reply → one round trip.
```java
List<Object> res = redisTemplate.executePipelined((RedisCallback<Object>) c -> {
    for (long id : ids) c.stringCommands().get(("product:" + id).getBytes());
    return null;
});
```
Huge speed-up for bulk operations; other clients' commands can interleave.

## Lua scripts
Run read-decide-write logic atomically on the server:
```lua
-- reserve stock: KEYS[1]=stock key, ARGV[1]=qty
local s = tonumber(redis.call('GET', KEYS[1]) or '0')
if s >= tonumber(ARGV[1]) then
  return redis.call('DECRBY', KEYS[1], ARGV[1])
end
return -1
```
```bash
EVAL "<script>" 1 stock:sku9 2
EVALSHA <sha1> 1 stock:sku9 2      # after SCRIPT LOAD
```
Redis 7 **Functions** (`FUNCTION LOAD`, `FCALL`) persist scripts as named libraries. Keep scripts short — they block the server while running. In Cluster, all keys must be in one slot.

## Choosing
| Need | Use |
|---|---|
| Bulk speed | Pipelining |
| Several writes together | MULTI/EXEC |
| Read then conditional write, rare conflicts | WATCH |
| Conditional logic, atomic | Lua / Functions |

## Interview questions
<details><summary>Does MULTI/EXEC roll back?</summary>No. Syntax errors abort before EXEC, but runtime errors in one command don't undo the others.</details>
<details><summary>Pipelining vs transaction?</summary>Pipelining batches network round trips without atomicity; MULTI/EXEC guarantees the queued commands run consecutively.</details>

## Quick recap
Pipelining = speed, MULTI/EXEC = grouped, WATCH = optimistic CAS, Lua = atomic conditional logic.
