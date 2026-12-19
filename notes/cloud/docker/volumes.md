# Volumes & Storage

> **Level:** Intermediate · A container's writable layer disappears when the container is removed, and it's slow for heavy I/O.

## In one line

A container's writable layer disappears when the container is removed, and it's slow for heavy I/O.

## Real-life analogy

Think of it like writing your shop's daily sales in a physical ledger (disk) instead of only keeping the total in your head (RAM): so a nap or power cut never wipes it out.

## Why it exists

- **Without it:** Without **Volumes & Storage**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A container's writable layer disappears when the container is removed, and it's slow for heavy I/O.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**No volume**

1. **mysql 8.0** → **Writable layer** (`INSERT orders`): Without a volume, data files go into the container's writable layer.
2. **mysql 8.0** (`docker rm db`): The team removes the container to upgrade.
3. **Writable layer** (`data gone`): All 48,213 orders are gone with it.

**Named volume**

4. **mysql 8.0** → **Volume mysqldata** (`-v mysqldata:/var/lib/mysql`): Data files are written to the volume instead.
5. **mysql 8.0** (`docker rm db (upgrade)`): The old container is removed.
6. **mysql 8.4** → **Volume mysqldata** (`mount same volume`): The new MySQL container sees every order.
7. **Bind mount** → **mysql 8.4** (`read only config from host`): Bind mounts suit config files and local source code.

## Small example

```bash
docker volume create pgdata
docker run -d --name db -v pgdata:/var/lib/postgresql/data postgres:16        # named volume
docker run -d -v "$PWD/config:/app/config:ro" orders:1.4.2                     # bind mount, read-only
docker run -d --tmpfs /tmp:rw,size=64m orders:1.4.2                             # in-memory
docker volume ls && docker volume inspect pgdata
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Backups

```bash
docker run --rm -v pgdata:/data -v "$PWD":/backup alpine tar czf /backup/pgdata.tgz -C /data .
```
For databases prefer logical dumps (`pg_dump`) or managed services.

## Real project use

Every **backend microservice** is packed into a Docker image so it runs identically on a developer's laptop, CI runner, and production server.

## Common mistakes

- Skipping the basics of **Volumes & Storage** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Volumes & Storage** locally.
- Copying a snippet from the internet without checking how **Volumes & Storage** behaves under real production load.

## Interview corner

<details><summary>Volume vs bind mount?</summary>
Volumes are managed by Docker in its own area and portable; bind mounts map a specific host path and are great for development but tie the container to the host's layout.
</details>

<details><summary>What happens to data written inside a container without volumes?</summary>
It lives in the container's writable layer and is lost when the container is removed.
</details>

<details><summary>When would you use tmpfs?</summary>
For temporary or sensitive data that shouldn't be written to disk, like decrypted secrets or scratch files.
</details>

## Quick revision

- **What it is:** A container's writable layer disappears when the container is removed, and it's slow for heavy I/O.
- Writable layer is ephemeral; use volumes for persistence.
- Named volumes for data, bind mounts for dev, tmpfs for RAM-only.
- Volumes outlive containers; back them up.
- Volumes outlive containers: `docker rm db` keeps `pgdata`; `docker rm -v` or `docker volume prune` deletes.

<details><summary>Quick comparison table (extra reference)</summary>

| Type | Stored | Managed by | Use |
|---|---|---|---|
| **Named volume** | `/var/lib/docker/volumes/<name>` | Docker | Databases, persistent app data (preferred) |
| **Bind mount** | Any host path | You | Local dev: mount source code, config files |
| **tmpfs** | RAM | Kernel | Secrets/scratch data that must not hit disk |
| Volume drivers | NFS, EFS, cloud disks | Plugin | Shared or network storage |

</details>
