# Design: Chat System

> Design a 1:1 and group chat like a messaging app: real-time delivery, online presence, message history, delivery/read receipts, and offline push notifications.

## 1. Requirements
- 1:1 and groups (≤ 500 members), text + media links, history sync across devices.
- Online/last-seen presence, sent/delivered/read receipts.
- Scale: 50M DAU, 40 messages/user/day → 2B messages/day ≈ 23k msg/s average, ~100k peak.
- Low latency (< 200 ms delivery for online users), durable messages, ordered per conversation.

## 2. Connections
Clients keep a persistent **WebSocket** to a **chat gateway** server. Each gateway holds ~100k+ connections (event loop). A **session registry** (Redis) maps `userId → gatewayId`.

## 3. Send flow
```text
A's app → gateway-1 (WebSocket) → chat service:
   1. assign message id (Snowflake, time-ordered) + per-conversation sequence
   2. persist to message store
   3. look up B's gateway in session registry
   4a. online → route to gateway-7 → push over B's WebSocket → B acks "delivered"
   4b. offline → push notification (APNs/FCM); B fetches on reconnect
```
Group: fan out to each member's gateway (small groups), or members pull for very large channels.

## 4. Storage
- Messages: write-heavy, read recent-first per conversation → **wide-column** (Cassandra/HBase/ScyllaDB) partitioned by `conversation_id`, clustered by message id.
- Users, groups, membership: relational DB.
- Media: object storage (S3) + CDN; messages store URLs.
- Per-device sync: each device keeps "last seen message id" and fetches missing ones on reconnect.

## 5. Presence
Heartbeats every ~30 s update `presence:user` in Redis with TTL; status changes published to friends (only those with the chat open to limit fan-out).

## 6. Reliability
- Client retries with a **client message id** → server deduplicates (idempotent).
- At-least-once delivery + ack; ordering via sequence numbers per conversation.
- Gateways are stateless except connections; on gateway failure clients reconnect elsewhere and resync.
- End-to-end encryption (Signal protocol) means servers store only ciphertext.

## 7. Scaling notes
Kafka between chat service and consumers (notifications, search indexing, analytics); shard by conversation; regional gateways.

## Interview questions
<details><summary>How do you know which server a user is connected to?</summary>A session registry (e.g. Redis) maps user ids to gateway servers; gateways update it on connect/disconnect.</details>
<details><summary>Why Cassandra-like storage for messages?</summary>Massive write throughput, partitioning by conversation, and efficient range reads of recent messages.</details>
<details><summary>How do you guarantee message order?</summary>Assign a monotonic sequence per conversation at the server and have clients order and detect gaps by it.</details>

## Quick recap
- WebSocket gateways + session registry for routing.
- Persist first, then deliver; push notifications when offline.
- Partition messages by conversation; dedupe by client message id.
