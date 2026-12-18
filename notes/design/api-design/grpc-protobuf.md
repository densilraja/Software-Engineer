# gRPC & Protobuf Basics

> **Level:** Advanced · gRPC is a high-performance RPC framework using binary Protocol Buffers over HTTP/2 — ideal for low-latency, strongly-typed microservice-to-microservice calls.

## In one line

gRPC is a high-performance RPC framework using binary Protocol Buffers over HTTP/2 — ideal for low-latency, strongly-typed microservice-to-microservice calls.

## Real-life analogy

REST JSON is writing a full English sentence on paper. gRPC with Protobuf is sending crisp binary Morse code over a fast express line—tiny, strict, and blazing fast.

## Why it exists

- **Without it:** Without **gRPC & Protobuf Basics**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** gRPC is a high-performance RPC framework using binary Protocol Buffers over HTTP/2 — ideal for low-latency, strongly-typed microservice-to-microservice calls.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Order Svc** → **HTTP/2** (`encode proto`): Struct is serialized to compact binary using field tags 1, 2.
2. **HTTP/2** → **Inventory Svc** (`Reserve()`): Multiplexed over a single persistent HTTP/2 stream.
3. **Inventory Svc** → **Order Svc** (`ok=true (2 ms)`): Low latency and minimal CPU parsing overhead.

## Small example

```protobuf
// Minimal example: gRPC & Protobuf Basics
syntax = "proto3";
service Inventory {
  rpc Reserve (ReserveReq) returns (ReserveRes);
}
message ReserveReq { string sku = 1; int32 qty = 2; }
message ReserveRes { bool ok = 1; }
```

**Expected output:** Config is loaded when the service/tool starts—no error means the syntax is valid.

## Real project use

When your **Android app, iOS app, and web frontend** all call the same backend, this keeps the contract clean and prevents breaking older app versions.

## Common mistakes

- Never reuse or change the field number (1, 2, 3...) of a deleted Protobuf field — wire encoding relies on numbers, not names. Mark removed ones `reserved`.
- Always propagate gRPC deadlines (timeouts) so slow downstream calls don't pile up.
- Skipping the basics of **gRPC & Protobuf Basics** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>Why does gRPC need L7 load balancing instead of L4?</summary>
gRPC multiplexes thousands of RPCs over a single long-lived HTTP/2 TCP connection. An L4 balancer pins all of them to one backend; an L7 balancer balances individual RPC frames.
</details>

<details><summary>Explain gRPC & Protobuf Basics in simple words.</summary>
gRPC is a high-performance RPC framework using binary Protocol Buffers over HTTP/2 — ideal for low-latency, strongly-typed microservice-to-microservice calls. Think of it like this: REST JSON is writing a full English sentence on paper.
</details>

<details><summary>When would you use gRPC & Protobuf Basics in a real backend project?</summary>
When your Android app, iOS app, and web frontend all call the same backend, this keeps the contract clean and prevents breaking older app versions. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** gRPC is a high-performance RPC framework using binary Protocol Buffers over HTTP/2 — ideal for low-latency, strongly-typed microservice-to-microservice calls.
- HTTP/2 + binary Protobuf = compact, fast, multiplexed, typed.
- Keep field numbers forever; mark deleted ones `reserved`.
- Never reuse or change the field number (1, 2, 3...) of a deleted Protobuf field — wire encoding relies on numbers, not names. Mark removed ones `reserved`.
- Always propagate gRPC deadlines (timeouts) so slow downstream calls don't pile up.
