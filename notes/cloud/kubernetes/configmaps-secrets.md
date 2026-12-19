# ConfigMaps & Secrets

> **Level:** Intermediate · Keep configuration out of the image.

## In one line

Keep configuration out of the image.

## Real-life analogy

Think of it like an office ID badge. An intern's badge opens the lobby and cafeteria; only a senior admin's badge opens the server room.

## Why it exists

- **Without it:** Without **ConfigMaps & Secrets**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Keep configuration out of the image.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Inject at start**

1. **kubectl / GitOps** → **ConfigMap** (`apply ConfigMap`): Non-sensitive settings live in a ConfigMap.
2. **Secrets Manager** → **Secret** (`sync secret`): External Secrets Operator copies DB_PASSWORD from the cloud vault into a Secret.
3. **ConfigMap** → **kubelet** (`envFrom`): Kubelet reads referenced ConfigMaps/Secrets when starting the pod.
4. **Secret** → **kubelet** (`secretKeyRef`): SecretKeyRef
5. **kubelet** → **Env vars** (`SPRING_PROFILES_ACTIVE, DB_PASSWORD`): Values become environment variables…
6. **kubelet** → **/config/app.yaml** (`mount files`): …or files in a volume.
7. **Env vars** → **orders app** (`read config`): The app starts with its configuration; the image stays the same across environments.

**Change a value**

8. **kubectl / GitOps** → **ConfigMap** (`max-items: 50 → 80`): For a festival sale the team raises max cart items from 50 to 80.
9. **ConfigMap** → **/config/app.yaml** (`file refreshed (~60s)`): Mounted files are updated by kubelet; the app can hot-reload.
10. **Env vars** (`env var still old`): Environment variables never change in a running container.
11. **kubectl / GitOps** → **orders app** (`rollout restart`): Restart pods (or use a config checksum annotation) to pick up env changes.

## Small example

```yaml
# Minimal example: ConfigMaps & Secrets
containers:
  - name: app
    envFrom:
      - configMapRef: { name: orders-config }
    env:
      - name: DB_PASSWORD
        valueFrom: { secretKeyRef: { name: orders-db, key: DB_PASSWORD } }
    volumeMounts:
      - { name: cfg, mountPath: /config, readOnly: true }
volumes:
  - name: cfg
    configMap: { name: orders-config, items: [{ key: application.yaml, path: application.yaml }] }
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Create

```yaml
apiVersion: v1
kind: ConfigMap
metadata: { name: orders-config }
data:
  SPRING_PROFILES_ACTIVE: prod
  application.yaml: |
    orders:
      max-items: 50
---
apiVersion: v1
kind: Secret
metadata: { name: orders-db }
type: Opaque
stringData:          # written as plain text, stored base64-encoded
  DB_PASSWORD: s3cr3t
```

## Real project use

When running **dozens of microservices** across many cloud servers, Kubernetes uses this to keep them healthy and scaled.

## Common mistakes

- Skipping the basics of **ConfigMaps & Secrets** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **ConfigMaps & Secrets** locally.
- Copying a snippet from the internet without checking how **ConfigMaps & Secrets** behaves under real production load.

## Interview corner

<details><summary>Why did my pod not pick up the new ConfigMap value?</summary>
It was injected as an environment variable, which is fixed at container start. Restart the pods, or mount it as a file and reload.
</details>

<details><summary>Is a Kubernetes Secret secure?</summary>
Only as secure as etcd encryption and RBAC around it. By default it's just base64. Use encryption at rest, tight RBAC and an external secret manager.
</details>

<details><summary>Explain ConfigMaps & Secrets in simple words.</summary>
Keep configuration out of the image. Think of it like this: Think of it like an office ID badge.
</details>

## Quick revision

- **What it is:** Keep configuration out of the image.
- base64 is encoding, not encryption.
- Enable **encryption at rest** for etcd (KMS provider on EKS/GKE).
- Restrict `get secrets` with RBAC.
- Better: keep secrets in a vault (AWS Secrets Manager, HashiCorp Vault) and sync them with **External Secrets Operator** or the Secrets Store CSI driver. Sealed Secrets / SOPS let you store encrypted secrets in Git.

<details><summary>Quick comparison table (extra reference)</summary>

| Injected as | When the ConfigMap changes |
|---|---|
| Env var | **Not** updated: pod must restart (`kubectl rollout restart`) |
| Mounted volume | File updated by kubelet after ~1 min (not with `subPath`): app must re-read it |

</details>
