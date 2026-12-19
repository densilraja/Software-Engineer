# API Versioning

> **Level:** Beginner · Avoid breaking changes first (expand-and-contract).

## In one line

Avoid breaking changes first (expand-and-contract).

## Real-life analogy

Think of an API like a clear restaurant menu: customers know exactly what to ask for and what they will receive, without stepping into the kitchen.

## Why it exists

- **Without it:** Without **API Versioning**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Avoid breaking changes first (expand-and-contract).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **Old app 5.2** → **Gateway** (`GET /v1/orders`): 30 percent of users have not updated yet.
2. **Gateway** → **v1 Handler** (`serve + Sunset header`): v1 still works and says it ends on 1 March.
3. **New app 6.0** → **v2 Handler** (`GET /v2/orders`): The new app uses v2, where amount is in paise instead of rupees.

## Small example

```http
# Deprecation headers on v1 response
Deprecation: true
Sunset: Wed, 01 Oct 2026 00:00:00 GMT
Link: <https://docs.example.com/migrate-v2>; rel="deprecation"
```

**Expected output:** HTTP/1.1 200 OK (with JSON body or expected status header)

## Real project use

When your **Android app, iOS app, and web frontend** all call the same backend, this keeps the contract clean and prevents breaking older app versions.

## Common mistakes

- Avoid maintaining 5 concurrent versions forever: support at most N and N-1 with clear Sunset headers and telemetry.
- Skipping the basics of **API Versioning** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **API Versioning** locally.

## Interview corner

<details><summary>What is the expand-and-contract pattern?</summary>
Add the new field alongside the old one (expand), migrate all clients to the new field (verify via logs/metrics), then remove the old field (contract): zero downtime.
</details>

<details><summary>Explain API Versioning in simple words.</summary>
Avoid breaking changes first (expand-and-contract). Think of it like this: Think of an API like a clear restaurant menu: customers know exactly what to ask for and what they will receive, without stepping into the kitchen.
</details>

<details><summary>When would you use API Versioning in a real backend project?</summary>
When your Android app, iOS app, and web frontend all call the same backend, this keeps the contract clean and prevents breaking older app versions. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Avoid breaking changes first (expand-and-contract).
- URI versioning (/v1) is the simplest default for most teams.
- Prefer additive changes; emit Deprecation & Sunset headers before removing old versions.
- Avoid maintaining 5 concurrent versions forever: support at most N and N-1 with clear Sunset headers and telemetry.
- **Watch out:** Avoid maintaining 5 concurrent versions forever, support at most N and N-1 with clear Sunset headers and…

<details><summary>Quick comparison table (extra reference)</summary>

| Strategy | Example | Pros / Cons |
|---|---|---|
| **URI path** | `/v1/orders` | Most popular, obvious, easy to route & cache |
| **Query param** | `/orders?version=1` | Easy to default, messy for some caches |
| **Custom header** | `API-Version: 2025-01-01` | Clean URIs (Stripe uses date-based headers) |
| **Accept header** | `Accept: application/vnd.acme.v2+json` | Purist REST, harder to test in a browser |

</details>
