# Testing Commands Cheat Sheet

> Every everyday Maven (Surefire, Failsafe, JaCoCo) and Gradle command to run, filter and debug Java tests.

## Maven commands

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

## Gradle equivalents

```bash
./gradlew test
./gradlew test --tests "com.acme.OrderServiceTest.checkout"
./gradlew test --rerun-tasks --info
./gradlew check jacocoTestReport
```

## Common pitfalls (watch out)

- **Watch out:** Avoid -Dmaven.test.skip=true in CI — it skips even compiling tests, letting broken test code merge silently.

## Interview questions

<details><summary>What is the difference between -DskipTests and -Dmaven.test.skip=true?</summary>
-DskipTests compiles the test sources but doesn't run them. -Dmaven.test.skip=true skips both compiling and running tests.
</details>

## Quick recap

- mvn test runs Surefire (*Test); mvn verify also runs Failsafe (*IT).
- Use -Dtest=Class#method to iterate fast on one failing test.
