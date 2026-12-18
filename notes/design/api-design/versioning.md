# API Versioning

> Avoid breaking changes first (expand-and-contract). When you must break the contract, version cleanly and give clients a clear deprecation timeline.

## Strategies

| Strategy | Example | Pros / Cons |
|---|---|---|
| **URI path** | `/v1/orders` | Most popular, obvious, easy to route & cache |
| **Query param** | `/orders?version=1` | Easy to default, messy for some caches |
| **Custom header** | `API-Version: 2025-01-01` | Clean URIs (Stripe uses date-based headers) |
| **Accept header** | `Accept: application/vnd.acme.v2+json` | Purist REST, harder to test in a browser |

## Runnable example

```http
# Deprecation headers on v1 response
Deprecation: true
Sunset: Wed, 01 Oct 2026 00:00:00 GMT
Link: <https://docs.example.com/migrate-v2>; rel="deprecation"
```

## Common pitfalls (watch out)

- **Watch out:** Avoid maintaining 5 concurrent versions forever — support at most N and N-1 with clear Sunset headers and telemetry.

## Interview questions

<details><summary>What is the expand-and-contract pattern?</summary>
Add the new field alongside the old one (expand), migrate all clients to the new field (verify via logs/metrics), then remove the old field (contract) — zero downtime.
</details>

## Quick recap

- URI versioning (/v1) is the simplest default for most teams.
- Prefer additive changes; emit Deprecation & Sunset headers before removing old versions.
