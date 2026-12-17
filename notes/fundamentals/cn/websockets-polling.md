# WebSockets, SSE & Polling

> HTTP is request/response: the server can't speak first. For real-time updates (chat, live scores, notifications) you choose between **short polling**, **long polling**, **Server-Sent Events** and **WebSockets**.

## Options
| Technique | How | Direction | Pros | Cons |
|---|---|---|---|---|
| **Short polling** | Client asks every N seconds | Client → server | Trivial | Wasteful, delayed by up to N |
| **Long polling** | Server holds request until data or timeout, client re-requests | Server → client (simulated) | Works everywhere | Connection churn, overhead per message |
| **SSE** (`text/event-stream`) | One long HTTP response streaming events | Server → client | Simple, auto-reconnect, works with HTTP/2 | One-way, text only |
| **WebSocket** | HTTP Upgrade to a full-duplex framed TCP connection | Both ways | Low latency, binary, bi-directional | Stateful connections, LB/proxy config, scaling |

## WebSocket upgrade
```http
GET /chat HTTP/1.1
Host: chat.acme.com
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==
Sec-WebSocket-Version: 13

HTTP/1.1 101 Switching Protocols
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=
```
After this, both sides exchange frames (text, binary, ping/pong, close) over the same TCP connection.

```js
const ws = new WebSocket("wss://chat.acme.com/chat");
ws.onmessage = (e) => render(JSON.parse(e.data));
ws.send(JSON.stringify({ room: "java", text: "hi" }));
```

## SSE
```js
const es = new EventSource("/notifications");
es.onmessage = (e) => toast(e.data);       // auto-reconnects, resumes with Last-Event-ID
```
Spring: return `SseEmitter` or `Flux<ServerSentEvent<?>>`.

## Scaling WebSockets
- Each server holds many open connections → use event-loop servers (Netty) or virtual threads.
- Users in the same room may be on different servers → **pub/sub backplane** (Redis Pub/Sub, Kafka) to broadcast between nodes.
- Load balancer must support upgrades and long idle timeouts; sticky sessions optional.
- Heartbeats (ping/pong) detect dead connections.

## Choosing
- Notifications, dashboards, feeds → **SSE**.
- Chat, multiplayer, collaborative editing → **WebSocket**.
- Rare updates, simple infra → polling.
- Mobile apps in background → push notifications (APNs/FCM).

## Interview questions
<details><summary>How does a WebSocket connection start?</summary>As an HTTP/1.1 request with Upgrade: websocket; the server replies 101 Switching Protocols and the TCP connection then carries WebSocket frames.</details>
<details><summary>SSE vs WebSocket?</summary>SSE is server-to-client only over plain HTTP with built-in reconnect; WebSocket is full-duplex and supports binary but needs more infrastructure care.</details>
<details><summary>How do you broadcast to users connected to different servers?</summary>Publish messages to a shared pub/sub system; each server subscribes and forwards to its local connections.</details>

## Quick recap
- Polling: simple but wasteful; long polling: better.
- SSE: one-way streaming over HTTP.
- WebSocket: full-duplex after an HTTP Upgrade; scale with a pub/sub backplane.
