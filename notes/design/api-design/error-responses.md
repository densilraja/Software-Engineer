# Error Response Format

> **Level:** Beginner · Use one consistent, machine-readable error envelope everywhere: RFC 9457 (formerly RFC 7807) Problem Details is the industry standard and built into Spring Boot 3.

## In one line

Use one consistent, machine-readable error envelope everywhere: RFC 9457 (formerly RFC 7807) Problem Details is the industry standard and built into Spring Boot 3.

## Real-life analogy

Think of a circuit breaker in your home fuse board. When the AC short-circuits, the switch flips off quickly to protect the rest of the house instead of sparking forever.

## Why it exists

- **Without it:** Without **Error Response Format**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Use one consistent, machine-readable error envelope everywhere: RFC 9457 (formerly RFC 7807) Problem Details is the industry standard and built into Spring Boot 3.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **Ravi's app** → **UserController** (`POST /users phone=98765`): Only 5 digits, so @Valid fails.
2. **UserController** → **@RestControllerAdvice** (`MethodArgumentNotValidException`): One global handler catches it.
3. **@RestControllerAdvice** → **Ravi's app** (`400 ProblemDetail`): Same JSON shape for every error: title, detail, field "phone: must be 10 digits", and a traceId. The app shows the message under the field.

## Small example

```json
{
  "type": "https://api.example.com/errors/validation",
  "title": "Validation Failed",
  "status": 400,
  "detail": "One or more fields are invalid.",
  "traceId": "4bf92f3577b34da6",
  "errors": [{ "field": "email", "message": "must be a valid email" }]
}
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Real project use

When your **Android app, iOS app, and web frontend** all call the same backend, this keeps the contract clean and prevents breaking older app versions.

## Common mistakes

- Never leak Java stack traces, SQL queries, or internal hostnames in production 500 responses: log them server-side with a traceId and return only the traceId to the caller.
- Always include traceId; never expose stack traces in prod.
- Skipping the basics of **Error Response Format** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>Why include a traceId/correlationId in error responses?</summary>
When a user sends a screenshot or bug report, support/engineers can look up the exact request across all microservice logs and traces in seconds.
</details>

<details><summary>Explain Error Response Format in simple words.</summary>
Use one consistent, machine-readable error envelope everywhere: RFC 9457 (formerly RFC 7807) Problem Details is the industry standard and built into Spring Boot 3. Think of it like this: Think of a circuit breaker in your home fuse board.
</details>

<details><summary>When would you use Error Response Format in a real backend project?</summary>
When your Android app, iOS app, and web frontend all call the same backend, this keeps the contract clean and prevents breaking older app versions. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Use one consistent, machine-readable error envelope everywhere: RFC 9457 (formerly RFC 7807) Problem Details is the industry standard and built into Spring Boot 3.
- Standardize on RFC 9457 (application/problem+json).
- Always include traceId; never expose stack traces in prod.
- Never leak Java stack traces, SQL queries, or internal hostnames in production 500 responses: log them server-side with a traceId and return only the traceId to the caller.
- **Watch out:** Never leak Java stack traces, SQL queries, or internal hostnames in production 500 responses: log them…
