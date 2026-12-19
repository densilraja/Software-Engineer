# Syntax, Types and Control Flow

> **Level:** Beginner · Enough Python to read and write any small script.

## In one line

Python has int, float, str, bool and None, f-strings for formatting, and `if`, `for` and `while` blocks marked by indentation.

## Real-life analogy

Writing a recipe: each step indented under the heading it belongs to.

## Why it exists

Every script is built from these pieces.

## How it works

```python
name = "web-01"            # str
cpus = 4                   # int
load = 0.75                # float
healthy = True             # bool
owner = None               # nothing

print(f"{name} has {cpus} CPUs, load {load:.0%}")
print(name.upper(), name.split("-"), len(name), "web" in name)

if load > 0.9:
    status = "critical"
elif load > 0.7:
    status = "warning"
else:
    status = "ok"

for i in range(3):          # 0, 1, 2
    print("check", i)

retries = 0
while retries < 3:
    retries += 1
```

- Comparison: `==`, `!=`, `<`; logic: `and`, `or`, `not`.
- Truthy: empty string, 0, empty list and None are false.
- `int("42")`, `str(42)`, `float("1.5")` convert types.
- Ternary: `x = "up" if healthy else "down"`.

## Small example

```python
servers = ["web-01", "web-02", "db-01"]
for s in servers:
    role = "database" if s.startswith("db") else "web"
    print(f"{s:8} -> {role}")
```

## Hands-on: more code and commands

```bash
python3 -i script.py     # run then stay in the shell to inspect variables
python3 -m py_compile script.py   # syntax check only
```

## Real project use

Reading environment values and deciding what to do: `env = os.getenv("ENV", "dev")`.

## Common mistakes

- `=` instead of `==` in conditions (Python raises a SyntaxError).
- Comparing to None with `==` instead of `is None`.

## Interview corner

<details><summary>Is Python strongly or weakly typed?</summary>

Strongly and dynamically typed: types are checked at runtime and Python will not silently add a string to an int ("1" + 1 raises TypeError).
</details>

## Quick revision

- f"{x}" formatting, if/elif/else, for in range, while.
- Empty things are falsy. `is None` for None checks.
