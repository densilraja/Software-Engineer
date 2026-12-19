# Contract Testing (Pact) & Chaos Testing

> **Level:** Advanced · Consumer-Driven Contract Testing (Pact) catches breaking API changes between microservices in seconds without booting 20 services in a fragile E2E environment.

## In one line

Consumer-Driven Contract Testing (Pact) catches breaking API changes between microservices in seconds without booting 20 services in a fragile E2E environment.

## Real-life analogy

Instead of flying two chefs to the same city every time a spice changes (E2E), the buyer writes a signed checklist ('I need `orderId` and `totalPaise`') and the supplier checks every new batch against that checklist (`Contract`).

## Why it exists

- **Without it:** The Payments team renames `amount` to `amountPaise`, passes all its own unit tests, deploys to prod, and silently breaks Order Service at runtime.
- **With it:** Order Service publishes a Pact JSON contract to the Pact Broker; Payments' CI replays it on every PR and fails immediately if a required field breaks.

## How it works

Each numbered step below matches one move in the animation above.

1. **order-svc** → **Pact Broker** (`publish contract`): Declares order-svc requires field `amountPaise`.
2. **Pact Broker** → **payments-svc** (`verify on PR`): Payments PR renamed it to `amount` -> Pact CI FAILS immediately!
3. **payments-svc** (`keep amountPaise`): Provider stays backward-compatible; safe to deploy.

## Small example

```java
// Consumer (Order Service) defines what it expects from Payments API:
@Pact(consumer = "order-svc")
V4Pact chargeContract(PactDslWithProvider builder) {
  return builder.uponReceiving("charge order")
    .path("/v1/charges").method("POST")
    .willRespondWith().status(200)
    .body(new PactDslJsonBody().stringType("chargeId").integerType("amountPaise"))
    .toPact(V4Pact.class);
}
```

**Expected output:** Generates a Pact JSON file uploaded to Pact Broker; `payments-svc` CI verifies it in 2 seconds and blocks breaking renames.

## Real project use

Across 12 Spring Boot microservices, Pact caught 4 breaking JSON changes in PRs before merge — replacing a flaky 40-minute staging E2E suite.

## Common mistakes

- Testing business logic or exact hardcoded values inside a contract test — contracts should check **schema, types, and status codes**, not internal DB math.
- Writing contracts without publishing them to a Pact Broker + running `can-i-deploy` in CI.
- Forgetting that contract tests complement (don't replace) unit and Testcontainers integration tests.

## Interview corner

<details><summary>What is Consumer-Driven Contract Testing (CDCT)?</summary>
The API consumer (e.g. Order Service) writes tests stating the exact fields it relies on, producing a contract file. The provider (Payments Service) verifies that contract on every PR.
</details>

<details><summary>Why is Pact faster and more reliable than microservices E2E tests?</summary>
Each service tests independently against the Pact contract in seconds — no need to deploy and synchronize 15 services in one shared staging environment.
</details>

<details><summary>How does Chaos Testing fit alongside Contract Testing?</summary>
Contract tests prove services agree on payloads; Chaos testing (Toxiproxy / Chaos Mesh) proves they survive timeouts, 503s, and dropped connections.
</details>

## Quick revision

- **CDCT (Pact):** Consumers publish expected API contracts; providers verify them in CI.
- **No E2E bottleneck:** Catches breaking JSON/status changes in seconds per service.
- **Schema, not math:** Assert field names, types, and status codes — not business rules.
- **can-i-deploy:** Pact Broker gate confirms all consumer contracts pass before deploying.
- **Pair with fault tests:** Use Toxiproxy/Chaos Mesh to verify timeouts and retries too.
