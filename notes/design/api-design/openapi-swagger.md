# OpenAPI & Swagger

> OpenAPI (formerly Swagger) is a machine-readable YAML/JSON specification for REST APIs. Use it for interactive docs, contract testing, and generating client SDKs.

## Code-first vs Contract-first

- **Code-first:** Add `springdoc-openapi-starter-webmvc-ui` → auto-generates `/v3/api-docs` and `/swagger-ui.html`.
- **Contract-first:** Write `openapi.yaml` first, review it with frontend/consumers, then generate server stubs and TypeScript/Java clients.

## Runnable example

```yaml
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

## Common pitfalls (watch out)

- **Watch out:** Disable public Swagger UI in production (or gate it behind auth/VPN) so you don't expose internal endpoint schemas to anonymous scanners.

## Interview questions

<details><summary>What is the main advantage of contract-first OpenAPI?</summary>
Frontend and backend teams can agree on the contract early and work in parallel against generated mocks and types.
</details>

## Quick recap

- OpenAPI = the spec (YAML/JSON); Swagger UI = the interactive viewer.
- In Spring Boot 3, use springdoc-openapi-starter-webmvc-ui.
