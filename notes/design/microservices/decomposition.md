# Decomposition & Bounded Contexts

> The hardest microservices decision is **where to draw the boundaries**. Good services align with **business capabilities** and DDD **bounded contexts**, own their data, and can change and deploy independently.

## Ways to split
| Approach | Example |
|---|---|
| **Business capability** | Catalog, Cart, Ordering, Payment, Shipping, Notification |
| **Subdomain / bounded context** (DDD) | "Product" means different things in Catalog (description, images) vs Inventory (stock, warehouse) |
| By volatility / scaling needs | Search scales differently from checkout |
| ✗ By technical layer | "DB service", "UI service": creates chatty coupling |

## Bounded contexts
Each context has its own **ubiquitous language** and model. The same real thing gets different models per context; contexts integrate through APIs/events and translate at the edges (anti-corruption layer).

## Database per service
```text
order-service    → orders DB      (only it writes/reads directly)
payment-service  → payments DB
catalog-service  → catalog DB (+ search index)
```
No shared tables: other services use the API or subscribe to events. Joins across services become API composition or replicated read models.

## Migrating a monolith: strangler fig
```text
1. Put a gateway/proxy in front of the monolith
2. Build the new service for one capability (e.g. notifications)
3. Route that traffic to the new service; sync data via events/CDC
4. Repeat; the monolith shrinks until it can be retired
```

## Signs of bad boundaries
- Every feature touches 5 services ("distributed monolith").
- Services calling each other synchronously in long chains.
- Shared database or shared domain library with business logic.
- Teams constantly coordinating releases.

## When not to use microservices
Small team, unclear domain, early product: start with a **modular monolith** with clear module boundaries; extract services when scaling or team autonomy demands it.

## Interview questions
<details><summary>How do you decide service boundaries?</summary>By business capabilities and bounded contexts, minimising cross-service transactions and chatty calls, with each service owning its data.</details>
<details><summary>Why database per service?</summary>So services can evolve schemas and deploy independently; a shared database couples them at the data level.</details>
<details><summary>What is the strangler fig pattern?</summary>Incrementally replacing parts of a monolith by routing specific functionality to new services until the old system is gone.</details>

## Quick recap
- Split by business capability / bounded context.
- Each service owns its data; integrate via APIs and events.
- Strangler fig for migrations; modular monolith first is fine.
