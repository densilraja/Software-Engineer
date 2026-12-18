# REST Principles & Naming

> REST models your domain as stateless resources identified by URIs and manipulated via standard HTTP verbs.

## Naming conventions

| Good | Avoid | Why |
|---|---|---|
| `GET /v1/orders` | `GET /getAllOrders` | Nouns in URI, verb in HTTP method |
| `POST /v1/orders/42/cancel` | `GET /cancelOrder?id=42` | State transitions use POST on sub-resource |
| `/user-profiles` | `/userProfiles` | Use lowercase kebab-case |
| `/users/7/orders` | `/users/7/orders/42/items/9/tax` | Keep nesting <= 2 levels deep |

## Runnable example

```text
GET    /v1/books          # list books
POST   /v1/books          # create book
GET    /v1/books/{id}     # fetch one
PUT    /v1/books/{id}     # full replace
PATCH  /v1/books/{id}     # partial update
DELETE /v1/books/{id}     # remove
```

## Common pitfalls (watch out)

- **Watch out:** Never perform state-changing mutations (like delete or cancel) inside a GET endpoint — proxies, crawlers and prefetchers can trigger it.

## Interview questions

<details><summary>What does 'stateless' mean in REST?</summary>
Every request must contain all information needed to understand and authenticate it (e.g. token, params). The server stores no client session context between requests.
</details>

## Quick recap

- Plural lowercase kebab-case nouns; HTTP method = action.
- Limit URI nesting to 2 levels; use query params for filtering/sorting.
