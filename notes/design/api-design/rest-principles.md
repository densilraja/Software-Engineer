# REST Principles & Naming

> **Level:** Beginner · REST models your domain as stateless resources identified by URIs and manipulated via standard HTTP verbs.

## In one line

REST models your domain as stateless resources identified by URIs and manipulated via standard HTTP verbs.

## Real-life analogy

Think of an API like a clear restaurant menu: customers know exactly what to ask for and what they will receive, without stepping into the kitchen.

## Why it exists

- **Without it:** Without **REST Principles & Naming**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** REST models your domain as stateless resources identified by URIs and manipulated via standard HTTP verbs.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **Ravi's app** → **/v1/orders** (`POST (create)`): Creates order 48213, returns 201 Created.
2. **Ravi's app** → **/v1/orders/48213** (`GET (read)`): Reads it, no side effects. Safe to retry and cache.
3. **Ravi's app** → **/v1/orders/48213** (`PATCH (update)`): Ravi fixes his flat number in the address.
4. **Ravi's app** → **/v1/orders/48213** (`DELETE (cancel)`): He cancels before the restaurant accepts. 204 No Content.

## Small example

```text
GET    /v1/books          # list books
POST   /v1/books          # create book
GET    /v1/books/{id}     # fetch one
PUT    /v1/books/{id}     # full replace
PATCH  /v1/books/{id}     # partial update
DELETE /v1/books/{id}     # remove
```

**Expected output:** Runs cleanly and confirms the expected behaviour for REST Principles & Naming.

## Real project use

When your **Android app, iOS app, and web frontend** all call the same backend, this keeps the contract clean and prevents breaking older app versions.

## Common mistakes

- Never perform state-changing mutations (like delete or cancel) inside a GET endpoint: proxies, crawlers and prefetchers can trigger it.
- Skipping the basics of **REST Principles & Naming** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **REST Principles & Naming** locally.

## Interview corner

<details><summary>What does 'stateless' mean in REST?</summary>
Every request must contain all information needed to understand and authenticate it (e.g. token, params). The server stores no client session context between requests.
</details>

<details><summary>Explain REST Principles & Naming in simple words.</summary>
REST models your domain as stateless resources identified by URIs and manipulated via standard HTTP verbs. Think of it like this: Think of an API like a clear restaurant menu: customers know exactly what to ask for and what they will receive, without stepping into the kitchen.
</details>

<details><summary>When would you use REST Principles & Naming in a real backend project?</summary>
When your Android app, iOS app, and web frontend all call the same backend, this keeps the contract clean and prevents breaking older app versions. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** REST models your domain as stateless resources identified by URIs and manipulated via standard HTTP verbs.
- Plural lowercase kebab-case nouns; HTTP method = action.
- Limit URI nesting to 2 levels; use query params for filtering/sorting.
- Never perform state-changing mutations (like delete or cancel) inside a GET endpoint: proxies, crawlers and prefetchers can trigger it.
- **Watch out:** Never perform state-changing mutations (like delete or cancel) inside a GET endpoint: proxies, crawlers and…

<details><summary>Quick comparison table (extra reference)</summary>

| Good | Avoid | Why |
|---|---|---|
| `GET /v1/orders` | `GET /getAllOrders` | Nouns in URI, verb in HTTP method |
| `POST /v1/orders/42/cancel` | `GET /cancelOrder?id=42` | State transitions use POST on sub-resource |
| `/user-profiles` | `/userProfiles` | Use lowercase kebab-case |
| `/users/7/orders` | `/users/7/orders/42/items/9/tax` | Keep nesting <= 2 levels deep |

</details>
