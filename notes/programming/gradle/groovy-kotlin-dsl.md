# build.gradle.kts & Dependencies

> **Level:** Beginner · Configure plugins, Java toolchain, repositories, and dependencies cleanly in `build.gradle.kts` using Kotlin DSL.

## In one line

Configure plugins, Java toolchain, repositories, and dependencies cleanly in `build.gradle.kts` using Kotlin DSL.

## Real-life analogy

Like Maven's `pom.xml`, except written in concise, IDE-autocompleted Kotlin instead of verbose XML tags.

## Why it exists

- **Without it:** Verbose XML boilerplate makes custom build logic painful to read and maintain.
- **With it:** 30 clean lines of `build.gradle.kts` declare Spring Boot, Java 21 toolchain, dependencies, and JUnit 5.

## How it works

Each numbered step below matches one move in the animation above.

1. **build.gradle.kts** → **Maven Central** (`resolve BOM`): Downloads Spring Boot starter JARs on first run.
2. **Maven Central** → **~/.gradle/caches** (`store locally`): Future builds reuse cached JARs offline.

## Small example

```kotlin
plugins {
  java
  id("org.springframework.boot") version "3.4.0"
  id("io.spring.dependency-management") version "1.1.6"
}
java { toolchain { languageVersion = JavaLanguageVersion.of(21) } }
repositories { mavenCentral() }
dependencies {
  implementation("org.springframework.boot:spring-boot-starter-web")
  testImplementation("org.springframework.boot:spring-boot-starter-test")
  testRuntimeOnly("org.junit.platform:junit-platform-launcher")
}
tasks.test { useJUnitPlatform() }
```

**Expected output:** Gradle auto-downloads Java 21 toolchain if needed, resolves Spring Boot BOM versions, and compiles cleanly.

## Real project use

In Spring Boot microservices using Gradle, `libs.versions.toml` (Version Catalog) centralizes all dependency versions in one file shared by every module.

## Common mistakes

- Hardcoding dependency versions in 10 subprojects instead of using `gradle/libs.versions.toml`.
- Forgetting `tasks.test { useJUnitPlatform() }` — JUnit 5 tests silently won't run without it!
- Mixing Groovy (`build.gradle`) and Kotlin (`build.gradle.kts`) syntax in the same repo.

## Interview corner

<details><summary>What is `gradle/libs.versions.toml`?</summary>
Gradle's built-in Version Catalog file that centralizes library coordinates and versions in one place with IDE autocomplete across all subprojects.
</details>

<details><summary>Why add `useJUnitPlatform()` inside `tasks.test`?</summary>
It tells Gradle's test task to execute JUnit 5 (Jupiter) tests instead of legacy JUnit 4.
</details>

<details><summary>What does `java { toolchain { ... } }` do?</summary>
Ensures the project always compiles and tests with the exact specified JDK (e.g. Java 21) regardless of what `JAVA_HOME` is installed on the developer's laptop.
</details>

## Quick revision

- **plugins {}:** Applies `java`, Spring Boot, and dependency management plugins.
- **toolchain:** Pins the exact JDK version independently of local `JAVA_HOME`.
- **Scopes:** `implementation`, `runtimeOnly`, `compileOnly`, `testImplementation`.
- **useJUnitPlatform():** Required in `tasks.test` to run JUnit 5 tests.
- **libs.versions.toml:** Central version catalog for clean multi-module dependency management.
