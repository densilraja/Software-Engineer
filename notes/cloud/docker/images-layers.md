# Images & Layers

> **Level:** Beginner · A Docker image is a stack of read-only layers (filesystem diffs) plus metadata (entrypoint, env, ports).

## In one line

A Docker image is a stack of read-only layers (filesystem diffs) plus metadata (entrypoint, env, ports).

## Real-life analogy

Think of Docker like a sealed tiffin box: your app and everything it needs travel together so it tastes the same on every machine.

## Why it exists

- **Without it:** Without **Images & Layers**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A Docker image is a stack of read-only layers (filesystem diffs) plus metadata (entrypoint, env, ports).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Code change** → **Layer 1** (`FROM unchanged → cache`): Instruction and inputs identical: reuse.
2. **Code change** → **Layer 2** (`pom.xml unchanged → cache`): Dependencies aren't downloaded again.
3. **Code change** → **Layer 3** (`src changed → rebuild`): Only this layer (and any after it) is rebuilt: seconds, not minutes.
4. **Layer 3** → **Registry** (`push: only layer 3 uploaded`): The registry already has layers 1–2.
5. **Registry** → **Server** (`pull: download layer 3 only`): Layers are shared by digest across images and versions.
6. **Server** → **Writable layer** (`docker run → add writable layer`): Changes at runtime go here (copy-on-write) and vanish with the container.

## Small example

```dockerfile
FROM eclipse-temurin:21-jre        # base layers (~200 MB, shared by all Java images)
WORKDIR /app                       # tiny layer
COPY target/orders.jar app.jar     # layer with your jar (~60 MB)
ENTRYPOINT ["java","-jar","app.jar"]   # metadata only, no layer
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Layers

```bash
docker history orders:1.4.2       # see each layer and its size
docker image inspect orders:1.4.2 --format '{{.RootFS.Layers}}'
```
- **overlayfs** merges layers into one view; changes in a running container go to its writable layer (copy-on-write).
- Deleting a file in a later layer doesn't shrink the image: the bytes remain in the earlier layer.

### Build cache

Docker reuses a cached layer if the instruction and its inputs are unchanged; once a layer changes, **all following layers rebuild**. So order instructions from least to most frequently changing:
```dockerfile
COPY pom.xml .
RUN ./mvnw dependency:go-offline     # cached until pom.xml changes
COPY src ./src
RUN ./mvnw package -DskipTests       # only this reruns for code changes
```

### Names, tags, digests

```text
registry/namespace/repository:tag@digest
ghcr.io/acme/orders:1.4.2@sha256:9f86d0…
```
- **Tag**: mutable label. **Digest**: hash of the manifest, immutable.
- Multi-arch images: a manifest list points to amd64/arm64 variants (`docker buildx build --platform linux/amd64,linux/arm64`).

### Image commands

```bash
docker pull eclipse-temurin:21-jre                  # download from Docker Hub
docker images                                       # list local images (docker image ls)
docker image inspect eclipse-temurin:21-jre --format '{{.Os}}/{{.Architecture}} {{.Size}}'
docker history --no-trunc orders:1.4.2              # layer by layer
docker tag orders:1.4.2 ghcr.io/acme/orders:1.4.2   # add another name (no copy)
docker login ghcr.io -u <user>                       # use a token, not a password
docker push ghcr.io/acme/orders:1.4.2
docker pull ghcr.io/acme/orders@sha256:4f9a…         # pin by digest (immutable)
docker save orders:1.4.2 -o orders.tar && docker load -i orders.tar   # move without a registry
docker image prune -a                                # delete unused images
docker system df                                     # disk used by images/containers/volumes/cache
docker buildx imagetools inspect ghcr.io/acme/orders:1.4.2   # multi-arch manifest
```

## Real project use

Every **backend microservice** is packed into a Docker image so it runs identically on a developer's laptop, CI runner, and production server.

## Common mistakes

- Tags move, digests don't; keep images small.
- Skipping the basics of **Images & Layers** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Images & Layers** locally.

## Interview corner

<details><summary>Why does instruction order in a Dockerfile matter?</summary>
Each instruction creates a cached layer; a change invalidates all later layers, so stable steps (dependencies) should come before frequently changing ones (source code).
</details>

<details><summary>Image vs container?</summary>
An image is a read-only template of layers; a container is a running instance with an extra writable layer and its own process.
</details>

<details><summary>Why doesn't RUN rm big.file reduce image size?</summary>
The file still exists in the earlier layer; remove it in the same RUN that created it or use multi-stage builds.
</details>

## Quick revision

- **What it is:** A Docker image is a stack of read-only layers (filesystem diffs) plus metadata (entrypoint, env, ports).
- Image = read-only layers + config; container = + writable layer.
- Layer cache: order from stable to volatile.
- Tags move, digests don't; keep images small.
- **overlayfs** merges layers into one view; changes in a running container go to its writable layer (copy-on-write).
