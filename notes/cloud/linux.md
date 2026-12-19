# Linux & Shell

> **Level:** Beginner · Almost every backend server, container and CI runner runs Linux.

## In one line

Almost every backend server, container and CI runner runs Linux.

## Real-life analogy

Linux is the quiet engine under the hood of the internet. The terminal lets you talk to that engine directly in two-word commands instead of clicking through ten menus.

## Why it exists

- **Without it:** Without **Linux & Shell**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Almost every backend server, container and CI runner runs Linux.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **access.log** → **grep ' 500 '** (`stream lines`): On the order-service server, grep reads the 2 GB log line by line, without loading it into memory.
2. **grep ' 500 '** → **awk '{print $1}'** (`only 500 errors`): grep ' 500 ' keeps 41,000 lines; awk prints just the client IP column.
3. **awk '{print $1}'** → **sort | uniq -c** (`sort, uniq -c, sort -rn, head -5`): One IP made 38,000 of them. It is a broken partner integration in a retry loop.

## Small example

```bash
# Top 5 IPs hitting 500 errors in an NGINX log
grep ' 500 ' /var/log/nginx/access.log | awk '{print $1}' | sort | uniq -c | sort -rn | head -5
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

When you **SSH into an EC2 server or inspect a Docker container** to debug a failing API, you run this directly.

## Common mistakes

- Never run `rm -rf /` or unquoted `rm -rf $DIR/*` (if $DIR is empty it evaluates to `/*`!). Always double-check paths and quote variables.
- Skipping the basics of **Linux & Shell** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Linux & Shell** locally.

## Interview corner

<details><summary>What are the three standard streams in Linux?</summary>
stdin (fd 0, input), stdout (fd 1, normal output), and stderr (fd 2, error output). Redirect both with > out.log 2>&1.
</details>

<details><summary>Explain Linux & Shell in simple words.</summary>
Almost every backend server, container and CI runner runs Linux. Think of it like this: Linux is the quiet engine under the hood of the internet.
</details>

<details><summary>When would you use Linux & Shell in a real backend project?</summary>
When you SSH into an EC2 server or inspect a Docker container to debug a failing API, you run this directly. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Almost every backend server, container and CI runner runs Linux.
- Chain filters with `|`; redirect stdout with `>` / `>>`, stderr with `2>`.
- Always quote shell variables (`"$var"`) and start scripts with `set -euo pipefail`.
- Never run `rm -rf /` or unquoted `rm -rf $DIR/*` (if $DIR is empty it evaluates to `/*`!). Always double-check paths and quote variables.
- **Watch out:** Never run rm -rf / or unquoted rm -rf $DIR/ (if $DIR is empty it evaluates to /!).
