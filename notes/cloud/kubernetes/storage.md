# Volumes, PV & PVC

> Container files vanish on restart. Kubernetes **volumes** attach storage to a pod. For durable data a pod asks for storage with a **PersistentVolumeClaim (PVC)**; a **StorageClass** dynamically provisions a **PersistentVolume (PV)** (e.g. an EBS disk) to satisfy it.

## Volume types
| Type | Lifetime | Use |
|---|---|---|
| `emptyDir` | Pod | Scratch space, sharing files between containers |
| `configMap` / `secret` | Object | Config files |
| `hostPath` | Node | Node agents only (security risk) |
| `persistentVolumeClaim` | Independent | Databases, uploads |

## Dynamic provisioning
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
  resources: { requests: { storage: 20Gi } }
```
Pod: `volumes: [{ name: data, persistentVolumeClaim: { claimName: pgdata } }]`.

Flow: PVC created → (pod scheduled) → CSI driver creates EBS volume → PV object created and **bound** to PVC → kubelet attaches & mounts it into the pod.

## Access modes
| Mode | Meaning | Example |
|---|---|---|
| RWO | One node read-write | EBS, Azure Disk |
| ROX | Many nodes read-only | |
| RWX | Many nodes read-write | EFS, NFS, CephFS |
| RWOP | One pod | |

## Reclaim policy
`Delete` — removing the PVC deletes the disk. `Retain` — the PV and disk stay for manual recovery. Use Retain (or snapshots) for important data.

## Gotchas
- EBS is zonal: a pod with its PVC can only run in that AZ.
- Resizing: set `allowVolumeExpansion: true`, then edit the PVC size.
- Use `VolumeSnapshot` objects for backups (CSI snapshots) or Velero.

## Interview questions
<details><summary>PV vs PVC?</summary>PV is the actual piece of storage (cluster resource). PVC is a request for storage by a user/pod. Binding matches them; with a StorageClass the PV is created on demand.</details>
<details><summary>Why WaitForFirstConsumer?</summary>So the disk is created in the same zone the scheduler picks for the pod; otherwise the pod may be unschedulable.</details>

## Quick recap
Pod → PVC → StorageClass → CSI → PV (real disk). Watch access modes, zones and reclaim policy.
