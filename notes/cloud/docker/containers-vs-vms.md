# Containers vs VMs

> **Level:** Beginner · A virtual machine virtualises hardware and runs a full guest OS.

## In one line

A virtual machine virtualises hardware and runs a full guest OS.

## Real-life analogy

A VM is like renting a whole independent bungalow with its own water tank and generator (full guest OS). A container is like a flat inside an apartment sharing the building's plumbing (host kernel).

## Why it exists

- **Without it:** Without **Containers vs VMs**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A virtual machine virtualises hardware and runs a full guest OS.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **docker CLI** → **dockerd** (`POST /containers/create`): The CLI calls the Docker API.
2. **dockerd** → **containerd** (`pull image, create task`): containerd manages images and containers.
3. **containerd** → **runc** (`OCI bundle`): runc does the low level work.
4. **runc** → **Namespaces** (`new namespaces`): The process gets its own process list, network and filesystem view.
5. **runc** → **cgroups** (`apply limits`): 1 CPU and 512 MB, enforced by the kernel.
6. **runc** → **nginx process** (`exec java -jar app.jar`): Starts in milliseconds; there is no OS to boot, unlike a VM that takes a minute.
7. **nginx process** → **Host kernel** (`same host kernel`): All containers share one kernel. That is why 20 fit where 3 VMs would.

## Small example

```bash
docker run -d --name api --memory 512m --cpus 1 nginx
docker top api          # it's a normal process on the host
cat /sys/fs/cgroup/…/memory.max
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Side by side

```text
VMs                                   Containers
┌──────┐┌──────┐┌──────┐               ┌──────┐┌──────┐┌──────┐
│ App  ││ App  ││ App  │               │ App  ││ App  ││ App  │
│ Libs ││ Libs ││ Libs │               │ Libs ││ Libs ││ Libs │
│GuestOS│GuestOS│GuestOS│              └──────┘└──────┘└──────┘
└──────┘└──────┘└──────┘               container runtime (containerd/runc)
      hypervisor                        host OS kernel (shared)
      hardware                          hardware
```
| | VM | Container |
|---|---|---|
| Isolation | Strong (separate kernel) | Process-level (shared kernel) |
| Size | GBs | MBs |
| Boot | Seconds–minutes | Milliseconds |
| Density | Tens per host | Hundreds per host |
| OS | Any guest OS | Same kernel family as host (Linux containers need Linux kernel) |

### Try it yourself

```bash
docker version                          # client + server (daemon) versions
docker info                             # storage driver, cgroup version, number of containers
docker run --rm hello-world             # pull, create, run, remove
docker run -it --rm alpine:3.20 sh      # interactive shell in a tiny Linux userland
  cat /etc/os-release; ps aux; exit
docker run -d --name web -p 8081:80 nginx:1.27
docker stats --no-stream                # live CPU / memory per container
ps aux | grep nginx                     # on Linux hosts the container is a normal host process
docker inspect web --format '{{.State.Pid}}'
sudo ls /proc/$(docker inspect web --format '{{.State.Pid}}')/ns   # its namespaces
docker rm -f web
```

## Real project use

Every **backend microservice** is packed into a Docker image so it runs identically on a developer's laptop, CI runner, and production server.

## Common mistakes

- Skipping the basics of **Containers vs VMs** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Containers vs VMs** locally.
- Copying a snippet from the internet without checking how **Containers vs VMs** behaves under real production load.

## Interview corner

<details><summary>Why do containers start faster than VMs?</summary>
No OS boot: the runtime just creates namespaces and cgroups and starts a process on the already-running kernel.
</details>

<details><summary>What are namespaces and cgroups?</summary>
Namespaces control what a process can see (PIDs, network, mounts); cgroups control how much it can use (CPU, memory, I/O).
</details>

<details><summary>Is a container as secure as a VM?</summary>
No, it shares the host kernel, so a kernel exploit can escape; use hardening (non-root, seccomp) or sandboxed runtimes/microVMs for untrusted code.
</details>

## Quick revision

- **What it is:** A virtual machine virtualises hardware and runs a full guest OS.
- VM = virtual hardware + guest OS; container = isolated process.
- Namespaces isolate, cgroups limit.
- Docker → containerd → runc; OCI images run anywhere.
- Containers: microservices, CI jobs, consistent dev environments, high density.

<details><summary>Quick comparison table (extra reference)</summary>

| | VM | Container |
|---|---|---|
| Isolation | Strong (separate kernel) | Process-level (shared kernel) |
| Size | GBs | MBs |
| Boot | Seconds–minutes | Milliseconds |
| Density | Tens per host | Hundreds per host |
| OS | Any guest OS | Same kernel family as host (Linux containers need Linux kernel) |

</details>
