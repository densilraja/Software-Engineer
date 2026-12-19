# Whiteboard Walkthrough

> When they say "can you draw the architecture?", draw it in this order. Each step is one or two sentences.

## Step 1: the users and the entry point

Draw four stick figures (customer, vendor, admin, rider) pointing to one box: **React SPA served by nginx**.

Say: "Everyone uses the same React app. nginx serves it and also proxies `/api` to the backend, so the browser only talks to one origin. That lets me keep the refresh token in a strict same-site cookie and avoid CORS."

## Step 2: the backend

Draw a big box **Spring Boot**, with small boxes inside: auth, catalogue, cart, order, inventory, payment, delivery, notification.

Say: "It is a modular monolith, package by feature. Features talk through service interfaces or events, never each other's repositories, so I could split out payments or notifications later."

## Step 3: data stores

Draw **MySQL** and **Redis** to the right.

Say: "MySQL is the source of truth for everything that involves money or stock, because I need multi-row transactions and row locks. Redis caches the catalogue and holds rate limit counters shared by all instances. Redis is optional: if it is down the app falls back to MySQL and in-memory limits."

## Step 4: external services

Draw **Razorpay**, **SMTP**, **S3**.

Say: "Razorpay for payments, with signed webhooks coming back to us. Emails are sent after the transaction commits, on an async thread pool. Product images go to local disk or S3."

## Step 5: walk one request

Trace an arrow for "place order": SPA, nginx, rate limit filter, JWT filter, OrderController, OrderService, lock inventory rows, insert order, publish event, commit, async email.

Say: "This one transaction reserves stock, creates the order with price snapshots, redeems the coupon and records the idempotency key. Payment is a separate step, so no locks are held while the user is paying."

## Step 6: operations

Draw **Docker Compose** around it and **Prometheus/Grafana** on the side, **GitHub Actions** at the top.

Say: "Everything runs in Docker Compose with health checks. CI runs static analysis, unit and Testcontainers integration tests with coverage gates. Metrics go to Prometheus and a Grafana dashboard, and every log line carries a trace id."

## What the final picture looks like

```text
 [Customer] [Vendor] [Admin] [Rider]
        \      |       |      /
        [ React SPA  +  nginx ]           GitHub Actions -> GHCR images
                  | /api
   [ Spring Boot: auth | catalog | cart | order | inventory | payment | delivery | notify ]
        |            |              |             |             |
     [MySQL]      [Redis]      [Razorpay]      [SMTP]      [Disk/S3]
                                   ^ webhooks
   Prometheus -> Grafana      (all inside Docker Compose)
```

## Common follow-ups while drawing

| They point at | Be ready to explain |
| --- | --- |
| nginx | same-origin cookie, forwarded headers, SPA routing |
| order box | the checkout transaction, idempotency |
| MySQL | why SQL, locks, schema, indexes |
| Redis | what is cached, TTLs, rate limiting script, fallback |
| Razorpay arrow | signature, webhooks, refunds |
| async email | after commit, retries, outbox |

## Quick revision

- Draw in order: users, SPA + nginx, Spring Boot modules, MySQL + Redis, external services, one request, operations.
- One or two sentences per box, each with a reason.
- Trace "place order" end to end; mention no locks held during payment.
