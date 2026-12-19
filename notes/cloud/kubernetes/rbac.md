# RBAC & Security

> **Level:** Advanced · Every API request is authenticated (who are you?), authorized by RBAC (may you do this verb on this resource?), then passed through admission (policy checks).

## In one line

Every API request is authenticated (who are you?), authorized by RBAC (may you do this verb on this resource?), then passed through admission (policy checks).

## Real-life analogy

Think of it like an office ID badge. An intern's badge opens the lobby and cafeteria; only a senior admin's badge opens the server room.

## Why it exists

- **Without it:** Without **RBAC & Security**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Every API request is authenticated (who are you?), authorized by RBAC (may you do this verb on this resource?), then passed through admission (policy checks).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**API access**

1. **orders pod** → **Authentication** (`GET configmaps (token)`): The pod calls the API with its ServiceAccount token.
2. **Authentication** → **RBAC** (`user = system:serviceaccount:shop:orders`): Identity established.
3. **RBAC** → **Admission** (`get configmaps: allowed`): A RoleBinding grants Role config-reader to this SA.
4. **Admission** → **Stored** (`proceed`): Reads pass; writes also go through admission policies.
5. **orders pod** → **RBAC** (`GET secrets`): No rule allows it → 403 Forbidden.

**Network policy**

6. **orders pod** → **NetworkPolicy** (`connect :5432`): Orders → postgres.
7. **NetworkPolicy** → **postgres** (`allowed`): The policy allows ingress from app=orders.
8. **random pod** → **NetworkPolicy** (`connect :5432`): Any other pod is dropped by the CNI (Calico/Cilium).

## Small example

```yaml
# Minimal example: RBAC & Security
kind: NetworkPolicy
apiVersion: networking.k8s.io/v1
metadata: { name: db-allow-orders, namespace: shop }
spec:
  podSelector: { matchLabels: { app: postgres } }
  policyTypes: [Ingress]
  ingress:
    - from: [{ podSelector: { matchLabels: { app: orders } } }]
      ports: [{ port: 5432 }]
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### RBAC objects

| Object | Scope | Purpose |
|---|---|---|
| Role | Namespace | List of allowed verbs on resources |
| ClusterRole | Cluster | Same, cluster-wide or reusable |
| RoleBinding | Namespace | Grants a Role/ClusterRole to users, groups, ServiceAccounts |
| ClusterRoleBinding | Cluster | Grants cluster-wide |

```yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata: { namespace: shop, name: config-reader }
rules:
  - apiGroups: [""]
    resources: [configmaps]
    verbs: [get, list, watch]
---
kind: RoleBinding
apiVersion: rbac.authorization.k8s.io/v1
metadata: { namespace: shop, name: orders-reads-config }
subjects: [{ kind: ServiceAccount, name: orders, namespace: shop }]
roleRef: { kind: Role, name: config-reader, apiGroup: rbac.authorization.k8s.io }
```
Check: `kubectl auth can-i list secrets --as=system:serviceaccount:shop:orders -n shop`.

RBAC is **additive, deny by default**: no "deny" rules.

## Real project use

When running **dozens of microservices** across many cloud servers, Kubernetes uses this to keep them healthy and scaled.

## Common mistakes

- Skipping the basics of **RBAC & Security** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **RBAC & Security** locally.
- Copying a snippet from the internet without checking how **RBAC & Security** behaves under real production load.

## Interview corner

<details><summary>Role vs ClusterRole?</summary>
Role is namespaced; ClusterRole is cluster-scoped and can cover non-namespaced resources (nodes) or be reused across namespaces via RoleBindings.
</details>

<details><summary>How do you give a pod AWS access safely?</summary>
IRSA or EKS Pod Identity: bind the pod's ServiceAccount to an IAM role with least privilege; no keys in Secrets.
</details>

<details><summary>Explain RBAC & Security in simple words.</summary>
Every API request is authenticated (who are you?), authorized by RBAC (may you do this verb on this resource?), then passed through admission (policy checks). Think of it like this: Think of it like an office ID badge.
</details>

## Quick revision

- **What it is:** Every API request is authenticated (who are you?), authorized by RBAC (may you do this verb on this resource?), then passed through admission (policy checks).
- **Pod Security Admission** levels: `privileged`, `baseline`, `restricted` per namespace.
- `securityContext`: `runAsNonRoot`, `readOnlyRootFilesystem`, drop capabilities, no privilege escalation.
- Policy engines: **Kyverno**, **OPA Gatekeeper** (e.g. "images only from our registry").
- **Watch out:** Skipping the basics of RBAC & Security and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Object | Scope | Purpose |
|---|---|---|
| Role | Namespace | List of allowed verbs on resources |
| ClusterRole | Cluster | Same, cluster-wide or reusable |
| RoleBinding | Namespace | Grants a Role/ClusterRole to users, groups, ServiceAccounts |
| ClusterRoleBinding | Cluster | Grants cluster-wide |

</details>
