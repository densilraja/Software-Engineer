# Design: WhatsApp (Chat System)

> **Level:** Advanced · A full design of a WhatsApp-style messenger: WebSockets, message ordering, delivery ticks, offline delivery, groups, presence and media.

## In one line

A chat system keeps a live connection to every online phone, stores each message safely first, then routes it to the receiver's connection or a push notification.

## Real-life analogy

A post office with a sorting desk. Every letter is logged in a register (stored) before it goes out. If the receiver is at home, a runner delivers it right away (WebSocket). If not, a card goes in their letterbox saying "you have mail" (push notification), and they collect everything after their last collected number when they come back.

## Why it exists

- **Without it:** phones would have to keep asking "any new messages?" every few seconds, which drains battery, wastes data and still feels slow.
- **With it:** messages arrive in under a second, in order, with sent, delivered and read ticks, even if the phone was offline for a day.
- **Why interviewers love it:** it tests long-lived connections, routing between servers, ordering, at-least-once delivery and fan-out for groups.

## How it works

Each numbered step below matches one move in the animation above.

**Bob is online**

1. **Alice** → **Chat server A** (`send(m, to Bob)`): Alice's phone keeps one WebSocket open to a chat server. The message carries a client id for de-duplication.
2. **Chat server A** → **Message service** (`forward`): The chat server hands the message to the message service.
3. **Message service** → **Messages DB** (`append (conv, seq)`): The message gets a per-conversation sequence number and is stored before anything else happens.
4. **Message service** → **Alice** (`✓ sent`): Alice sees one tick once the server has stored it.
5. **Message service** → **Session store** (`where is Bob?`): The session store says Bob is connected to chat server B.
6. **Message service** → **Chat server B** (`route`): The message is routed to server B (through a pub/sub channel or direct RPC).
7. **Chat server B** → **Bob** (`deliver`): Bob's phone receives it and sends back a delivery ack, which becomes Alice's double tick.

**Bob is offline**

8. **Alice** → **Chat server A** (`send`): Alice sends while Bob's phone is off.
9. **Chat server A** → **Message service** (`forward`): Same path as before.
10. **Message service** → **Messages DB** (`store`): The message is stored and marked undelivered for Bob.
11. **Message service** → **Session store** (`Bob?`): No live session for Bob.
12. **Message service** → **Push service** (`notify`): A push notification wakes Bob's phone.
13. **Push service** → **Bob** (`🔔 new message`): When Bob reconnects, his phone asks for everything after its last seen sequence number and acks it.

**Chat server crashes**

14. **Chat server B** (`server B dies`): Every WebSocket on server B drops at once.
15. **Bob** → **Chat server A** (`reconnect`): Clients reconnect with jittered backoff to another server, and the session store is updated.
16. **Bob** → **Message service** (`sync after seq 41`): Because messages were stored before delivery, nothing is lost. Bob simply syncs the gap.

## Small example

A minimal Spring WebSocket handler that receives a message and echoes a "sent" ack.

```java
@Component
public class ChatHandler extends TextWebSocketHandler {
    private final Map<String, WebSocketSession> online = new ConcurrentHashMap<>();
    private final ObjectMapper json = new ObjectMapper();

    @Override
    public void afterConnectionEstablished(WebSocketSession s) {
        online.put(userId(s), s);
    }

    @Override
    protected void handleTextMessage(WebSocketSession s, TextMessage msg) throws Exception {
        ChatMessage m = json.readValue(msg.getPayload(), ChatMessage.class);
        long seq = store.append(m);                                   // store first
        s.sendMessage(new TextMessage("{\"ack\":\"sent\",\"clientId\":\"" + m.clientId() + "\",\"seq\":" + seq + "}"));
        WebSocketSession to = online.get(m.to());
        if (to != null) to.sendMessage(new TextMessage(json.writeValueAsString(m.withSeq(seq))));
        else push.notify(m.to(), "New message");
    }
}
```

**Expected output** on Alice's socket after she sends a message:

```text
{"ack":"sent","clientId":"c-81f2","seq":42}
```

## Hands-on: more code and commands

### 1. Requirements

**Functional**
- One-to-one and group chats (up to about 1,000 members).
- Sent, delivered and read ticks.
- Offline delivery and message history sync across devices.
- Online / last seen presence, media (photos, voice notes).

**Non-functional**
- Delivery under 500 ms when both are online.
- Messages are never lost and appear in the same order for everyone in a chat.
- End-to-end encryption: servers store ciphertext only.

### 2. Estimates

```text
DAU: 500M, 40 messages/day each → 20B messages/day ≈ 230k messages/s (peak ~700k/s)
Concurrent connections: ~200M → at ~1M sockets per tuned server ≈ 200+ chat servers (plan 2x)
Storage: 20B × 200 bytes ≈ 4 TB/day of text (media goes to blob storage + CDN)
```

### 3. Connection and API

- Clients keep **one WebSocket** (or MQTT, as WhatsApp does) open to a chat server, chosen by the load balancer.
- REST is still used for login, contacts, media upload and history paging.

