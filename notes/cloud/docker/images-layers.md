# Images & Layers

> A Docker **image** is a stack of read-only **layers** (filesystem diffs) plus metadata (entrypoint, env, ports). A **container** adds one thin writable layer on top. Layers are content-addressed, cached and shared between images.

## Layers
```dockerfile
FROM eclipse-temurin:21-jre        # base layers (~200 MB, shared by all Java images)
WORKDIR /app                       # tiny layer
COPY target/orders.jar app.jar     # layer with your jar (~60 MB)
ENTRYPOINT ["java","-jar","app.jar"]   # metadata only, no layer
```
```bash
docker history orders:1.4.2       # see each layer and its size
docker image inspect orders:1.4.2 --format '{{.RootFS.Layers}}'
```
- **overlayfs** merges layers into one view; changes in a running container go to its writable layer (copy-on-write).
- Deleting a file in a later layer doesn't shrink the image: the bytes remain in the earlier layer.

## Build cache
Docker reuses a cached layer if the instruction and its inputs are unchanged; once a layer changes, **all following layers rebuild**. So order instructions from least to most frequently changing:
```dockerfile
COPY pom.xml .
RUN ./mvnw dependency:go-offline     # cached until pom.xml changes
COPY src ./src
RUN ./mvnw package -DskipTests       # only this reruns for code changes
```

## Names, tags, digests
```text
registry/namespace/repository:tag@digest
ghcr.io/acme/orders:1.4.2@sha256:9f86d0…
```
- **Tag**: mutable label. **Digest**: hash of the manifest, immutable.
- Multi-arch images: a manifest list points to amd64/arm64 variants (`docker buildx build --platform linux/amd64,linux/arm64`).

## Registries
`docker push/pull` to Docker Hub, ECR, GHCR, Harbor. Pulls only download layers you don't already have.

## Keeping images small
Slim/distroless base images, multi-stage builds, `.dockerignore`, combine package install and cleanup in one `RUN`, don't bake in build tools.

## Image commands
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

## Interview questions
<details><summary>Why does instruction order in a Dockerfile matter?</summary>Each instruction creates a cached layer; a change invalidates all later layers, so stable steps (dependencies) should come before frequently changing ones (source code).</details>
<details><summary>Image vs container?</summary>An image is a read-only template of layers; a container is a running instance with an extra writable layer and its own process.</details>
<details><summary>Why doesn't `RUN rm big.file` reduce image size?</summary>The file still exists in the earlier layer; remove it in the same RUN that created it or use multi-stage builds.</details>

## Quick recap
- Image = read-only layers + config; container = + writable layer.
- Layer cache: order from stable to volatile.
- Tags move, digests don't; keep images small.
