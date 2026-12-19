# Container Security

> **Level:** Advanced · Containers share the host kernel, so security relies on minimal images, least privilege, scanning, secrets handling and runtime restrictions.

## In one line

Containers share the host kernel, so security relies on minimal images, least privilege, scanning, secrets handling and runtime restrictions.

## Real-life analogy

Think of it like an office ID badge. An intern's badge opens the lobby and cafeteria; only a senior admin's badge opens the server room.

## Why it exists

- **Without it:** Without **Container Security**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Containers share the host kernel, so security relies on minimal images, least privilege, scanning, secrets handling and runtime restrictions.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Build time**

1. **CI build** → **Trivy scan** (`Trivy scan`): OS packages and Java libraries are checked against vulnerability lists.
2. **Trivy scan** → **CI build** (`CRITICAL: openssl CVE in base`): The base image is 8 months old.
3. **CI build** (`bump base image to patched digest`): Rebuild on a patched, minimal base.
4. **Trivy scan** → **Registry** (`clean, sign, push`): Only scanned and signed images can be deployed.

**Runtime**

5. **Attacker** → **Hardened container** (`exploit gives code execution`): A new bug in a library lets an attacker run code.
6. **Hardened container** (`read only filesystem`): They cannot drop tools or change binaries.
7. **Hardened container** (`uid 10001, no capabilities`): No root, no raw sockets, no mount.
8. **Hardened container** → **Host** (`escape attempt fails`): Without root or docker.sock the damage stays inside one container.

## Small example

```bash
docker run -d \
  --user 10001:10001 \                # non-root
  --read-only --tmpfs /tmp \          # immutable root filesystem
  --cap-drop ALL --cap-add NET_BIND_SERVICE \
  --security-opt no-new-privileges \
  --memory 512m --cpus 1 --pids-limit 200 \
  orders:1.4.2
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Security commands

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

## Real project use

Every **backend microservice** is packed into a Docker image so it runs identically on a developer's laptop, CI runner, and production server.

## Common mistakes

- Secrets at runtime; never privileged or docker.sock without need.
- Skipping the basics of **Container Security** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Container Security** locally.

## Interview corner

<details><summary>Why shouldn't containers run as root?</summary>
If an attacker escapes the container or exploits a kernel bug, root inside often maps to root on the host; non-root limits the damage.
</details>

<details><summary>Why is mounting the Docker socket dangerous?</summary>
Anyone with access can start privileged containers and mount the host filesystem, i.e. full host control.
</details>

<details><summary>How do you keep secrets out of images?</summary>
Inject them at runtime from a secret store and use BuildKit secret mounts for build-time credentials.
</details>

## Quick revision

- **What it is:** Containers share the host kernel, so security relies on minimal images, least privilege, scanning, secrets handling and runtime restrictions.
- Minimal, pinned, scanned, signed images.
- Non-root, read-only, drop capabilities, resource limits.
- Secrets at runtime; never privileged or docker.sock without need.
- **Watch out:** Secrets at runtime; never privileged or docker.sock without need.

<details><summary>Quick comparison table (extra reference)</summary>

| Practice | Why |
|---|---|
| Minimal base (alpine, distroless, chiseled) | Fewer packages = fewer CVEs and no shell for attackers |
| Pin versions/digests; rebuild often | Reproducible + get security patches |
| Multi-stage builds | No compilers/sources in prod image |
| **Scan images** (Trivy, Grype, Docker Scout, ECR) | Catch known CVEs in OS packages and libraries |
| Never bake secrets into images | Layers are easy to extract (`docker save`, `history`) |
| BuildKit secrets: `RUN --mount=type=secret,id=npmrc …` | Use secrets at build time without leaving them in layers |
| Sign images (cosign) + SBOM | Verify provenance at deploy |

</details>
