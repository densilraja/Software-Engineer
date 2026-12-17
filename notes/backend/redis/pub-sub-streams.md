# Pub/Sub & Streams

> Redis offers two messaging models. **Pub/Sub** pushes messages to whoever is subscribed *right now* — fire and forget. **Streams** store messages in an append-only log with IDs, **consumer groups** and **acknowledgements** — like a mini Kafka.

## Pub/Sub
```bash
SUBSCRIBE price-updates           # client A
PSUBSCRIBE order.*                # pattern subscribe
PUBLISH price-updates '{"sku":9,"price":28}'   # returns number of receivers
```
- No storage: offline subscribers miss messages.
- No acks, no replay. A slow subscriber's buffer grows until Redis disconnects it.
- Good for: cache invalidation broadcasts, live notifications, WebSocket fan-out across app instances.

## Streams
```bash
XADD orders * orderId 1001 amount 499          # → "1734430000000-0"
XGROUP CREATE orders billing $ MKSTREAM
XREADGROUP GROUP billing worker-1 COUNT 10 BLOCK 5000 STREAMS orders >
XACK orders billing 1734430000000-0
XPENDING orders billing                         # delivered but not acked
XAUTOCLAIM orders billing worker-2 60000 0-0    # take over stuck messages
XTRIM orders MAXLEN ~ 100000
```
- Each **group** gets every message; within a group, each message goes to **one** consumer (load balancing).
- Unacked messages stay in the **Pending Entries List** and can be reclaimed if a consumer dies → at-least-once delivery.
- Messages persist (with RDB/AOF) and can be re-read by ID.

## Comparison
| | Pub/Sub | Streams | Kafka |
|---|---|---|---|
| Stored | No | Yes (memory) | Yes (disk) |
| Replay | No | Yes | Yes |
| Consumer groups | No | Yes | Yes |
| Scale | One node per channel | One key per stream (shard manually) | Partitions across brokers |
| Use | Live broadcast | Lightweight job/event queues | High-volume event backbone |

## Interview questions
<details><summary>Why not use Pub/Sub as a job queue?</summary>Messages are lost if no worker is listening or a worker crashes; there's no ack or retry. Use Streams (or a List with BRPOPLPUSH/LMOVE) instead.</details>
<details><summary>How do Streams handle a crashed consumer?</summary>Its unacked messages remain pending; another consumer claims them with XCLAIM/XAUTOCLAIM after a timeout and processes them.</details>

## Quick recap
Pub/Sub = live broadcast, no memory. Streams = stored log + consumer groups + acks + reclaim.
