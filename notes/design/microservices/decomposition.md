# Decomposition & Bounded Contexts

> **Level:** Beginner · The hardest microservices decision is where to draw the boundaries.

## In one line

The hardest microservices decision is where to draw the boundaries.

## Real-life analogy

Think of microservices like a food court instead of one giant kitchen: each stall cooks its own dish, and if the dosa stall closes, the biryani stall keeps serving.

## Why it exists

- **Without it:** Without **Decomposition & Bounded Contexts**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** The hardest microservices decision is where to draw the boundaries.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Clients** → **Gateway / proxy** (`all requests`): A gateway is placed in front of the monolith first.
2. **Gateway / proxy** → **Monolith** (`everything`): All features live in one deployable.
3. **Monolith** → **Shared DB** (`shared tables`): Every change touches the same codebase and database.
4. **notification-service** (`build notification-service`): One bounded context extracted, with its own database.
5. **Gateway / proxy** → **notification-service** (`/notifications/* → new service`): The gateway routes that capability to the new service.
6. **Monolith** → **Event stream** (`publish OrderPlaced`): The monolith emits events instead of sending emails itself.

## Small example

```text
1. Put a gateway/proxy in front of the monolith
2. Build the new service for one capability (e.g. notifications)
3. Route that traffic to the new service; sync data via events/CDC
4. Repeat; the monolith shrinks until it can be retired
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Decomposition & Bounded Contexts.

## Hands-on: more code and commands

### Database per service

```text
order-service    → orders DB      (only it writes/reads directly)
payment-service  → payments DB
catalog-service  → catalog DB (+ search index)
```
No shared tables: other services use the API or subscribe to events. Joins across services become API composition or replicated read models.

## Real project use

In a **large food delivery platform**, separate teams own Orders, Delivery, and Payments using this pattern so one team can ship without blocking another.

## Common mistakes

- Skipping the basics of **Decomposition & Bounded Contexts** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Decomposition & Bounded Contexts** locally.
- Copying a snippet from the internet without checking how **Decomposition & Bounded Contexts** behaves under real production load.

## Interview corner

<details><summary>How do you decide service boundaries?</summary>
By business capabilities and bounded contexts, minimising cross-service transactions and chatty calls, with each service owning its data.
</details>

<details><summary>Why database per service?</summary>
So services can evolve schemas and deploy independently; a shared database couples them at the data level.
</details>

<details><summary>What is the strangler fig pattern?</summary>
Incrementally replacing parts of a monolith by routing specific functionality to new services until the old system is gone.
</details>

## Quick revision

- **What it is:** The hardest microservices decision is where to draw the boundaries.
- Split by business capability / bounded context.
- Each service owns its data; integrate via APIs and events.
- Strangler fig for migrations; modular monolith first is fine.
- Every feature touches 5 services ("distributed monolith").

<details><summary>Quick comparison table (extra reference)</summary>

| Approach | Example |
|---|---|
| **Business capability** | Catalog, Cart, Ordering, Payment, Shipping, Notification |
| **Subdomain / bounded context** (DDD) | "Product" means different things in Catalog (description, images) vs Inventory (stock, warehouse) |
| By volatility / scaling needs | Search scales differently from checkout |
| ✗ By technical layer | "DB service", "UI service": creates chatty coupling |

</details>
