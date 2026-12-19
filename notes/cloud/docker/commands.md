# Docker Commands Cheat Sheet

> **Level:** Beginner · Every Docker command you'll use day to day, grouped by task.

## In one line

Every Docker command you'll use day to day, grouped by task.

## Real-life analogy

Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two seconds.

## Why it exists

- **Without it:** Without **Docker Commands Cheat Sheet**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Every Docker command you'll use day to day, grouped by task.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Build and ship**

1. **docker CLI** → **dockerd** (`docker build -t order-service:1.4.2 .`): Build from the Dockerfile.
2. **dockerd** → **Image** (`layers created`): Stored locally.
3. **docker CLI** → **Image** (`docker tag ... ghcr.io/foodapp/order-service:1.4.2`): Same image, registry name added.
4. **Image** → **Registry** (`docker push`): Now any server can pull it.

**Run and debug**

5. **docker CLI** → **Network** (`docker network create foodapp`): A private network for the app and its database.
6. **docker CLI** → **Volume** (`docker volume create mysqldata`): Where order data will live.
7. **docker CLI** → **Container** (`docker run -d -p 8080:8080 --network foodapp`): Start order-service.
8. **Container** → **Network** (`joined network`): It can reach "db" by name.
9. **Container** → **Volume** (`mounted volume`): Data persists.
10. **docker CLI** → **Logs / shell** (`docker logs -f, exec -it sh`): Read the logs or open a shell inside when an order fails.
11. **docker CLI** → **Container** (`docker stop, docker rm`): Stop gracefully, then remove.

## Small example

```bash
docker system df                 # what uses disk
docker container prune           # remove stopped containers
docker image prune               # dangling images
docker image prune -a            # all unused images
docker volume prune              # unused volumes (careful)
docker builder prune             # build cache
docker system prune -a --volumes # everything unused (very careful)
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Images

```bash
docker pull postgres:16                       # download
docker images                                 # list (docker image ls)
docker build -t orders:1.4.2 .                # build from Dockerfile in .
docker build -t orders:1.4.2 -f Dockerfile.prod --build-arg VERSION=1.4.2 .
docker tag orders:1.4.2 ghcr.io/acme/orders:1.4.2
docker push ghcr.io/acme/orders:1.4.2
docker history orders:1.4.2                   # layers
docker image inspect orders:1.4.2
docker rmi orders:1.4.2                       # remove image
docker login ghcr.io / docker logout
```

## Real project use

Every **backend microservice** is packed into a Docker image so it runs identically on a developer's laptop, CI runner, and production server.

## Common mistakes

- Skipping the basics of **Docker Commands Cheat Sheet** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Docker Commands Cheat Sheet** locally.
- Copying a snippet from the internet without checking how **Docker Commands Cheat Sheet** behaves under real production load.

## Interview corner

<details><summary>docker stop vs docker kill?</summary>
stop sends SIGTERM and waits (10s default) for a graceful shutdown before SIGKILL. kill sends SIGKILL (or a chosen signal) immediately.
</details>

<details><summary>docker run vs docker exec?</summary>
run creates and starts a new container from an image. exec runs an extra command inside an already-running container.
</details>

<details><summary>How do you see why a container exited?</summary>
docker ps -a for the exit code, docker logs for output, docker inspect for State (OOMKilled, ExitCode, Error).
</details>

## Quick revision

- **What it is:** Every Docker command you'll use day to day, grouped by task.
- **Watch out:** Skipping the basics of Docker Commands Cheat Sheet and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `docker build -t orders:1.4.2 .` and finishes at `docker stop → docker rm`.
- **Remember the analogy:** Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every…
- Practice **Docker Commands Cheat Sheet** once with a small snippet before moving to the next lesson.

## Full command reference

```bash
docker run -d --name orders \                 # -d detached, --name
  -p 8080:8080 \                              # host:container port
  -e SPRING_PROFILES_ACTIVE=dev \             # env var
  --env-file .env \                           # env from file
  -v pgdata:/var/lib/postgresql/data \        # named volume
  -v "$PWD/config:/app/config:ro" \           # bind mount, read-only
  --network shop \                            # user-defined network
  --restart unless-stopped \                  # restart policy
  --memory 512m --cpus 1 \                    # limits
  orders:1.4.2

docker run --rm -it alpine sh                 # throwaway interactive container
docker run --rm orders:1.4.2 java -version    # override CMD
```

```bash
docker ps                      # running
docker ps -a                   # all, including stopped
docker stop orders             # SIGTERM, then SIGKILL after 10s
docker start orders
docker restart orders
docker kill orders             # SIGKILL immediately
docker rm orders               # remove stopped container
docker rm -f orders            # force remove running container
docker rename orders orders-old
docker update --memory 1g orders
```

```bash
docker logs orders                 # all output
docker logs -f --tail 100 orders   # follow last 100 lines
docker logs --since 10m orders
docker exec -it orders sh          # shell inside a running container
docker exec orders env             # run one command
docker inspect orders              # full JSON (IP, mounts, env, state)
docker inspect -f '{{.NetworkSettings.Networks.shop.IPAddress}}' orders
docker top orders                  # processes
docker stats                       # live CPU/memory/network
docker port orders                 # port mappings
docker cp orders:/app/logs/app.log ./app.log   # copy out (and in)
docker diff orders                 # files changed vs image
docker events                      # daemon event stream
```

```bash
docker network ls
docker network create shop
docker network connect shop orders
docker network disconnect shop orders
docker network inspect shop        # which containers, which IPs
docker network rm shop
```

```bash
docker volume create pgdata
docker volume ls
docker volume inspect pgdata
docker volume rm pgdata
docker run --rm -v pgdata:/data -v "$PWD":/backup alpine tar czf /backup/pgdata.tgz -C /data .   # backup
```

```bash
docker compose up -d                 # create network/volumes, start all services
docker compose up -d --build orders  # rebuild + restart one service
docker compose ps
docker compose logs -f orders
docker compose exec db psql -U app orders
docker compose run --rm orders ./mvnw test   # one-off command in a new container
docker compose stop                  # stop, keep containers
docker compose down                  # remove containers + network
docker compose down -v               # …and volumes (data loss!)
docker compose config                # print the merged, resolved file
docker compose -f compose.yaml -f compose.prod.yaml up -d   # override files
docker compose pull && docker compose up -d                 # update images
```

```bash
docker system df                 # what uses disk
docker container prune           # remove stopped containers
docker image prune               # dangling images
docker image prune -a            # all unused images
docker volume prune              # unused volumes (careful)
docker builder prune             # build cache
docker system prune -a --volumes # everything unused (very careful)
```

```bash
docker buildx create --use
docker buildx build --platform linux/amd64,linux/arm64 -t ghcr.io/acme/orders:1.4.2 --push .
docker manifest inspect ghcr.io/acme/orders:1.4.2
```
