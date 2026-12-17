# Chain of Responsibility

> **Chain of Responsibility** passes a request along a chain of handlers. Each handler either processes it, stops it, or passes it to the next. The sender doesn't know which handler will act.

## Example: request validation pipeline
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
}

Handler chain = new RateLimitHandler();
chain.linkWith(new AuthHandler()).linkWith(new ValidationHandler());
chain.handle(request);
```

## Variants
| Variant | Behaviour |
|---|---|
| Stop at first handler that handles | Support escalation: L1 → L2 → manager |
| Every handler processes and passes on | Servlet filters, middleware pipelines |
| Handler may short-circuit | Auth failure stops the chain |

## Real examples
- **Servlet Filters / Spring Security filter chain**: `chain.doFilter(req, res)`.
- Spring MVC `HandlerInterceptor`s, Express/Koa middleware, Netty `ChannelPipeline`.
- Logging frameworks: logger hierarchy and appenders.
- Expense approval: amount ≤ ₹10k → manager, ≤ ₹1L → director, else CFO.
- Exception handling: try/catch bubbling up the call stack.

## Pros and cons
| Pros | Cons |
|---|---|
| Sender decoupled from receivers | No guarantee anyone handles it |
| Add/reorder handlers without changing others | Debugging the path can be harder |
| Single responsibility per handler | Long chains add latency |

## Interview questions
<details><summary>Where is this pattern in Spring?</summary>The Spring Security filter chain and servlet filters: each filter does its job then calls chain.doFilter or stops the request.</details>
<details><summary>Chain of Responsibility vs Decorator?</summary>Both link objects; decorators always delegate and add behaviour, while chain handlers may stop the request or decide who handles it.</details>

## Quick recap
- Linked handlers; each handles, passes or stops.
- Middleware and filters are chains.
- Order of handlers matters.
