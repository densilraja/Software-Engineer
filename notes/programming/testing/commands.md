# Testing Commands Cheat Sheet

> **Level:** Beginner · Every everyday Maven (Surefire, Failsafe, JaCoCo) and Gradle command to run, filter and debug Java tests.

## In one line

Every everyday Maven (Surefire, Failsafe, JaCoCo) and Gradle command to run, filter and debug Java tests.

## Real-life analogy

Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two seconds.

## Why it exists

- **Without it:** Without **Testing Commands Cheat Sheet**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Every everyday Maven (Surefire, Failsafe, JaCoCo) and Gradle command to run, filter and debug Java tests.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **test-compile** → **Surefire** (`unit phase`): Surefire runs fast unit tests and stops immediately on failure.
2. **Surefire** → **Failsafe** (`integration phase`): Failsafe runs *IT tests against packaged artifacts/containers.
3. **Failsafe** → **verify** (`check summary`): Verify fails the build only after post-integration cleanup finishes.

## Small example

```bash
mvn test                                  # run all unit tests (*Test.java)
mvn verify                                # unit + integration tests (*IT.java) + JaCoCo check
mvn test -Dtest=OrderServiceTest          # single test class
mvn test -Dtest=OrderServiceTest#checkout # single test method
mvn test -Dtest="Order*Test"              # wildcard match
mvn test -DfailIfNoTests=false            # don't fail if pattern matches 0 tests
mvn test -Dmaven.surefire.debug           # pause on port 5005 for remote debugger
mvn verify -DskipITs                      # skip integration tests only
mvn package -DskipTests                   # compile tests, skip running them
mvn test jacoco:report                    # generate target/site/jacoco/index.html
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

Before merging a PR that touches **checkout discounts or UPI refunds**, these automated checks prove you didn't break existing orders.

## Common mistakes

- Avoid -Dmaven.test.skip=true in CI: it skips even compiling tests, letting broken test code merge silently.
- Skipping the basics of **Testing Commands Cheat Sheet** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Testing Commands Cheat Sheet** locally.

## Interview corner

<details><summary>What is the difference between -DskipTests and -Dmaven.test.skip=true?</summary>
-DskipTests compiles the test sources but doesn't run them. -Dmaven.test.skip=true skips both compiling and running tests.
</details>

<details><summary>Explain Testing Commands Cheat Sheet in simple words.</summary>
Every everyday Maven (Surefire, Failsafe, JaCoCo) and Gradle command to run, filter and debug Java tests. Think of it like this: Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two…
</details>

<details><summary>When would you use Testing Commands Cheat Sheet in a real backend project?</summary>
Before merging a PR that touches checkout discounts or UPI refunds, these automated checks prove you didn't break existing orders. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Every everyday Maven (Surefire, Failsafe, JaCoCo) and Gradle command to run, filter and debug Java tests.
- mvn test runs Surefire (*Test); mvn verify also runs Failsafe (*IT).
- Use -Dtest=Class#method to iterate fast on one failing test.
- Avoid -Dmaven.test.skip=true in CI: it skips even compiling tests, letting broken test code merge silently.
- **Watch out:** Avoid -Dmaven.test.skip=true in CI, it skips even compiling tests, letting broken test code merge silently.

## Full command reference

```bash
./gradlew test
./gradlew test --tests "com.acme.OrderServiceTest.checkout"
./gradlew test --rerun-tasks --info
./gradlew check jacocoTestReport
```
