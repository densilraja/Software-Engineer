# Volumes & Storage

> A container's writable layer disappears when the container is removed, and it's slow for heavy I/O. For data that must persist or be shared, Docker offers **named volumes**, **bind mounts** and **tmpfs** mounts.

## Types
| Type | Stored | Managed by | Use |
|---|---|---|---|
| **Named volume** | `/var/lib/docker/volumes/<name>` | Docker | Databases, persistent app data (preferred) |
| **Bind mount** | Any host path | You | Local dev: mount source code, config files |
| **tmpfs** | RAM | Kernel | Secrets/scratch data that must not hit disk |
| Volume drivers | NFS, EFS, cloud disks | Plugin | Shared or network storage |

```bash
docker volume create pgdata
docker run -d --name db -v pgdata:/var/lib/postgresql/data postgres:16        # named volume
docker run -d -v "$PWD/config:/app/config:ro" orders:1.4.2                     # bind mount, read-only
docker run -d --tmpfs /tmp:rw,size=64m orders:1.4.2                             # in-memory
docker volume ls && docker volume inspect pgdata
```
`--mount type=volume,src=pgdata,dst=/var/lib/postgresql/data` is the explicit, newer syntax.

## Lifecycle
- Volumes outlive containers: `docker rm db` keeps `pgdata`; `docker rm -v` or `docker volume prune` deletes.
- A new container mounting the same volume sees the old data (e.g. upgrade Postgres image, keep data, if versions are compatible).
- An empty named volume is pre-populated with the image's files at that path; bind mounts hide them.

## Backups
```bash
docker run --rm -v pgdata:/data -v "$PWD":/backup alpine tar czf /backup/pgdata.tgz -C /data .
```
For databases prefer logical dumps (`pg_dump`) or managed services.

## Permissions
Bind-mounted files keep host uid/gid; a non-root container user may not be able to write. Align uids or chown in the image.

## In Kubernetes
Volumes become **PersistentVolumeClaims** (EBS, EFS, etc.), ConfigMaps/Secrets mounted as files, and `emptyDir` (like tmpfs/scratch).

## Interview questions
<details><summary>Volume vs bind mount?</summary>Volumes are managed by Docker in its own area and portable; bind mounts map a specific host path and are great for development but tie the container to the host's layout.</details>
<details><summary>What happens to data written inside a container without volumes?</summary>It lives in the container's writable layer and is lost when the container is removed.</details>
<details><summary>When would you use tmpfs?</summary>For temporary or sensitive data that shouldn't be written to disk, like decrypted secrets or scratch files.</details>

## Quick recap
- Writable layer is ephemeral; use volumes for persistence.
- Named volumes for data, bind mounts for dev, tmpfs for RAM-only.
- Volumes outlive containers; back them up.
