# etcd Backups & Cluster Upgrades

> **Level:** Advanced · etcd holds the entire brain of your Kubernetes cluster — always snapshot it before upgrading the control plane one minor version at a time.

## In one line

etcd holds the entire brain of your Kubernetes cluster — always snapshot it before upgrading the control plane one minor version at a time.

## Real-life analogy

Upgrading Kubernetes is like renovating a busy restaurant: back up the ledger (`etcd snapshot`) first, upgrade the main kitchen (`control plane`), then empty and upgrade one dining room (`node drain`) at a time.

## Why it exists

- **Without it:** A failed cluster upgrade or corrupted etcd disk wipes out every Deployment, Secret, and Service definition in your cluster.
- **With it:** Scheduled etcd snapshots let you restore cluster state in minutes, and rolling node upgrades keep apps online with zero downtime.

## How it works

Each numbered step below matches one move in the animation above.

1. **etcd** (`etcdctl snapshot`): Verified backup saved to S3 before touching the cluster.
2. **Control Plane** (`upgrade API server`): Control plane upgrades from 1.30 to 1.31 cleanly.
3. **Worker 1** → **Worker 2** (`kubectl drain`): Pods move from Worker 1 to Worker 2 with PDBs respected.
4. **Worker 1** (`upgrade & uncordon`): Worker 1 rejoins on 1.31; repeat for Worker 2.

## Small example

```bash
# 1. Take a verified etcd snapshot before any upgrade
ETCDCTL_API=3 etcdctl snapshot save /backup/etcd-$(date +%F).db \
  --endpoints=https://127.0.0.1:2379 \
  --cacert=/etc/kubernetes/pki/etcd/ca.crt \
  --cert=/etc/kubernetes/pki/etcd/server.crt \
  --key=/etc/kubernetes/pki/etcd/server.key
# 2. Drain a worker node safely (respects PDBs) before upgrading it
kubectl drain worker-1 --ignore-daemonsets --delete-emptydir-data
# 3. After upgrading kubelet, mark schedulable again
kubectl uncordon worker-1
```

**Expected output:** `Snapshot saved at /backup/etcd-2026-12-19.db` and `node/worker-1 drained` with pods moved safely to healthy nodes.

## Real project use

Every quarter when AWS EKS deprecates a Kubernetes minor version (e.g. 1.30 → 1.31), we check deprecated APIs with `pluto`, upgrade the control plane, then roll node groups one by one under PDB protection.

## Common mistakes

- Skipping minor versions (e.g. jumping 1.29 → 1.31 directly) — Kubernetes only supports upgrading one minor version at a time.
- Forgetting to check for removed API versions (like old Ingress/CronJob APIs) before upgrading.
- Running `kubectl drain --force` in production and bypassing PodDisruptionBudgets.

## Interview corner

<details><summary>In what order do you upgrade a Kubernetes cluster?</summary>
1) Backup etcd and check deprecated APIs. 2) Upgrade control plane (API server, controller-manager, scheduler). 3) Cordon, drain, upgrade kubelet/runtime, and uncordon worker nodes one by one.
</details>

<details><summary>What does `kubectl cordon` vs `kubectl drain` do?</summary>
`cordon` marks a node unschedulable so no new pods land on it. `drain` cordons it AND safely evicts existing pods (respecting PDBs).
</details>

<details><summary>Why does etcd need an odd number of nodes (3 or 5)?</summary>
etcd uses Raft consensus requiring a majority quorum `(N/2)+1`. 3 nodes tolerate 1 failure; 4 nodes also tolerate only 1 failure while adding write overhead.
</details>

## Quick revision

- **etcd snapshot:** Back up etcd with `etcdctl snapshot save` before every upgrade and on a daily cron.
- **One minor version:** Upgrade Kubernetes strictly one minor version at a time (e.g. 1.30 → 1.31).
- **Control plane first:** Always upgrade the control plane before worker nodes.
- **cordon → drain → uncordon:** Safely evict pods (respecting PDBs) while upgrading each worker node.
- **Check deprecated APIs:** Run `pluto` or `kubent` before upgrading so old YAML manifests don't break.
