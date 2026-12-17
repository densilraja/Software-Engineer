# HTTP/1.1, HTTP/2 & HTTP/3

> **HTTP** is the request/response protocol of the web: a client sends a **method + path + headers (+ body)**, the server replies with a **status + headers + body**. Versions differ in how messages travel: text over TCP (1.1), binary multiplexed streams over TCP (2), and streams over QUIC/UDP (3).

## A request and response
```http
POST /api/orders HTTP/1.1
Host: api.acme.com
Content-Type: application/json
Authorization: Bearer eyJ…
Content-Length: 41

{"sku":"A1","qty":2,"customerId":"u42"}
```
```http
HTTP/1.1 201 Created
Location: /api/orders/9002
Content-Type: application/json
Cache-Control: no-store

{"id":9002,"status":"PLACED"}
```

## Methods
| Method | Safe | Idempotent | Use |
|---|---|---|---|
| GET | ✓ | ✓ | Read |
| HEAD / OPTIONS | ✓ | ✓ | Metadata / CORS preflight |
| POST | ✗ | ✗ | Create, actions |
| PUT | ✗ | ✓ | Replace |
| PATCH | ✗ | ✗ (usually) | Partial update |
| DELETE | ✗ | ✓ | Remove |

## Status codes
| Class | Examples |
|---|---|
| 1xx | 101 Switching Protocols (WebSocket) |
| 2xx | 200 OK, 201 Created, 204 No Content |
| 3xx | 301 Moved Permanently, 302/307 redirect, 304 Not Modified |
| 4xx | 400, 401, 403, 404, 409 Conflict, 422, 429 Too Many Requests |
| 5xx | 500, 502 Bad Gateway, 503 Unavailable, 504 Gateway Timeout |

## Important headers
`Cache-Control`, `ETag`/`If-None-Match`, `Content-Type`, `Accept`, `Authorization`, `Cookie`/`Set-Cookie`, `Connection: keep-alive`, `X-Forwarded-For`, CORS headers (`Access-Control-Allow-Origin`).

## Versions
| | HTTP/1.1 | HTTP/2 | HTTP/3 |
|---|---|---|---|
| Format | Text | Binary frames | Binary frames |
| Transport | TCP | TCP (+TLS) | **QUIC over UDP** (TLS 1.3 built in) |
| Concurrency | One request at a time per connection (browsers open ~6) | **Multiplexed streams** on one connection | Multiplexed, **independent** streams |
| Headers | Repeated plain text | HPACK compression | QPACK |
| HOL blocking | Request-level | **TCP-level** (one loss stalls all streams) | Solved |
| Setup | TCP + TLS (2–3 RTT) | same | 1 RTT, 0-RTT on resume |

## Statelessness
Each request carries everything needed; state lives in cookies, tokens or server-side stores. This is what lets you add servers behind a load balancer.

## Real-world view
CDNs and browsers negotiate HTTP/2 or 3 automatically (ALPN, Alt-Svc). gRPC runs on HTTP/2. Internally, services often still use HTTP/1.1 with connection pools.

## Interview questions
<details><summary>What problem does HTTP/2 multiplexing solve?</summary>HTTP/1.1 can only have one outstanding request per connection, so slow responses block others; HTTP/2 interleaves many streams over one connection.</details>
<details><summary>Why HTTP/3?</summary>TCP-level head-of-line blocking still affects HTTP/2; QUIC gives independent streams, faster handshakes and connection migration (Wi-Fi → mobile).</details>
<details><summary>Which methods are idempotent and why does it matter?</summary>GET, PUT, DELETE (and HEAD, OPTIONS). Clients and proxies can safely retry them after timeouts.</details>

## Quick recap
- Request = method, path, headers, body; response = status, headers, body.
- Know methods, idempotency and status classes.
- 1.1 → 2 (multiplexing) → 3 (QUIC, no TCP HOL).
