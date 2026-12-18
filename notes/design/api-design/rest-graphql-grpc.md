# REST vs GraphQL vs gRPC

> Pick the right API style for the job: REST for public APIs, GraphQL for complex client-driven UIs, gRPC for internal microservice communication.

## Side-by-side

| Feature | REST | GraphQL | gRPC |
|---|---|---|---|
| Payload | JSON (text) | JSON (text) | Protobuf (binary) |
| Transport | HTTP/1.1 or 2 | HTTP/1.1 or 2 | HTTP/2 (required) |
| Contract | Optional (OpenAPI) | Strict SDL | Strict `.proto` |
| HTTP caching | Built-in (`ETag`/CDN) | Manual (client cache) | Manual |
| Browser support | Native | Native | Needs `grpc-web` proxy |
| Best for | Public APIs, CRUD | Mobile/web aggregation, BFF | Internal microservices, streaming |

## Runnable example

```text
Common production stack:
Browser ──(REST or GraphQL)──> API Gateway ──(gRPC)──> Internal Microservices
```

## Common pitfalls (watch out)

- **Watch out:** Don't switch from REST to GraphQL just for hype — REST with a few well-designed endpoints is simpler to cache, secure and operate.

## Interview questions

<details><summary>When would you choose REST over gRPC?</summary>
For public-facing APIs, webhooks, browser clients without a proxy, or anywhere human readability and CDN/HTTP caching matter.
</details>

## Quick recap

- Public API → REST. Flexible UI with many screens → GraphQL. Fast internal RPC → gRPC.
