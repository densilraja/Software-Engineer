# Pub/Sub & Streams

> **Level:** Intermediate · Redis offers two messaging models.

## In one line

Redis offers two messaging models.

## Real-life analogy

Think of it like the order clip rail at a busy restaurant kitchen. Waiters clip slips on the left; chefs cook them steadily from the right without shouting.

## Why it exists

- **Without it:** Without **Pub/Sub & Streams**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Redis offers two messaging models.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Pub/Sub**

1. **order-service** → **Channel** (`PUBLISH orders #48213`): Sent only to subscribers connected right now.
2. **Channel** → **live dashboard** (`delivered`): The live dashboard gets it.
3. **Channel** → **SMS service** (`lost`): The SMS service was restarting, so Ravi never gets his SMS. No storage, no replay.

**Streams**

4. **order-service** → **Stream orders** (`XADD orders * id 48213`): The message is stored with an id.
5. **sms worker 1** → **Stream orders** (`XREADGROUP sms`): Worker 1 takes it.
6. **sms worker 1** (`crash before XACK`): It stays in the pending list.
7. **sms worker 2** → **Stream orders** (`XAUTOCLAIM after 60 s`): Worker 2 claims the stuck message.
8. **sms worker 2** → **Stream orders** (`XACK`): SMS sent and acknowledged. Ravi gets his SMS.

## Small example

```bash
XADD orders * orderId 1001 amount 499          # → "1734430000000-0"
XGROUP CREATE orders billing $ MKSTREAM
XREADGROUP GROUP billing worker-1 COUNT 10 BLOCK 5000 STREAMS orders >
XACK orders billing 1734430000000-0
XPENDING orders billing                         # delivered but not acked
XAUTOCLAIM orders billing worker-2 60000 0-0    # take over stuck messages
XTRIM orders MAXLEN ~ 100000
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Pub/Sub

```bash
SUBSCRIBE price-updates           # client A
PSUBSCRIBE order.*                # pattern subscribe
PUBLISH price-updates '{"sku":9,"price":28}'   # returns number of receivers
```
- No storage: offline subscribers miss messages.
- No acks, no replay. A slow subscriber's buffer grows until Redis disconnects it.
- Good for: cache invalidation broadcasts, live notifications, WebSocket fan-out across app instances.

## Real project use

In a **Swiggy or Flipkart app**, Redis sits in front of Postgres to serve trending menus, carts, and sessions in under a millisecond.

## Common mistakes

- No acks, no replay. A slow subscriber's buffer grows until Redis disconnects it.
- Skipping the basics of **Pub/Sub & Streams** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Pub/Sub & Streams** locally.

## Interview corner

<details><summary>Why not use Pub/Sub as a job queue?</summary>
Messages are lost if no worker is listening or a worker crashes; there's no ack or retry. Use Streams (or a List with BRPOPLPUSH/LMOVE) instead.
</details>

<details><summary>How do Streams handle a crashed consumer?</summary>
Its unacked messages remain pending; another consumer claims them with XCLAIM/XAUTOCLAIM after a timeout and processes them.
</details>

<details><summary>Explain Pub/Sub & Streams in simple words.</summary>
Redis offers two messaging models. Think of it like this: Think of it like the order clip rail at a busy restaurant kitchen.
</details>

## Quick revision

- **What it is:** Redis offers two messaging models.
- No storage: offline subscribers miss messages.
- No acks, no replay. A slow subscriber's buffer grows until Redis disconnects it.
- Good for: cache invalidation broadcasts, live notifications, WebSocket fan-out across app instances.
- Each **group** gets every message; within a group, each message goes to **one** consumer (load balancing).

<details><summary>Quick comparison table (extra reference)</summary>

| | Pub/Sub | Streams | Kafka |
|---|---|---|---|
| Stored | No | Yes (memory) | Yes (disk) |
| Replay | No | Yes | Yes |
| Consumer groups | No | Yes | Yes |
| Scale | One node per channel | One key per stream (shard manually) | Partitions across brokers |
| Use | Live broadcast | Lightweight job/event queues | High-volume event backbone |

</details>
