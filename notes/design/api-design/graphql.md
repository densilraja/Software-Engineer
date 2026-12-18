# GraphQL Basics

> GraphQL lets clients ask for the exact fields they need through a single typed endpoint — eliminating over-fetching and under-fetching across nested data.

## Core concepts

- **Schema (SDL):** defines `type`, `Query` (reads), `Mutation` (writes), `Subscription` (realtime).
- **Resolvers:** functions fetching data for each field.
- **N+1 problem:** fetching 20 orders then running 20 separate DB queries for each order's user → solved by **DataLoader** (batching + per-request caching).

## Runnable example

```graphql
query GetOrder($id: ID!) {
  order(id: $id) {
    id
    total
    customer { name }
  }
}
```

## Common pitfalls (watch out)

- **Watch out:** Always enforce query depth and complexity limits — a malicious client can send deeply nested circular queries and DoS your server.
- **Watch out:** Because every GraphQL request is usually POST /graphql returning 200 OK, standard HTTP/CDN GET caching doesn't work out of the box.

## Interview questions

<details><summary>How does DataLoader solve the N+1 problem in GraphQL?</summary>
It collects all individual IDs requested during a single execution tick and batches them into one SELECT ... WHERE id IN (...) query.
</details>

## Quick recap

- Single endpoint, strongly typed schema, client picks exact fields.
- Use DataLoader for N+1 and depth/complexity limits for security.
