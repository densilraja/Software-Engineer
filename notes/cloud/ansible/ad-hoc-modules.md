# Ad-hoc Commands & Modules

> **Level:** Beginner · Modules are the building blocks of Ansible, each manages one kind of thing idempotently.

## In one line

Modules are the building blocks of Ansible: each manages one kind of thing idempotently.

## Real-life analogy

Think of Ansible like sending one clear checklist to 50 laptops at once so every single one gets configured identically.

## Why it exists

- **Without it:** Without **Ad-hoc Commands & Modules**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Modules are the building blocks of Ansible, each manages one kind of thing idempotently.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**First run**

1. **ad-hoc** → **apt module** (`state=present`): Ad-hoc runs one module against a host pattern.
2. **apt module** → **Installed?** (`is nginx installed?`): The module first inspects current state.
3. **Installed?** → **apt-get install** (`no → install`): No → install
4. **apt-get install** → **Result** (`CHANGED`): Something changed on the host.

**Second run**

5. **ad-hoc** → **apt module** (`same command`): Same command
6. **apt module** → **Installed?** (`is nginx installed?`): Is nginx installed?
7. **Installed?** → **Result** (`yes → SUCCESS (changed=false)`): Idempotent: no action, safe to run any number of times.
8. **shell module** → **Result** (`always CHANGED`): Shell/command can't know state, guard them with creates: or changed_when:.

## Small example

```bash
ansible all -m ping                                   # can we reach & run Python?
ansible web -m ansible.builtin.apt -a "name=nginx state=present" --become
ansible web -m ansible.builtin.service -a "name=nginx state=restarted" -b
ansible db -m ansible.builtin.shell -a "df -h /"      # quick look
ansible all -m setup -a "filter=ansible_distribution*" # gather facts
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Idempotency

Running the same module twice should change nothing the second time:
```
web1 | CHANGED => {"changed": true}   # first run: installed nginx
web1 | SUCCESS => {"changed": false}  # second run: already installed
```
`command`/`shell` always report changed: make them idempotent with `creates:`, `removes:` or `changed_when:`.
```yaml
- name: Init app DB once
  ansible.builtin.command: /opt/app/bin/init-db
  args: { creates: /opt/app/.db-initialized }
```

## Real project use

When patching or configuring **20 Linux servers** in one shot, DevOps teams run this automatically.

## Common mistakes

- Skipping the basics of **Ad-hoc Commands & Modules** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Ad-hoc Commands & Modules** locally.
- Copying a snippet from the internet without checking how **Ad-hoc Commands & Modules** behaves under real production load.

## Interview corner

<details><summary>Why prefer modules over shell?</summary>
Modules check current state and change only what's needed (idempotent), report changed accurately, and are portable. Shell commands blindly run every time.
</details>

<details><summary>When would you use an ad-hoc command?</summary>
One-off tasks: check uptime on all hosts, restart a service, gather facts, quick troubleshooting. Repeatable work goes into playbooks.
</details>

<details><summary>Explain Ad-hoc Commands & Modules in simple words.</summary>
Modules are the building blocks of Ansible: each manages one kind of thing idempotently. Think of it like this: Think of Ansible like sending one clear checklist to 50 laptops at once so every single one gets configured identically.
</details>

## Quick revision

- **What it is:** Modules are the building blocks of Ansible, each manages one kind of thing idempotently.
- name: Init app DB once
- **Watch out:** Skipping the basics of Ad-hoc Commands & Modules and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `state=present` and finishes at `always CHANGED`.
- **Remember the analogy:** Think of Ansible like sending one clear checklist to 50 laptops at once so every single one gets configured…

<details><summary>Quick comparison table (extra reference)</summary>

| Module | Does |
|---|---|
| `apt` / `dnf` / `package` | Install packages |
| `copy` / `template` | Put files on hosts |
| `file` | Directories, permissions, symlinks |
| `lineinfile` / `blockinfile` | Edit part of a file |
| `service` / `systemd` | Start, enable, restart |
| `user` / `group` | Accounts |
| `git`, `unarchive`, `get_url` | Fetch code/artifacts |
| `uri` | Call HTTP APIs |
| `command` / `shell` | Last resort |

</details>
