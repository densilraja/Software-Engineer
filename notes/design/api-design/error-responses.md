# Error Response Format

> Use one consistent, machine-readable error envelope everywhere — RFC 9457 (formerly RFC 7807) Problem Details is the industry standard and built into Spring Boot 3.

## RFC 9457 fields

`type` (URI to docs) · `title` (short summary) · `status` (HTTP code) · `detail` (human explanation) · `instance` (request path) · plus custom extensions like `traceId` and `errors[]` for per-field validation messages.

## Runnable example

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

## Common pitfalls (watch out)

- **Watch out:** Never leak Java stack traces, SQL queries, or internal hostnames in production 500 responses — log them server-side with a traceId and return only the traceId to the caller.

## Interview questions

<details><summary>Why include a traceId/correlationId in error responses?</summary>
When a user sends a screenshot or bug report, support/engineers can look up the exact request across all microservice logs and traces in seconds.
</details>

## Quick recap

- Standardize on RFC 9457 (application/problem+json).
- Always include traceId; never expose stack traces in prod.
