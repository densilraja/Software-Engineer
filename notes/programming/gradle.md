# Gradle

> **Level:** Beginner · Gradle is a fast JVM build tool using Kotlin/Groovy DSL and a smart task graph with incremental caching — popular for Spring Boot, Kotlin, and Android.

## In one line

Gradle is a fast JVM build tool using Kotlin/Groovy DSL and a smart task graph with incremental caching — popular for Spring Boot, Kotlin, and Android.

## Real-life analogy

If Maven is a fixed assembly line that repaints the whole car every time, Gradle is a smart workshop that checks which part actually changed and skips painting the doors that are already dry.

## Why it exists

- **Without it:** Large multi-module Java repos recompile unchanged modules on every build, wasting developer minutes.
- **With it:** Gradle's daemon, incremental compiler, and build cache skip up-to-date tasks (`UP-TO-DATE` / `FROM-CACHE`) and finish rebuilds in seconds.

## How it works

Each numbered step below matches one move in the animation above.

1. **./gradlew build** → **Build Cache** (`hash inputs`): Checks hashes of source files and dependencies.
2. **Build Cache** → **compileJava** (`3 modules SKIP`): Unchanged modules resolve FROM-CACHE in milliseconds.
3. **compileJava** → **bootJar** (`package JAR`): Only the edited module compiles and packages.

## Small example

```bash
./gradlew clean build          # always use wrapper (pins exact Gradle version!)
./gradlew bootRun              # start Spring Boot app
./gradlew test --tests "*OrderServiceTest"
```

**Expected output:** `BUILD SUCCESSFUL in 4s` — unchanged tasks print `UP-TO-DATE` and finish in milliseconds.

## Real project use

Many modern Java 21 / Kotlin Spring Boot monorepos use Gradle with remote build cache so CI and laptops share compiled outputs.

## Common mistakes

- Running global `gradle` instead of `./gradlew` (the wrapper guarantees every teammate and CI runner uses the exact same Gradle version).
- Ignoring `implementation` vs `api` scopes and accidentally leaking internal libraries to downstream modules.
- Writing complex imperative logic directly in `build.gradle.kts` instead of clean convention plugins.

## Interview corner

<details><summary>Why should you always run `./gradlew` instead of `gradle`?</summary>
The Gradle Wrapper downloads and uses the exact Gradle version pinned in `gradle-wrapper.properties`, preventing 'works on my machine' build failures.
</details>

<details><summary>Why is Gradle generally faster than Maven on large multi-module repos?</summary>
Gradle keeps a warm background daemon, runs an incremental task graph, skips `UP-TO-DATE` tasks, and supports local + remote build caching.
</details>

<details><summary>What is the difference between `implementation` and `api` in Gradle?</summary>
`implementation` keeps the dependency private to your module (faster incremental compiles). `api` exposes it on the compile classpath of modules that depend on you.
</details>

## Quick revision

- **Gradle Wrapper (`./gradlew`):** Pins exact Gradle version across laptops and CI.
- **Kotlin DSL (`build.gradle.kts`):** Type-safe build scripts with IDE autocomplete.
- **Incremental builds:** Unchanged tasks print `UP-TO-DATE` and skip re-running.
- **implementation vs api:** Prefer `implementation` to keep compile classpaths clean and fast.
- **Build cache:** Reuse task outputs across branches and CI machines (`FROM-CACHE`).
