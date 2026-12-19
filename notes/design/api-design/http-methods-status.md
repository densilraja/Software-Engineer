# HTTP Methods & Status Codes

> **Level:** Beginner · Use exact HTTP methods and status codes so clients, browsers, caches and retries behave reliably without custom hacks.

## In one line

Use exact HTTP methods and status codes so clients, browsers, caches and retries behave reliably without custom hacks.

## Real-life analogy

Think of an API like a clear restaurant menu: customers know exactly what to ask for and what they will receive, without stepping into the kitchen.

## Why it exists

- **Without it:** Without **HTTP Methods & Status Codes**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Use exact HTTP methods and status codes so clients, browsers, caches and retries behave reliably without custom hacks.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Success (201)**

1. **Ravi's app** → **order API** (`POST /orders`): A valid order.
2. **order API** → **Ravi's app** (`201 Created + Location`): The new order exists at /orders/48213.

**Rate limit (429)**

3. **Ravi's app** → **order API** (`30 refreshes in 5 s`): The tracking screen is refreshing too often.
4. **order API** → **Ravi's app** (`429 + Retry-After: 10`): The app waits 10 seconds before trying again.

## Small example

```http
HTTP/1.1 201 Created
Location: /v1/orders/42
Content-Type: application/json

{"id": 42, "status": "PENDING"}
```

**Expected output:** HTTP/1.1 200 OK (with JSON body or expected status header)

## Real project use

When your **Android app, iOS app, and web frontend** all call the same backend, this keeps the contract clean and prevents breaking older app versions.

## Common mistakes

- Avoid returning 200 OK with { "error": "not found" }, it breaks HTTP monitoring, CDN caching and automatic retry logic.
- Skipping the basics of **HTTP Methods & Status Codes** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **HTTP Methods & Status Codes** locally.

## Interview corner

<details><summary>What is the difference between PUT and PATCH?</summary>
PUT replaces the entire resource (omitted fields reset to defaults). PATCH applies a partial update to only the provided fields.
</details>

<details><summary>Explain HTTP Methods & Status Codes in simple words.</summary>
Use exact HTTP methods and status codes so clients, browsers, caches and retries behave reliably without custom hacks. Think of it like this: Think of an API like a clear restaurant menu: customers know exactly what to ask for and what they will receive, without stepping into the kitchen.
</details>

<details><summary>When would you use HTTP Methods & Status Codes in a real backend project?</summary>
When your Android app, iOS app, and web frontend all call the same backend, this keeps the contract clean and prevents breaking older app versions. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Use exact HTTP methods and status codes so clients, browsers, caches and retries behave reliably without custom hacks.
- Safe = no side effects (GET). Idempotent = same result if repeated (GET, PUT, DELETE).
- 4xx = caller's fault; 5xx = server's fault (safe to retry with backoff).
- Avoid returning 200 OK with { "error": "not found" }, it breaks HTTP monitoring, CDN caching and automatic retry logic.
- **Watch out:** Avoid returning 200 OK with { "error": "not found" }, it breaks HTTP monitoring, CDN caching and automatic retry…

<details><summary>Quick comparison table (extra reference)</summary>

| Method | Safe? | Idempotent? | Typical status |
|---|---|---|---|
| `GET` | Yes | Yes | `200`, `404` |
| `POST` | No | **No** | `201`, `202`, `400`, `409` |
| `PUT` | No | Yes | `200`, `204` |
| `PATCH` | No | Usually no | `200` |
| `DELETE` | No | Yes | `204`, `404` |

</details>
