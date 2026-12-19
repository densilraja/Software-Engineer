# Chain of Responsibility

> **Level:** Intermediate · Chain of Responsibility passes a request along a chain of handlers.

## In one line

Chain of Responsibility passes a request along a chain of handlers.

## Real-life analogy

Think of LLD like drawing a neat room plan before buying furniture, so you can swap a sofa later without breaking a wall.

## Why it exists

- **Without it:** Without **Chain of Responsibility**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Chain of Responsibility passes a request along a chain of handlers.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Passes all**

1. **Request** → **RateLimitHandler** (`handle(req)`): The request enters the first handler.
2. **RateLimitHandler** → **AuthHandler** (`within limit → next`): Each handler does one check, then passes along.
3. **AuthHandler** → **ValidationHandler** (`token valid → next`): Handlers don't know who comes after them.
4. **ValidationHandler** → **Controller** (`body valid → next`): Reaches the end of the chain.

**Stopped**

5. **Request** → **RateLimitHandler** (`handle(req)`): Same chain.
6. **RateLimitHandler** → **AuthHandler** (`ok → next`): Rate limit passes.
7. **AuthHandler** (`token expired`): AuthHandler decides to stop.
8. **AuthHandler** → **Response** (`401, chain ends`): Validation and controller never run: cheap rejection.

## Small example

```java
abstract class Handler {
  private Handler next;
  Handler linkWith(Handler next) { this.next = next; return next; }
  boolean handle(Request r) { return next == null || next.handle(r); }   // pass along by default
}

class RateLimitHandler extends Handler {
  boolean handle(Request r) { if (limiter.tryAcquire(r.ip())) return super.handle(r); r.reject(429); return false; }
}
class AuthHandler extends Handler {
  boolean handle(Request r) { if (tokens.valid(r.token())) return super.handle(r); r.reject(401); return false; }
}
class ValidationHandler extends Handler {
  boolean handle(Request r) { if (r.bodyValid()) return super.handle(r); r.reject(400); return false; }
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

In a **real feature PR** (like adding a new payment partner or coupon rule), this lets you add code cleanly without rewriting old classes.

## Common mistakes

- Skipping the basics of **Chain of Responsibility** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Chain of Responsibility** locally.
- Copying a snippet from the internet without checking how **Chain of Responsibility** behaves under real production load.

## Interview corner

<details><summary>Where is this pattern in Spring?</summary>
The Spring Security filter chain and servlet filters: each filter does its job then calls chain.doFilter or stops the request.
</details>

<details><summary>Chain of Responsibility vs Decorator?</summary>
Both link objects; decorators always delegate and add behaviour, while chain handlers may stop the request or decide who handles it.
</details>

<details><summary>Explain Chain of Responsibility in simple words.</summary>
Chain of Responsibility passes a request along a chain of handlers. Think of it like this: Think of LLD like drawing a neat room plan before buying furniture, so you can swap a sofa later without breaking a wall.
</details>

## Quick revision

- **What it is:** Chain of Responsibility passes a request along a chain of handlers.
- Linked handlers; each handles, passes or stops.
- Middleware and filters are chains.
- Order of handlers matters.
- **Servlet Filters / Spring Security filter chain**: `chain.doFilter(req, res)`.

<details><summary>Quick comparison table (extra reference)</summary>

| Variant | Behaviour |
|---|---|
| Stop at first handler that handles | Support escalation: L1 → L2 → manager |
| Every handler processes and passes on | Servlet filters, middleware pipelines |
| Handler may short-circuit | Auth failure stops the chain |

</details>
