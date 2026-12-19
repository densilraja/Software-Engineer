# Zepto Clone: Project Overview

> A quick-commerce backend (like Zepto or Blinkit) built with Spring Boot 3.5 and Java 21: customers order groceries, vendors sell, admins approve, riders deliver.

## In one line

A production-style e-commerce platform where every hard backend problem shows up: stock that sells out in seconds, real payments, retries, abuse, and live order tracking.

## What the app does

| Role | What they can do |
| --- | --- |
| Guest | Browse categories and products, search, register, apply as a vendor |
| Customer (`USER`) | Cart, coupons, addresses, place orders, pay with Razorpay, track orders live, cancel |
| Vendor (`VENDOR`) | Manage own products, images and stock, see orders with their products, sales analytics. Blocked until an admin approves them |
| Delivery partner (`DELIVERY_PARTNER`) | See assigned deliveries, mark picked up and delivered |
| Admin (`ADMIN`) | Everything: users, vendor approval, categories, coupons, payments and refunds, riders, platform analytics |

## Why it is a good interview project

- **Concurrency**: two people buying the last packet of milk. Solved with pessimistic row locks in a fixed order.
- **Money**: amounts are computed on the server, Razorpay signatures verified with HMAC-SHA256, webhooks de-duplicated.
- **Retries**: an `Idempotency-Key` on order placement so a double click never creates two orders.
- **Security**: 15 minute JWT access tokens, rotating refresh tokens with reuse detection, BCrypt, lockout, rate limits.
- **Performance**: Redis cache for catalogue reads, Redis-backed rate limiting shared across instances.
- **Reliability**: after-commit events, async email with retry, an outbox table, a scheduled job that expires unpaid orders.
- **Operations**: Docker Compose stack, nginx reverse proxy, Prometheus and Grafana, GitHub Actions with strict quality gates.

## Tech stack at a glance

| Layer | Choice |
| --- | --- |
| Language | Java 21 |
| Framework | Spring Boot 3.5 (Web, Security, Data JPA, Validation, Cache, Data Redis, Mail, Actuator) |
| Database | MySQL 8.4, schema by Flyway (V1 to V7), Hibernate `ddl-auto: validate` |
| Cache and limits | Redis 7.4 (Spring Cache + Lua script counters), Bucket4j in-memory fallback |
| Payments | Razorpay (orders, Checkout, signature verification, webhooks, refunds) |
| Mapping | MapStruct, Java `record` DTOs, Lombok on entities |
| Auth | JJWT (HS256), BCrypt strength 12, HttpOnly refresh cookie |
| Real time | Server-Sent Events (`SseEmitter`) for order status |
| Storage | Local disk or S3 for product images |
| Ops | Docker multi-stage builds, nginx, Prometheus, Grafana, Mailpit |
| Quality | JUnit 5, Mockito, Testcontainers, JaCoCo, Spotless, Checkstyle, SpotBugs, PMD, CodeQL |

## Numbers worth remembering

- 15 feature packages, about 19k lines of main Java code, 64 test classes including 11 integration tests on real MySQL.
- 7 Flyway migrations, about 20 tables.
- Access token 15 minutes, refresh token 7 days, unpaid orders expire after 15 minutes.
- Login limited to 5 per minute per IP, 5 failed logins lock the account for 15 minutes.

## How the pages in this project are organised

1. **Overview & Architecture** (this folder): stack, architecture, code structure, request lifecycle, schema, API.
2. **Backend Flows**: login and refresh, OTP reset, cart and coupons, order placement, stock locking, payment, status machine, delivery tracking, events, vendor onboarding.
3. **Redis, Security & Reliability**: caching, rate limiting, security hardening, payload encryption, idempotency, outbox, error handling, observability.
4. **Docker, CI/CD & Testing**: compose stack, Dockerfiles, nginx, pipelines, tests, AWS deployment, commands.
5. **Interview Explanation**: the pitch, a guided walkthrough, trade-offs, likely questions with answers.

## Interview corner

<details><summary>Tell me about your project in one breath.</summary>

I built a quick-commerce backend in Spring Boot 3.5 and Java 21 with MySQL and Redis. Customers browse, add to cart, place an order and pay through Razorpay; vendors manage products and stock; admins approve vendors; riders deliver while customers watch status live over SSE. The interesting parts are correct stock under concurrency with pessimistic locks, idempotent order placement, verified payments and webhooks, rotating refresh tokens and Redis-backed caching and rate limiting.
</details>

<details><summary>Which part was hardest?</summary>

Checkout. It touches cart, stock, coupons, order, payment and notifications, and it must stay correct when two users race for the last unit, when the user double clicks, when Razorpay retries a webhook, and when the user never pays. Each of those has its own mechanism: row locks, an idempotency key, a webhook event table, and an expiry job.
</details>

## Quick revision

- Spring Boot 3.5, Java 21, MySQL 8.4, Redis 7.4, Razorpay, Docker, nginx.
- Five roles: guest, customer, vendor, delivery partner, admin.
- Hard problems: stock races, idempotency, payment verification, token security, caching, rate limits.
- Every feature is its own package with controller, service, repository, entity, dto, mapper.
