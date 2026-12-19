# Dockerfiles: Multi-stage, Layered, Non-root

> Two Dockerfiles, one pattern: build in a big image, run in a small one, as a non-root user, with a health check.

## In one line

The backend builds with JDK 21 and Maven, extracts Spring Boot layers, and runs on a JRE alpine image as user 10001; the frontend builds with Node 22 and runs on unprivileged nginx.

## Backend Dockerfile

```dockerfile
# syntax=docker/dockerfile:1.7
FROM eclipse-temurin:21.0.8_9-jdk-alpine AS build
WORKDIR /workspace
COPY .mvn/ .mvn/
COPY mvnw pom.xml ./
RUN --mount=type=cache,target=/root/.m2 ./mvnw -B -q dependency:resolve -Pquick   # cached layer
COPY config/ config/
COPY src/ src/
RUN --mount=type=cache,target=/root/.m2 \
    ./mvnw -B -q -Pquick -DskipTests -Dspotless.check.skip=true package \
 && java -Djarmode=tools -jar target/*.jar extract --layers --launcher --destination target/extracted

FROM eclipse-temurin:21.0.8_9-jre-alpine
RUN addgroup -S zepto && adduser -S -G zepto -u 10001 zepto \
 && mkdir -p /app/uploads && chown zepto:zepto /app/uploads
WORKDIR /app
COPY --from=build /workspace/target/extracted/dependencies/ ./
COPY --from=build /workspace/target/extracted/spring-boot-loader/ ./
COPY --from=build /workspace/target/extracted/snapshot-dependencies/ ./
COPY --from=build /workspace/target/extracted/application/ ./
USER zepto
ENV SPRING_PROFILES_ACTIVE=prod \
    JAVA_TOOL_OPTIONS="-XX:MaxRAMPercentage=75 -XX:+ExitOnOutOfMemoryError"
EXPOSE 8080 8081
HEALTHCHECK --interval=15s --timeout=3s --start-period=60s --retries=5 \
  CMD wget -qO- http://127.0.0.1:${MANAGEMENT_PORT:-8081}/actuator/health/liveness || exit 1
ENTRYPOINT ["java", "org.springframework.boot.loader.launch.JarLauncher"]
```

### Why each line

| Line | Reason |
| --- | --- |
| Copy `pom.xml` before `src/` | Dependencies download only when the POM changes; code changes reuse the cached layer |
| `--mount=type=cache` | Maven repo cached across builds by BuildKit |
| Tests skipped in the image | They already ran in CI; image builds stay fast |
| Layered jar extract | Dependencies (big, rarely change) and application (small, always changes) are separate layers, so a push sends only a few KB |
| JRE alpine | Much smaller than JDK; no compiler in production |
| User 10001 | A container breakout does not land as root |
| `MaxRAMPercentage=75` | Heap sized from the container memory limit |
| `ExitOnOutOfMemoryError` | Crash and restart instead of limping |
| `HEALTHCHECK` liveness | Compose and orchestrators know when the app is really up |

## Frontend Dockerfile

```dockerfile
FROM node:22.21.1-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci --ignore-scripts
COPY . .
RUN npm run build

FROM nginxinc/nginx-unprivileged:1.29.3-alpine
COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html
ENV BACKEND_URL=http://backend:8080
EXPOSE 8080
HEALTHCHECK --interval=15s --timeout=3s --retries=5 CMD wget -qO- http://127.0.0.1:8080/healthz || exit 1
```

- `npm ci --ignore-scripts`: exact lockfile versions, no install scripts from dependencies.
- The nginx image renders `*.template` files with `envsubst` at startup, so `${BACKEND_URL}` is set per environment without rebuilding.
- `nginx-unprivileged` listens on 8080 and runs as a normal user.

## Commands

```bash
docker build -t zepto-backend ./zepto-backend
docker build -t zepto-frontend ./Zepto-Frontend
docker images | grep zepto                  # compare sizes
docker history zepto-backend                # see the layers
docker run --rm -p 8080:8080 --env-file .env zepto-backend
```

## Interview corner

<details><summary>What is a multi-stage build and why use it?</summary>

Several `FROM` stages in one Dockerfile. The build stage has the JDK, Maven and sources; the final stage copies only the built output into a small runtime image. Result: a smaller, faster to pull, safer image with no build tools or source code inside.
</details>

<details><summary>Why split the Spring Boot jar into layers?</summary>

A fat jar is one 80 MB layer that changes on every commit. Extracted layers put the libraries in their own layer that changes rarely, so registries and servers only transfer the small application layer on each release.
</details>

## Quick revision

- Backend: JDK build stage, cached deps, layered extract, JRE alpine, uid 10001, heap 75%, liveness health check.
- Frontend: Node build, nginx-unprivileged with env templates, /healthz check.
- Tests run in CI, not during image builds.
