# Spring Boot Commands Cheat Sheet

> **Level:** Beginner · Create, run, configure, test, package and inspect a Spring Boot application from the terminal.

## In one line

Create, run, configure, test, package and inspect a Spring Boot application from the terminal.

## Real-life analogy

Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two seconds.

## Why it exists

- **Without it:** Without **Spring Boot Commands Cheat Sheet**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Create, run, configure, test, package and inspect a Spring Boot application from the terminal.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **start.spring.io** → **./mvnw spring-boot:run** (`unzip & run`): Generate a project with the dependencies you need and start it from source.
2. **./mvnw spring-boot:run** → **app.jar** (`./mvnw clean package`): Build the executable jar.
3. **app.jar** → **Running app** (`java -jar app.jar --spring.profiles.active=prod`): Same jar, configured per environment by args/env vars.
4. **app.jar** → **OCI image** (`./mvnw spring-boot:build-image`): Or build a container image with buildpacks.
5. **OCI image** → **Running app** (`docker run -e SPRING_PROFILES_ACTIVE=prod`): Docker run -e SPRING_PROFILES_ACTIVE=prod
6. **/actuator** → **Running app** (`curl /actuator/health, POST /actuator/loggers`): Inspect and tune the running app (change log level live).

## Small example

```bash
# Spring Initializr from the command line
curl https://start.spring.io/starter.zip \
  -d type=maven-project -d language=java -d javaVersion=21 \
  -d bootVersion=3.4.1 -d groupId=com.acme -d artifactId=orders -d name=orders \
  -d dependencies=web,data-jpa,postgresql,validation,actuator,security,flyway \
  -o orders.zip && unzip orders.zip -d orders && cd orders
curl https://start.spring.io/dependencies | jq '.dependencies | keys'   # available dependency ids
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

In a **Flipkart-like e-commerce backend**, this runs inside the product, cart, or checkout microservice serving thousands of shoppers.

## Common mistakes

- Skipping the basics of **Spring Boot Commands Cheat Sheet** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Spring Boot Commands Cheat Sheet** locally.
- Copying a snippet from the internet without checking how **Spring Boot Commands Cheat Sheet** behaves under real production load.

## Interview corner

<details><summary>How do you change configuration without rebuilding?</summary>
Externalized config: command-line args, environment variables (SPRING_DATASOURCE_URL), profile-specific files or a config server/Kubernetes ConfigMap. The same jar runs everywhere.
</details>

<details><summary>How do you find out why a bean wasn't auto-configured?</summary>
Run with --debug or call /actuator/conditions to see the conditions evaluation report (positive and negative matches).
</details>

<details><summary>Explain Spring Boot Commands Cheat Sheet in simple words.</summary>
Create, run, configure, test, package and inspect a Spring Boot application from the terminal. Think of it like this: Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two…
</details>

## Quick revision

- **What it is:** Create, run, configure, test, package and inspect a Spring Boot application from the terminal.
- **Watch out:** Skipping the basics of Spring Boot Commands Cheat Sheet and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `unzip & run` and finishes at `curl /actuator/health, POST /actuator/loggers`.
- **Remember the analogy:** Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every…
- Practice **Spring Boot Commands Cheat Sheet** once with a small snippet before moving to the next lesson.

## Full command reference

```bash
./mvnw spring-boot:run                                         # Maven
./gradlew bootRun                                              # Gradle
./mvnw spring-boot:run -Dspring-boot.run.profiles=dev
./mvnw spring-boot:run -Dspring-boot.run.arguments="--server.port=9090"
java -jar target/orders-0.0.1-SNAPSHOT.jar
java -jar app.jar --spring.profiles.active=prod --server.port=8081
SPRING_PROFILES_ACTIVE=prod SPRING_DATASOURCE_URL=jdbc:postgresql://db:5432/orders java -jar app.jar
java -jar app.jar --debug                                      # auto-configuration report
```

```bash
./mvnw test
./mvnw test -Dtest=OrderControllerTest
./mvnw verify                                  # + integration tests (Testcontainers)
./mvnw spring-boot:test-run                    # run app with test classpath (TestcontainersConfiguration)
```

```bash
./mvnw clean package -DskipTests               # fat jar in target/
./mvnw spring-boot:build-image -Dspring-boot.build-image.imageName=orders:1.0   # OCI image, no Dockerfile
docker run -p 8080:8080 -e SPRING_PROFILES_ACTIVE=prod orders:1.0
java -Djarmode=tools -jar app.jar extract --layers --launcher   # layered jar for Dockerfiles
./mvnw -Pnative native:compile                 # GraalVM native executable
```

```bash
curl -s localhost:8080/actuator | jq                         # available endpoints
curl -s localhost:8080/actuator/health | jq
curl -s localhost:8080/actuator/health/readiness
curl -s localhost:8080/actuator/info
curl -s localhost:8080/actuator/metrics | jq '.names[]' | head
curl -s "localhost:8080/actuator/metrics/http.server.requests?tag=uri:/api/orders" | jq
curl -s localhost:8080/actuator/env/spring.datasource.url | jq
curl -s localhost:8080/actuator/beans | jq '.contexts[].beans | keys | length'
curl -s localhost:8080/actuator/mappings | jq                # all endpoints
curl -s localhost:8080/actuator/conditions | jq              # why auto-config applied (or not)
curl -s -X POST localhost:8080/actuator/loggers/com.acme -H 'Content-Type: application/json' \
     -d '{"configuredLevel":"DEBUG"}'                         # change log level live
curl -s localhost:8080/actuator/threaddump > threads.json
curl -s localhost:8080/actuator/heapdump -o heap.hprof
curl -s localhost:8080/actuator/prometheus | head
```

```bash
# src/main/resources/db/migration/V1__create_orders.sql runs automatically on startup
./mvnw flyway:info -Dflyway.url=jdbc:postgresql://localhost:5432/orders -Dflyway.user=app -Dflyway.password=dev
./mvnw flyway:migrate
```

```bash
curl -i localhost:8080/api/orders/1001
curl -X POST localhost:8080/api/orders -H 'Content-Type: application/json' -d '{"sku":"sku-9","qty":2}'
http POST :8080/api/orders sku=sku-9 qty:=2          # HTTPie
```
