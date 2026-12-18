# Design: Chat System

> **Level:** Advanced · Design a 1:1 and group chat like a messaging app: real-time delivery, online presence, message history, delivery/read receipts, and offline push notifications.

## In one line

Design a 1:1 and group chat like a messaging app: real-time delivery, online presence, message history, delivery/read receipts, and offline push notifications.

## Real-life analogy

Think of HLD like planning a metro network for a growing city: start with one line, then add stations, express tracks, and extra trains as crowds grow.

## Why it exists

- **Without it:** Without **Design: Chat System**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Design a 1:1 and group chat like a messaging app: real-time delivery, online presence, message history, delivery/read receipts, and offline push notifications.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Alice's phone** → **Gateway 1** (`send {clientMsgId, "Hi"}`): Over the existing WebSocket.
2. **Gateway 1** → **Chat service** (`forward`): The chat service assigns a message id and conversation sequence.
3. **Chat service** → **Message store** (`persist`): Stored before delivery: never lose a message.
4. **Chat service** → **Gateway 1** (`ack: sent ✓`): Alice sees one tick.
5. **Chat service** → **Session registry** (`where is Bob?`): Lookup user → gateway.
6. **Chat service** → **Gateway 7** (`route to gateway 7`): Gateways talk via internal RPC or pub/sub.

## Small example

```text
A's app → gateway-1 (WebSocket) → chat service:
   1. assign message id (Snowflake, time-ordered) + per-conversation sequence
   2. persist to message store
   3. look up B's gateway in session registry
   4a. online → route to gateway-7 → push over B's WebSocket → B acks "delivered"
   4b. offline → push notification (APNs/FCM); B fetches on reconnect
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Design: Chat System.

## Real project use

During a **Big Billion Day or IPL flash sale**, this is how your backend stays fast instead of crashing under 10× traffic.

## Common mistakes

- Skipping the basics of **Design: Chat System** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Design: Chat System** locally.
- Copying a snippet from the internet without checking how **Design: Chat System** behaves under real production load.

## Interview corner

<details><summary>How do you know which server a user is connected to?</summary>
A session registry (e.g. Redis) maps user ids to gateway servers; gateways update it on connect/disconnect.
</details>

<details><summary>Why Cassandra-like storage for messages?</summary>
Massive write throughput, partitioning by conversation, and efficient range reads of recent messages.
</details>

<details><summary>How do you guarantee message order?</summary>
Assign a monotonic sequence per conversation at the server and have clients order and detect gaps by it.
</details>

## Quick revision

- **What it is:** Design a 1:1 and group chat like a messaging app: real-time delivery, online presence, message history, delivery/read receipts, and offline push notifications.
- WebSocket gateways + session registry for routing.
- Persist first, then deliver; push notifications when offline.
- Partition messages by conversation; dedupe by client message id.
- 1:1 and groups (≤ 500 members), text + media links, history sync across devices.
