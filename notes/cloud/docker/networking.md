# Docker Networking

> Each container gets its own network namespace. Docker connects containers with **network drivers**: the default **bridge**, **user-defined bridges** (with DNS), **host**, **none**, and **overlay** for multi-host. **Port publishing** maps host ports to container ports.

## Drivers
| Driver | Behaviour | Use |
|---|---|---|
| `bridge` (default `docker0`) | Private subnet + NAT to host | Single host, legacy default (no name DNS) |
| **User-defined bridge** | Same, plus **DNS by container name**, better isolation | Multi-container apps on one host (Compose does this) |
| `host` | Shares the host's network stack (no isolation, no port mapping) | Max performance, network tools |
| `none` | Loopback only | Isolated jobs |
| `overlay` | Spans multiple hosts (VXLAN) | Swarm; Kubernetes uses CNI plugins instead |
| `macvlan` | Container gets its own MAC/IP on the LAN | Legacy apps needing L2 presence |

## Port publishing
```bash
docker run -d -p 8080:8080 orders          # host 0.0.0.0:8080 → container 8080
docker run -d -p 127.0.0.1:5432:5432 postgres   # only reachable from the host itself
docker port orders
```
`EXPOSE` only documents; `-p` actually publishes (iptables DNAT rules).

## Container-to-container
```bash
docker network create shop
docker run -d --name db --network shop -e POSTGRES_PASSWORD=dev postgres:16
docker run -d --name orders --network shop \
  -e SPRING_DATASOURCE_URL=jdbc:postgresql://db:5432/postgres orders:1.4.2
```
`db` resolves via Docker's embedded DNS (127.0.0.11). No need to publish the DB port to the host at all.

## Common mistakes
- Using `localhost` inside a container to reach another container (localhost is the container itself) → use the service/container name.
- Reaching the host from a container: `host.docker.internal` (Desktop) or `--add-host=host.docker.internal:host-gateway` on Linux.
- Publishing databases on `0.0.0.0` on servers.

## Debugging
```bash
docker network inspect shop
docker exec -it orders sh -c "nslookup db && nc -zv db 5432"
docker run --rm --network container:orders nicolaka/netshoot   # tools in the same netns
```

## Interview questions
<details><summary>Why can't my app reach the database at localhost:5432?</summary>Inside a container, localhost refers to that container. Use the database container's name on a shared user-defined network.</details>
<details><summary>Default bridge vs user-defined bridge?</summary>User-defined bridges provide automatic DNS resolution by container name and isolate groups of containers; the default bridge doesn't.</details>
<details><summary>What does -p 8080:80 do?</summary>Publishes container port 80 on host port 8080 via NAT rules, so external clients reach the container through the host.</details>

## Quick recap
- User-defined bridge + container names for service-to-service.
- -p publishes ports; EXPOSE only documents.
- localhost inside a container is the container.
