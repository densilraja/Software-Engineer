# Virtual Environments and pip

> **Level:** Beginner · Each project gets its own folder of packages so versions never clash.

## In one line

`python3 -m venv .venv` makes an isolated environment, `pip install` adds packages into it, and `requirements.txt` pins them.

## Real-life analogy

Each project gets its own lunch box instead of everyone eating from one shared fridge.

## Why it exists

- Ubuntu 24.04 blocks `pip install` into the system Python (PEP 668, "externally managed environment").
- Two projects may need different versions of the same library.

## How it works

```bash
sudo apt install -y python3-venv python3-pip
python3 -m venv .venv
source .venv/bin/activate          # prompt shows (.venv)
pip install requests boto3
pip freeze > requirements.txt
deactivate
# on another machine
python3 -m venv .venv && . .venv/bin/activate && pip install -r requirements.txt
```

Tools you will meet: `pipx` (install CLI tools in their own venv), `uv` and `poetry` (faster or richer dependency managers).

## Small example

```text
# requirements.txt
requests==2.32.3
boto3==1.35.0
pyyaml==6.0.2
```

## Hands-on: more code and commands

```bash
which python                       # inside venv: .venv/bin/python
pip list --outdated
pipx install ansible-core
.venv/bin/python script.py         # run without activating (handy in cron)
```

## Real project use

Cron line: `0 2 * * * /opt/ops/.venv/bin/python /opt/ops/backup.py >> /var/log/backup.log 2>&1`.
In Docker: `RUN pip install --no-cache-dir -r requirements.txt` on a `python:3.12-slim` image.

## Common mistakes

- `sudo pip install`, breaking system tools.
- Committing `.venv/` to git: add it to .gitignore.

## Interview corner

<details><summary>Why do you get "externally-managed-environment" on Ubuntu 24.04?</summary>

The OS Python is managed by apt, so pip refuses to change it. Use a venv, pipx, or apt packages instead of --break-system-packages.
</details>

## Quick revision

- python3 -m venv .venv, source activate, pip install, pip freeze.
- requirements.txt pins versions.
- Use the venv's python in cron.
