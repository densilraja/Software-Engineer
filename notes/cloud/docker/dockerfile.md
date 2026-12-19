# Writing a Dockerfile

> **Level:** Beginner · A Dockerfile is a recipe of instructions that builds an image.

## In one line

A Dockerfile is a recipe of instructions that builds an image.

## Real-life analogy

Think of Docker like a sealed tiffin box: your app and everything it needs travel together so it tastes the same on every machine.

## Why it exists

- **Without it:** Without **Writing a Dockerfile**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A Dockerfile is a recipe of instructions that builds an image.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Build and run**

1. **Build context** → **BuildKit** (`send context (jar only, no .git)`): .dockerignore keeps it small and keeps secrets out.
2. **Dockerfile** → **BuildKit** (`FROM, RUN adduser, COPY, USER, ENTRYPOINT`): Each step that changes files becomes a layer.
3. **BuildKit** → **Image orders:1.4.2** (`image + metadata`): Entrypoint, user and port are saved in the image config.
4. **Image orders:1.4.2** → **Container** (`docker run -p 8080:8080`): It runs as user app, not root.

**Graceful stop during a deploy**

5. **docker stop** → **Container** (`SIGTERM to PID 1`): Exec form ENTRYPOINT means java gets the signal directly.
6. **Container** (`finish in-flight orders`): Spring's graceful shutdown completes the 12 orders being placed.
7. **docker stop** (`shell form? killed after 10 s`): With shell form the shell is PID 1 and may not pass the signal on, so Docker kills it and those orders fail.

## Small example

```bash
docker build -t orders:1.4.2 .                          # context = current folder
docker build -f docker/Dockerfile.prod -t orders:prod .  # different Dockerfile
docker build --build-arg APP_VERSION=1.4.2 -t orders:1.4.2 .
docker build --no-cache -t orders:1.4.2 .               # ignore layer cache
docker build --target build -t orders:build .            # stop at a named stage
docker buildx build --platform linux/amd64,linux/arm64 -t ghcr.io/acme/orders:1.4.2 --push .
docker run --rm orders:1.4.2 java -version              # override CMD
docker run --rm --entrypoint sh -it orders:1.4.2        # override ENTRYPOINT to debug
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Example (Spring Boot, single stage with a prebuilt jar)

```dockerfile
FROM eclipse-temurin:21-jre-alpine
LABEL org.opencontainers.image.source="https://github.com/acme/orders"
RUN addgroup -S app && adduser -S app -G app
WORKDIR /app
COPY --chown=app:app target/orders.jar app.jar
USER app
EXPOSE 8080
ENV JAVA_TOOL_OPTIONS="-XX:MaxRAMPercentage=75"
HEALTHCHECK --interval=30s CMD wget -qO- http://localhost:8080/actuator/health || exit 1
ENTRYPOINT ["java", "-jar", "app.jar"]
```
```bash
docker build -t orders:1.4.2 .
docker run -p 8080:8080 orders:1.4.2
```

### .dockerignore

```text
.git
target/*
!target/orders.jar
node_modules
*.log
.env
```
Keeps the build context small and secrets out of images.

### Build commands

**.dockerignore** keeps the build context small and secrets out:
```
target/
.git/
.idea/
*.log
.env
```

## Real project use

Every **backend microservice** is packed into a Docker image so it runs identically on a developer's laptop, CI runner, and production server.

## Common mistakes

- Skipping the basics of **Writing a Dockerfile** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Writing a Dockerfile** locally.
- Copying a snippet from the internet without checking how **Writing a Dockerfile** behaves under real production load.

## Interview corner

<details><summary>ENTRYPOINT vs CMD?</summary>
ENTRYPOINT defines the executable that always runs; CMD supplies default arguments (or the command if no ENTRYPOINT) that users can override at docker run.
</details>

<details><summary>COPY vs ADD?</summary>
COPY just copies local files; ADD can also fetch URLs and extract archives. Prefer COPY for clarity.
</details>

<details><summary>Why use exec form?</summary>
So the application runs as PID 1 and receives signals like SIGTERM directly for graceful shutdown.
</details>

## Quick revision

- **What it is:** A Dockerfile is a recipe of instructions that builds an image.
- FROM, WORKDIR, COPY, RUN, USER, EXPOSE, ENTRYPOINT/CMD.
- Exec form for signals; .dockerignore for small, safe contexts.
- Pin, order for cache, run as non-root, lint.
- **Exec form** `["java","-jar","app.jar"]` → the app is PID 1 and receives SIGTERM (graceful shutdown). Shell form `java -jar app.jar` runs under `/bin/sh -c`, which may not forward signals.

<details><summary>Quick comparison table (extra reference)</summary>

| Instruction | Purpose |
|---|---|
| `FROM image:tag` | Base image (pin a version, ideally digest) |
| `WORKDIR /app` | Set working directory |
| `COPY src dest` | Copy files from build context (`ADD` also untars/downloads; prefer COPY) |
| `RUN cmd` | Execute at build time → new layer |
| `ENV KEY=value` | Environment variable at build and run time |
| `ARG NAME` | Build-time variable only |
| `EXPOSE 8080` | Documents the port (doesn't publish it) |
| `USER app` | Run as non-root |
| `ENTRYPOINT ["java","-jar","app.jar"]` | Main executable |
| `CMD ["--spring.profiles.active=prod"]` | Default args (overridable) |
| `HEALTHCHECK` | Command Docker uses to test health |
| `LABEL` | Metadata (OCI labels: source, version) |

</details>
