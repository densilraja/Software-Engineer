# Containers vs VMs

> A **virtual machine** virtualises hardware and runs a full guest OS. A **container** is just an isolated **process** on the host's kernel, isolated with Linux **namespaces** and limited with **cgroups**. That's why containers start in milliseconds and use megabytes, not gigabytes.

## Side by side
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

## Linux building blocks
| Mechanism | Isolates / limits |
|---|---|
| PID namespace | Container sees its own process tree (app is PID 1) |
| NET namespace | Own interfaces, IPs, ports, routing |
| MNT namespace | Own filesystem view (image layers) |
| UTS, IPC, USER namespaces | Hostname, IPC, uid mapping |
| **cgroups** | CPU, memory, I/O, PIDs limits and accounting |
| capabilities, seccomp, AppArmor/SELinux | Restrict privileged operations and syscalls |
| overlayfs | Layered copy-on-write filesystem |

```bash
docker run -d --name api --memory 512m --cpus 1 nginx
docker top api          # it's a normal process on the host
cat /sys/fs/cgroup/…/memory.max
```

## The tooling stack
Docker CLI → dockerd → **containerd** → **runc** (OCI runtime) creates the namespaces/cgroups. Kubernetes talks to containerd/CRI-O directly. Images follow the **OCI** standard, so any runtime can run them.

## When to use which
- Containers: microservices, CI jobs, consistent dev environments, high density.
- VMs: strong multi-tenant isolation, different OS kernels, legacy apps. Often both: containers on VMs (EKS nodes). MicroVMs (Firecracker) blend the two for Lambda/Fargate.

## Try it yourself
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

## Interview questions
<details><summary>Why do containers start faster than VMs?</summary>No OS boot: the runtime just creates namespaces and cgroups and starts a process on the already-running kernel.</details>
<details><summary>What are namespaces and cgroups?</summary>Namespaces control what a process can see (PIDs, network, mounts); cgroups control how much it can use (CPU, memory, I/O).</details>
<details><summary>Is a container as secure as a VM?</summary>No, it shares the host kernel, so a kernel exploit can escape; use hardening (non-root, seccomp) or sandboxed runtimes/microVMs for untrusted code.</details>

## Quick recap
- VM = virtual hardware + guest OS; container = isolated process.
- Namespaces isolate, cgroups limit.
- Docker → containerd → runc; OCI images run anywhere.
