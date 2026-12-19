# Python for DevOps

> **Level:** Beginner · The language of glue scripts, automation and cloud SDKs. Easy to read, batteries included.

## In one line

Python is an interpreted, dynamically typed language with a huge standard library, used in DevOps for automation, cloud scripts, tooling and Ansible modules.

## Real-life analogy

If Bash is a pocket knife, Python is a full toolbox: a bit more to carry, but it handles jobs that would turn a shell script into a mess.

## Why it exists

- Bash gets painful with JSON, HTTP calls, error handling and data structures.
- AWS (boto3), Azure, Kubernetes and most tools have first class Python SDKs.
- Ansible itself is written in Python.

## How it works

- You write `.py` files and run them with `python3 file.py`. No compile step.
- Indentation (4 spaces) defines blocks, not braces.
- Variables have no declared type; values do (`x = 5` then `x = "five"` is allowed).
- `pip` installs packages, `venv` isolates them per project.

Compared to Java:

| Java | Python |
| --- | --- |
| `int x = 5;` | `x = 5` |
| `List<String> l = new ArrayList<>();` | `l = []` |
| `Map<String,Integer>` | `d = {}` |
| `for (String s : list)` | `for s in items:` |
| `try { } catch (Exception e)` | `try: ... except Exception as e:` |
| `System.out.println` | `print()` |

## Small example

```python
import shutil

total, used, free = shutil.disk_usage("/")
pct = used / total * 100
print(f"Disk used: {pct:.1f}%")
if pct > 80:
    print("WARNING: disk almost full")
```

## Hands-on: more code and commands

```bash
python3 --version
python3 -c 'print(2 ** 10)'
python3            # interactive shell, exit() to quit
python3 disk.py
```

## Real project use

Health check scripts, log parsers, cleanup jobs for old AMIs and snapshots, Slack alerts, custom Ansible modules, small Flask or FastAPI tools.

## Common mistakes

- Mixing tabs and spaces.
- Installing packages globally with sudo pip.

## Interview corner

<details><summary>When would you pick Python over Bash?</summary>

When the script needs JSON or HTTP, real error handling, data structures, tests, or will grow past about 50 lines. Bash stays fine for short command glue.
</details>

## Quick revision

- Interpreted, dynamic, indentation matters.
- pip + venv for packages.
- Best for automation, cloud SDKs, parsing.
