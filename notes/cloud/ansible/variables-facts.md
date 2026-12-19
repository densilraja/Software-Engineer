# Variables & Facts

> **Level:** Intermediate · Variables customize playbooks per environment, group or host.

## In one line

Variables customize playbooks per environment, group or host.

## Real-life analogy

Think of it like a printed birthday card template with blank lines for Name and Age: you reuse the same card and only swap the values per person.

## Why it exists

- **Without it:** Without **Variables & Facts**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Variables customize playbooks per environment, group or host.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Precedence**

1. **role defaults** → **Value used on web1** (`80`): Role defaults are the weakest.
2. **group_vars/all** → **Value used on web1** (`8000 overrides`): 8000 overrides
3. **group_vars/web** → **Value used on web1** (`8080 overrides`): More specific group wins over all.
4. **host_vars/web1** → **Value used on web1** (`9090 overrides`): Host_vars beat group_vars.
5. **-e app_port=7000** → **Value used on web1** (`7000 wins`): Extra vars always win, handy for one-off overrides in CI.

**Facts**

6. **facts (setup)** → **Value used on web1** (`gather at play start`): The setup module collects host details as ansible_facts.
7. **facts (setup)** → **when: Debian** (`os_family == Debian?`): Facts drive conditionals…
8. **when: Debian** (`apt on Ubuntu, dnf on RHEL`): …so one playbook handles different OS families.

## Small example

```yaml
# Minimal example: Variables & Facts
- debug:
    msg: "{{ inventory_hostname }} runs {{ ansible_facts['distribution'] }} {{ ansible_facts['distribution_version'] }} with {{ ansible_facts['memtotal_mb'] }} MB"
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Where variables live

```
inventory/
  group_vars/
    all.yml        # ntp_server: time.example.com
    web.yml        # app_port: 8080
  host_vars/
    web1.yml       # app_port: 9090
```
Simplified precedence (low → high): role defaults → inventory `group_vars/all` → `group_vars/<group>` → `host_vars` → play `vars` → role `vars` → `set_fact`/`register` → **extra vars `-e`** (always win).

### register + conditionals

```yaml
- name: Check app version
  ansible.builtin.command: /opt/app/bin/app --version
  register: app_ver
  changed_when: false
  failed_when: false

- name: Upgrade when old
  ansible.builtin.include_tasks: upgrade.yml
  when: app_ver.rc != 0 or app_ver.stdout is version('2.0', '<')

- name: Install on Debian family only
  ansible.builtin.apt: { name: chrony }
  when: ansible_facts['os_family'] == "Debian"
```

## Real project use

When patching or configuring **20 Linux servers** in one shot, DevOps teams run this automatically.

## Common mistakes

- Skipping the basics of **Variables & Facts** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Variables & Facts** locally.
- Copying a snippet from the internet without checking how **Variables & Facts** behaves under real production load.

## Interview corner

<details><summary>How do you override a variable for one run?</summary>
Pass it as an extra var: -e app_version=1.5.0. Extra vars have the highest precedence.
</details>

<details><summary>What are facts?</summary>
Information gathered from each host by the setup module at the start of a play (OS, network, hardware), available as ansible_facts.
</details>

<details><summary>Explain Variables & Facts in simple words.</summary>
Variables customize playbooks per environment, group or host. Think of it like this: Think of it like a printed birthday card template with blank lines for Name and Age: you reuse the same card and only swap the values per person.
</details>

## Quick revision

- **What it is:** Variables customize playbooks per environment, group or host.
- name: Check app version
- name: Upgrade when old
- name: Install on Debian family only
- **Watch out:** Skipping the basics of Variables & Facts and jumping straight into advanced tuning before measuring.
