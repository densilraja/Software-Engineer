# Elevator Pitch: 30 Seconds and 2 Minutes

> Practise these out loud until they sound like you, not like a script. Change any detail you would describe differently.

## The 30 second version

"I built a quick-commerce platform, like Zepto, with a Spring Boot 3.5 and Java 21 backend, MySQL, Redis and a React frontend, all running in Docker. Customers order and pay through Razorpay, vendors manage stock, admins approve vendors and riders deliver with live tracking. The interesting part is the backend: it stays correct when many people buy the last item at once, when payments are retried, and when users double click, and it has proper security with rotating refresh tokens and Redis-based rate limiting."

## The 2 minute version

"My main project is a quick-commerce platform similar to Zepto or Blinkit.

**What it does.** There are four roles. Customers browse, add to cart, apply coupons, place orders, pay with Razorpay and track delivery live. Vendors register, get approved by an admin, and manage their products, images and stock. Admins manage users, vendors, coupons, refunds and riders. Delivery partners mark orders picked up and delivered.

**How it is built.** It is a modular monolith in Spring Boot 3.5 with Java 21, organised package by feature: auth, catalogue, inventory, cart, order, payment, delivery, notification and so on. MySQL 8.4 is the source of truth with Flyway migrations, Redis is used for caching and distributed rate limiting, and everything runs with Docker Compose behind nginx. CI on GitHub Actions runs static analysis, unit tests and integration tests on a real MySQL with Testcontainers, with coverage gates.

**The hard problems.** First, stock: if twelve people try to buy the last five packets, exactly five orders must succeed. I lock the inventory rows with SELECT FOR UPDATE in a fixed order to avoid deadlocks, and I wrote a concurrency test that proves it. Second, payments: the amount is always computed on the server, Razorpay signatures are verified with HMAC, and webhooks are de-duplicated by event id. Third, retries: order placement takes an Idempotency-Key, so a double click or a network retry never creates two orders. On security, access tokens live 15 minutes and refresh tokens rotate on every use with reuse detection.

**Result.** It handles the real failure cases of an e-commerce checkout, and it is deployable with one command."

## Tips

- Pause after "the hard problems". Interviewers often jump in there; that is good, it means they are interested.
- If they look non-technical (HR, manager), stop after "what it does" and "result", and mention it is like a real Zepto backend.
- If asked "what was your role", this is a solo project: you designed and built the backend, the frontend and the pipeline.
- Do not read the tech list like a shopping list. Every technology you name should come with why.

## Practice drill

1. Say the 30 second version three times, timing yourself.
2. Record the 2 minute version on your phone, listen once, cut every "basically" and "like".
3. Ask a friend to interrupt at random and ask "why?". Answer with the trade-off pages.

## Interview corner

<details><summary>"Is it a real product or a clone?"</summary>

"It is my own implementation of a quick-commerce backend, modelled on how apps like Zepto work. I did not copy any code; I used it to practise the problems real e-commerce systems face: concurrency, payments, idempotency, security and deployment."
</details>

<details><summary>"Why did you build this project?"</summary>

"I wanted a project where the backend problems are real and not just CRUD. Quick commerce has limited stock that sells out fast, real payments, and multiple roles, so it forced me to learn locking, transactions, idempotency, caching, security and DevOps properly."
</details>

## Quick revision

- 30 s: what it is, stack, three hard problems in one breath.
- 2 min: what it does (roles), how it is built, hard problems (stock, payments, retries, tokens), result.
- Every technology mentioned with a reason; pause where they can jump in.
