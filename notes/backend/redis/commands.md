# redis-cli Commands Cheat Sheet

> Connect with `redis-cli` and practise every data type, TTLs, monitoring and admin commands.

## Start & connect
```bash
docker run -d --name redis -p 6379:6379 redis:7.4
redis-cli                                   # localhost:6379
redis-cli -h my-cache.abc.cache.amazonaws.com -p 6379 --tls -a "$REDIS_PASSWORD"
redis-cli -n 2                              # database 2
redis-cli PING                              # PONG
```

## Keys
```bash
SET user:42:name "Asha"
GET user:42:name
EXISTS user:42:name
DEL user:42:name            # UNLINK for big keys (async free)
TYPE cart:42
RENAME old new
SCAN 0 MATCH "cart:*" COUNT 100        # never KEYS * in production
EXPIRE session:abc 1800
TTL session:abc             # seconds left (-1 no TTL, -2 missing)
PERSIST session:abc
```

## Strings & counters
```bash
SET product:42 '{"price":30}' EX 300 NX
MSET a 1 b 2 && MGET a b
INCR page:views    INCRBY stock:sku9 -1    INCRBYFLOAT price 0.5
SETNX lock:job 1   GETDEL temp   GETEX key EX 60   APPEND log "x"
```

## Hashes
```bash
HSET user:42 name Asha city Pune
HGET user:42 city
HGETALL user:42
HINCRBY cart:42 sku-9 2
HDEL cart:42 sku-9
HLEN cart:42
```

## Lists (queues)
```bash
LPUSH jobs '{"id":1}'
RPOP jobs
BRPOP jobs 5                 # block up to 5 s
LMOVE jobs processing RIGHT LEFT    # reliable queue hand-off
LRANGE recent:42 0 9
LTRIM recent:42 0 99         # keep last 100
```

## Sets & sorted sets
```bash
SADD online user:1 user:2
SISMEMBER online user:1
SINTER friends:1 friends:2
SCARD online
ZADD leaderboard 1500 alice 1320 bob
ZINCRBY leaderboard 50 bob
ZRANGE leaderboard 0 9 REV WITHSCORES
ZREVRANK leaderboard bob
ZRANGEBYSCORE rl:log:K 1734500000000 +inf
ZREMRANGEBYSCORE rl:log:K 0 1734499940000
```

## Streams & pub/sub
```bash
XADD orders * id 1001 amount 499
XGROUP CREATE orders billing $ MKSTREAM
XREADGROUP GROUP billing w1 COUNT 10 STREAMS orders >
XACK orders billing 1734500000000-0
XPENDING orders billing
SUBSCRIBE price-updates      # in one terminal
PUBLISH price-updates '{"sku":9}'
```

## Transactions & scripts
```bash
MULTI
DECR stock:sku9
LPUSH orders:new 1001
EXEC
EVAL "return redis.call('INCR', KEYS[1])" 1 counter
SCRIPT LOAD "…"   EVALSHA <sha> 1 key
```

## Monitor & admin
```bash
INFO                       # everything
INFO memory | INFO stats | INFO replication
DBSIZE
MEMORY USAGE cart:42
redis-cli --bigkeys        # find large keys
redis-cli --latency
SLOWLOG GET 10
CLIENT LIST
MONITOR                    # every command live (debug only: heavy!)
CONFIG GET maxmemory-policy
CONFIG SET maxmemory-policy allkeys-lfu
BGSAVE   |   BGREWRITEAOF  |  LASTSAVE
FLUSHDB                    # wipe current DB (careful)
CLUSTER INFO   |  CLUSTER NODES   |  CLUSTER KEYSLOT user:42
```

## Interview questions
<details><summary>Why is KEYS * dangerous?</summary>It scans every key in one blocking command; on a large dataset it freezes the single-threaded server. Use SCAN with a cursor instead.</details>
<details><summary>How do you find what's using memory?</summary>INFO memory for totals, redis-cli --bigkeys and MEMORY USAGE for specific keys, and check eviction stats in INFO stats.</details>

## Quick recap
SET/GET/EXPIRE, HSET, LPUSH/BRPOP, SADD, ZADD/ZRANGE, XADD/XREADGROUP; SCAN not KEYS; INFO, SLOWLOG, --bigkeys to monitor.
