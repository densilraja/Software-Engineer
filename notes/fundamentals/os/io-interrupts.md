# I/O, Interrupts & DMA

> **Level:** Intermediate · Devices are slow compared to the CPU.

## In one line

Devices are slow compared to the CPU.

## Real-life analogy

Think of the OS like a station master at a busy railway junction, keeping every train (process) on its track without collisions.

## Why it exists

- **Without it:** Without **I/O, Interrupts & DMA**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Devices are slow compared to the CPU.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Packet arrives**

1. **Network card** → **DMA engine** (`frame received`): The NIC has a packet for us.
2. **DMA engine** → **RAM ring buffer** (`write into ring buffer`): DMA copies bytes straight into memory; the CPU keeps doing other work.
3. **Network card** → **CPU** (`IRQ`): An interrupt tells the CPU the data is there.
4. **CPU** → **IRQ handler + TCP stack** (`run handler`): Top half acknowledges; the network stack processes TCP in a softirq.
5. **IRQ handler + TCP stack** → **epoll** (`socket 42 readable`): The socket is added to epoll's ready list.
6. **epoll** → **Event loop thread** (`epoll_wait returns [42]`): One thread learns which of thousands of sockets are ready.
7. **Event loop thread** → **RAM ring buffer** (`read(42) → no blocking`): Data is already there, so the read returns immediately.

**Blocking model**

8. **Event loop thread** → **IRQ handler + TCP stack** (`thread-per-connection read()`): In the blocking model each connection has its own thread.
9. **Event loop thread** (`thread sleeps`): Until data arrives, the thread holds a stack (~1 MB) doing nothing.
10. **IRQ handler + TCP stack** → **Event loop thread** (`data → wake thread`): Simple code, but 10k connections need 10k threads (or virtual threads).

## Small example

```text
NIC receives packet → raises IRQ → CPU saves state, jumps to handler (top half: ack, queue work)
→ softirq / bottom half processes protocol stack → wakes blocked reader → scheduler runs it
```

**Expected output:** Runs cleanly and confirms the expected behaviour for I/O, Interrupts & DMA.

## Hands-on: more code and commands

### Application I/O models

| Model | Behaviour | Example |
|---|---|---|
| **Blocking** | Thread sleeps until data is ready and copied | `InputStream.read()`, thread-per-request |
| **Non-blocking** | Returns immediately with EAGAIN if not ready | `O_NONBLOCK` sockets |
| **I/O multiplexing** | One thread waits on many fds: `select`, `poll`, **`epoll`** | Nginx, Netty, Node.js, Redis |
| Signal-driven | Kernel sends a signal when ready | Rare |
| **Asynchronous** | Kernel does the whole operation and notifies on completion | `io_uring`, Windows IOCP |

```text
epoll: register 10,000 sockets → epoll_wait() → returns only the ready ones → handle → loop
```

## Real project use

When a **production Spring Boot server** suddenly hits 100% CPU or runs out of RAM at 2 AM, this explains what the kernel is doing.

## Common mistakes

- Skipping the basics of **I/O, Interrupts & DMA** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **I/O, Interrupts & DMA** locally.
- Copying a snippet from the internet without checking how **I/O, Interrupts & DMA** behaves under real production load.

## Interview corner

<details><summary>Polling vs interrupts?</summary>
Polling wastes CPU while waiting but has minimal latency; interrupts free the CPU but each one has handling overhead.
</details>

<details><summary>What does DMA do?</summary>
Transfers blocks of data between a device and memory without CPU involvement, interrupting only when finished.
</details>

<details><summary>Why is epoll better than select?</summary>
select scans all fds each call and has a size limit; epoll keeps the interest list in the kernel and returns only ready fds, scaling to many connections.
</details>

## Quick revision

- **What it is:** Devices are slow compared to the CPU.
- Interrupts free the CPU; DMA frees it from copying.
- Blocking, non-blocking, multiplexing (epoll) and async I/O models.
- Zero-copy and event loops power high-throughput servers.
- **Buffer**: memory holding data in transit (speed mismatch, batching).

<details><summary>Quick comparison table (extra reference)</summary>

| Technique | How | When |
|---|---|---|
| **Polling** (busy-wait) | CPU repeatedly reads a status register | Very fast devices, very short waits (NVMe polling, DPDK) |
| **Interrupts** | Device signals the CPU when ready; handler runs | General case |
| **DMA** | DMA controller copies data between device and RAM, interrupts at the end | Disks, NICs: bulk transfers |

</details>
