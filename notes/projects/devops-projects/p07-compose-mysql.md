# Project 7: Spring Boot and MySQL with Docker Compose

> **Level:** Intermediate · Containerise the Spring Boot app and run it with MySQL on one host using Compose.

## In one line

A multi stage Dockerfile builds the jar image, and a compose file runs it with MySQL on a private network, a named volume for data, and a health check so the app waits for the database.

## Real-life analogy

A lunch box with compartments: the app and the database travel together and are opened with one lid (docker compose up).

## Why it exists

Same setup on every laptop and server, no local MySQL install, and an easy stepping stone to Kubernetes.

## How it works

```dockerfile
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /src
COPY pom.xml .
RUN mvn -q dependency:go-offline
COPY src src
RUN mvn -q package -DskipTests
FROM eclipse-temurin:21-jre
RUN useradd -r app
USER app
COPY --from=build /src/target/*.jar /app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app.jar"]
```

```yaml
# compose.yaml
services:
  db:
    image: mysql:8.4
    environment:
      MYSQL_DATABASE: appdb
      MYSQL_USER: app
      MYSQL_PASSWORD: ${DB_PASS}
      MYSQL_ROOT_PASSWORD: ${DB_ROOT_PASS}
    volumes: [dbdata:/var/lib/mysql]
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "localhost"]
      interval: 10s
      retries: 10
  app:
    build: .
    environment:
      SPRING_DATASOURCE_URL: jdbc:mysql://db:3306/appdb
      SPRING_DATASOURCE_USERNAME: app
      SPRING_DATASOURCE_PASSWORD: ${DB_PASS}
    ports: ["8080:8080"]
    depends_on:
      db: { condition: service_healthy }
volumes:
  dbdata:
```

Put `DB_PASS` and `DB_ROOT_PASS` in a `.env` file that is not committed.

## Small example

```bash
docker compose up -d --build
docker compose ps
curl -s localhost:8080/actuator/health
```

## Hands-on: more code and commands

```bash
docker compose logs -f app
docker compose exec db mysql -u app -p appdb
docker compose down          # keeps the volume
docker compose down -v       # deletes data too
```

Jenkins stage: `sh 'docker compose build && docker compose up -d'` on the target host, or push the image and pull it there.

## Real project use

Local development and small single server deployments. The Zepto clone project uses the same pattern with Redis and nginx added.

## Common mistakes

- App connects to `localhost:3306` instead of the service name `db`.
- No health check, so the app starts before MySQL is ready and crashes.
- Passwords written directly in compose.yaml and committed.

## Interview corner

<details><summary>How do containers in Compose find each other?</summary>

Compose creates a network for the project and each service gets a DNS name equal to its service name, so the app reaches MySQL at db:3306.
</details>

## Quick revision

- Multi stage Dockerfile, non root JRE image.
- Compose: db with volume and healthcheck, app with depends_on service_healthy.
- Secrets in .env, service name as host.
