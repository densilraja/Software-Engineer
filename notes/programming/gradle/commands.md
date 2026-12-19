# Gradle Commands

> **Level:** Beginner · Everything you type day to day, in one place.

## In one line

Always run the wrapper (`./gradlew`), name tasks with their project path (`:order-service:test`), and use `--scan`, `--info` and `dependencyInsight` when something is slow or wrong.

## Real-life analogy

The wrapper is the restaurant's own set of knives: everyone uses the same ones, so nobody's dish tastes different because of their tools.

## Why it exists

Gradle has many tasks and flags; knowing a dozen of them covers almost all daily work.

## How it works

- `gradlew` downloads the exact Gradle version from `gradle/wrapper/gradle-wrapper.properties`.
- Task names can be abbreviated (`bootR` for `bootRun`).
- Tasks are incremental: unchanged inputs mean UP-TO-DATE or FROM-CACHE.

## Small example

```bash
./gradlew --version
./gradlew tasks
./gradlew clean build
./gradlew :order-service:bootRun --args='--spring.profiles.active=dev'
./gradlew :order-service:test --tests "com.shop.order.OrderServiceTest.placesOrder"
./gradlew build -x test
```

## Hands-on: more code and commands

```bash
./gradlew dependencies --configuration runtimeClasspath
./gradlew dependencyInsight --dependency jackson-databind --configuration runtimeClasspath
./gradlew build --scan
./gradlew build --info --stacktrace
./gradlew build --build-cache --configuration-cache --parallel
./gradlew wrapper --gradle-version 8.14
./gradlew --stop                      # stop daemons after a JDK change
./gradlew bootBuildImage              # OCI image with buildpacks
./gradlew publish                     # to Nexus/GitHub Packages with maven-publish
```

```yaml
# GitHub Actions
- uses: actions/setup-java@v4
  with: { distribution: temurin, java-version: 21 }
- uses: gradle/actions/setup-gradle@v4
- run: ./gradlew build --no-daemon
```

## Real project use

- CI runs `./gradlew build` with caching; developers run module tests only.
- `--scan` links shared in PRs when a build gets slow.

## Common mistakes

- Running a globally installed `gradle` instead of `./gradlew`.
- `clean build` every time (throws away incremental work).
- Committing without `gradle-wrapper.jar` and properties.
- Forgetting `--args` quoting for bootRun.

## Interview corner

<details><summary>Why use the Gradle wrapper?</summary>

It pins the Gradle version per project and downloads it automatically, so every developer and CI machine builds the same way without installing Gradle.
</details>

<details><summary>What does UP-TO-DATE mean?</summary>

The task's inputs and outputs haven't changed since the last run, so Gradle skips it. FROM-CACHE means the outputs were restored from the build cache.
</details>

## Quick revision

- ./gradlew, :module:task, --tests, -x test.
- dependencies, dependencyInsight, --scan, --info.
- caches, --parallel, wrapper upgrade, --stop.
