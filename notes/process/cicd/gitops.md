# GitOps with Argo CD

> **GitOps** makes a Git repository the **single source of truth** for what should run. An agent inside the cluster (Argo CD, Flux) continuously **pulls** that desired state and **reconciles** the cluster to match. Deployments become pull requests.

## Principles
1. **Declarative**: the whole system described as code (Kubernetes YAML, Helm, Kustomize).
2. **Versioned and immutable**: stored in Git with history.
3. **Pulled automatically**: agents fetch desired state.
4. **Continuously reconciled**: drift is detected and corrected.

## Push vs pull deployment
| | Push (CI runs kubectl/helm) | Pull (GitOps) |
|---|---|---|
| Cluster credentials | Stored in CI | Stay inside the cluster |
| Drift detection | None | Continuous |
| Audit | CI logs | Git history + PR reviews |
| Rollback | Re-run old pipeline | `git revert` |

## Typical repos
```text
app repo:     source code → CI builds image orders:4c1e2a9 → opens PR to config repo
config repo:  envs/staging/orders/values.yaml   image.tag: 4c1e2a9
              envs/prod/orders/values.yaml
```

## Argo CD Application
```yaml
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata: { name: orders-prod, namespace: argocd }
spec:
  project: default
  source:
    repoURL: https://github.com/acme/platform-config.git
    targetRevision: main
    path: envs/prod/orders
  destination: { server: https://kubernetes.default.svc, namespace: orders }
  syncPolicy:
    automated: { prune: true, selfHeal: true }
    syncOptions: [ CreateNamespace=true ]
```
- **Sync status**: Synced / OutOfSync; **health**: Healthy / Degraded / Progressing.
- `selfHeal` reverts manual `kubectl edit` changes; `prune` deletes resources removed from Git.
- App-of-apps / ApplicationSets manage many services and clusters.
- Secrets: Sealed Secrets, SOPS, External Secrets Operator (never plain secrets in Git).

## Interview questions
<details><summary>What is drift and how does GitOps handle it?</summary>Drift is when the live cluster differs from Git (manual changes). The GitOps agent detects it and, with self-heal, reverts the cluster to the declared state.</details>
<details><summary>How do you roll back in GitOps?</summary>Revert the commit in the config repo; the agent syncs the previous state.</details>
<details><summary>Why is pull-based deployment more secure?</summary>CI doesn't need cluster-admin credentials; the agent inside the cluster pulls changes with its own limited permissions.</details>

## Quick recap
- Git = desired state; agent pulls and reconciles.
- Deploy via PR, roll back via revert, drift auto-corrected.
- Argo CD Applications with automated sync, prune, self-heal.
