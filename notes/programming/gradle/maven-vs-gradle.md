# Maven vs Gradle

> **Level:** Beginner · Maven wins on simplicity and strict convention (great default for standard Java services); Gradle wins on build speed, caching, and flexibility for large multi-module repos.

## In one line

Maven wins on simplicity and strict convention (great default for standard Java services); Gradle wins on build speed, caching, and flexibility for large multi-module repos.

## Real-life analogy

Maven is a standard thali — fixed, predictable, everyone immediately knows what's on the plate. Gradle is a modular custom kitchen — faster at scale and flexible when you need custom recipes.

## Why it exists

- **Without it:** Teams pick a build tool based on hype instead of matching repo size and team familiarity.
- **With it:** You pick Maven for small/medium enterprise Java APIs and Gradle for large monorepos, Kotlin, or Android.

## How it works

Each numbered step below matches one move in the animation above.

1. **Maven** → **CI Output** (`compile->test->pkg`): Predictable XML lifecycle every Java dev knows.
2. **Gradle** → **CI Output** (`parallel + cached`): Skips unchanged modules for faster large builds.

## Small example

```text
Feature          | Maven (pom.xml)         | Gradle (build.gradle.kts)
-----------------|-------------------------|-----------------------------
Config language  | Declarative XML         | Kotlin / Groovy DSL
Learning curve   | Very low (strict)       | Moderate (flexible)
Build speed      | Good                    | Faster (daemon + cache)
Multi-module     | Solid                   | Excellent (parallel + cache)
Best for         | Standard Java/Spring    | Large monorepos, Kotlin, Android
```

**Expected output:** Clear decision rule for interviews and greenfield project setup.

## Real project use

Most Indian enterprise Java/Spring Boot backends still run Maven (`pom.xml`), while product/mobile/Kotlin companies increasingly standardize on Gradle.

## Common mistakes

- Migrating a working 1-module Spring Boot Maven project to Gradle just for trendiness — zero ROI.
- Letting a Gradle script turn into 500 lines of unreadable custom code without convention plugins.
- Forgetting Maven also has a wrapper (`./mvnw`) and parallel flag (`mvn -T 1C`).

## Interview corner

<details><summary>When would you choose Maven over Gradle?</summary>
For small-to-medium Java/Spring Boot services where strict convention, predictability, and easy onboarding matter more than custom build scripting.
</details>

<details><summary>When does Gradle clearly beat Maven?</summary>
Large multi-module monorepos (20+ modules), Kotlin/Android projects, or teams needing remote build caching to cut 15-minute CI builds down to 2 minutes.
</details>

<details><summary>Can Maven and Gradle share the same Maven Central & Nexus repositories?</summary>
Yes — both read and publish standard Maven POM/JAR artifacts to Maven Central, Nexus, and Artifactory.
</details>

## Quick revision

- **Maven:** XML, strict convention, lowest learning curve, great default for standard Spring Boot.
- **Gradle:** Kotlin/Groovy DSL, warm daemon, incremental task graph, remote build cache.
- **Wrappers:** Both support `./mvnw` and `./gradlew` for reproducible CI builds.
- **Same registries:** Both pull from Maven Central and publish to Nexus/Artifactory.
- **Interview rule:** Pick Maven for simplicity; pick Gradle for large multi-module speed or Kotlin.
