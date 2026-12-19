# Processes & Signals

> **Level:** Beginner · Inspect running processes, find what is hogging CPU/RAM or holding a port, and stop services gracefully with SIGTERM before resorting to SIGKILL.

## In one line

Inspect running processes, find what is hogging CPU/RAM or holding a port, and stop services gracefully with SIGTERM before resorting to SIGKILL.

## Real-life analogy

Think of a restaurant kitchen: the chefs are CPU cores, the orders are threads, and the counter space is RAM.

## Why it exists

- **Without it:** Without **Processes & Signals**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Inspect running processes, find what is hogging CPU/RAM or holding a port, and stop services gracefully with SIGTERM before resorting to SIGKILL.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **Operator** → **order-service** (`kill -15 (SIGTERM)`): The app stops taking new requests and finishes the 9 orders being placed.
2. **order-service** (`exit 0`): It closes the database pool and exits cleanly.
3. **Kernel** → **order-service** (`kill -9 only if stuck`): SIGKILL is the last resort after the grace period. Any orders still in progress would fail.

## Small example

```bash
ps aux | grep java                 # find Java PID
top -H -p <pid>                    # threads inside one process
ss -tulpn | grep :8080             # which PID owns port 8080
kill -15 <pid>                     # SIGTERM: graceful shutdown (default)
kill -9 <pid>                      # SIGKILL: immediate, cannot be caught
nohup java -jar app.jar > app.log 2>&1 &  # keep running after logout
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

When you **SSH into an EC2 server or inspect a Docker container** to debug a failing API, you run this directly.

## Common mistakes

- Always try `kill -15` (SIGTERM) first so the app can finish in-flight requests and flush buffers. Use `kill -9` only if it hangs.
- Skipping the basics of **Processes & Signals** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Processes & Signals** locally.

## Interview corner

<details><summary>What is the difference between a zombie process and an orphan process?</summary>
An orphan's parent died (it gets adopted by PID 1). A zombie finished executing, but its parent hasn't read its exit status yet via wait().
</details>

<details><summary>Explain Processes & Signals in simple words.</summary>
Inspect running processes, find what is hogging CPU/RAM or holding a port, and stop services gracefully with SIGTERM before resorting to SIGKILL. Think of it like this: Think of a restaurant kitchen: the chefs are CPU cores, the orders are threads, and the counter space is RAM.
</details>

<details><summary>When would you use Processes & Signals in a real backend project?</summary>
When you SSH into an EC2 server or inspect a Docker container to debug a failing API, you run this directly. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Inspect running processes, find what is hogging CPU/RAM or holding a port, and stop services gracefully with SIGTERM before resorting to SIGKILL.
- SIGTERM (15) = polite exit. SIGKILL (9) = instant kill. SIGHUP (1) = reload config.
- Use `ps aux`, `top`/`htop`, and `ss -tulpn` / `lsof -i :PORT`.
- Always try `kill -15` (SIGTERM) first so the app can finish in-flight requests and flush buffers. Use `kill -9` only if it hangs.
- **Watch out:** Always try kill -15 (SIGTERM) first so the app can finish in-flight requests and flush buffers.
