# Spring WebFlux vs Java 21 Virtual Threads

> **Level:** Advanced · Both handle tens of thousands of concurrent I/O requests with tiny RAM — WebFlux uses reactive callbacks, while Java 21 Virtual Threads let you keep plain, readable Spring MVC code.

## In one line

Both handle tens of thousands of concurrent I/O requests with tiny RAM — WebFlux uses reactive callbacks, while Java 21 Virtual Threads let you keep plain, readable Spring MVC code.

## Real-life analogy

To serve 100 tables with 4 waiters: **WebFlux** teaches every waiter a complex dance of numbered sticky notes (`Mono`/`Flux`). **Virtual Threads** give every table a free, feather-light robot waiter who pauses while guests read the menu.

## Why it exists

- **Without it:** Traditional Spring MVC uses 1 OS thread (~1 MB stack) per request — 1,000 slow downstream API calls exhaust your 200 Tomcat threads.
- **With it:** Enabling one Spring Boot line (`spring.threads.virtual.enabled=true`) lets simple blocking JDBC/RestClient code scale to thousands of concurrent requests.

## How it works

Each numbered step below matches one move in the animation above.

1. **10k Virtual Threads** → **8 Carrier Threads** (`mount & run`): Virtual thread mounts onto one of 8 carrier OS threads.
2. **8 Carrier Threads** → **DB / HTTP I/O** (`I/O wait -> unmount`): While waiting for DB, virtual thread unmounts so carrier runs another request!
3. **DB / HTTP I/O** → **10k Virtual Threads** (`data ready -> resume`): Resumes smoothly with plain readable Spring MVC code.

## Small example

```yaml
# Spring Boot 3.2+ on Java 21+: enable Virtual Threads in ONE line!
spring:
  threads:
    virtual:
      enabled: true
```

**Expected output:** Tomcat handles each request on a lightweight virtual thread; stack traces stay readable and MDC/debuggers work normally.

## Real project use

For 95% of Spring Boot REST APIs talking to Postgres/Redis/HTTP, we choose **Spring MVC + Java 21 Virtual Threads**. We only pick **WebFlux** for true streaming/backpressure gateways (like Spring Cloud Gateway).

## Common mistakes

- Thinking Virtual Threads make CPU-bound math faster — they ONLY speed up **I/O-bound** concurrency (DB, HTTP, disk waits).
- Holding a `synchronized` block across a network call on Java 21 (pins the carrier OS thread; use `ReentrantLock` or upgrade to Java 24 where JEP 491 fixes pinning).
- Mixing blocking JDBC calls inside a WebFlux Netty event-loop thread — that freezes the entire server!

## Interview corner

<details><summary>When should you pick Spring MVC + Virtual Threads vs Spring WebFlux?</summary>
Default to **Spring MVC + Java 21 Virtual Threads** — simpler code, real stack traces, works with JDBC/JPA. Choose **WebFlux** only for reactive streaming, backpressure, or gateways (Spring Cloud Gateway).
</details>

<details><summary>What is thread 'pinning' in Java 21 Virtual Threads?</summary>
When a virtual thread blocks on I/O *inside* a `synchronized` block or native call, it cannot unmount from its carrier OS thread. Replace `synchronized` with `ReentrantLock` around I/O (or use Java 24+).
</details>

<details><summary>Do you still need a HikariCP connection pool with Virtual Threads?</summary>
Yes! Virtual threads let 10,000 HTTP requests wait cheaply, but PostgreSQL still only wants ~20–50 concurrent connections — pool/semaphore DB access just like before.
</details>

## Quick revision

- **One-line config:** `spring.threads.virtual.enabled=true` in Spring Boot 3.2+ on Java 21+.
- **I/O bound only:** Virtual Threads boost I/O concurrency, not CPU-bound computation.
- **Simpler than WebFlux:** Keep imperative code, clean stack traces, and standard JDBC/JPA.
- **Avoid pinning (Java 21):** Use `ReentrantLock` instead of `synchronized` around blocking I/O.
- **When WebFlux wins:** High-throughput proxies, reactive streams, and backpressure pipelines.
