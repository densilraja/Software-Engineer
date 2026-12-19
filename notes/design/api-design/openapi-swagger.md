# OpenAPI & Swagger

> **Level:** Beginner · OpenAPI (formerly Swagger) is a machine-readable YAML/JSON specification for REST APIs.

## In one line

OpenAPI (formerly Swagger) is a machine-readable YAML/JSON specification for REST APIs.

## Real-life analogy

Think of an API like a clear restaurant menu: customers know exactly what to ask for and what they will receive, without stepping into the kitchen.

## Why it exists

- **Without it:** Without **OpenAPI & Swagger**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** OpenAPI (formerly Swagger) is a machine-readable YAML/JSON specification for REST APIs.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **openapi.yaml** → **Generator** (`review and merge openapi.yaml`): Both teams review the contract for /orders before any code.
2. **Generator** → **Spring Boot server**, **React / mobile client** (`generate code`): Server interfaces and a typed client are generated, so a renamed field breaks the build, not production.

## Small example

```yaml
# Minimal example: OpenAPI & Swagger
openapi: 3.1.0
info:
  title: Orders API
  version: 1.0.0
paths:
  /v1/orders/{id}:
    get:
      responses:
        '200':
          description: Order found
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Real project use

When your **Android app, iOS app, and web frontend** all call the same backend, this keeps the contract clean and prevents breaking older app versions.

## Common mistakes

- Disable public Swagger UI in production (or gate it behind auth/VPN) so you don't expose internal endpoint schemas to anonymous scanners.
- Skipping the basics of **OpenAPI & Swagger** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **OpenAPI & Swagger** locally.

## Interview corner

<details><summary>What is the main advantage of contract-first OpenAPI?</summary>
Frontend and backend teams can agree on the contract early and work in parallel against generated mocks and types.
</details>

<details><summary>Explain OpenAPI & Swagger in simple words.</summary>
OpenAPI (formerly Swagger) is a machine-readable YAML/JSON specification for REST APIs. Think of it like this: Think of an API like a clear restaurant menu: customers know exactly what to ask for and what they will receive, without stepping into the kitchen.
</details>

<details><summary>When would you use OpenAPI & Swagger in a real backend project?</summary>
When your Android app, iOS app, and web frontend all call the same backend, this keeps the contract clean and prevents breaking older app versions. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** OpenAPI (formerly Swagger) is a machine-readable YAML/JSON specification for REST APIs.
- OpenAPI = the spec (YAML/JSON); Swagger UI = the interactive viewer.
- In Spring Boot 3, use springdoc-openapi-starter-webmvc-ui.
- **Code-first:** Add `springdoc-openapi-starter-webmvc-ui` → auto-generates `/v3/api-docs` and `/swagger-ui.html`.
- **Contract-first:** Write `openapi.yaml` first, review it with frontend/consumers, then generate server stubs and TypeScript/Java clients.
