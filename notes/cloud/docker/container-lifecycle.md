# Container Lifecycle

> Containers move through **created → running → paused → stopped (exited) → removed**. Knowing the commands, exit codes, signals and restart policies is essential for debugging.

## States and commands
```text
docker create ─► created ─► docker start ─► running ─► docker stop ─► exited ─► docker rm ─► removed
                                    │  ▲                     docker kill (SIGKILL)
                         docker pause │ docker unpause
                                      ▼
                                   paused
docker run = create + start
```

## Everyday commands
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

## Exit codes
| Code | Meaning |
|---|---|
| 0 | Clean exit |
| 1 / other | App error |
| 137 | Killed by SIGKILL (128+9): often **OOM killed** or stop timeout |
| 143 | Terminated by SIGTERM (128+15) |
| 125/126/127 | Docker error / not executable / command not found |
`docker inspect -f '{{.State.OOMKilled}}' orders` confirms OOM.

## Restart policies
| Policy | Behaviour |
|---|---|
| `no` (default) | Never restart |
| `on-failure[:5]` | Restart on non-zero exit, max retries |
| `always` | Always, including daemon restart |
| `unless-stopped` | Like always, unless you stopped it manually |
(In Kubernetes, the kubelet handles restarts instead.)

## PID 1 and signals
The app must handle SIGTERM for graceful shutdown; PID 1 also has to reap zombie children. Use exec-form ENTRYPOINT, or `docker run --init` (tini) for apps that spawn subprocesses.

## Ephemeral by design
Containers are cattle, not pets: anything written inside the container's writable layer is lost on removal. Store data in volumes or external services; configure via env vars.

## Interview questions
<details><summary>What does exit code 137 mean?</summary>The process was killed with SIGKILL, commonly by the OOM killer due to a memory limit or after a stop timeout.</details>
<details><summary>docker stop vs docker kill?</summary>stop sends SIGTERM and waits (default 10 s) before SIGKILL; kill sends SIGKILL (or a chosen signal) immediately.</details>
<details><summary>How do you debug a container that exits immediately?</summary>Check docker logs and docker inspect (exit code, OOMKilled), run it interactively with a shell entrypoint override, and verify the command and env.</details>

## Quick recap
- created → running → exited → removed (paused optional).
- logs, exec, inspect, stats for debugging; 137 = SIGKILL/OOM.
- Handle SIGTERM; choose restart policies; keep containers stateless.
