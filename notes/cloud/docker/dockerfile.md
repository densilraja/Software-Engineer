# Writing a Dockerfile

> A **Dockerfile** is a recipe of instructions that builds an image. Good Dockerfiles are small, cache-friendly, reproducible and secure.

## Core instructions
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

## Example (Spring Boot, single stage with a prebuilt jar)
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

## ENTRYPOINT vs CMD
- **Exec form** `["java","-jar","app.jar"]` → the app is PID 1 and receives SIGTERM (graceful shutdown). Shell form `java -jar app.jar` runs under `/bin/sh -c`, which may not forward signals.
- ENTRYPOINT = the program; CMD = default arguments. `docker run image --debug` replaces CMD.

## .dockerignore
```text
.git
target/*
!target/orders.jar
node_modules
*.log
.env
```
Keeps the build context small and secrets out of images.

## Best practices
- Pin base image versions; rebuild regularly for security patches.
- Order for cache; combine `apt-get update && install && rm -rf /var/lib/apt/lists/*` in one RUN.
- One process per container; logs to stdout/stderr.
- Non-root user, no secrets in `ENV`/`ARG` (use BuildKit `--secret` for build-time secrets).
- Lint with **hadolint**.

## Build commands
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
**.dockerignore** keeps the build context small and secrets out:
```
target/
.git/
.idea/
*.log
.env
```

## Interview questions
<details><summary>ENTRYPOINT vs CMD?</summary>ENTRYPOINT defines the executable that always runs; CMD supplies default arguments (or the command if no ENTRYPOINT) that users can override at docker run.</details>
<details><summary>COPY vs ADD?</summary>COPY just copies local files; ADD can also fetch URLs and extract archives. Prefer COPY for clarity.</details>
<details><summary>Why use exec form?</summary>So the application runs as PID 1 and receives signals like SIGTERM directly for graceful shutdown.</details>

## Quick recap
- FROM, WORKDIR, COPY, RUN, USER, EXPOSE, ENTRYPOINT/CMD.
- Exec form for signals; .dockerignore for small, safe contexts.
- Pin, order for cache, run as non-root, lint.
