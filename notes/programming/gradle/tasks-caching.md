# Tasks, Build Cache & Multi-Project Builds

> **Level:** Intermediate · Every Gradle build is a directed acyclic graph (DAG) of tasks with declared inputs and outputs — enabling incremental skipping, parallel execution, and remote CI caching.

## In one line

Every Gradle build is a directed acyclic graph (DAG) of tasks with declared inputs and outputs — enabling incremental skipping, parallel execution, and remote CI caching.

## Real-life analogy

If a chef already chopped onions for Order #1 and the recipe didn't change, they grab the pre-chopped bowl from the fridge (`FROM-CACHE`) instead of chopping again.

## Why it exists

- **Without it:** CI compiles and tests all 25 modules from scratch even when a PR only edited 1 line in `notifications`.
- **With it:** Gradle hashes each task's inputs, pulls 24 unchanged modules from the remote cache, and only builds `notifications`.

## How it works

Each numbered step below matches one move in the animation above.

1. **settings.gradle** → **Remote Cache** (`check 20 hashes`): 19 unchanged modules hit remote cache.
2. **:orders** → **Green CI** (`compile + test`): Only :orders runs; PR turns green in 45s.

## Small example

```bash
# Run with parallel execution + build cache + scan report
./gradlew build --parallel --build-cache
# Build just one subproject
./gradlew :order-service:test
```

**Expected output:** 24 modules show `FROM-CACHE`, 1 module compiles fresh — CI finishes in 45 seconds instead of 8 minutes.

## Real project use

In a 20-module backend monorepo, enabling Gradle remote build cache backed by S3/HTTP cut PR feedback time by 70%.

## Common mistakes

- Breaking cacheability by writing timestamps or random files inside a task's output directory.
- Forgetting `--build-cache` or `org.gradle.caching=true` in `gradle.properties`.
- Creating circular dependencies between subprojects (`:a` depends on `:b` depends on `:a`).

## Interview corner

<details><summary>What are the 3 phases of a Gradle build lifecycle?</summary>
1) Initialization (`settings.gradle.kts` decides which projects participate), 2) Configuration (evaluates build scripts and builds the task DAG), 3) Execution (runs the requested tasks).
</details>

<details><summary>What is the difference between `UP-TO-DATE` and `FROM-CACHE`?</summary>
`UP-TO-DATE` means the outputs already sit right there in your local `build/` folder unchanged. `FROM-CACHE` means Gradle fetched matching outputs from the local or remote build cache (even after `clean` or switching branches!).
</details>

<details><summary>What is Gradle Configuration Cache?</summary>
Caches the result of the Configuration phase so repeated runs skip re-evaluating `build.gradle.kts` altogether, starting task execution almost instantly.
</details>

## Quick revision

- **3 phases:** Initialization → Configuration (build DAG) → Execution.
- **UP-TO-DATE:** Task outputs in `build/` already match current inputs.
- **FROM-CACHE:** Outputs restored from local/remote cache even across branches.
- **settings.gradle.kts:** Declares all modules in a multi-project build (`include(":orders")`).
- **gradle.properties:** Enable `org.gradle.parallel=true` and `org.gradle.caching=true`.
