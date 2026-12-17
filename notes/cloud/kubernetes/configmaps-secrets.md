# ConfigMaps & Secrets

> Keep configuration out of the image. A **ConfigMap** holds non-sensitive settings; a **Secret** holds credentials. Both can be injected as **environment variables** or **mounted files**.

## Create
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

## Consume
```yaml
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

## Updates
| Injected as | When the ConfigMap changes |
|---|---|
| Env var | **Not** updated — pod must restart (`kubectl rollout restart`) |
| Mounted volume | File updated by kubelet after ~1 min (not with `subPath`) — app must re-read it |

Common trick: put a hash of the config in a pod annotation (Helm `checksum/config`) so a change triggers a rollout.

## Secrets are not encrypted by default
- base64 is encoding, not encryption.
- Enable **encryption at rest** for etcd (KMS provider on EKS/GKE).
- Restrict `get secrets` with RBAC.
- Better: keep secrets in a vault (AWS Secrets Manager, HashiCorp Vault) and sync them with **External Secrets Operator** or the Secrets Store CSI driver. Sealed Secrets / SOPS let you store encrypted secrets in Git.

## Interview questions
<details><summary>Why did my pod not pick up the new ConfigMap value?</summary>It was injected as an environment variable, which is fixed at container start. Restart the pods, or mount it as a file and reload.</details>
<details><summary>Is a Kubernetes Secret secure?</summary>Only as secure as etcd encryption and RBAC around it. By default it's just base64. Use encryption at rest, tight RBAC and an external secret manager.</details>

## Quick recap
ConfigMap for config, Secret for credentials; env vars are fixed at start, volumes update. Secrets need encryption at rest + RBAC, ideally an external vault.
