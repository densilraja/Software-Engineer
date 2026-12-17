# EBS, EFS & Instance Store

> EC2 storage comes in three flavours: **EBS** (network block disk for one instance in one AZ), **EFS** (shared NFS file system across many instances and AZs) and **instance store** (fast local disk that disappears when the instance stops). For objects, use **S3**.

## Comparison
| | EBS | EFS | Instance store | S3 |
|---|---|---|---|---|
| Type | Block (a disk) | File (NFS v4) | Block (local NVMe) | Object (HTTP API) |
| Attach to | 1 instance (Multi-Attach for io1/io2 only) | Thousands of instances, Linux | The host it's on | Anything with an API call |
| Scope | **One AZ** | **Regional** (multi-AZ) | One host | Regional |
| Persistence | Independent of instance life | Persistent | **Lost on stop/terminate/host failure** | Persistent (11 nines durability) |
| Size | Provisioned (up to 64 TiB) | Grows/shrinks automatically | Fixed by instance type | Unlimited |
| Typical use | OS root, databases on EC2 | Shared files, CMS uploads, ML datasets | Caches, scratch, buffers | Backups, media, data lake, static sites |

## EBS volume types
| Type | Media | Performance | Use |
|---|---|---|---|
| **gp3** (default) | SSD | 3,000 IOPS / 125 MB/s baseline, raise independently of size | Most workloads |
| gp2 | SSD | IOPS scale with size (3/GB) | Legacy, migrate to gp3 |
| **io2 Block Express** | SSD | Up to 256k IOPS, 99.999% durability | Critical databases |
| st1 | HDD | Throughput-optimised | Big sequential reads (logs, Kafka) |
| sc1 | HDD | Cold, cheapest | Rarely accessed |

### EBS features
- **Snapshots:** incremental, stored in S3 behind the scenes; copy across Regions; create volumes/AMIs from them. Automate with **Data Lifecycle Manager** or AWS Backup.
- **Encryption** with KMS (enable "encrypt by default" per Region); covers data at rest, in transit to the instance, and snapshots.
- Resize and change type **live** (Elastic Volumes), then grow the file system.
- A volume lives in one AZ: to move it, snapshot → create volume in another AZ.
- `DeleteOnTermination` flag (true for root by default).

## EFS
- Mount via NFS from many EC2 instances, ECS tasks, EKS pods or Lambda in **multiple AZs** (one mount target per AZ).
- Storage classes: Standard, Infrequent Access, Archive, with lifecycle policies; One Zone variants are cheaper.
- Throughput modes: Elastic (default), Provisioned, Bursting.
- Pay for what you store. Windows file shares → **FSx for Windows**; HPC → **FSx for Lustre**.

```bash
sudo mount -t efs -o tls fs-0abc123:/ /mnt/shared     # amazon-efs-utils
```

## Instance store
NVMe disks physically attached to the host: highest IOPS, no extra cost, but **ephemeral**. Data survives a reboot, not a stop/terminate. Use only for data you can rebuild (caches, temp files, replicated stores).

## Choosing
- One server needs a disk → **EBS gp3**.
- Several servers need the same files → **EFS** (or redesign to use S3).
- Files accessed over HTTP, huge scale, cheap → **S3**.
- Temporary super-fast scratch → **instance store**.

## Interview questions
<details><summary>Can an EBS volume be attached to an instance in another AZ?</summary>
No. EBS volumes are AZ-scoped. Snapshot it and create a new volume in the target AZ.
</details>
<details><summary>EBS vs EFS?</summary>
EBS is a block device for a single instance in one AZ (low latency, databases, boot volumes). EFS is a managed NFS file system shared by many instances across AZs, scaling automatically.
</details>
<details><summary>What happens to instance store data when you stop an instance?</summary>
It's lost. Instance store is ephemeral and tied to the physical host.
</details>
<details><summary>How are EBS snapshots stored and billed?</summary>
Incrementally in S3 (managed by AWS): only changed blocks since the last snapshot are stored, and you pay for the stored data.
</details>
<details><summary>gp2 vs gp3?</summary>
gp3 decouples IOPS and throughput from volume size and is about 20% cheaper; gp2's IOPS scale with size.
</details>

## Quick recap
EBS = one instance, one AZ, persistent, snapshots · EFS = shared NFS, multi-AZ, elastic · instance store = fast but ephemeral · S3 for objects · gp3 by default, io2 for critical DBs · encrypt by default.
