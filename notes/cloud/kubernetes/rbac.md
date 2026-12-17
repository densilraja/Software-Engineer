# RBAC & Security

> Every API request is **authenticated** (who are you?), **authorized** by RBAC (may you do this verb on this resource?), then passed through **admission** (policy checks). Pods get identities via **ServiceAccounts**; network access is limited by **NetworkPolicies**.

## RBAC objects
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

RBAC is **additive, deny by default** — no "deny" rules.

## ServiceAccounts & cloud IAM
Pods use a ServiceAccount token to call the API. On EKS, **IRSA / Pod Identity** maps a ServiceAccount to an IAM role so the pod can call S3 without static keys.

## NetworkPolicy
By default every pod can talk to every pod. A policy selecting a pod makes it deny-by-default for that direction.
```yaml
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
Needs a CNI that enforces it (Calico, Cilium).

## Pod security
- **Pod Security Admission** levels: `privileged`, `baseline`, `restricted` per namespace.
- `securityContext`: `runAsNonRoot`, `readOnlyRootFilesystem`, drop capabilities, no privilege escalation.
- Policy engines: **Kyverno**, **OPA Gatekeeper** (e.g. "images only from our registry").

## Interview questions
<details><summary>Role vs ClusterRole?</summary>Role is namespaced; ClusterRole is cluster-scoped and can cover non-namespaced resources (nodes) or be reused across namespaces via RoleBindings.</details>
<details><summary>How do you give a pod AWS access safely?</summary>IRSA or EKS Pod Identity: bind the pod's ServiceAccount to an IAM role with least privilege; no keys in Secrets.</details>

## Quick recap
AuthN → RBAC (Role + Binding, least privilege) → admission policies. ServiceAccounts for pod identity, NetworkPolicies for traffic, Pod Security for container hardening.
