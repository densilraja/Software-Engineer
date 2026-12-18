# Sync vs Async Communication

> **Level:** Intermediate · Services talk synchronously (request/response: REST, gRPC) or asynchronously (messages/events via a broker).

## In one line

Services talk synchronously (request/response: REST, gRPC) or asynchronously (messages/events via a broker).

## Real-life analogy

Think of microservices like a food court instead of one giant kitchen: each stall cooks its own dish, and if the dosa stall closes, the biryani stall keeps serving.

## Why it exists

- **Without it:** Without **Sync vs Async Communication**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Services talk synchronously (request/response: REST, gRPC) or asynchronously (messages/events via a broker).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Client** → **Order service** (`POST /orders`): The order service calls every dependency in sequence.
2. **Order service** → **Inventory** (`Reserve (20 ms)`): GRPC call succeeds.
3. **Order service** → **Payment** (`Charge (300 ms)`): Payment succeeds.
4. **Order service** → **Email** (`Send receipt…`): The email service is down: timeout after 5 s.
5. **Order service** → **Client** (`500 after 5.3 s`): A non-essential dependency failed the whole order.
6. **Client** → **Order service** (`POST /orders`): Only steps that must succeed now stay synchronous.

## Small example

```protobuf
// Minimal example: Sync vs Async Communication
service Inventory { rpc Reserve(ReserveRequest) returns (ReserveReply); }
message ReserveRequest { string sku = 1; int32 qty = 2; string order_id = 3; }
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Real project use

In a **large food delivery platform**, separate teams own Orders, Delivery, and Payments using this pattern so one team can ship without blocking another.

## Common mistakes

- Skipping the basics of **Sync vs Async Communication** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Sync vs Async Communication** locally.
- Copying a snippet from the internet without checking how **Sync vs Async Communication** behaves under real production load.

## Interview corner

<details><summary>When would you choose async messaging?</summary>
When the caller doesn't need the result immediately, to decouple availability, smooth spikes, or notify multiple consumers.
</details>

<details><summary>Why is a long chain of synchronous calls risky?</summary>
Latencies add up and availability multiplies down; one slow service can exhaust threads up the chain.
</details>

<details><summary>Command vs event?</summary>
A command asks a specific service to do something; an event announces something that already happened, for anyone interested.
</details>

## Quick revision

- **What it is:** Services talk synchronously (request/response: REST, gRPC) or asynchronously (messages/events via a broker).
- Sync for queries needing answers now; async for decoupling.
- gRPC internally, REST publicly.
- Prefer events for integration; version contracts carefully.
- **Command**: "ReserveStock" → one intended handler, expects an outcome.

<details><summary>Quick comparison table (extra reference)</summary>

| | Synchronous (REST/gRPC) | Asynchronous (Kafka/RabbitMQ/SQS) |
|---|---|---|
| Coupling | Caller needs callee **up now** | Producer doesn't care who's listening or when |
| Latency | Adds up along the chain | Response returned before work finishes |
| Failure | Cascades without timeouts/circuit breakers | Buffered; retried later |
| Consistency | Immediate result | Eventual |
| Debugging | Easier (stack-like) | Needs tracing, correlation ids |
| Use | Queries, user needs answer now | Commands that can complete later, notifications, integration |

</details>
