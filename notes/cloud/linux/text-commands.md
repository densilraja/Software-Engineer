# File & Text Commands

> **Level:** Beginner · Master grep, find, awk, sed, sort, uniq and xargs — the daily power tools for searching codebases and slicing gigabyte log files.

## In one line

Master grep, find, awk, sed, sort, uniq and xargs — the daily power tools for searching codebases and slicing gigabyte log files.

## Real-life analogy

Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone—you do not memorize every number, you glance and dial in two seconds.

## Why it exists

- **Without it:** Without **File & Text Commands**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Master grep, find, awk, sed, sort, uniq and xargs — the daily power tools for searching codebases and slicing gigabyte log files.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **find** → **xargs -0** (`null-separated paths`): Find emits matching paths safely separated by NUL.
2. **xargs -0** → **gzip** (`gzip f1 f2 f3`): Xargs invokes gzip once per batch instead of once per file.
3. **Result**: The workflow finishes cleanly and returns the updated state to the caller.

## Small example

```bash
grep -rnI "NullPointerException" src/          # recursive, line numbers, skip binary
find /var/log -name "*.log" -mtime +7 -delete  # delete logs older than 7 days
awk -F',' '$3 > 100 {print $1, $3}' sales.csv  # filter CSV by column 3
sed -i 's/DEBUG/INFO/g' config.yml             # in-place text replace
find . -name "*.tmp" -print0 | xargs -0 rm     # safe xargs for filenames with spaces
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

When you **SSH into an EC2 server or inspect a Docker container** to debug a failing API, you run this directly.

## Common mistakes

- Skipping the basics of **File & Text Commands** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **File & Text Commands** locally.
- Copying a snippet from the internet without checking how **File & Text Commands** behaves under real production load.

## Interview corner

<details><summary>When do you use awk vs sed?</summary>
sed is a stream editor best for line-by-line substitution/deletion (s/a/b/g). awk is a field-aware language ideal for column extraction, filtering and summing.
</details>

<details><summary>Explain File & Text Commands in simple words.</summary>
Master grep, find, awk, sed, sort, uniq and xargs — the daily power tools for searching codebases and slicing gigabyte log files. Think of it like this: Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone—you do not memorize every number, you glance and dial in two…
</details>

<details><summary>When would you use File & Text Commands in a real backend project?</summary>
When you SSH into an EC2 server or inspect a Docker container to debug a failing API, you run this directly. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Master grep, find, awk, sed, sort, uniq and xargs — the daily power tools for searching codebases and slicing gigabyte log files.
- grep = match lines · find = locate files · awk = columns · sed = replace · xargs = pass stdin as args.
- Always use `find -print0 | xargs -0` when filenames might contain spaces, quotes or newlines.
- **Watch out:** Skipping the basics of File & Text Commands and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `null-separated paths` and finishes at `gzip f1 f2 f3`.
