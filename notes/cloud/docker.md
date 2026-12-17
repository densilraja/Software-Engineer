# Docker

> **Goal:** package any app into a small, secure image, run it locally with its dependencies, and understand what a container really is.

## 1. Containers vs virtual machines
| | Container | Virtual machine |
|---|---|---|
| Isolation | Process-level (namespaces, cgroups) | Hardware-level (hypervisor) |
| Kernel | Shares host kernel | Own guest OS kernel |
| Size | MBs | GBs |
| Start time | Milliseconds–seconds | Minutes |
| Density | Hundreds per host | Tens per host |

A container is just a Linux **process** with:
- **Namespaces** for isolation: `pid`, `net`, `mnt`, `uts`, `ipc`, `user`.
- **cgroups** for resource limits: CPU, memory, I/O.
- A **union filesystem** (overlay2) built from image layers + a thin writable layer.

## 2. Architecture
`docker` CLI → REST API → **dockerd** → **containerd** → **runc** (OCI runtime) → container process. Images come from a **registry** (Docker Hub, GHCR, ECR).

## 3. Images and layers
- Each `Dockerfile` instruction that changes the filesystem creates a **read-only layer**, cached by content.
- Layers are shared between images and only pulled/pushed when missing.
- Order instructions from **least to most frequently changing** to maximise cache hits.

### Production Dockerfile for Spring Boot (multi-stage)
```dockerfile
# ---- build stage ----
FROM eclipse-temurin:21-jdk AS build
WORKDIR /src
COPY mvnw pom.xml ./
COPY .mvn .mvn
RUN ./mvnw -q dependency:go-offline        # cached unless pom.xml changes
COPY src src
RUN ./mvnw -q package -DskipTests

# ---- runtime stage ----
FROM eclipse-temurin:21-jre-alpine
RUN addgroup -S app && adduser -S app -G app
USER app                                    # never run as root
WORKDIR /app
COPY --from=build /src/target/*.jar app.jar
EXPOSE 8080
HEALTHCHECK CMD wget -qO- http://localhost:8080/actuator/health || exit 1
ENTRYPOINT ["java", "-XX:MaxRAMPercentage=75", "-jar", "app.jar"]
```
| Instruction | Notes |
|---|---|
| `FROM` | Base image; pin versions, prefer slim/alpine/distroless |
| `COPY` vs `ADD` | Use `COPY`; `ADD` also extracts tars and fetches URLs |
| `RUN` | Executes at build time; chain and clean up in one layer |
| `CMD` vs `ENTRYPOINT` | ENTRYPOINT = the executable; CMD = default args (overridable) |
| `ENV` / `ARG` | ENV persists at runtime; ARG only at build time (don't pass secrets via ARG) |
| `EXPOSE` | Documentation only; publishing is `-p` |
| `.dockerignore` | Keep `target/`, `.git`, `node_modules`, secrets out of the build context |

## 4. Essential commands
```bash
docker build -t orders:1.0 .
docker images
docker run -d --name orders -p 8080:8080 -e SPRING_PROFILES_ACTIVE=dev --memory 512m orders:1.0
docker ps -a
docker logs -f orders
docker exec -it orders sh
docker stop orders && docker rm orders
docker inspect orders
docker stats
docker tag orders:1.0 ghcr.io/me/orders:1.0 && docker push ghcr.io/me/orders:1.0
docker system prune -a          # clean unused images/containers (careful)
```

## 5. Storage
| Type | What | Use |
|---|---|---|
| **Volume** (`-v pgdata:/var/lib/postgresql/data`) | Managed by Docker | Databases, persistent data |
| **Bind mount** (`-v $(pwd):/app`) | Host path | Local development hot reload |
| **tmpfs** | Memory only | Secrets/temp files |

The container's writable layer is deleted with the container, so never store important data there.

## 6. Networking
- **bridge** (default): private network on the host; publish ports with `-p host:container`.
- **User-defined bridge:** containers resolve each other **by name** via built-in DNS.
- **host:** share the host's network stack (Linux). **none:** no networking. **overlay:** multi-host (Swarm).

## 7. Docker Compose
```yaml
services:
  api:
    build: .
    ports: ["8080:8080"]
    environment:
      SPRING_DATASOURCE_URL: jdbc:postgresql://db:5432/shop
      SPRING_DATA_REDIS_HOST: cache
    depends_on:
      db: { condition: service_healthy }
  db:
    image: postgres:16
    environment: { POSTGRES_DB: shop, POSTGRES_PASSWORD: example }
    volumes: [pgdata:/var/lib/postgresql/data]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 5s
  cache:
    image: redis:7
volumes:
  pgdata:
```
`docker compose up -d`, `docker compose logs -f api`, `docker compose down -v`.

## 8. Best practices
- Small base images, multi-stage builds, pin tags (or digests).
- One process per container; log to stdout/stderr.
- Run as **non-root**, read-only filesystem where possible, drop capabilities.
- Scan images (Trivy, Docker Scout) in CI; rebuild regularly for patches.
- Configure via environment variables; secrets via the orchestrator, never baked into images.
- Make the JVM container-aware (`-XX:MaxRAMPercentage`), set memory limits.
- Handle `SIGTERM` for graceful shutdown (use exec-form `ENTRYPOINT`).

## 9. Real-world workflow (matches the animation)
`docker build` sends the context to dockerd → each instruction produces a cached layer → image tagged and pushed (only new layers upload) → on `docker run` missing layers are pulled → containerd/runc create namespaces and cgroups → the app starts as an isolated process → a second container (db) joins the same network with a volume for data, reachable by name.

## 10. Interview questions
<details><summary>Image vs container?</summary>
An image is a read-only template made of layers; a container is a running (or stopped) instance of an image with its own writable layer.
</details>
<details><summary>CMD vs ENTRYPOINT?</summary>
ENTRYPOINT defines the executable that always runs; CMD supplies default arguments (or the default command) that docker run arguments override.
</details>
<details><summary>How do you reduce image size?</summary>
Multi-stage builds, slim/distroless bases, fewer layers with cleanup in the same RUN, .dockerignore, and not shipping build tools.
</details>
<details><summary>How is a container isolated if it shares the kernel?</summary>
Namespaces give it its own view of processes, network, mounts and hostname; cgroups limit resources; seccomp/AppArmor and dropped capabilities restrict syscalls.
</details>
<details><summary>Where should a database container keep its data?</summary>
In a named volume (or a managed database in production), so it survives container recreation.
</details>

## Resources
- docs.docker.com, *Docker Deep Dive* (Nigel Poulton)
