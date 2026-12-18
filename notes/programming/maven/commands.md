# Maven Commands Cheat Sheet

> Every `mvn` command you need day to day. Use `./mvnw` (the wrapper) in projects so everyone uses the same Maven version.

## Build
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

## Tests
```bash
./mvnw test -Dtest=OrderServiceTest                 # one class
./mvnw test -Dtest=OrderServiceTest#placesOrder     # one method
./mvnw test -Dtest='Order*Test'                     # pattern
./mvnw verify -Dit.test=OrderApiIT                  # one integration test (failsafe)
./mvnw package -DskipTests                          # compile tests, don't run
./mvnw package -Dmaven.test.skip=true               # don't even compile tests
./mvnw test -Dsurefire.failIfNoSpecifiedTests=false
```

## Run (Spring Boot)
```bash
./mvnw spring-boot:run
./mvnw spring-boot:run -Dspring-boot.run.profiles=dev
./mvnw spring-boot:run -Dspring-boot.run.jvmArguments="-Xmx512m -agentlib:jdwp=transport=dt_socket,server=y,suspend=n,address=5005"
java -jar target/orders-1.5.0.jar --spring.profiles.active=prod
./mvnw spring-boot:build-image                      # OCI image via buildpacks
```

## Dependencies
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

## Multi-module
```bash
./mvnw -pl orders-service -am package               # module + its dependencies
./mvnw -pl shop-common -amd install                 # module + dependents
./mvnw -rf :payments-service install                # resume from module
./mvnw -T 4 clean install                           # 4 threads
```

## Versions & profiles
```bash
./mvnw versions:set -DnewVersion=1.6.0-SNAPSHOT && ./mvnw versions:commit
./mvnw -Pnative package
./mvnw help:active-profiles
./mvnw help:effective-pom
./mvnw help:evaluate -Dexpression=project.version -q -DforceStdout
```

## Debugging the build
```bash
./mvnw -X package          # debug logging
./mvnw -e package          # full stack traces
./mvnw -o package          # offline
./mvnw -q package          # quiet
./mvnw -v                  # Maven + Java versions
mvn wrapper:wrapper -Dmaven=3.9.9
```

## Create projects
```bash
mvn archetype:generate -DgroupId=com.acme -DartifactId=demo -DarchetypeArtifactId=maven-archetype-quickstart -DinteractiveMode=false
curl https://start.spring.io/starter.zip -d dependencies=web,actuator -d javaVersion=21 -o demo.zip
```

## Interview questions
<details><summary>-DskipTests vs -Dmaven.test.skip=true?</summary>-DskipTests compiles test classes but doesn't run them; -Dmaven.test.skip=true skips compiling and running tests (and can break modules that depend on test-jars).</details>
<details><summary>How do you run a single test?</summary>mvn test -Dtest=ClassName#methodName (Surefire); for integration tests use -Dit.test with Failsafe.</details>

## Quick recap
clean / compile / test / package / verify / install / deploy; -Dtest to pick tests; spring-boot:run to start; dependency:tree to debug; -pl -am for modules; -X when stuck.
