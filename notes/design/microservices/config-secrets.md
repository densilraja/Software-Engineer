# Configuration & Secrets

> Twelve-factor apps keep **config out of the code**: the same artifact runs in every environment, with settings injected at runtime. **Secrets** (passwords, keys, tokens) need extra care: encrypted storage, least-privilege access, rotation and audit.

## Config sources
| Source | Good for |
|---|---|
| Environment variables | Simple values per environment |
| Kubernetes ConfigMaps | Non-secret files/values for pods |
| **Spring Cloud Config Server** | Central, git-backed config for many services, refresh at runtime |
| AWS AppConfig / Parameter Store | Managed config, feature flags |
| Feature flag services | Runtime toggles (LaunchDarkly, Unleash, OpenFeature) |

## Spring Cloud Config
```text
config-repo (git)
  application.yml            # shared defaults
  order-service.yml
  order-service-prod.yml
```
```yaml
# order-service
spring:
  application.name: order-service
  config.import: "configserver:http://config-server:8888"
  profiles.active: prod
```
Change in git → `/actuator/refresh` or Spring Cloud Bus broadcast → beans with `@RefreshScope` / `@ConfigurationProperties` pick up new values.

## Secrets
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

## Rules
- Never commit secrets; scan repos (gitleaks, GitHub secret scanning).
- Least privilege: each service reads only its own secrets.
- Rotate regularly; prefer **dynamic, short-lived** credentials.
- Don't log secrets; mask them in actuator `/env`.
- Use IAM roles / workload identity instead of static cloud keys.

## Interview questions
<details><summary>Why externalize configuration?</summary>So one immutable build artifact can be promoted across environments and settings can change without rebuilding.</details>
<details><summary>Are Kubernetes Secrets secure?</summary>Only base64-encoded by default; enable etcd encryption at rest, restrict RBAC, or sync from a real secret manager.</details>
<details><summary>What are dynamic secrets?</summary>Credentials generated on demand per service with a short TTL (e.g. Vault creating a DB user), automatically revoked when the lease ends.</details>

## Quick recap
- Config outside code; same artifact everywhere.
- Central config server with refresh for many services.
- Secrets in Vault/Secrets Manager, least privilege, rotation.
