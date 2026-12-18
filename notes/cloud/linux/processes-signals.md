# Processes & Signals

> Inspect running processes, find what is hogging CPU/RAM or holding a port, and stop services gracefully with SIGTERM before resorting to SIGKILL.

## Runnable example

```bash
ps aux | grep java                 # find Java PID
top -H -p <pid>                    # threads inside one process
ss -tulpn | grep :8080             # which PID owns port 8080
kill -15 <pid>                     # SIGTERM: graceful shutdown (default)
kill -9 <pid>                      # SIGKILL: immediate, cannot be caught
nohup java -jar app.jar > app.log 2>&1 &  # keep running after logout
```

## Common pitfalls (watch out)

- **Watch out:** Always try `kill -15` (SIGTERM) first so the app can finish in-flight requests and flush buffers. Use `kill -9` only if it hangs.

## Interview questions

<details><summary>What is the difference between a zombie process and an orphan process?</summary>
An orphan's parent died (it gets adopted by PID 1). A zombie finished executing, but its parent hasn't read its exit status yet via wait().
</details>

## Quick recap

- SIGTERM (15) = polite exit. SIGKILL (9) = instant kill. SIGHUP (1) = reload config.
- Use `ps aux`, `top`/`htop`, and `ss -tulpn` / `lsof -i :PORT`.
