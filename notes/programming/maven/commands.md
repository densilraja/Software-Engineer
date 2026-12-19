# Maven Commands Cheat Sheet

> **Level:** Beginner · Every mvn command you need day to day.

## In one line

Every mvn command you need day to day.

## Real-life analogy

Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two seconds.

## Why it exists

- **Without it:** Without **Maven Commands Cheat Sheet**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Every mvn command you need day to day.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **./mvnw …** → **target/classes** (`compile`): Fast check that code compiles.
2. **./mvnw …** → **test reports** (`test -Dtest=OrderServiceTest#placesOrder`): Run one test method.
3. **./mvnw …** → **target/*.jar** (`clean package -DskipTests`): Build the jar quickly (tests compiled, not run).
4. **./mvnw …** → **Running app** (`spring-boot:run -Dspring-boot.run.profiles=dev`): Start the app from source.
5. **./mvnw …** → **~/.m2** (`install`): Make it available to other local projects.
6. **~/.m2** → **Remote repo** (`deploy`): Publish for everyone.
7. **./mvnw …** → **dependency:tree** (`dependency:tree -Dincludes=…`): Find who pulls in a library.

## Small example

```bash
./mvnw test -Dtest=OrderServiceTest                 # one class
./mvnw test -Dtest=OrderServiceTest#placesOrder     # one method
./mvnw test -Dtest='Order*Test'                     # pattern
./mvnw verify -Dit.test=OrderApiIT                  # one integration test (failsafe)
./mvnw package -DskipTests                          # compile tests, don't run
./mvnw package -Dmaven.test.skip=true               # don't even compile tests
./mvnw test -Dsurefire.failIfNoSpecifiedTests=false
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Build

```bash
./mvnw clean                       # delete target/
./mvnw compile                     # compile main code
./mvnw test                        # compile + unit tests
./mvnw package                     # build the jar/war
./mvnw verify                      # package + integration tests + checks (use in CI)
./mvnw install                     # put the jar in ~/.m2 for other local projects
./mvnw deploy                      # publish to remote repository
./mvnw clean verify -B             # batch mode (CI-friendly logs)
```

## Real project use

In any **Java company repo**, Maven runs automatically on your laptop and in GitHub Actions to compile, test, and package the `.jar` before deploy.

## Common mistakes

- Skipping the basics of **Maven Commands Cheat Sheet** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Maven Commands Cheat Sheet** locally.
- Copying a snippet from the internet without checking how **Maven Commands Cheat Sheet** behaves under real production load.

## Interview corner

<details><summary>-DskipTests vs -Dmaven.test.skip=true?</summary>
-DskipTests compiles test classes but doesn't run them; -Dmaven.test.skip=true skips compiling and running tests (and can break modules that depend on test-jars).
</details>

<details><summary>How do you run a single test?</summary>
mvn test -Dtest=ClassName#methodName (Surefire); for integration tests use -Dit.test with Failsafe.
</details>

<details><summary>Explain Maven Commands Cheat Sheet in simple words.</summary>
Every mvn command you need day to day. Think of it like this: Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two…
</details>

## Quick revision

- **What it is:** Every mvn command you need day to day.
- **Watch out:** Skipping the basics of Maven Commands Cheat Sheet and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `compile` and finishes at `dependency:tree -Dincludes=…`.
- **Remember the analogy:** Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every…
- Practice **Maven Commands Cheat Sheet** once with a small snippet before moving to the next lesson.

## Full command reference

```bash
./mvnw test -Dtest=OrderServiceTest                 # one class
./mvnw test -Dtest=OrderServiceTest#placesOrder     # one method
./mvnw test -Dtest='Order*Test'                     # pattern
./mvnw verify -Dit.test=OrderApiIT                  # one integration test (failsafe)
./mvnw package -DskipTests                          # compile tests, don't run
./mvnw package -Dmaven.test.skip=true               # don't even compile tests
./mvnw test -Dsurefire.failIfNoSpecifiedTests=false
```

```bash
./mvnw spring-boot:run
./mvnw spring-boot:run -Dspring-boot.run.profiles=dev
./mvnw spring-boot:run -Dspring-boot.run.jvmArguments="-Xmx512m -agentlib:jdwp=transport=dt_socket,server=y,suspend=n,address=5005"
java -jar target/orders-1.5.0.jar --spring.profiles.active=prod
./mvnw spring-boot:build-image                      # OCI image via buildpacks
```

```bash
./mvnw dependency:tree
./mvnw dependency:tree -Dincludes=com.fasterxml.jackson.core
./mvnw dependency:analyze
./mvnw dependency:go-offline                        # pre-download (Docker layer caching)
./mvnw dependency:copy-dependencies -DoutputDirectory=target/libs
./mvnw versions:display-dependency-updates
./mvnw versions:display-plugin-updates
./mvnw -U clean install                             # force update snapshots
```

```bash
./mvnw -pl orders-service -am package               # module + its dependencies
./mvnw -pl shop-common -amd install                 # module + dependents
./mvnw -rf :payments-service install                # resume from module
./mvnw -T 4 clean install                           # 4 threads
```

```bash
./mvnw versions:set -DnewVersion=1.6.0-SNAPSHOT && ./mvnw versions:commit
./mvnw -Pnative package
./mvnw help:active-profiles
./mvnw help:effective-pom
./mvnw help:evaluate -Dexpression=project.version -q -DforceStdout
```

```bash
./mvnw -X package          # debug logging
./mvnw -e package          # full stack traces
./mvnw -o package          # offline
./mvnw -q package          # quiet
./mvnw -v                  # Maven + Java versions
mvn wrapper:wrapper -Dmaven=3.9.9
```

```bash
mvn archetype:generate -DgroupId=com.acme -DartifactId=demo -DarchetypeArtifactId=maven-archetype-quickstart -DinteractiveMode=false
curl https://start.spring.io/starter.zip -d dependencies=web,actuator -d javaVersion=21 -o demo.zip
```
