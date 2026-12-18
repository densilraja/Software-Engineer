# REST vs GraphQL vs gRPC

> **Level:** Advanced · Pick the right API style for the job: REST for public APIs, GraphQL for complex client-driven UIs, gRPC for internal microservice communication.

## In one line

Pick the right API style for the job: REST for public APIs, GraphQL for complex client-driven UIs, gRPC for internal microservice communication.

## Real-life analogy

Think of an API like a clear restaurant menu: customers know exactly what to ask for and what they will receive, without stepping into the kitchen.

## Why it exists

- **Without it:** Without **REST vs GraphQL vs gRPC**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Pick the right API style for the job: REST for public APIs, GraphQL for complex client-driven UIs, gRPC for internal microservice communication.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Mobile / Web** → **Gateway / BFF** (`REST / GraphQL`): Browser-friendly JSON contract at the edge.
2. **Gateway / BFF** → **Orders, Users** (`gRPC fan-out`): Fast binary HTTP/2 calls between internal services.
3. **Result**: The workflow finishes cleanly and returns the updated state to the caller.

## Small example

```text
Common production stack:
Browser ──(REST or GraphQL)──> API Gateway ──(gRPC)──> Internal Microservices
```

**Expected output:** Runs cleanly and confirms the expected behaviour for REST vs GraphQL vs gRPC.

## Real project use

When your **Android app, iOS app, and web frontend** all call the same backend, this keeps the contract clean and prevents breaking older app versions.

## Common mistakes

- Don't switch from REST to GraphQL just for hype — REST with a few well-designed endpoints is simpler to cache, secure and operate.
- Skipping the basics of **REST vs GraphQL vs gRPC** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **REST vs GraphQL vs gRPC** locally.

## Interview corner

<details><summary>When would you choose REST over gRPC?</summary>
For public-facing APIs, webhooks, browser clients without a proxy, or anywhere human readability and CDN/HTTP caching matter.
</details>

<details><summary>Explain REST vs GraphQL vs gRPC in simple words.</summary>
Pick the right API style for the job: REST for public APIs, GraphQL for complex client-driven UIs, gRPC for internal microservice communication.
</details>

<details><summary>When would you use REST vs GraphQL vs gRPC in a real backend project?</summary>
When your Android app, iOS app, and web frontend all call the same backend, this keeps the contract clean and prevents breaking older app versions. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Pick the right API style for the job: REST for public APIs, GraphQL for complex client-driven UIs, gRPC for internal microservice communication.
- Public API → REST. Flexible UI with many screens → GraphQL. Fast internal RPC → gRPC.
- Don't switch from REST to GraphQL just for hype — REST with a few well-designed endpoints is simpler to cache, secure and operate.
- **Watch out:** Don't switch from REST to GraphQL just for hype — REST with a few well-designed endpoints is simpler to cache,…
- **In the animation:** starts with `REST / GraphQL` and finishes at `gRPC fan-out`.

<details><summary>Quick comparison table (extra reference)</summary>

| Feature | REST | GraphQL | gRPC |
|---|---|---|---|
| Payload | JSON (text) | JSON (text) | Protobuf (binary) |
| Transport | HTTP/1.1 or 2 | HTTP/1.1 or 2 | HTTP/2 (required) |
| Contract | Optional (OpenAPI) | Strict SDL | Strict `.proto` |
| HTTP caching | Built-in (`ETag`/CDN) | Manual (client cache) | Manual |
| Browser support | Native | Native | Needs `grpc-web` proxy |
| Best for | Public APIs, CRUD | Mobile/web aggregation, BFF | Internal microservices, streaming |

</details>
