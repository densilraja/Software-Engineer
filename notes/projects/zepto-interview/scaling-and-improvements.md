# Scaling and Future Improvements

> Strong candidates know where their design stops working. Use this page for "how would you scale it?" and "what would you improve?".

## What breaks first, in order

| Load | First pain | Fix |
| --- | --- | --- |
| 10x reads | DB CPU on catalogue | Redis cache already in place; add a MySQL read replica for listings and analytics |
| 10x orders | Hikari pool waits | More backend instances, tune pool, keep transactions short |
| Hot product rush | Row lock queue on one inventory row | Redis atomic counter as a gate before the DB transaction |
| Many instances | Per-instance SSE, duplicated scheduled jobs | Redis pub/sub fan-out; ShedLock or `SKIP LOCKED` |
| Search traffic | LIKE / FULLTEXT limits | Elasticsearch or OpenSearch index fed from product events |
| 100x everything | One database | Split by domain (orders, catalogue), then shard orders by user |

## Concrete improvements I would make next

1. **Wire the outbox into flows**: enqueue refund and payment email events in the business transaction instead of relying only on after-commit listeners.
2. **Stricter idempotency**: store a hash of the request body with the key and return 409 `IDEMPOTENCY_KEY_REUSED` on mismatch; delete keys older than 24 hours.
3. **Payment reconciliation**: before expiring an order, ask Razorpay whether a CREATED payment was captured.
4. **Single-runner jobs**: ShedLock for `OrderExpiryJob`, `OutboxRelayJob` and token cleanup.
5. **SSE across instances**: publish status events on Redis pub/sub; each instance pushes to its own emitters.
6. **Instant logout**: Redis deny-list of access token ids (jti) with TTL = remaining lifetime.
7. **Per-user rate limits** on authenticated routes, plus edge limits (nginx `limit_req` or a gateway).
8. **Continuous deployment**: a deploy job after the release that updates the server and checks readiness.
9. **Distributed tracing**: OpenTelemetry with Tempo or Jaeger, so a request is visible across the app, DB and Razorpay calls.
10. **Event streaming**: Kafka for order events if more consumers appear (analytics, recommendations, warehouse).

## Flash sale design (popular follow-up)

```text
1. Before the sale: SET stock:sku42 1000 in Redis
2. Request: Lua script  if DECR(stock:sku42) >= 0 then allow else INCR back and reject
3. Allowed requests go to the normal checkout (DB lock + reserve) or a queue
4. DB stays the source of truth; Redis only stops 49,000 of 50,000 requests early
5. Reconcile Redis with DB after the sale
```

## Microservices split, if ever needed

| Service | Owns | Talks via |
| --- | --- | --- |
| Catalogue | products, categories, images | REST + product events |
| Inventory | stock, reservations | reserve/commit commands |
| Order | orders, status machine | saga orchestrator |
| Payment | Razorpay, refunds | events |
| Notification | email, SMS | consumes events only |

Checkout would become a saga: reserve stock, create order, take payment, with compensations (release stock, cancel order) on failure.

## Quick revision

- First bottlenecks: hot rows, DB pool, per-instance SSE and jobs.
- Next steps: outbox wiring, idempotency body hash, reconciliation, ShedLock, Redis pub/sub, jti deny-list.
- Flash sale: Redis DECR gate; DB still the truth.
- Microservices only with a reason; checkout becomes a saga.
