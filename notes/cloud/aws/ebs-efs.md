# EBS, EFS & Instance Store

> **Level:** Intermediate · EC2 storage comes in three flavours: EBS (network block disk for one instance in one AZ), EFS (shared NFS file system across many instances and AZs) and instance store (fast…

## In one line

EC2 storage comes in three flavours: EBS (network block disk for one instance in one AZ), EFS (shared NFS file system across many instances and AZs) and instance store (fast…

## Real-life analogy

Think of AWS like renting a fully furnished flat with electricity and water instead of buying land and constructing a building.

## Why it exists

- **Without it:** Without **EBS, EFS & Instance Store**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** EC2 storage comes in three flavours: EBS (network block disk for one instance in one AZ), EFS (shared NFS file system across many instances and AZs) and instance store (fast…

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**EBS & snapshots**

1. **EC2 #1** → **EBS gp3** (`write /var/lib/data`): EBS is a network-attached disk.
2. **EBS gp3** → **EBS snapshot** (`CreateSnapshot`): Snapshots are incremental (only changed blocks) and stored durably in S3.
3. **EC2 #2** → **EBS gp3** (`attach from AZ b?`): Not possible: an EBS volume lives in ONE AZ and attaches to one instance (except io2 Multi-Attach).
4. **EBS snapshot** → **New EBS volume** (`CreateVolume in AZ b`): To move data, create a new volume from the snapshot in the other AZ (or another Region after copying it).
5. **New EBS volume** → **EC2 #2** (`attach`): EC2 #2 now has its own copy.

**EFS shared files**

6. **EC2 #1** → **EFS mount** (`write report.pdf`): Instances mount EFS over NFS through a mount target in their AZ.
7. **EFS mount** → **EFS file system** (`stored regionally`): Data is stored redundantly across AZs.
8. **EFS file system** → **EC2 #2**, **EC2 #3** (`read report.pdf`): Instances in other AZs see the same file immediately.

**Instance store**

9. **EC2 #1** → **Instance store** (`write cache`): Instance store is a local NVMe disk on the host: extremely fast, no extra cost.
10. **EC2 #1** (`stop / host failure`): The instance is stopped or the host fails…
11. **Instance store** (`data lost`): …and instance store data is gone.

## Small example

```bash
# Minimal example: EBS, EFS & Instance Store
aws efs create-file-system --performance-mode generalPurpose --throughput-mode elastic --encrypted \
  --tags Key=Name,Value=shared-uploads
sudo dnf install -y amazon-efs-utils
sudo mkdir -p /mnt/uploads
sudo mount -t efs -o tls fs-0123456789abcdef0:/ /mnt/uploads
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### EFS

- Mount via NFS from many EC2 instances, ECS tasks, EKS pods or Lambda in **multiple AZs** (one mount target per AZ).
- Storage classes: Standard, Infrequent Access, Archive, with lifecycle policies; One Zone variants are cheaper.
- Throughput modes: Elastic (default), Provisioned, Bursting.
- Pay for what you store. Windows file shares → **FSx for Windows**; HPC → **FSx for Lustre**.

```bash
sudo mount -t efs -o tls fs-0abc123:/ /mnt/shared     # amazon-efs-utils
```

### attach an EBS volume and mount EFS

**EBS console steps**
1. EC2 → **Volumes** → Create volume → gp3, 20 GiB, **same AZ as the instance**.
2. Select volume → Actions → **Attach volume** → choose instance → device `/dev/sdf`.
3. SSH/SSM into the instance and format + mount (commands below).
4. Snapshots: Volume → Actions → **Create snapshot** (or use AWS Backup / Data Lifecycle Manager).

```bash
# AWS CLI
VOL=$(aws ec2 create-volume --availability-zone ap-south-1a --size 20 --volume-type gp3 --query VolumeId --output text)
aws ec2 wait volume-available --volume-ids $VOL
aws ec2 attach-volume --volume-id $VOL --instance-id i-0abc123def4567890 --device /dev/sdf
aws ec2 create-snapshot --volume-id $VOL --description "orders-data daily"

# on the instance (Nitro shows it as an NVMe device)
lsblk
sudo mkfs -t xfs /dev/nvme1n1
sudo mkdir -p /data && sudo mount /dev/nvme1n1 /data
echo "/dev/nvme1n1 /data xfs defaults,nofail 0 2" | sudo tee -a /etc/fstab
```

**EFS console steps**
1. EFS → **Create file system** → VPC `shop` → Create (mount targets are created in each AZ).
2. Allow NFS **2049** from the instances' security group on the mount-target security group.
3. Mount from instances in any AZ:

## Real project use

When deploying a **real startup or enterprise backend** to the cloud, this is one of the core building blocks in your AWS account.

## Common mistakes

- Skipping the basics of **EBS, EFS & Instance Store** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **EBS, EFS & Instance Store** locally.
- Copying a snippet from the internet without checking how **EBS, EFS & Instance Store** behaves under real production load.

## Interview corner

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

## Quick revision

- **What it is:** EC2 storage comes in three flavours: EBS (network block disk for one instance in one AZ), EFS (shared NFS file system across many instances and AZs) and instance store (fast…
- **Snapshots:** incremental, stored in S3 behind the scenes; copy across Regions; create volumes/AMIs from them. Automate with **Data Lifecycle Manager** or AWS Backup.
- **Encryption** with KMS (enable "encrypt by default" per Region); covers data at rest, in transit to the instance, and snapshots.
- Resize and change type **live** (Elastic Volumes), then grow the file system.
- A volume lives in one AZ: to move it, snapshot → create volume in another AZ.

<details><summary>Quick comparison table (extra reference)</summary>

| | EBS | EFS | Instance store | S3 |
|---|---|---|---|---|
| Type | Block (a disk) | File (NFS v4) | Block (local NVMe) | Object (HTTP API) |
| Attach to | 1 instance (Multi-Attach for io1/io2 only) | Thousands of instances, Linux | The host it's on | Anything with an API call |
| Scope | **One AZ** | **Regional** (multi-AZ) | One host | Regional |
| Persistence | Independent of instance life | Persistent | **Lost on stop/terminate/host failure** | Persistent (11 nines durability) |
| Size | Provisioned (up to 64 TiB) | Grows/shrinks automatically | Fixed by instance type | Unlimited |
| Typical use | OS root, databases on EC2 | Shared files, CMS uploads, ML datasets | Caches, scratch, buffers | Backups, media, data lake, static sites |

</details>
