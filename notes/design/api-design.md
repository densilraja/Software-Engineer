# API Design

> A great API is predictable, backward-compatible, hard to misuse, and easy to evolve. Master REST conventions, idempotency, pagination, error contracts, GraphQL, gRPC and API gateways.

## Core pillars

- **Contract:** clean resource names, proper HTTP methods/status codes, OpenAPI spec.
- **Reliability:** idempotency keys on retries, rate limits, timeouts, consistent RFC 9457 error bodies.
- **Scalability:** cursor pagination, filtering/sorting, caching headers (`ETag`, `Cache-Control`).
- **Protocol choice:** REST (public/CRUD), GraphQL (flexible UI graphs), gRPC (fast internal RPCs).

## Runnable example

```http
POST /v1/orders HTTP/1.1
Host: api.example.com
Authorization: Bearer <token>
Idempotency-Key: 7c9e6679-7425-40de-944b-e07fc1f90ae7
Content-Type: application/json

{"itemId": "sku-42", "qty": 2}
```

## Common pitfalls (watch out)

- **Watch out:** Treat every public API field as a long-term promise — removing or renaming a field is a breaking change for existing clients.

## Interview questions

<details><summary>What makes a change backward-compatible in a REST API?</summary>
Adding optional request fields, adding new response fields (clients ignore unknown fields), or adding new endpoints. Renaming, removing, changing types, or making optional fields required are breaking changes.
</details>

## Quick recap

- Use plural nouns (/v1/orders), never verbs (/createOrder).
- Make POST writes retry-safe with Idempotency-Key.
- Return RFC 9457 ProblemDetail on errors and use cursor pagination for large lists.
