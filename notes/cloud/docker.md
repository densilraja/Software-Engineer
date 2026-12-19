# Docker

> **Level:** Beginner · package any app into a small, secure image, run it locally with its dependencies, and understand what a container really is.

## In one line

package any app into a small, secure image, run it locally with its dependencies, and understand what a container really is.

## Real-life analogy

A Docker container is a standard shipping container. Whether it travels on a ship, train, or truck (your laptop, CI, or AWS), the app inside runs the exact same way.

## Why it exists

- **Without it:** Without **Docker**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** package any app into a small, secure image, run it locally with its dependencies, and understand what a container really is.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Build and push**

1. **docker CLI** → **dockerd** (`docker build -t order-service:1.4 .`): The team packages order-service. The CLI sends the project folder (minus .dockerignore) to the Docker engine.
2. **Dockerfile** → **dockerd** (`FROM eclipse-temurin:21-jre`): Each instruction adds a layer: base JRE, the app user, then the jar.
3. **dockerd** → **Image** (`layers + manifest`): A multi stage build compiles in a big JDK image and keeps only the jar and JRE.
4. **docker CLI** → **Registry** (`docker push`): Only layers the registry does not have are uploaded, so the push takes seconds.

**Run on a server**

5. **docker CLI** → **dockerd** (`docker run -p 8080:8080 order-service:1.4`): On the production server.
6. **Registry** → **dockerd** (`pull missing layers`): The server already had the JRE layer from v1.3, so only the new jar layer is downloaded.
7. **dockerd** → **containerd + runc** (`create`): dockerd hands over to containerd and runc.
8. **containerd + runc** → **Container: api** (`start order-service`): Just a Linux process, isolated with namespaces and limited with cgroups. Starts in about 3 seconds.
9. **containerd + runc** → **Container: db** (`start MySQL`): A second container on the same network.
10. **Volume** → **Container: db** (`mount /var/lib/mysql`): Order data lives on a volume, so it survives container replacement.
11. **Container: api** → **Container: db** (`jdbc:mysql://db:3306`): order-service finds the database by name. Ravi's order is saved.

## Small example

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

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### 3. Images and layers

- Each `Dockerfile` instruction that changes the filesystem creates a **read-only layer**, cached by content.
- Layers are shared between images and only pulled/pushed when missing.
- Order instructions from **least to most frequently changing** to maximise cache hits.

#### Production Dockerfile for Spring Boot (multi-stage)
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

### 7. Docker Compose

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

## Real project use

Every **backend microservice** is packed into a Docker image so it runs identically on a developer's laptop, CI runner, and production server.

## Common mistakes

- Configure via environment variables; secrets via the orchestrator, never baked into images.
- Skipping the basics of **Docker** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Docker** locally.

## Interview corner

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

## Quick revision

- **What it is:** package any app into a small, secure image, run it locally with its dependencies, and understand what a container really is.
- **Namespaces** for isolation: `pid`, `net`, `mnt`, `uts`, `ipc`, `user`.
- **cgroups** for resource limits: CPU, memory, I/O.
- A **union filesystem** (overlay2) built from image layers + a thin writable layer.
- Each `Dockerfile` instruction that changes the filesystem creates a **read-only layer**, cached by content.

<details><summary>Quick comparison table (extra reference)</summary>

| | Container | Virtual machine |
|---|---|---|
| Isolation | Process-level (namespaces, cgroups) | Hardware-level (hypervisor) |
| Kernel | Shares host kernel | Own guest OS kernel |
| Size | MBs | GBs |
| Start time | Milliseconds–seconds | Minutes |
| Density | Hundreds per host | Tens per host |

</details>
