# GitOps with Argo CD

> **Level:** Advanced · GitOps makes a Git repository the single source of truth for what should run.

## In one line

GitOps makes a Git repository the single source of truth for what should run.

## Real-life analogy

Think of CI/CD like an automated toll plaza and quality gate: every change gets checked the same way before reaching users.

## Why it exists

- **Without it:** Without **GitOps with Argo CD**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** GitOps makes a Git repository the single source of truth for what should run.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Deploy**

1. **App CI** → **PR to config repo** (`open PR: tag 4c1e2a9`): CI never touches the cluster; it proposes a change in Git.
2. **PR to config repo** → **Config repo (Git)** (`reviewed + merged`): Deployment history = Git history.
3. **Argo CD** → **Config repo (Git)** (`poll / webhook: OutOfSync`): Argo CD notices desired ≠ live.
4. **Argo CD** → **Cluster** (`sync: apply manifests`): Rolling update to the new image; health becomes Healthy.

**Drift**

5. **Engineer** → **Cluster** (`replicas 3 → 10 manually`): A hotfix change made outside Git.
6. **Argo CD** → **Cluster** (`diff: drift detected`): Live state no longer matches Git.
7. **Argo CD** → **Cluster** (`selfHeal → replicas 3`): Git wins.
8. **Config repo (Git)** → **Argo CD** (`git revert = rollback`): Rolling back is reverting a commit.

## Small example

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

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Typical repos

```text
app repo:     source code → CI builds image orders:4c1e2a9 → opens PR to config repo
config repo:  envs/staging/orders/values.yaml   image.tag: 4c1e2a9
              envs/prod/orders/values.yaml
```

## Real project use

Every time someone merges a PR on a **production app**, this builds, tests, and ships the new version without manual SSH uploads.

## Common mistakes

- Secrets: Sealed Secrets, SOPS, External Secrets Operator (never plain secrets in Git).
- Skipping the basics of **GitOps with Argo CD** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **GitOps with Argo CD** locally.

## Interview corner

<details><summary>What is drift and how does GitOps handle it?</summary>
Drift is when the live cluster differs from Git (manual changes). The GitOps agent detects it and, with self-heal, reverts the cluster to the declared state.
</details>

<details><summary>How do you roll back in GitOps?</summary>
Revert the commit in the config repo; the agent syncs the previous state.
</details>

<details><summary>Why is pull-based deployment more secure?</summary>
CI doesn't need cluster-admin credentials; the agent inside the cluster pulls changes with its own limited permissions.
</details>

## Quick revision

- **What it is:** GitOps makes a Git repository the single source of truth for what should run.
- Git = desired state; agent pulls and reconciles.
- Deploy via PR, roll back via revert, drift auto-corrected.
- Argo CD Applications with automated sync, prune, self-heal.
- **Sync status**: Synced / OutOfSync; **health**: Healthy / Degraded / Progressing.

<details><summary>Quick comparison table (extra reference)</summary>

| | Push (CI runs kubectl/helm) | Pull (GitOps) |
|---|---|---|
| Cluster credentials | Stored in CI | Stay inside the cluster |
| Drift detection | None | Continuous |
| Audit | CI logs | Git history + PR reviews |
| Rollback | Re-run old pipeline | `git revert` |

</details>
