# Functions, Modules and Packages

> **Level:** Beginner · Split a script into reusable pieces and files.

## In one line

`def` creates a function, every `.py` file is a module you can import, and a folder of modules is a package.

## Real-life analogy

Functions are kitchen appliances, modules are drawers of appliances, packages are whole cupboards.

## Why it exists

Reuse, testing and readable scripts.

## How it works

```python
def check_port(host: str, port: int = 22, timeout: float = 2.0) -> bool:
    """Return True if the TCP port answers."""
    import socket
    try:
        with socket.create_connection((host, port), timeout=timeout):
            return True
    except OSError:
        return False

check_port("10.0.1.5")              # default port 22
check_port("10.0.1.5", port=443)    # keyword argument

def log(*args, **kwargs):           # any number of args
    print("LOG", args, kwargs)
```

- Type hints (`host: str`) are optional and not enforced at runtime, but help editors and mypy.
- `import os`, `from pathlib import Path`, `import mymodule as m`.
- `if __name__ == "__main__":` runs code only when the file is executed, not imported.

## Small example

```python
# netcheck.py
import sys

def check_port(host, port): ...

def main():
    host, port = sys.argv[1], int(sys.argv[2])
    print("open" if check_port(host, port) else "closed")

if __name__ == "__main__":
    main()
```

## Hands-on: more code and commands

```bash
python3 netcheck.py 10.0.1.5 22
python3 -m http.server 8000     # run a module as a script
python3 -m pydoc os.path         # read docs
```

Use `argparse` for real command line options:

```python
import argparse
p = argparse.ArgumentParser()
p.add_argument("host"); p.add_argument("--port", type=int, default=22)
a = p.parse_args()
```

## Real project use

A small `ops/` package with `aws.py`, `slack.py`, `checks.py`, reused by many cron scripts.

## Common mistakes

- Naming your file `json.py` or `requests.py`, which hides the real library.
- Code at the top level that runs on import.

## Interview corner

<details><summary>What do *args and **kwargs mean?</summary>

*args collects extra positional arguments into a tuple, **kwargs collects extra keyword arguments into a dict.
</details>

## Quick revision

- def with defaults and keyword args, type hints optional.
- File = module, folder = package.
- `if __name__ == "__main__":` and argparse.
