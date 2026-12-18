# WebSockets, SSE & Polling

> **Level:** Intermediate · HTTP is request/response: the server can't speak first.

## In one line

HTTP is request/response: the server can't speak first.

## Real-life analogy

Think of networking like India Post: clear addresses, sealed envelopes, and checkpoints that make sure your message reaches the right house.

## Why it exists

- **Without it:** Without **WebSockets, SSE & Polling**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** HTTP is request/response: the server can't speak first.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Bob** → **Chat server 2** (`GET /messages?since=41`): The request is held open until there's news (or 30 s timeout).
2. **Chat server 2** (`waiting…`): No data yet: the connection idles.
3. **Chat server 2** → **Bob** (`200 [msg 42]`): A message arrives; the response completes.
4. **Bob** → **Chat server 2** (`GET /messages?since=42`): The client immediately opens the next poll.
5. **Alice** → **Load balancer** (`GET /chat Upgrade: websocket`): Starts as HTTP.
6. **Load balancer** → **Chat server 1** (`forward upgrade`): The LB must allow Upgrade and long idle timeouts.

## Small example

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

**Expected output:** HTTP/1.1 200 OK (with JSON body or expected status header)

## Hands-on: more code and commands

### WebSocket upgrade

After this, both sides exchange frames (text, binary, ping/pong, close) over the same TCP connection.

```js
const ws = new WebSocket("wss://chat.acme.com/chat");
ws.onmessage = (e) => render(JSON.parse(e.data));
ws.send(JSON.stringify({ room: "java", text: "hi" }));
```

### SSE

```js
const es = new EventSource("/notifications");
es.onmessage = (e) => toast(e.data);       // auto-reconnects, resumes with Last-Event-ID
```
Spring: return `SseEmitter` or `Flux<ServerSentEvent<?>>`.

## Real project use

Every time a user taps **'Place Order' on a mobile app**, this is what carries their request safely across Wi-Fi/5G to your backend.

## Common mistakes

- Skipping the basics of **WebSockets, SSE & Polling** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **WebSockets, SSE & Polling** locally.
- Copying a snippet from the internet without checking how **WebSockets, SSE & Polling** behaves under real production load.

## Interview corner

<details><summary>How does a WebSocket connection start?</summary>
As an HTTP/1.1 request with Upgrade: websocket; the server replies 101 Switching Protocols and the TCP connection then carries WebSocket frames.
</details>

<details><summary>SSE vs WebSocket?</summary>
SSE is server-to-client only over plain HTTP with built-in reconnect; WebSocket is full-duplex and supports binary but needs more infrastructure care.
</details>

<details><summary>How do you broadcast to users connected to different servers?</summary>
Publish messages to a shared pub/sub system; each server subscribes and forwards to its local connections.
</details>

## Quick revision

- **What it is:** HTTP is request/response: the server can't speak first.
- Polling: simple but wasteful; long polling: better.
- SSE: one-way streaming over HTTP.
- WebSocket: full-duplex after an HTTP Upgrade; scale with a pub/sub backplane.
- Each server holds many open connections → use event-loop servers (Netty) or virtual threads.

<details><summary>Quick comparison table (extra reference)</summary>

| Technique | How | Direction | Pros | Cons |
|---|---|---|---|---|
| **Short polling** | Client asks every N seconds | Client → server | Trivial | Wasteful, delayed by up to N |
| **Long polling** | Server holds request until data or timeout, client re-requests | Server → client (simulated) | Works everywhere | Connection churn, overhead per message |
| **SSE** (`text/event-stream`) | One long HTTP response streaming events | Server → client | Simple, auto-reconnect, works with HTTP/2 | One-way, text only |
| **WebSocket** | HTTP Upgrade to a full-duplex framed TCP connection | Both ways | Low latency, binary, bi-directional | Stateful connections, LB/proxy config, scaling |

</details>
