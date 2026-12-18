# gRPC & Protobuf Basics

> gRPC is a high-performance RPC framework using binary Protocol Buffers over HTTP/2 — ideal for low-latency, strongly-typed microservice-to-microservice calls.

## 4 RPC modes

1. **Unary:** 1 request → 1 response (like REST).
2. **Server streaming:** 1 request → stream of responses.
3. **Client streaming:** stream of requests → 1 response.
4. **Bidirectional streaming:** both stream simultaneously over one HTTP/2 connection.

## Runnable example

```protobuf
syntax = "proto3";
service Inventory {
  rpc Reserve (ReserveReq) returns (ReserveRes);
}
message ReserveReq { string sku = 1; int32 qty = 2; }
message ReserveRes { bool ok = 1; }
```

## Common pitfalls (watch out)

- **Watch out:** Never reuse or change the field number (1, 2, 3...) of a deleted Protobuf field — wire encoding relies on numbers, not names. Mark removed ones `reserved`.
- **Watch out:** Always propagate gRPC deadlines (timeouts) so slow downstream calls don't pile up.

## Interview questions

<details><summary>Why does gRPC need L7 load balancing instead of L4?</summary>
gRPC multiplexes thousands of RPCs over a single long-lived HTTP/2 TCP connection. An L4 balancer pins all of them to one backend; an L7 balancer balances individual RPC frames.
</details>

## Quick recap

- HTTP/2 + binary Protobuf = compact, fast, multiplexed, typed.
- Keep field numbers forever; mark deleted ones `reserved`.
