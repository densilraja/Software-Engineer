# Dependencies, Configurations & Version Catalogs

> **Level:** Intermediate · Declare each library once, keep versions in one file, and stop leaking dependencies to other modules.

## In one line

Gradle puts dependencies into configurations (`implementation`, `api`, `compileOnly`, `runtimeOnly`, `testImplementation`), aligns versions with `platform()` BOMs, and keeps versions in `gradle/libs.versions.toml` so every module uses the same ones.

## Real-life analogy

A restaurant's master shopping list: every kitchen orders "basmati rice" from the same list at the same price, instead of each cook buying a different brand.

## Why it exists

In multi-module builds, versions drift and modules accidentally compile against each other's internals. Configurations control visibility; catalogs and BOMs control versions.

## How it works

| Configuration | Compile classpath of this module | Exposed to consumers | Runtime |
|---|---|---|---|
| implementation | yes | no | yes |
| api (java-library plugin) | yes | yes | yes |
| compileOnly | yes | no | no (e.g. Lombok) |
| runtimeOnly | no | no | yes (e.g. JDBC driver) |
| testImplementation | tests only | no | tests |
| annotationProcessor | processors | no | no |

- Prefer `implementation`; use `api` only when a type from the dependency appears in your public API.
- `platform(...)` imports a BOM (like Spring Boot's) so you can omit versions.
- Conflict resolution: Gradle picks the highest requested version (Maven picks the nearest). Inspect with `dependencyInsight`.
- Version catalog: `[versions]`, `[libraries]`, `[bundles]`, `[plugins]`; referenced as `libs.spring.boot.starter.web`.

## Small example

```toml
# gradle/libs.versions.toml
[versions]
spring-boot = "3.5.0"
testcontainers = "1.20.4"

[libraries]
spring-boot-bom = { module = "org.springframework.boot:spring-boot-dependencies", version.ref = "spring-boot" }
spring-web = { module = "org.springframework.boot:spring-boot-starter-web" }
spring-data-jpa = { module = "org.springframework.boot:spring-boot-starter-data-jpa" }
mysql = { module = "com.mysql:mysql-connector-j" }
tc-mysql = { module = "org.testcontainers:mysql", version.ref = "testcontainers" }

[bundles]
web-data = ["spring-web", "spring-data-jpa"]

[plugins]
spring-boot = { id = "org.springframework.boot", version.ref = "spring-boot" }
```

```kotlin
// order-service/build.gradle.kts
plugins {
    java
    alias(libs.plugins.spring.boot)
}
dependencies {
    implementation(platform(libs.spring.boot.bom))
    implementation(libs.bundles.web.data)
    runtimeOnly(libs.mysql)
    compileOnly("org.projectlombok:lombok")
    annotationProcessor("org.projectlombok:lombok")
    testImplementation(libs.tc.mysql)
}
```

## Hands-on: more code and commands

```bash
./gradlew :order-service:dependencies --configuration runtimeClasspath
./gradlew :order-service:dependencyInsight --dependency jackson-databind
./gradlew dependencyUpdates          # with the ben-manes versions plugin
```

```kotlin
// Force or reject a version when you must
configurations.all {
    resolutionStrategy {
        force("com.fasterxml.jackson.core:jackson-databind:2.18.2")
        failOnVersionConflict()          // strict mode for libraries
    }
}
dependencies {
    implementation("org.yaml:snakeyaml") { version { strictly("2.3") } }
}
```

## Real project use

- One catalog for all services in a monorepo; Renovate/Dependabot updates the TOML file.
- Shared `common` library exposes DTOs with `api`, keeps Jackson internals as `implementation`.

## Common mistakes

- Using `api` everywhere (slower builds, leaking internals).
- Putting the JDBC driver in `implementation` instead of `runtimeOnly`.
- Hard-coding versions in each module.
- Forgetting the Lombok `annotationProcessor` line.

## Interview corner

<details><summary>implementation vs api?</summary>

implementation keeps the dependency off consumers' compile classpath, so changing it doesn't recompile them. api exposes it, needed only when its types are part of your module's public API.
</details>

<details><summary>How does Gradle resolve version conflicts?</summary>

By default it picks the highest version requested anywhere in the graph (Maven picks the nearest declaration). You can force, use strictly, or fail on conflict.
</details>

## Quick revision

- implementation, api, compileOnly, runtimeOnly, testImplementation, annotationProcessor.
- platform() for BOMs; highest version wins.
- libs.versions.toml: versions, libraries, bundles, plugins.
