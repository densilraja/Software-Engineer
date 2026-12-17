# Ad-hoc Commands & Modules

> **Modules** are the building blocks of Ansible — each manages one kind of thing idempotently. **Ad-hoc commands** run a single module against hosts without writing a playbook.

## Ad-hoc examples
```bash
ansible all -m ping                                   # can we reach & run Python?
ansible web -m ansible.builtin.apt -a "name=nginx state=present" --become
ansible web -m ansible.builtin.service -a "name=nginx state=restarted" -b
ansible db -m ansible.builtin.shell -a "df -h /"      # quick look
ansible all -m setup -a "filter=ansible_distribution*" # gather facts
```
Pattern → module (`-m`) → args (`-a`) → `-b` (become/sudo).

## Common modules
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

## Idempotency
Running the same module twice should change nothing the second time:
```
web1 | CHANGED => {"changed": true}   # first run: installed nginx
web1 | SUCCESS => {"changed": false}  # second run: already installed
```
`command`/`shell` always report changed — make them idempotent with `creates:`, `removes:` or `changed_when:`.
```yaml
- name: Init app DB once
  ansible.builtin.command: /opt/app/bin/init-db
  args: { creates: /opt/app/.db-initialized }
```

## Interview questions
<details><summary>Why prefer modules over shell?</summary>Modules check current state and change only what's needed (idempotent), report changed accurately, and are portable. Shell commands blindly run every time.</details>
<details><summary>When would you use an ad-hoc command?</summary>One-off tasks: check uptime on all hosts, restart a service, gather facts, quick troubleshooting. Repeatable work goes into playbooks.</details>

## Quick recap
Module = idempotent unit of work. Ad-hoc = one module now. Avoid shell unless guarded with creates/changed_when.
