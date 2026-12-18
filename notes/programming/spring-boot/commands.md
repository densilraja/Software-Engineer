# Spring Boot Commands Cheat Sheet

> Create, run, configure, test, package and inspect a Spring Boot application from the terminal.

## Create a project
```bash
# Spring Initializr from the command line
curl https://start.spring.io/starter.zip \
  -d type=maven-project -d language=java -d javaVersion=21 \
  -d bootVersion=3.4.1 -d groupId=com.acme -d artifactId=orders -d name=orders \
  -d dependencies=web,data-jpa,postgresql,validation,actuator,security,flyway \
  -o orders.zip && unzip orders.zip -d orders && cd orders
curl https://start.spring.io/dependencies | jq '.dependencies | keys'   # available dependency ids
```

## Run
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
Config precedence (high → low, simplified): command-line args → `SPRING_APPLICATION_JSON` → OS env vars → `application-{profile}.yml` → `application.yml` → defaults.

## Test
```bash
./mvnw test
./mvnw test -Dtest=OrderControllerTest
./mvnw verify                                  # + integration tests (Testcontainers)
./mvnw spring-boot:test-run                    # run app with test classpath (TestcontainersConfiguration)
```

## Package & containerize
```bash
./mvnw clean package -DskipTests               # fat jar in target/
./mvnw spring-boot:build-image -Dspring-boot.build-image.imageName=orders:1.0   # OCI image, no Dockerfile
docker run -p 8080:8080 -e SPRING_PROFILES_ACTIVE=prod orders:1.0
java -Djarmode=tools -jar app.jar extract --layers --launcher   # layered jar for Dockerfiles
./mvnw -Pnative native:compile                 # GraalVM native executable
```

## Actuator (inspect a running app)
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
Expose them: `management.endpoints.web.exposure.include=health,info,metrics,prometheus,loggers` (protect sensitive ones).

## Database migrations (Flyway)
```bash
# src/main/resources/db/migration/V1__create_orders.sql runs automatically on startup
./mvnw flyway:info -Dflyway.url=jdbc:postgresql://localhost:5432/orders -Dflyway.user=app -Dflyway.password=dev
./mvnw flyway:migrate
```

## Call your API
```bash
curl -i localhost:8080/api/orders/1001
curl -X POST localhost:8080/api/orders -H 'Content-Type: application/json' -d '{"sku":"sku-9","qty":2}'
http POST :8080/api/orders sku=sku-9 qty:=2          # HTTPie
```

## Interview questions
<details><summary>How do you change configuration without rebuilding?</summary>Externalized config: command-line args, environment variables (SPRING_DATASOURCE_URL), profile-specific files or a config server/Kubernetes ConfigMap. The same jar runs everywhere.</details>
<details><summary>How do you find out why a bean wasn't auto-configured?</summary>Run with --debug or call /actuator/conditions to see the conditions evaluation report (positive and negative matches).</details>

## Quick recap
start.spring.io → spring-boot:run → test/verify → package or build-image → java -jar with profiles/env → inspect with Actuator.
