# Ansible Commands Cheat Sheet

> **Level:** Beginner · Ad-hoc commands, playbook flags, inventory checks, Galaxy, Vault and debugging, all in one page.

## In one line

Ad-hoc commands, playbook flags, inventory checks, Galaxy, Vault and debugging, all in one page.

## Real-life analogy

Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two seconds.

## Why it exists

- **Without it:** Without **Ansible Commands Cheat Sheet**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Ad-hoc commands, playbook flags, inventory checks, Galaxy, Vault and debugging, all in one page.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **ansible-playbook** → **--syntax-check / lint** (`site.yml --syntax-check; ansible-lint`): Catch mistakes without touching hosts.
2. **vault password** → **ansible-playbook** (`decrypt secrets in memory`): Decrypt secrets in memory
3. **ansible-playbook** → **web1** (`--check --diff --limit web1`): Dry run on one host: see exactly what would change.
4. **ansible-playbook** → **web1** (`real run --limit web1`): Canary host.
5. **ansible-playbook** → **all web hosts** (`run all (serial 1)`): Then the rest, one at a time.

## Small example

```bash
ansible-galaxy role init roles/nginx
ansible-galaxy install -r requirements.yml
ansible-galaxy collection install amazon.aws community.general
ansible-galaxy collection list
molecule test                                     # test a role in containers
ansible-lint site.yml
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Install & check

```bash
pipx install ansible-core   # or: pip install ansible
ansible --version
ansible-config dump --only-changed
ansible-doc -l | grep aws         # list modules
ansible-doc ansible.builtin.apt   # module docs + examples
```

## Real project use

When patching or configuring **20 Linux servers** in one shot, DevOps teams run this automatically.

## Common mistakes

- Skipping the basics of **Ansible Commands Cheat Sheet** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Ansible Commands Cheat Sheet** locally.
- Copying a snippet from the internet without checking how **Ansible Commands Cheat Sheet** behaves under real production load.

## Interview corner

<details><summary>How do you test a playbook safely before running it in production?</summary>
--syntax-check, ansible-lint, --check --diff against a limited host group, Molecule for roles, then roll out with serial.
</details>

<details><summary>Explain Ansible Commands Cheat Sheet in simple words.</summary>
Ad-hoc commands, playbook flags, inventory checks, Galaxy, Vault and debugging, all in one page. Think of it like this: Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two…
</details>

<details><summary>When would you use Ansible Commands Cheat Sheet in a real backend project?</summary>
When patching or configuring 20 Linux servers in one shot, DevOps teams run this automatically. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Ad-hoc commands, playbook flags, inventory checks, Galaxy, Vault and debugging, all in one page.
- ansible.builtin.debug: var=ansible_facts.distribution
- ansible.builtin.debug: msg="Port is {{ app_port }} on {{ inventory_hostname }}"
- ansible.builtin.assert:
- **Watch out:** Skipping the basics of Ansible Commands Cheat Sheet and jumping straight into advanced tuning before measuring.

## Full command reference

```bash
ansible-inventory -i inventory/ --graph
ansible-inventory -i inventory/aws_ec2.yml --list | jq
ansible all -i inventory/ --list-hosts
ansible web -m ping
```

```bash
ansible all -m ping
ansible web -a "uptime"
ansible web -m shell -a "df -h / | tail -1"
ansible web -b -m apt -a "name=nginx state=present update_cache=true"
ansible web -b -m service -a "name=nginx state=restarted"
ansible web -m copy -a "src=app.conf dest=/etc/app/app.conf mode=0644" -b
ansible db -m setup -a "filter=ansible_memtotal_mb"
ansible all -m reboot -b --limit web1
ansible web -f 20 -a "systemctl is-active orders"     # 20 parallel forks
```

```bash
ansible-playbook -i inventory/ site.yml
ansible-playbook site.yml --check --diff          # dry run with diffs
ansible-playbook site.yml --limit web1,web2       # subset of hosts
ansible-playbook site.yml --tags nginx            # only tagged tasks
ansible-playbook site.yml --skip-tags slow
ansible-playbook site.yml -e "app_version=1.5.0 env=prod"
ansible-playbook site.yml --start-at-task "Deploy config"
ansible-playbook site.yml --step                  # confirm each task
ansible-playbook site.yml --syntax-check
ansible-playbook site.yml --list-tasks
ansible-playbook site.yml --list-hosts
ansible-playbook site.yml -vvv                    # verbose (SSH details)
ansible-playbook site.yml --ask-become-pass
```

```bash
ansible-galaxy role init roles/nginx
ansible-galaxy install -r requirements.yml
ansible-galaxy collection install amazon.aws community.general
ansible-galaxy collection list
molecule test                                     # test a role in containers
ansible-lint site.yml
```

```bash
ansible-vault create group_vars/prod/vault.yml
ansible-vault edit group_vars/prod/vault.yml
ansible-vault view group_vars/prod/vault.yml
ansible-vault encrypt secrets.yml
ansible-vault decrypt secrets.yml
ansible-vault rekey group_vars/prod/vault.yml
ansible-vault encrypt_string 's3cr3t' --name db_password
ansible-playbook site.yml --ask-vault-pass
ansible-playbook site.yml --vault-password-file ~/.vault_pass
```

```yaml
- ansible.builtin.debug: var=ansible_facts.distribution
- ansible.builtin.debug: msg="Port is {{ app_port }} on {{ inventory_hostname }}"
- ansible.builtin.assert:
    that: [app_port | int > 1024]
```
