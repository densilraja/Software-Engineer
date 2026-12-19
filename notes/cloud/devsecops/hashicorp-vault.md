# HashiCorp Vault in Production

> **Level:** Advanced · Instead of sharing one permanent database password across 10 pods, Vault generates unique short-lived credentials per pod and revokes them automatically.

## In one line

Instead of sharing one permanent database password across 10 pods, Vault generates unique short-lived credentials per pod and revokes them automatically.

## Real-life analogy

Instead of giving every hotel guest a copy of the same permanent brass room key, the front desk issues a magnetic keycard (`lease`) that automatically stops working at 11 AM checkout.

## Why it exists

- **Without it:** Rotating a leaked Postgres password requires coordinated restarts across 15 services and usually causes downtime.
- **With it:** Each pod gets its own temporary Postgres username/password valid for 1 hour; if one pod is compromised, you revoke its lease without touching any other pod.

## How it works

Each numbered step below matches one move in the animation above.

1. **order-pod** → **Vault** (`K8s JWT auth`): Pod proves its identity to Vault with its ServiceAccount token.
2. **Vault** → **PostgreSQL** (`CREATE USER tmp_9f`): Vault creates a temporary Postgres user with 1h TTL.
3. **Vault** → **order-pod** (`tmp_9f + pass`): Pod connects to Postgres; user is auto-dropped when lease ends.

## Small example

```bash
# 1. Read a static KV secret
vault kv get secret/prod/razorpay
# 2. Request a DYNAMIC Postgres username/password (valid 1 hour, auto-revoked!)
vault read database/creds/orders-readonly
```

**Expected output:** Returns `username: v-k8s-orders-a8f2`, `password: ...`, `lease_duration: 1h` — Vault creates this user on Postgres on the fly and drops it after 1h.

## Real project use

In our Kubernetes cluster, the **Vault Agent Injector** (or External Secrets Operator) authenticates via the pod's ServiceAccount and renders fresh DB credentials into an in-memory `tmpfs` file at `/vault/secrets/db.env`.

## Common mistakes

- Leaving Vault unsealed with a single root token shared among developers — revoke the root token after setup and use Kubernetes/OIDC auth + least-privilege policies.
- Writing secrets from Vault to normal disk volumes instead of in-memory `tmpfs`.
- Forgetting to configure graceful Spring Boot credential refresh when dynamic leases expire.

## Interview corner

<details><summary>What are dynamic secrets in HashiCorp Vault?</summary>
Credentials generated on-demand by Vault (e.g. a unique Postgres user or AWS STS token) with a short TTL lease. When the lease expires, Vault automatically deletes the user.
</details>

<details><summary>How does a Kubernetes pod authenticate to Vault without a password?</summary>
Using Vault's Kubernetes Auth method: the pod sends its projected ServiceAccount JWT; Vault verifies it against the K8s TokenReview API and issues a scoped Vault token.
</details>

<details><summary>What does it mean to 'unseal' Vault?</summary>
Vault encrypts all stored data with a master key split via Shamir's Secret Sharing (or auto-unsealed via AWS KMS). On boot it starts sealed until the threshold of key shares (or KMS) unlocks it.
</details>

## Quick revision

- **Dynamic secrets:** Unique, short-lived DB/cloud credentials created on demand and auto-revoked.
- **Leases & TTL:** Every dynamic secret has a lease that renews while the pod is healthy and expires on stop.
- **Kubernetes Auth:** Pods log into Vault using their ServiceAccount JWT — zero static passwords.
- **Auto-unseal:** Use AWS KMS / Azure Key Vault in production so Vault restarts don't need manual unsealing.
- **Audit log:** Every secret read is logged with who, when, and which path.
