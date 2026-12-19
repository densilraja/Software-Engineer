# Docker Compose Stack

> One file starts the whole Zepto clone: database, cache, mail catcher, backend and frontend, in the right order.

## In one line

`docker compose up --build` reads `.env`, starts MySQL and Redis with health checks, starts the backend only when they are healthy, then the nginx frontend only when the backend is healthy; Prometheus and Grafana join with `--profile monitoring`.

## The file, explained

```yaml
name: zepto
services:
  mysql:
    image: mysql:8.4.7
    environment:
      MYSQL_DATABASE: zepto
      MYSQL_USER: ${DB_USERNAME:?set DB_USERNAME in .env}     # fail fast if missing
      MYSQL_PASSWORD: ${DB_PASSWORD:?set DB_PASSWORD in .env}
      MYSQL_ROOT_PASSWORD: ${MYSQL_ROOT_PASSWORD:?set MYSQL_ROOT_PASSWORD in .env}
    ports: ['127.0.0.1:3306:3306']        # only this machine, not the network
    volumes: [mysql-data:/var/lib/mysql]
    healthcheck:
      test: ['CMD-SHELL', 'mysqladmin ping -h 127.0.0.1 -u root -p"$$MYSQL_ROOT_PASSWORD" --silent']
      interval: 5s
      retries: 30

  redis:
    image: redis:7.4-alpine
    command: ['redis-server', '--save', '', '--appendonly', 'no']
    healthcheck: { test: ['CMD', 'redis-cli', 'ping'], interval: 5s, retries: 10 }

  backend:
    build: ./zepto-backend
    depends_on:
      mysql: { condition: service_healthy }
      redis: { condition: service_healthy }
      mailpit: { condition: service_started }
    environment:
      SPRING_PROFILES_ACTIVE: prod
      DB_URL: jdbc:mysql://mysql:3306/zepto?serverTimezone=UTC   # service name = hostname
      REDIS_HOST: redis
      REDIS_ENABLED: 'true'
      JWT_SECRET: ${JWT_SECRET:?set JWT_SECRET in .env}
      ...
    volumes: [uploads:/app/uploads]
    expose: ['8080', '8081']                # internal only

  frontend:
    build: ./Zepto-Frontend
    depends_on: { backend: { condition: service_healthy } }
    environment: { BACKEND_URL: 'http://backend:8080' }
    ports: ['3000:8080']                    # the only public port

  prometheus: { image: prom/prometheus:v3.7.3, profiles: [monitoring], ports: ['9090:9090'] }
  grafana:    { image: grafana/grafana:12.2.1, profiles: [monitoring], ports: ['3001:3000'] }

volumes:
  mysql-data:
  uploads:
```

## Design choices

| Choice | Why |
| --- | --- |
| `${VAR:?message}` | Compose refuses to start with a clear message if a secret is missing |
| `127.0.0.1:` on DB and Redis ports | Reachable from your laptop tools, not from other machines |
| `expose` on backend | Only other containers reach 8080/8081; the world goes through nginx |
| `depends_on: condition: service_healthy` | No "connection refused" crash loops at startup |
| Named volumes | Data survives `docker compose down` (not `down -v`) |
| Redis without persistence | It is a cache; losing it is fine |
| Pinned image tags | Same versions everywhere, Dependabot bumps them |
| `profiles: [monitoring]` | Prometheus and Grafana only when you ask |

## Networking

Compose creates one network `zepto_default`. Containers find each other by service name: the backend connects to `mysql:3306` and `redis:6379`, nginx proxies to `backend:8080`, Prometheus scrapes `backend:8081`.

## Interview corner

<details><summary>What does `depends_on` alone not guarantee?</summary>

Plain `depends_on` only waits for the container to start, not for MySQL to accept connections, which takes several seconds. Adding a `healthcheck` and `condition: service_healthy` makes Compose wait until `mysqladmin ping` succeeds.
</details>

<details><summary>Is Compose enough for production?</summary>

For one server, yes with care: restart policies, volumes, backups and TLS in front. It does not give multi-host scheduling, rolling updates or autoscaling; for that, ECS or Kubernetes. The same images work in both.
</details>

## Quick revision

- mysql, redis, mailpit, backend, frontend (+ prometheus, grafana with a profile).
- Health checks + `service_healthy`, `${VAR:?}` for required secrets, localhost-only ports for DB and Redis.
- Only port 3000 (nginx) is public; 8080 and 8081 stay inside the network.