```json
// client → server
{"type": "send", "clientId": "c-81f2", "conv": "alice:bob", "to": "bob", "body": "<ciphertext>"}
// server → client
{"type": "ack", "clientId": "c-81f2", "seq": 42, "status": "SENT"}
{"type": "msg", "conv": "alice:bob", "seq": 42, "from": "alice", "body": "<ciphertext>"}
{"type": "receipt", "conv": "alice:bob", "seq": 42, "status": "DELIVERED"}
```

### 4. Data model

```text
messages  partition key: conversation_id, clustering key: seq (ascending)
          (conv_id, seq, msg_id, sender, body, type, created_at)     Cassandra / HBase
inbox     (user_id, conv_id, last_delivered_seq, last_read_seq)      for ticks and sync
sessions  Redis: user_id → chat server id, with TTL refreshed by heartbeats
groups    (group_id, member_id, role)                                SQL
media     blob store (S3) + CDN; the message only holds a URL and a key
```

Partitioning by conversation keeps all messages of one chat together and already sorted by `seq`.

### 5. Ordering and ids

- Wall-clock time from phones is not reliable. Use a **per-conversation sequence number** assigned by the server that owns the conversation (or a Redis `INCR conv:{id}:seq`).
- The client's `clientId` makes retries safe: if Alice's phone sends the same message twice after a network blip, the server sees the same `clientId` and returns the existing `seq`.

```java
public long append(ChatMessage m) {
    Long existing = dedupe.get(m.clientId());          // Redis SET with TTL
    if (existing != null) return existing;
    long seq = redis.opsForValue().increment("conv:" + m.conv() + ":seq");
    cassandra.insert(m.withSeq(seq));
    dedupe.put(m.clientId(), seq, Duration.ofDays(1));
    return seq;
}
```

### 6. Routing between chat servers

Alice is on server A and Bob on server B. Server A looks up `sessions[bob]` in Redis, then:
- publishes to a per-server channel (Redis pub/sub or Kafka topic `server-B`), or
- calls server B directly over gRPC.

### 7. Ticks

- **✓ sent:** the server stored it.
- **✓✓ delivered:** Bob's device acked receipt; the server updates `last_delivered_seq` and tells Alice.
- **Blue ticks (read):** Bob opened the chat; the client sends a read receipt for the highest seq seen.

### 8. Groups

- Small groups: the server fans out the message to each member's connection or push (fan-out on write).
- Store the message once in the group conversation; members track their own `last_delivered_seq`.
- With end-to-end encryption the sender encrypts once per group using a shared sender key.

### 9. Presence

- Heartbeat every 30 seconds refreshes `online:{user}` with a 60 second TTL.
- Only push presence changes to people who currently have that chat open, otherwise presence traffic explodes.

### 10. Failure modes

- **Chat server crash:** clients reconnect with jittered backoff; nothing is lost because messages were stored before delivery. Clients sync "everything after my last seq".
- **Duplicate sends:** the `clientId` de-duplicates.
- **Push provider down:** messages wait in storage; delivery happens on next connect.
- **Hot group:** cap group size, and rate-limit messages per sender.

## Real project use

The same building blocks run customer support chat, ride-sharing driver chat, live order tracking and multiplayer game lobbies. Spring's WebSocket/STOMP support with a Redis or RabbitMQ broker relay is a common way to build it in Java teams.

## Common mistakes

- Delivering before storing, so a crash loses messages.
- Ordering by the phone's timestamp, which can be wrong by minutes.
- Keeping session maps only in each server's memory, so other servers can't find the user.
- Broadcasting presence to every contact on every change.
- Retrying sends without an idempotency key, which creates duplicate messages.

## Interview corner

<details><summary>Why WebSockets instead of HTTP polling?</summary>
A WebSocket stays open so the server can push a message the moment it arrives. Polling either wastes requests (short polling) or still needs a held connection per user (long polling) and adds latency.
</details>

<details><summary>How do you keep messages in order?</summary>
Give each message a sequence number per conversation from the server, and partition storage by conversation with seq as the clustering key. Clients display by seq, not by their own clock.
</details>

<details><summary>How does an offline user get their messages?</summary>
Messages are stored first. If the receiver has no live session, a push notification is sent. When the phone reconnects it asks for everything after its last delivered seq for each conversation.
</details>

<details><summary>How do the servers know where a user is connected?</summary>
A session store (Redis) maps user id to chat server id, refreshed by heartbeats with a TTL. A server that needs to deliver looks it up and routes through pub/sub or RPC.
</details>

<details><summary>How do you avoid duplicate messages on retry?</summary>
The client attaches a unique client message id. The server remembers recent ids and returns the existing seq if it sees one again, so the retry is a no-op.
</details>

## Quick revision

- **Connections:** one long-lived WebSocket or MQTT connection per device to a chat server.
- **Store first:** persist the message, ack "sent", then deliver.
- **Ordering:** server-assigned seq per conversation, storage partitioned by conversation.
- **Routing:** Redis session store maps user to server; pub/sub or RPC between servers.
- **Offline:** push notification, then sync after last delivered seq on reconnect.
- **Ticks:** sent = stored, delivered = device ack, read = read receipt.
- **Duplicates:** client message id makes retries idempotent.
