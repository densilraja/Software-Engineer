# Sync vs Async Communication

> Services talk **synchronously** (request/response: REST, gRPC) or **asynchronously** (messages/events via a broker). Sync is simpler to reason about; async decouples availability and absorbs load.

## Comparison
| | Synchronous (REST/gRPC) | Asynchronous (Kafka/RabbitMQ/SQS) |
|---|---|---|
| Coupling | Caller needs callee **up now** | Producer doesn't care who's listening or when |
| Latency | Adds up along the chain | Response returned before work finishes |
| Failure | Cascades without timeouts/circuit breakers | Buffered; retried later |
| Consistency | Immediate result | Eventual |
| Debugging | Easier (stack-like) | Needs tracing, correlation ids |
| Use | Queries, user needs answer now | Commands that can complete later, notifications, integration |

## REST vs gRPC
| | REST/JSON | gRPC |
|---|---|---|
| Transport | HTTP/1.1 or 2 | HTTP/2 |
| Payload | JSON text | Protobuf binary |
| Contract | OpenAPI (optional) | `.proto` required, codegen |
| Streaming | Limited (SSE) | Client/server/bidi streaming |
| Best for | Public APIs, browsers | Internal low-latency service calls |

```protobuf
service Inventory { rpc Reserve(ReserveRequest) returns (ReserveReply); }
message ReserveRequest { string sku = 1; int32 qty = 2; string order_id = 3; }
```

## Commands vs events
- **Command**: "ReserveStock" → one intended handler, expects an outcome.
- **Event**: "OrderPlaced" → fact that happened; any number of subscribers.
Event-driven designs reduce coupling: the order service doesn't know email/analytics exist.

## Avoid
- Long synchronous chains (A → B → C → D): latency and availability multiply (0.99⁴ ≈ 96%).
- Chatty fine-grained calls: batch or reshape APIs.
- Using async where the user needs an immediate answer.

## Contracts and versioning
Backward-compatible changes (add optional fields), versioned APIs (`/v2`), schema registry for events (Avro/Protobuf), consumer-driven contract tests (Pact).

## Interview questions
<details><summary>When would you choose async messaging?</summary>When the caller doesn't need the result immediately, to decouple availability, smooth spikes, or notify multiple consumers.</details>
<details><summary>Why is a long chain of synchronous calls risky?</summary>Latencies add up and availability multiplies down; one slow service can exhaust threads up the chain.</details>
<details><summary>Command vs event?</summary>A command asks a specific service to do something; an event announces something that already happened, for anyone interested.</details>

## Quick recap
- Sync for queries needing answers now; async for decoupling.
- gRPC internally, REST publicly.
- Prefer events for integration; version contracts carefully.
