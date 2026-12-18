# Bash Scripting Basics

> **Level:** Intermediate · Write safe, readable automation scripts with strict mode, quoted variables, conditionals, loops and functions.

## In one line

Write safe, readable automation scripts with strict mode, quoted variables, conditionals, loops and functions.

## Real-life analogy

Think of the Linux shell like a chef's sharp knife: a few short moves get work done faster than clicking through ten menus.

## Why it exists

- **Without it:** Without **Bash Scripting Basics**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Write safe, readable automation scripts with strict mode, quoted variables, conditionals, loops and functions.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **script.sh** → **for loop** (`start`): Strict mode armed before iterating.
2. **for loop** → **check_url()** (`call with "$u"`): Quoted variable prevents word splitting.
3. **check_url()** → **exit code** (`0 OK`): Exits 0 if all URLs respond 2xx.

## Small example

```bash
#!/usr/bin/env bash
set -euo pipefail   # exit on error, unset var, or failed pipe

check_url() {
  local url="$1"
  if curl -fsS --max-time 3 "$url" >/dev/null; then
    echo "OK: $url"
  else
    echo "FAIL: $url" >&2
    return 1
  fi
}

for u in "https://example.com" "https://github.com"; do
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

When you **SSH into an EC2 server or inspect a Docker container** to debug a failing API, you run this directly.

## Common mistakes

- Skipping the basics of **Bash Scripting Basics** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Bash Scripting Basics** locally.
- Copying a snippet from the internet without checking how **Bash Scripting Basics** behaves under real production load.

## Interview corner

<details><summary>What does set -euo pipefail do?</summary>
-e exits on non-zero status; -u treats unset variables as errors; -o pipefail makes a pipeline fail if ANY command in it fails (not just the last one).
</details>

<details><summary>Explain Bash Scripting Basics in simple words.</summary>
Write safe, readable automation scripts with strict mode, quoted variables, conditionals, loops and functions. Think of it like this: Think of the Linux shell like a chef's sharp knife, a few short moves get work done faster than clicking through ten menus.
</details>

<details><summary>When would you use Bash Scripting Basics in a real backend project?</summary>
When you SSH into an EC2 server or inspect a Docker container to debug a failing API, you run this directly. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Write safe, readable automation scripts with strict mode, quoted variables, conditionals, loops and functions.
- Shebang: #!/usr/bin/env bash · Strict mode: set -euo pipefail · Quote: "$var".
- Check scripts with `shellcheck script.sh`.
- Always start production bash scripts with `set -euo pipefail` - otherwise a failing command or typo in a variable name silently continues!
- **Watch out:** Skipping the basics of Bash Scripting Basics and jumping straight into advanced tuning before measuring.
