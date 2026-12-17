# Variables & Facts

> **Variables** customize playbooks per environment, group or host. **Facts** are variables Ansible discovers about each host (OS, IPs, memory). **register** saves a task's result for later tasks.

## Where variables live
```
inventory/
  group_vars/
    all.yml        # ntp_server: time.example.com
    web.yml        # app_port: 8080
  host_vars/
    web1.yml       # app_port: 9090
```
Simplified precedence (low → high): role defaults → inventory `group_vars/all` → `group_vars/<group>` → `host_vars` → play `vars` → role `vars` → `set_fact`/`register` → **extra vars `-e`** (always win).

## Facts
```yaml
- debug:
    msg: "{{ inventory_hostname }} runs {{ ansible_facts['distribution'] }} {{ ansible_facts['distribution_version'] }} with {{ ansible_facts['memtotal_mb'] }} MB"
```
`gather_facts: false` speeds up plays that don't need them; fact caching (Redis/json files) avoids re-gathering.

## register + conditionals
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

## Magic variables
`inventory_hostname`, `groups['web']`, `hostvars['db1']['ansible_host']`, `ansible_play_hosts`.

## Interview questions
<details><summary>How do you override a variable for one run?</summary>Pass it as an extra var: `-e app_version=1.5.0`. Extra vars have the highest precedence.</details>
<details><summary>What are facts?</summary>Information gathered from each host by the setup module at the start of a play (OS, network, hardware), available as ansible_facts.</details>

## Quick recap
group_vars/host_vars for per-env config, facts for host info, register + when for logic, -e beats everything.
