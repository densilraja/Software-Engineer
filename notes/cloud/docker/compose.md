# Docker Compose

> **Docker Compose** defines a multi-container application in one YAML file (`compose.yaml`) and starts it with one command. It's the standard way to run an app plus its dependencies (database, cache, broker) locally and in CI.

## Example: Spring Boot + PostgreSQL + Redis + Kafka
```yaml
services:
  orders:
    build: .
    image: orders:dev
    ports: ["8080:8080"]
    environment:
      SPRING_DATASOURCE_URL: jdbc:postgresql://db:5432/orders
      SPRING_DATASOURCE_USERNAME: app
      SPRING_DATASOURCE_PASSWORD: ${DB_PASSWORD:-dev}
      SPRING_DATA_REDIS_HOST: redis
      SPRING_KAFKA_BOOTSTRAP_SERVERS: kafka:9092
    depends_on:
      db: { condition: service_healthy }
      redis: { condition: service_started }
    restart: unless-stopped

  db:
    image: postgres:16
    environment: { POSTGRES_DB: orders, POSTGRES_USER: app, POSTGRES_PASSWORD: dev }
    volumes: [ "pgdata:/var/lib/postgresql/data" ]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app -d orders"]
      interval: 5s
      retries: 10

  redis:
    image: redis:7-alpine

  kafka:
    image: apache/kafka:3.8.0           # KRaft mode, no ZooKeeper

volumes:
  pgdata:
```

## Commands
```bash
docker compose up -d            # build if needed, create network, start all
docker compose ps
docker compose logs -f orders
docker compose exec db psql -U app orders
docker compose up -d --build orders   # rebuild one service
docker compose down             # stop + remove containers and network (add -v to drop volumes)
```

## What Compose gives you
- A **project network**: services reach each other by **service name** (`db`, `redis`).
- **depends_on** with health conditions for startup order (apps should still retry connections).
- `.env` file for variable substitution; `profiles` to start optional services; override files (`compose.override.yaml`) for dev tweaks; `watch` for live sync during development.
- Spring Boot's `spring-boot-docker-compose` module can start `compose.yaml` automatically and wire connection details.

## Compose vs Kubernetes
Compose: one host, dev/test, simple deployments. Kubernetes: clusters, self-healing, scaling, rolling updates in production.

## Interview questions
<details><summary>How do services find each other in Compose?</summary>Compose creates a network for the project and registers each service name in DNS, so `db` resolves to the database container.</details>
<details><summary>Does depends_on guarantee the database is ready?</summary>Only with condition: service_healthy and a healthcheck; otherwise it just orders container start. Apps should retry anyway.</details>
<details><summary>docker compose down -v?</summary>Also removes named volumes declared in the file, deleting their data.</details>

## Quick recap
- One YAML describes services, networks and volumes.
- `up -d`, `logs`, `exec`, `down`.
- Service names as hostnames; healthchecks for ordering.
