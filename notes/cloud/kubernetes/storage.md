# Volumes, PV & PVC

> **Level:** Intermediate · Container files vanish on restart.

## In one line

Container files vanish on restart.

## Real-life analogy

Think of it like writing your shop's daily sales in a physical ledger (disk) instead of only keeping the total in your head (RAM): so a nap or power cut never wipes it out.

## Why it exists

- **Without it:** Without **Volumes, PV & PVC**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Container files vanish on restart.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Provision**

1. **PVC pgdata** (`PVC Pending`): The claim waits for the first pod (WaitForFirstConsumer).
2. **Scheduler** → **postgres pod** (`place pod in ap-south-1a`): The scheduler picks a node; now the zone is known.
3. **PVC pgdata** → **StorageClass gp3** (`use class gp3`): The StorageClass says which provisioner and parameters.
4. **StorageClass gp3** → **EBS CSI driver** (`CreateVolume 20Gi`): CreateVolume 20Gi
5. **EBS CSI driver** → **EBS volume** (`AWS API: create gp3 in 1a`): The disk is created in the same AZ as the node.
6. **EBS CSI driver** → **PV** (`create PV, bind PVC`): A PV object represents the disk and is bound to the claim.
7. **PV** → **postgres pod** (`attach + mount`): Kubelet attaches the volume to the node and mounts it into the container.

**Pod moves**

8. **postgres pod** (`pod deleted`): The pod is replaced (upgrade or node drain).
9. **EBS volume** (`data stays on disk`): The PVC and disk outlive the pod.
10. **PV** → **new postgres pod** (`re-attach same disk`): The new pod mounts the same PVC; all data is there.
11. **new postgres pod** (`must be in 1a (zonal EBS)`): EBS is zonal: the pod can only run in that AZ.

## Small example

```yaml
apiVersion: storage.k8s.io/v1
kind: StorageClass
metadata: { name: gp3 }
provisioner: ebs.csi.aws.com
parameters: { type: gp3 }
reclaimPolicy: Delete
volumeBindingMode: WaitForFirstConsumer   # create disk in the zone where the pod lands
---
apiVersion: v1
kind: PersistentVolumeClaim
metadata: { name: pgdata }
spec:
  accessModes: [ReadWriteOnce]
  storageClassName: gp3
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Real project use

When running **dozens of microservices** across many cloud servers, Kubernetes uses this to keep them healthy and scaled.

## Common mistakes

- Skipping the basics of **Volumes, PV & PVC** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Volumes, PV & PVC** locally.
- Copying a snippet from the internet without checking how **Volumes, PV & PVC** behaves under real production load.

## Interview corner

<details><summary>PV vs PVC?</summary>
PV is the actual piece of storage (cluster resource). PVC is a request for storage by a user/pod. Binding matches them; with a StorageClass the PV is created on demand.
</details>

<details><summary>Why WaitForFirstConsumer?</summary>
So the disk is created in the same zone the scheduler picks for the pod; otherwise the pod may be unschedulable.
</details>

<details><summary>Explain Volumes, PV & PVC in simple words.</summary>
Container files vanish on restart. Think of it like this: Think of it like writing your shop's daily sales in a physical ledger (disk) instead of only keeping the total in your head (RAM): so a nap or power…
</details>

## Quick revision

- **What it is:** Container files vanish on restart.
- EBS is zonal: a pod with its PVC can only run in that AZ.
- Resizing: set `allowVolumeExpansion: true`, then edit the PVC size.
- Use `VolumeSnapshot` objects for backups (CSI snapshots) or Velero.
- **Watch out:** Skipping the basics of Volumes, PV & PVC and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Type | Lifetime | Use |
|---|---|---|
| `emptyDir` | Pod | Scratch space, sharing files between containers |
| `configMap` / `secret` | Object | Config files |
| `hostPath` | Node | Node agents only (security risk) |
| `persistentVolumeClaim` | Independent | Databases, uploads |

</details>
