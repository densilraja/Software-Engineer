# Bash Scripting Basics

> Write safe, readable automation scripts with strict mode, quoted variables, conditionals, loops and functions.

## Runnable example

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
  check_url "$u"
done
```

## Common pitfalls (watch out)

- **Watch out:** Always start production bash scripts with `set -euo pipefail` — otherwise a failing command or typo in a variable name silently continues!

## Interview questions

<details><summary>What does `set -euo pipefail` do?</summary>
`-e` exits on non-zero status; `-u` treats unset variables as errors; `-o pipefail` makes a pipeline fail if ANY command in it fails (not just the last one).
</details>

## Quick recap

- Shebang: #!/usr/bin/env bash · Strict mode: set -euo pipefail · Quote: "$var".
- Check scripts with `shellcheck script.sh`.
