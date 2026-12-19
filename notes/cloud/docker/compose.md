# Docker Compose

> **Level:** Beginner · Docker Compose defines a multi-container application in one YAML file (compose.yaml) and starts it with one command.

## In one line

Docker Compose defines a multi-container application in one YAML file (compose.yaml) and starts it with one command.

## Real-life analogy

Think of Docker like a sealed tiffin box: your app and everything it needs travel together so it tastes the same on every machine.

## Why it exists

- **Without it:** Without **Docker Compose**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Docker Compose defines a multi-container application in one YAML file (compose.yaml) and starts it with one command.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **docker compose up -d** → **Project network** (`create network`): A new developer clones the repo and runs docker compose up -d.
2. **docker compose up -d** → **db (postgres)** (`start db`): The database starts first.
3. **db (postgres)** → **Volume pgdata** (`mount data volume`): Data survives compose down (unless -v).
4. **docker compose up -d** → **redis** (`start redis`): In parallel.
5. **db (postgres)** (`ready check passes`): depends_on condition: service_healthy waits for this.
6. **docker compose up -d** → **orders (Spring)** (`start order-service`): Built from the local Dockerfile.
7. **orders (Spring)** → **db (postgres)** (`jdbc via service name db`): Names are hostnames on the compose network.
8. **Browser** → **orders (Spring)** (`localhost:8080`): The app is running in about a minute, no local DB install needed.

## Small example

```bash
docker compose up -d            # build if needed, create network, start all
docker compose ps
docker compose logs -f orders
docker compose exec db psql -U app orders
docker compose up -d --build orders   # rebuild one service
docker compose down             # stop + remove containers and network (add -v to drop volumes)
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Example: Spring Boot + PostgreSQL + Redis + Kafka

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

## Real project use

Every **backend microservice** is packed into a Docker image so it runs identically on a developer's laptop, CI runner, and production server.

## Common mistakes

- Skipping the basics of **Docker Compose** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Docker Compose** locally.
- Copying a snippet from the internet without checking how **Docker Compose** behaves under real production load.

## Interview corner

<details><summary>How do services find each other in Compose?</summary>
Compose creates a network for the project and registers each service name in DNS, so db resolves to the database container.
</details>

<details><summary>Does depends_on guarantee the database is ready?</summary>
Only with condition: service_healthy and a healthcheck; otherwise it just orders container start. Apps should retry anyway.
</details>

<details><summary>docker compose down -v?</summary>
Also removes named volumes declared in the file, deleting their data.
</details>

## Quick revision

- **What it is:** Docker Compose defines a multi-container application in one YAML file (compose.yaml) and starts it with one command.
- One YAML describes services, networks and volumes.
- `up -d`, `logs`, `exec`, `down`.
- Service names as hostnames; healthchecks for ordering.
- A **project network**: services reach each other by **service name** (`db`, `redis`).
