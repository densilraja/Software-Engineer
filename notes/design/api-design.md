# API Design

> **Level:** Beginner · A great API is predictable, backward-compatible, hard to misuse, and easy to evolve.

## In one line

A great API is predictable, backward-compatible, hard to misuse, and easy to evolve.

## Real-life analogy

An API is a restaurant menu. It tells you clearly what you can order, what extra options you can pass, and what plate you will get back: without walking into the kitchen.

## Why it exists

- **Without it:** Without **API Design**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A great API is predictable, backward-compatible, hard to misuse, and easy to evolve.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **Ravi's app** → **API Gateway** (`POST /v1/orders + Idempotency-Key`): The app sends the cart (2 Chicken Biryani), a Bearer token and a unique key for this tap.
2. **API Gateway** → **order API** (`auth, rate limit, X-Request-Id`): The gateway checks the token and limit and adds a request id for tracing.
3. **order API** → **Database** (`INSERT order + idempotency key`): The order and the key are saved together.
4. **order API** → **Ravi's app** (`201 Created, Location: /v1/orders/48213`): The app shows the order screen using the returned JSON.

## Small example

```http
POST /v1/orders HTTP/1.1
Host: api.example.com
Authorization: Bearer <token>
Idempotency-Key: 7c9e6679-7425-40de-944b-e07fc1f90ae7
Content-Type: application/json

{"itemId": "sku-42", "qty": 2}
```

**Expected output:** HTTP/1.1 200 OK (with JSON body or expected status header)

## Real project use

When your **Android app, iOS app, and web frontend** all call the same backend, this keeps the contract clean and prevents breaking older app versions.

## Common mistakes

- Use plural nouns (/v1/orders), never verbs (/createOrder).
- Skipping the basics of **API Design** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **API Design** locally.

## Interview corner

<details><summary>What makes a change backward-compatible in a REST API?</summary>
Adding optional request fields, adding new response fields (clients ignore unknown fields), or adding new endpoints. Renaming, removing, changing types, or making optional fields required are breaking changes.
</details>

<details><summary>Explain API Design in simple words.</summary>
A great API is predictable, backward-compatible, hard to misuse, and easy to evolve. Think of it like this: An API is a restaurant menu.
</details>

<details><summary>When would you use API Design in a real backend project?</summary>
When your Android app, iOS app, and web frontend all call the same backend, this keeps the contract clean and prevents breaking older app versions. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** A great API is predictable, backward-compatible, hard to misuse, and easy to evolve.
- Use plural nouns (/v1/orders), never verbs (/createOrder).
- Make POST writes retry-safe with Idempotency-Key.
- Return RFC 9457 ProblemDetail on errors and use cursor pagination for large lists.
- **Contract:** clean resource names, proper HTTP methods/status codes, OpenAPI spec.
