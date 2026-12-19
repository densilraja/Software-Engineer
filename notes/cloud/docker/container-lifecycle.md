# Container Lifecycle

> **Level:** Beginner · Containers move through created → running → paused → stopped (exited) → removed.

## In one line

Containers move through created → running → paused → stopped (exited) → removed.

## Real-life analogy

Think of Docker like a sealed tiffin box: your app and everything it needs travel together so it tastes the same on every machine.

## Why it exists

- **Without it:** Without **Container Lifecycle**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Containers move through created → running → paused → stopped (exited) → removed.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Normal**

1. **created** → **running** (`docker start`): docker run is create plus start.
2. **logs / exec** → **running** (`docker logs -f`): Read what it prints, or exec in to look around.
3. **running** → **paused** (`docker pause`): Processes are frozen; unpause resumes.
4. **running** → **exited** (`docker stop: SIGTERM, exit 143`): order-service finishes the orders in progress and stops cleanly.
5. **exited** → **removed** (`docker rm`): The writable layer is deleted. Keep data in volumes.

**Out of memory at dinner rush**

6. **running** (`heap grows past 512 MB limit`): A memory leak plus Friday traffic hits the container limit.
7. **running** → **exited** (`killed, exit 137`): SIGKILL: no graceful shutdown. Orders in flight fail.
8. **Restart policy** → **running** (`restart (attempt 1 of 5)`): The restart policy brings it back. Then fix the cause: memory limit and -XX:MaxRAMPercentage.

## Small example

```bash
docker run -d --name orders -p 8080:8080 -e SPRING_PROFILES_ACTIVE=dev orders:1.4.2
docker ps -a                        # running + stopped
docker logs -f --tail 100 orders    # stdout/stderr
docker exec -it orders sh           # shell inside (if the image has one)
docker inspect orders               # full config, IP, mounts, state
docker stats                        # live CPU/mem
docker stop orders                  # SIGTERM, then SIGKILL after 10 s (-t to change)
docker rm -f orders
docker run --rm -it alpine sh       # throwaway container
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### States and commands

```text
docker create ─► created ─► docker start ─► running ─► docker stop ─► exited ─► docker rm ─► removed
                                    │  ▲                     docker kill (SIGKILL)
                         docker pause │ docker unpause
                                      ▼
                                   paused
docker run = create + start
```

## Real project use

Every **backend microservice** is packed into a Docker image so it runs identically on a developer's laptop, CI runner, and production server.

## Common mistakes

- Skipping the basics of **Container Lifecycle** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Container Lifecycle** locally.
- Copying a snippet from the internet without checking how **Container Lifecycle** behaves under real production load.

## Interview corner

<details><summary>What does exit code 137 mean?</summary>
The process was killed with SIGKILL, commonly by the OOM killer due to a memory limit or after a stop timeout.
</details>

<details><summary>docker stop vs docker kill?</summary>
stop sends SIGTERM and waits (default 10 s) before SIGKILL; kill sends SIGKILL (or a chosen signal) immediately.
</details>

<details><summary>How do you debug a container that exits immediately?</summary>
Check docker logs and docker inspect (exit code, OOMKilled), run it interactively with a shell entrypoint override, and verify the command and env.
</details>

## Quick revision

- **What it is:** Containers move through created → running → paused → stopped (exited) → removed.
- created → running → exited → removed (paused optional).
- logs, exec, inspect, stats for debugging; 137 = SIGKILL/OOM.
- Handle SIGTERM; choose restart policies; keep containers stateless.
- **Watch out:** Skipping the basics of Container Lifecycle and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Code | Meaning |
|---|---|
| 0 | Clean exit |
| 1 / other | App error |
| 137 | Killed by SIGKILL (128+9): often **OOM killed** or stop timeout |
| 143 | Terminated by SIGTERM (128+15) |
| 125/126/127 | Docker error / not executable / command not found |

</details>
