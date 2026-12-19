# Files, JSON, YAML and Errors

> **Level:** Intermediate · Config files in, reports out, and never crash with an ugly stack trace.

## In one line

Use `with open()` or `pathlib` for files, `json` and `yaml` for config, and `try / except / finally` to handle errors.

## Real-life analogy

`with open()` is borrowing a library book that is returned automatically when you leave, even if you trip on the way out.

## Why it exists

Scripts read configs and logs and must fail clearly when a file is missing or a call fails.

## How it works

```python
from pathlib import Path
import json, yaml   # pip install pyyaml

cfg = yaml.safe_load(Path("config.yaml").read_text())
with open("report.json", "w") as f:
    json.dump({"servers": cfg["servers"]}, f, indent=2)

for p in Path("/var/log/app").glob("*.log"):
    if p.stat().st_size > 100 * 1024 * 1024:
        print("big log:", p)

try:
    data = json.loads(Path("state.json").read_text())
except FileNotFoundError:
    data = {}
except json.JSONDecodeError as e:
    raise SystemExit(f"state.json is broken: {e}")
finally:
    print("done reading")
```

- `raise ValueError("bad input")` to signal an error.
- `sys.exit(1)` or `raise SystemExit(1)` so cron and CI see failure.
- Use the `logging` module instead of print for real scripts.

## Small example

```python
import logging
logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
log = logging.getLogger("backup")
log.info("starting backup")
log.error("upload failed", exc_info=True)
```

## Hands-on: more code and commands

```bash
pip install pyyaml
python3 -c 'import yaml,sys; print(yaml.safe_load(open(sys.argv[1])))' docker-compose.yml
python3 -m json.tool data.json      # pretty print JSON
```

## Real project use

Read an inventory YAML, check each host, write a JSON report and exit non zero if any check failed so Jenkins marks the job red.

## Common mistakes

- `yaml.load` without a safe loader on untrusted files.
- `except:` with nothing, which hides real bugs and even Ctrl+C.
- Forgetting the exit code, so failures look like success.

## Interview corner

<details><summary>Why use with open()?</summary>

It is a context manager: the file is closed automatically when the block ends, even if an exception happens inside it.
</details>

## Quick revision

- with open / pathlib, json.load/dump, yaml.safe_load.
- try / except specific errors / finally.
- logging module and non zero exit on failure.
