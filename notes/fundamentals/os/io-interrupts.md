# I/O, Interrupts & DMA

> Devices are slow compared to the CPU. The OS uses **interrupts** so the CPU needn't wait, **DMA** so the CPU needn't copy every byte, and offers applications several **I/O models** from blocking to fully asynchronous.

## Talking to devices
| Technique | How | When |
|---|---|---|
| **Polling** (busy-wait) | CPU repeatedly reads a status register | Very fast devices, very short waits (NVMe polling, DPDK) |
| **Interrupts** | Device signals the CPU when ready; handler runs | General case |
| **DMA** | DMA controller copies data between device and RAM, interrupts at the end | Disks, NICs: bulk transfers |

## Interrupt handling
```text
NIC receives packet → raises IRQ → CPU saves state, jumps to handler (top half: ack, queue work)
→ softirq / bottom half processes protocol stack → wakes blocked reader → scheduler runs it
```
Too many interrupts (e.g. 1M packets/s) → **interrupt coalescing**, NAPI polling in Linux.

## Application I/O models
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

## Buffering, caching, spooling
- **Buffer**: memory holding data in transit (speed mismatch, batching).
- **Cache**: copy of data for faster repeated access (page cache).
- **Spool**: queue for a device that can serve one job at a time (printer).

## Zero copy
Normal `read` + `write` to send a file copies disk → kernel → user → kernel → NIC. `sendfile` keeps data in the kernel (and DMA does the rest). Kafka and Nginx rely on it.

## Real-world view
Thread-per-request servers block per connection; event-loop servers (Netty, Nginx, Redis) use epoll to serve tens of thousands of connections with few threads. Java virtual threads give blocking-style code with epoll-like efficiency.

## Interview questions
<details><summary>Polling vs interrupts?</summary>Polling wastes CPU while waiting but has minimal latency; interrupts free the CPU but each one has handling overhead.</details>
<details><summary>What does DMA do?</summary>Transfers blocks of data between a device and memory without CPU involvement, interrupting only when finished.</details>
<details><summary>Why is epoll better than select?</summary>select scans all fds each call and has a size limit; epoll keeps the interest list in the kernel and returns only ready fds, scaling to many connections.</details>

## Quick recap
- Interrupts free the CPU; DMA frees it from copying.
- Blocking, non-blocking, multiplexing (epoll) and async I/O models.
- Zero-copy and event loops power high-throughput servers.
