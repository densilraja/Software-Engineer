# Linux & Shell

> Almost every backend server, container and CI runner runs Linux. Mastering the filesystem, text pipes, permissions, processes, networking, systemd, SSH and bash turns debugging from guesswork into seconds.

## The Unix philosophy

Write small tools that do one thing well, read/write plain text streams (`stdin`, `stdout`, `stderr`), and chain them with pipes (`|`).

```bash
# Top 5 IPs hitting 500 errors in an NGINX log
grep ' 500 ' /var/log/nginx/access.log | awk '{print $1}' | sort | uniq -c | sort -rn | head -5
```

## Common pitfalls (watch out)

- **Watch out:** Never run `rm -rf /` or unquoted `rm -rf $DIR/*` (if $DIR is empty it evaluates to `/*`!). Always double-check paths and quote variables.

## Interview questions

<details><summary>What are the three standard streams in Linux?</summary>
stdin (fd 0, input), stdout (fd 1, normal output), and stderr (fd 2, error output). Redirect both with `> out.log 2>&1`.
</details>

## Quick recap

- Chain filters with `|`; redirect stdout with `>` / `>>`, stderr with `2>`.
- Always quote shell variables (`"$var"`) and start scripts with `set -euo pipefail`.
