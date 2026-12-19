# Configuration & Secrets

> **Level:** Intermediate · Twelve-factor apps keep config out of the code: the same artifact runs in every environment, with settings injected at runtime.

## In one line

Twelve-factor apps keep config out of the code: the same artifact runs in every environment, with settings injected at runtime.

## Real-life analogy

Think of it like an office ID badge. An intern's badge opens the lobby and cafeteria; only a senior admin's badge opens the server room.

## Why it exists

- **Without it:** Without **Configuration & Secrets**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Twelve-factor apps keep config out of the code: the same artifact runs in every environment, with settings injected at runtime.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Pod starts**

1. **order-service pods** → **Config Server** (`GET /order-service/prod`): A new order-service pod starts and asks for its settings.
2. **Config Server** → **Config repo** (`read order-service-prod.yml`): Settings live in git, reviewed like code.
3. **Config Server** → **order-service pods** (`properties`): The pod gets max_discount 20 percent and other settings.
4. **order-service pods** → **Vault** (`login with Kubernetes account`): It asks Vault for a database password. There is no password in the image or in env files.
5. **Vault** → **orders DB** (`create user v-order-7f3a, 1 hour`): Vault creates a fresh DB user just for this pod.
6. **Vault** → **order-service pods** (`username + password`): The pod connects. When it stops, the user is revoked.

**Flash sale at 9 PM**

7. **Config repo** (`commit: max_discount 30%`): Marketing starts a 9 PM flash sale. An engineer changes one line in git.
8. **Spring Cloud Bus** → **order-service pods** (`refresh event to all 12 pods`): One message tells every pod to reload.
9. **order-service pods** → **Config Server** (`fetch new config`): @RefreshScope beans rebuild with the new value.
10. **order-service pods** (`max_discount = 30%, no restart`): Coupons give 30 percent off within seconds. No redeploy, no downtime.

## Small example

```yaml
# order-service
spring:
  application.name: order-service
  config.import: "configserver:http://config-server:8888"
  profiles.active: prod
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Spring Cloud Config

```text
config-repo (git)
  application.yml            # shared defaults
  order-service.yml
  order-service-prod.yml
```
Change in git → `/actuator/refresh` or Spring Cloud Bus broadcast → beans with `@RefreshScope` / `@ConfigurationProperties` pick up new values.

### Secrets

| Option | Notes |
|---|---|
| **HashiCorp Vault** | Dynamic secrets (short-lived DB creds), leases, audit, transit encryption |
| **AWS Secrets Manager** | Managed rotation for RDS, IAM-based access |
| Kubernetes Secrets | Base64, not encrypted by default: enable encryption at rest, RBAC; or use External Secrets Operator / CSI driver |
| Sealed Secrets / SOPS | Encrypted secrets safe to commit in git (GitOps) |

```yaml
spring:
  config.import: "vault://"
  cloud.vault:
    uri: https://vault.internal:8200
    authentication: KUBERNETES          # pod service account → Vault role
```

## Real project use

In a **large food delivery platform**, separate teams own Orders, Delivery, and Payments using this pattern so one team can ship without blocking another.

## Common mistakes

- Never commit secrets; scan repos (gitleaks, GitHub secret scanning).
- Don't log secrets; mask them in actuator `/env`.
- Use IAM roles / workload identity instead of static cloud keys.

## Interview corner

<details><summary>Why externalize configuration?</summary>
So one immutable build artifact can be promoted across environments and settings can change without rebuilding.
</details>

<details><summary>Are Kubernetes Secrets secure?</summary>
Only base64-encoded by default; enable etcd encryption at rest, restrict RBAC, or sync from a real secret manager.
</details>

<details><summary>What are dynamic secrets?</summary>
Credentials generated on demand per service with a short TTL (e.g. Vault creating a DB user), automatically revoked when the lease ends.
</details>

## Quick revision

- **What it is:** Twelve-factor apps keep config out of the code: the same artifact runs in every environment, with settings injected at runtime.
- Config outside code; same artifact everywhere.
- Central config server with refresh for many services.
- Secrets in Vault/Secrets Manager, least privilege, rotation.
- Never commit secrets; scan repos (gitleaks, GitHub secret scanning).

<details><summary>Quick comparison table (extra reference)</summary>

| Source | Good for |
|---|---|
| Environment variables | Simple values per environment |
| Kubernetes ConfigMaps | Non-secret files/values for pods |
| **Spring Cloud Config Server** | Central, git-backed config for many services, refresh at runtime |
| AWS AppConfig / Parameter Store | Managed config, feature flags |
| Feature flag services | Runtime toggles (LaunchDarkly, Unleash, OpenFeature) |

</details>
