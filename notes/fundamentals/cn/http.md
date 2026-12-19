# HTTP/1.1, HTTP/2 & HTTP/3

> **Level:** Beginner · HTTP is the request/response protocol of the web: a client sends a method + path + headers (+ body), the server replies with a status + headers + body.

## In one line

HTTP is the request/response protocol of the web: a client sends a method + path + headers (+ body), the server replies with a status + headers + body.

## Real-life analogy

HTTP is the polite rulebook between a customer (browser) and a waiter (server). The customer places an order (`GET /menu`), and the waiter replies with a code (`200 OK`) and the dish.

## Why it exists

- **Without it:** Without **HTTP/1.1, HTTP/2 & HTTP/3**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** HTTP is the request/response protocol of the web: a client sends a method + path + headers (+ body), the server replies with a status + headers + body.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**HTTP/1.1**

1. **Browser** → **TCP conn 1** (`GET /a.css`): One request in flight per connection.
2. **TCP conn 1** → **Server** (`GET /a.css`): The server is slow on a.css.
3. **TCP conn 1** (`b.js, c.png wait`): Head-of-line blocking at the request level.
4. **Server** → **Browser** (`200 a.css, then b.js, then c.png`): Responses come back strictly in order.

**HTTP/2**

5. **Browser** → **TCP + HTTP/2** (`3 streams at once`): Binary frames from different streams are interleaved on one TCP connection.
6. **TCP + HTTP/2** → **Server** (`HEADERS ×3 (HPACK)`): Compressed headers; no waiting between requests.
7. **Server** → **Browser** (`c.png ready first`): Responses can complete in any order.
8. **TCP + HTTP/2** (`1 TCP packet lost → all streams stall`): TCP delivers bytes in order, so a single loss blocks every stream: TCP-level HOL.

**HTTP/3**

9. **Browser** → **QUIC (UDP)** (`QUIC + TLS 1.3 in 1 RTT`): Transport and crypto handshakes are combined.
10. **QUIC (UDP)** → **Server** (`3 independent streams`): QUIC tracks loss per stream.
11. **QUIC (UDP)** (`packet of stream 3 lost`): Only stream 3 waits for the retransmission.
12. **Server** → **Browser** (`a.css, b.js delivered`): Other streams continue.

## Small example

```http
POST /api/orders HTTP/1.1
Host: api.acme.com
Content-Type: application/json
Authorization: Bearer eyJ…
Content-Length: 41

{"sku":"A1","qty":2,"customerId":"u42"}
```

**Expected output:** HTTP/1.1 200 OK (with JSON body or expected status header)

## Hands-on: more code and commands

### A request and response

```http
HTTP/1.1 201 Created
Location: /api/orders/9002
Content-Type: application/json
Cache-Control: no-store

{"id":9002,"status":"PLACED"}
```

## Real project use

Every time a user taps **'Place Order' on a mobile app**, this is what carries their request safely across Wi-Fi/5G to your backend.

## Common mistakes

- Skipping the basics of **HTTP/1.1, HTTP/2 & HTTP/3** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **HTTP/1.1, HTTP/2 & HTTP/3** locally.
- Copying a snippet from the internet without checking how **HTTP/1.1, HTTP/2 & HTTP/3** behaves under real production load.

## Interview corner

<details><summary>What problem does HTTP/2 multiplexing solve?</summary>
HTTP/1.1 can only have one outstanding request per connection, so slow responses block others; HTTP/2 interleaves many streams over one connection.
</details>

<details><summary>Why HTTP/3?</summary>
TCP-level head-of-line blocking still affects HTTP/2; QUIC gives independent streams, faster handshakes and connection migration (Wi-Fi → mobile).
</details>

<details><summary>Which methods are idempotent and why does it matter?</summary>
GET, PUT, DELETE (and HEAD, OPTIONS). Clients and proxies can safely retry them after timeouts.
</details>

## Quick revision

- **What it is:** HTTP is the request/response protocol of the web: a client sends a method + path + headers (+ body), the server replies with a status + headers + body.
- Request = method, path, headers, body; response = status, headers, body.
- Know methods, idempotency and status classes.
- 1.1 → 2 (multiplexing) → 3 (QUIC, no TCP HOL).
- **Watch out:** Skipping the basics of HTTP/1.1, HTTP/2 & HTTP/3 and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Method | Safe | Idempotent | Use |
|---|---|---|---|
| GET | ✓ | ✓ | Read |
| HEAD / OPTIONS | ✓ | ✓ | Metadata / CORS preflight |
| POST | ✗ | ✗ | Create, actions |
| PUT | ✗ | ✓ | Replace |
| PATCH | ✗ | ✗ (usually) | Partial update |
| DELETE | ✗ | ✓ | Remove |

</details>
