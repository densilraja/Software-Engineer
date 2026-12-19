# Commands Cheatsheet

> Copy-paste commands for running, debugging and testing the Zepto clone.

## Run everything with Docker

```bash
cp .env.example .env                      # fill in real values
docker compose up --build                 # shop on http://localhost:3000, mail on :8025
docker compose up -d                      # in the background
docker compose --profile monitoring up -d # + Prometheus :9090, Grafana :3001
docker compose ps
docker compose logs -f backend
docker compose restart backend
docker compose down                       # keep data
docker compose down -v                    # wipe MySQL and uploads volumes
```

## Local development

```bash
docker compose up -d mysql redis mailpit
cd zepto-backend
./mvnw spring-boot:run -Dspring-boot.run.profiles=dev      # API :8080, Swagger /swagger-ui.html
cd ../Zepto-Frontend
npm ci && npm run dev                                        # :5173, proxies /api
```

## Database

```bash
docker compose exec mysql mysql -u zepto -p zepto
SHOW TABLES;
SELECT version, description, success FROM flyway_schema_history;
SELECT order_number, order_status, total_amount FROM orders ORDER BY id DESC LIMIT 5;
SELECT p.name, i.total_quantity, i.reserved_quantity, i.status
  FROM inventory i JOIN products p ON p.id = i.product_id;
```

## Redis

```bash
docker compose exec redis redis-cli
SCAN 0 MATCH zepto:* COUNT 100
GET "zepto:products:byId::42"
TTL "zepto:ratelimit:login:172.18.0.1"
FLUSHALL                                  # clear cache and limits (local only)
```

## API with curl

```bash
# login and keep the refresh cookie
curl -c jar.txt -H 'Content-Type: application/json' \
  -d '{"email":"user@example.com","password":"Secret@123"}' \
  http://localhost:3000/api/v1/auth/login

# refresh using the cookie
curl -b jar.txt -c jar.txt -X POST http://localhost:3000/api/v1/auth/refresh

# health and metrics (inside the network)
docker compose exec backend wget -qO- localhost:8081/actuator/health/liveness
```

Tip: set `PAYLOAD_ENCRYPTION_ENABLED=false` locally to use plain JSON with curl.

## Tests and quality

```bash
cd zepto-backend
./mvnw verify                     # all gates (Docker needed for Testcontainers)
./mvnw -Pquick verify             # fast: compile + unit tests
./mvnw spotless:apply             # fix formatting
./mvnw -Dtest=CartServiceImplTest test
open target/site/jacoco/index.html

cd Zepto-Frontend
npm run lint && npm run typecheck
npm run test:coverage
npm run e2e
```

## Docker debugging

```bash
docker compose exec backend sh            # shell inside (alpine)
docker stats                              # CPU and memory per container
docker inspect --format '{{.State.Health.Status}}' zepto-backend-1
docker image prune -f                     # free disk
```

## Generate secrets

```bash
openssl rand -base64 48     # JWT_SECRET (>= 256 bits)
openssl rand -base64 32     # PAYLOAD_ENCRYPTION_KEY (exactly 32 bytes)
```

## Interview corner

<details><summary>How do you see why the backend container keeps restarting?</summary>

`docker compose ps` to see the status and health, `docker compose logs backend` for the startup error (usually a missing env var, a failed Flyway migration or the DB not reachable), and `docker inspect` for the health check output.
</details>

## Quick revision

- `docker compose up --build`, `logs -f backend`, `down` vs `down -v`.
- `./mvnw verify` for all gates, `-Pquick` for speed, `spotless:apply` to format.
- `openssl rand -base64 48` for the JWT key, `-base64 32` for the AES key.
