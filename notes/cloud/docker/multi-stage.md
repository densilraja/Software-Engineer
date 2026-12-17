# Multi-stage Builds

> A **multi-stage build** uses several `FROM` stages in one Dockerfile: heavy tools (JDK, Maven, Node) live in a **build stage**, and only the finished artifact is copied into a small **runtime stage**. Smaller images pull faster and have far fewer vulnerabilities.

## Spring Boot example
```dockerfile
# ---- build stage ----
FROM eclipse-temurin:21-jdk AS build
WORKDIR /src
COPY mvnw pom.xml ./
COPY .mvn .mvn
RUN --mount=type=cache,target=/root/.m2 ./mvnw -B dependency:go-offline
COPY src src
RUN --mount=type=cache,target=/root/.m2 ./mvnw -B package -DskipTests
# split the fat jar into layers (dependencies change rarely)
RUN java -Djarmode=tools -jar target/*.jar extract --layers --launcher --destination /extracted

# ---- runtime stage ----
FROM eclipse-temurin:21-jre-alpine
RUN addgroup -S app && adduser -S app -G app
WORKDIR /app
COPY --from=build /extracted/dependencies/ ./
COPY --from=build /extracted/spring-boot-loader/ ./
COPY --from=build /extracted/snapshot-dependencies/ ./
COPY --from=build /extracted/application/ ./
USER app
ENTRYPOINT ["java", "org.springframework.boot.loader.launch.JarLauncher"]
```

## Size comparison (typical)
| Image | Size |
|---|---|
| JDK + Maven + sources + jar (single stage) | ~700 MB |
| JRE + fat jar | ~250 MB |
| JRE alpine + layered jar | ~200 MB (code layer only a few MB per release) |
| distroless/java or jlink custom runtime | ~120–180 MB |
| GraalVM native image on distroless/static | ~60–100 MB |

## Benefits
- No compilers, package managers or source code in production images → smaller attack surface.
- Layered jars: dependency layer rarely changes → faster pushes/pulls.
- One Dockerfile documents both build and runtime.
- `--target build` lets CI run tests in the build stage.

## Alternatives
- **Buildpacks**: `./mvnw spring-boot:build-image` (Paketo) creates optimised, layered images without a Dockerfile.
- **Jib**: builds Java images without Docker daemon, layering dependencies/classes automatically.

## Interview questions
<details><summary>Why use multi-stage builds?</summary>To keep build tools and intermediate files out of the final image, making it smaller, faster to ship and more secure.</details>
<details><summary>How do layered jars help?</summary>Dependencies, loader and application classes go into separate layers, so a code change only produces a small new layer.</details>
<details><summary>What is distroless?</summary>Minimal base images containing only the runtime and its dependencies: no shell or package manager.</details>

## Quick recap
- Build in a fat stage, copy artifacts into a slim stage.
- Layered jars + cache mounts speed up builds and pushes.
- Buildpacks/Jib are Dockerfile-free alternatives.
