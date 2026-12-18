# File & Text Commands

> Master grep, find, awk, sed, sort, uniq and xargs — the daily power tools for searching codebases and slicing gigabyte log files.

## Runnable example

```bash
grep -rnI "NullPointerException" src/          # recursive, line numbers, skip binary
find /var/log -name "*.log" -mtime +7 -delete  # delete logs older than 7 days
awk -F',' '$3 > 100 {print $1, $3}' sales.csv  # filter CSV by column 3
sed -i 's/DEBUG/INFO/g' config.yml             # in-place text replace
find . -name "*.tmp" -print0 | xargs -0 rm     # safe xargs for filenames with spaces
```

## Common pitfalls (watch out)

- **Watch out:** Always use `find -print0 | xargs -0` when filenames might contain spaces, quotes or newlines.

## Interview questions

<details><summary>When do you use `awk` vs `sed`?</summary>
`sed` is a stream editor best for line-by-line substitution/deletion (`s/a/b/g`). `awk` is a field-aware language ideal for column extraction, filtering and summing.
</details>

## Quick recap

- grep = match lines · find = locate files · awk = columns · sed = replace · xargs = pass stdin as args.
