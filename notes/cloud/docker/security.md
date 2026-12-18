# Container Security

> Containers share the host kernel, so security relies on **minimal images**, **least privilege**, **scanning**, **secrets handling** and **runtime restrictions**. Most real incidents come from outdated images, leaked secrets and containers running as root with too many privileges.

## Build-time
| Practice | Why |
|---|---|
| Minimal base (alpine, distroless, chiseled) | Fewer packages = fewer CVEs and no shell for attackers |
| Pin versions/digests; rebuild often | Reproducible + get security patches |
| Multi-stage builds | No compilers/sources in prod image |
| **Scan images** (Trivy, Grype, Docker Scout, ECR) | Catch known CVEs in OS packages and libraries |
| Never bake secrets into images | Layers are easy to extract (`docker save`, `history`) |
| BuildKit secrets: `RUN --mount=type=secret,id=npmrc …` | Use secrets at build time without leaving them in layers |
| Sign images (cosign) + SBOM | Verify provenance at deploy |

## Run-time
```bash
docker run -d \
  --user 10001:10001 \                # non-root
  --read-only --tmpfs /tmp \          # immutable root filesystem
  --cap-drop ALL --cap-add NET_BIND_SERVICE \
  --security-opt no-new-privileges \
  --memory 512m --cpus 1 --pids-limit 200 \
  orders:1.4.2
```
| Avoid | Risk |
|---|---|
| `--privileged` | Full access to host devices: effectively root on host |
| Mounting `/var/run/docker.sock` | Control of the Docker daemon = root on host |
| Running as root | Container escape impact is far worse |
| `--network host` | No network isolation |

Kubernetes equivalents: `securityContext` (`runAsNonRoot`, `readOnlyRootFilesystem`, `allowPrivilegeEscalation: false`, drop capabilities), Pod Security Standards, NetworkPolicies.

## Secrets
Inject at runtime: Docker/Swarm secrets, Kubernetes Secrets (encrypted at rest, or External Secrets), Vault, cloud secret managers. Avoid plain env vars for highly sensitive values when files/mounts are possible (env vars leak via `inspect`, crash dumps, child processes).

## Runtime defence
seccomp/AppArmor profiles, rootless Docker/Podman, user namespaces, Falco for suspicious behaviour detection, sandboxed runtimes (gVisor, Kata) for untrusted workloads.

## Security commands
```bash
# scan images for known CVEs
docker scout cves orders:1.4.2
trivy image --severity HIGH,CRITICAL ghcr.io/acme/orders:1.4.2

# run hardened
docker run -d --name orders \
  --user 10001:10001 --read-only --tmpfs /tmp \
  --cap-drop ALL --security-opt no-new-privileges:true \
  --memory 512m --cpus 1 --pids-limit 200 \
  -p 8080:8080 orders:1.4.2

docker inspect orders --format '{{.Config.User}} {{.HostConfig.ReadonlyRootfs}} {{.HostConfig.CapDrop}}'
docker exec orders id                       # verify not root

# secrets at build time without leaving them in layers
docker build --secret id=npmrc,src=$HOME/.npmrc -t web:1.0 .
#   Dockerfile: RUN --mount=type=secret,id=npmrc,target=/root/.npmrc npm ci

# sign & verify images (Sigstore cosign)
cosign sign ghcr.io/acme/orders@sha256:4f9a…
cosign verify ghcr.io/acme/orders@sha256:4f9a… --certificate-identity-regexp '.*' --certificate-oidc-issuer-regexp '.*'
```

## Interview questions
<details><summary>Why shouldn't containers run as root?</summary>If an attacker escapes the container or exploits a kernel bug, root inside often maps to root on the host; non-root limits the damage.</details>
<details><summary>Why is mounting the Docker socket dangerous?</summary>Anyone with access can start privileged containers and mount the host filesystem, i.e. full host control.</details>
<details><summary>How do you keep secrets out of images?</summary>Inject them at runtime from a secret store and use BuildKit secret mounts for build-time credentials.</details>

## Quick recap
- Minimal, pinned, scanned, signed images.
- Non-root, read-only, drop capabilities, resource limits.
- Secrets at runtime; never privileged or docker.sock without need.
