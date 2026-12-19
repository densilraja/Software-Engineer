# GraphQL Basics

> **Level:** Intermediate · GraphQL lets clients ask for the exact fields they need through a single typed endpoint: removing over-fetching and under-fetching across nested data.

## In one line

GraphQL lets clients ask for the exact fields they need through a single typed endpoint: removing over-fetching and under-fetching across nested data.

## Real-life analogy

REST is a fixed thali: you get dal, rice, roti, and sweet even if you only wanted roti. GraphQL is à la carte: you order the exact items you want in one go.

## Why it exists

- **Without it:** Without **GraphQL Basics**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** GraphQL lets clients ask for the exact fields they need through a single typed endpoint: removing over-fetching and under-fetching across nested data.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **Ravi's app** → **Resolvers** (`orders(last: 20) { restaurant { name } }`): One request asks for exactly the fields the screen needs.
2. **Resolvers** → **DataLoader** (`20 x load(restaurantId)`): Each order's resolver asks for its restaurant. DataLoader collects them.
3. **DataLoader** → **Database** (`WHERE id IN (...20 ids)`): One SQL query instead of 20. The N+1 problem is gone.

## Small example

```graphql
// Minimal example: GraphQL Basics
query GetOrder($id: ID!) {
  order(id: $id) {
    id
    total
    customer { name }
  }
}
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Real project use

When your **Android app, iOS app, and web frontend** all call the same backend, this keeps the contract clean and prevents breaking older app versions.

## Common mistakes

- Skipping the basics of **GraphQL Basics** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **GraphQL Basics** locally.
- Copying a snippet from the internet without checking how **GraphQL Basics** behaves under real production load.

## Interview corner

<details><summary>How does DataLoader solve the N+1 problem in GraphQL?</summary>
It collects all individual IDs requested during a single execution tick and batches them into one SELECT ... WHERE id IN (...) query.
</details>

<details><summary>Explain GraphQL Basics in simple words.</summary>
GraphQL lets clients ask for the exact fields they need through a single typed endpoint: removing over-fetching and under-fetching across nested data. Think of it like this: REST is a fixed thali, you get dal, rice, roti, and sweet even if you only wanted roti.
</details>

<details><summary>When would you use GraphQL Basics in a real backend project?</summary>
When your Android app, iOS app, and web frontend all call the same backend, this keeps the contract clean and prevents breaking older app versions. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** GraphQL lets clients ask for the exact fields they need through a single typed endpoint: removing over-fetching and under-fetching across nested data.
- Single endpoint, strongly typed schema, client picks exact fields.
- Use DataLoader for N+1 and depth/complexity limits for security.
- **Schema (SDL):** defines `type`, `Query` (reads), `Mutation` (writes), `Subscription` (realtime).
- **Resolvers:** functions fetching data for each field.
