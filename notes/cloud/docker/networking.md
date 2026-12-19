# Docker Networking

> **Level:** Intermediate · Each container gets its own network namespace.

## In one line

Each container gets its own network namespace.

## Real-life analogy

Think of it like a gated apartment colony with a public lobby (public subnet) for visitors, private flats behind a second gate, and a security guard checking every entry.

## Why it exists

- **Without it:** Without **Docker Networking**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Each container gets its own network namespace.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Inbound**

1. **Browser** → **Host iptables** (`GET localhost:8080/orders`): The request hits the host's published port.
2. **Host iptables** → **orders container** (`NAT to container port`): -p 8080:8080 created this rule.

**Container to container**

3. **orders container** → **Embedded DNS** (`resolve "db"`): User defined networks give DNS by container name.
4. **Embedded DNS** → **orders container** (`172.18.0.2`): IPs can change, names stay stable.
5. **orders container** → **db container** (`jdbc:mysql://db:3306`): Private network traffic. The DB port is not exposed to the internet.
6. **orders container** (`using localhost:3306 instead?`): Inside a container, localhost is the container itself: connection refused. A very common first bug.

## Small example

```bash
docker network create shop
docker run -d --name db --network shop -e POSTGRES_PASSWORD=dev postgres:16
docker run -d --name orders --network shop \
  -e SPRING_DATASOURCE_URL=jdbc:postgresql://db:5432/postgres orders:1.4.2
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Port publishing

```bash
docker run -d -p 8080:8080 orders          # host 0.0.0.0:8080 → container 8080
docker run -d -p 127.0.0.1:5432:5432 postgres   # only reachable from the host itself
docker port orders
```
`EXPOSE` only documents; `-p` actually publishes (iptables DNAT rules).

### Debugging

```bash
docker network inspect shop
docker exec -it orders sh -c "nslookup db && nc -zv db 5432"
docker run --rm --network container:orders nicolaka/netshoot   # tools in the same netns
```

## Real project use

Every **backend microservice** is packed into a Docker image so it runs identically on a developer's laptop, CI runner, and production server.

## Common mistakes

- Skipping the basics of **Docker Networking** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Docker Networking** locally.
- Copying a snippet from the internet without checking how **Docker Networking** behaves under real production load.

## Interview corner

<details><summary>Why can't my app reach the database at localhost:5432?</summary>
Inside a container, localhost refers to that container. Use the database container's name on a shared user-defined network.
</details>

<details><summary>Default bridge vs user-defined bridge?</summary>
User-defined bridges provide automatic DNS resolution by container name and isolate groups of containers; the default bridge doesn't.
</details>

<details><summary>What does -p 8080:80 do?</summary>
Publishes container port 80 on host port 8080 via NAT rules, so external clients reach the container through the host.
</details>

## Quick revision

- **What it is:** Each container gets its own network namespace.
- User-defined bridge + container names for service-to-service.
- -p publishes ports; EXPOSE only documents.
- localhost inside a container is the container.
- Using `localhost` inside a container to reach another container (localhost is the container itself) → use the service/container name.

<details><summary>Quick comparison table (extra reference)</summary>

| Driver | Behaviour | Use |
|---|---|---|
| `bridge` (default `docker0`) | Private subnet + NAT to host | Single host, legacy default (no name DNS) |
| **User-defined bridge** | Same, plus **DNS by container name**, better isolation | Multi-container apps on one host (Compose does this) |
| `host` | Shares the host's network stack (no isolation, no port mapping) | Max performance, network tools |
| `none` | Loopback only | Isolated jobs |
| `overlay` | Spans multiple hosts (VXLAN) | Swarm; Kubernetes uses CNI plugins instead |
| `macvlan` | Container gets its own MAC/IP on the LAN | Legacy apps needing L2 presence |

</details>
