# Multi-Project Builds & Convention Plugins

> **Level:** Intermediate · Order, payment and common modules in one repo, built in the right order with shared rules.

## In one line

`settings.gradle.kts` lists the subprojects, modules depend on each other with `project(":common")`, and shared configuration (Java version, test setup, quality tools) lives in convention plugins under `build-logic` instead of copy-pasted blocks.

## Real-life analogy

A restaurant chain's central kitchen handbook: every branch follows the same recipes and hygiene rules, and each branch only adds its local specials.

## Why it exists

Copying the same 60 lines into every module's build file makes upgrades painful. `allprojects {}` blocks are hard to reason about and slow configuration. Convention plugins are explicit and cacheable.

## How it works

- Root `settings.gradle.kts`: `rootProject.name`, `include(...)`, `includeBuild("build-logic")`.
- `build-logic` is a small Gradle build with `kotlin-dsl` that defines plugins like `shop.java-conventions`.
- Each module applies `id("shop.java-conventions")` and declares only its own dependencies.
- Gradle builds the task graph across modules; `:order-service:build` builds `:common` first.
- `--parallel` and the configuration cache speed up large builds.

## Small example

```kotlin
// settings.gradle.kts
rootProject.name = "food-app"
includeBuild("build-logic")
include("common", "order-service", "payment-service")
```

```kotlin
// build-logic/src/main/kotlin/shop.java-conventions.gradle.kts
plugins { java; jacoco }
java { toolchain { languageVersion = JavaLanguageVersion.of(21) } }
repositories { mavenCentral() }
tasks.withType<Test>().configureEach {
    useJUnitPlatform()
    finalizedBy(tasks.jacocoTestReport)
}
```

```kotlin
// order-service/build.gradle.kts
plugins { id("shop.java-conventions") }
dependencies { implementation(project(":common")) }
```

## Hands-on: more code and commands

```bash
./gradlew projects                              # list modules
./gradlew :order-service:build                  # builds :common first
./gradlew build --parallel --configuration-cache
./gradlew :payment-service:test --tests "*Refund*"
./gradlew build --scan                          # build scan to find slow tasks
```

```kotlin
// build-logic/build.gradle.kts
plugins { `kotlin-dsl` }
repositories { gradlePluginPortal() }
```

## Real project use

- Monorepo of microservices sharing one Java version, test config and quality gates.
- A `common` module for DTOs and error types used by several services.

## Common mistakes

- Logic in `allprojects {}`/`subprojects {}` that is hard to follow.
- Circular project dependencies.
- Putting the shared plugin code in `buildSrc` and wondering why any change rebuilds everything (an included build is more isolated).
- Different Java versions per module by accident (use toolchains).

## Interview corner

<details><summary>What is a convention plugin?</summary>

A precompiled script plugin in build-logic (or buildSrc) that bundles shared build configuration, applied by id in each module instead of copy-pasting or using allprojects.
</details>

<details><summary>How do you speed up a big Gradle build?</summary>

Build cache, configuration cache, --parallel, avoid configuration-time work, use implementation over api, and look at a build scan for slow tasks.
</details>

## Quick revision

- settings.gradle.kts: include, includeBuild.
- project(":common") dependencies; Gradle orders the graph.
- Convention plugins in build-logic; toolchains; parallel + caches.
