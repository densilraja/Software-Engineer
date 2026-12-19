# Playbooks

> **Level:** Beginner · A playbook is a YAML list of plays.

## In one line

A playbook is a YAML list of plays.

## Real-life analogy

Think of Ansible like sending one clear checklist to 50 laptops at once so every single one gets configured identically.

## Why it exists

- **Without it:** Without **Playbooks**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A playbook is a YAML list of plays.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Linear**

1. **site.yml** → **task 1** (`task 1`): Tasks run in order.
2. **task 1** → **web1** (`all hosts in parallel`): Task 1 runs on web1, web2, web3 before task 2 starts anywhere.
3. **site.yml** → **task 2** (`task 2`): Task 2
4. **task 2** → **web2** (`all hosts`): All hosts
5. **site.yml** → **task 3** (`task 3`): Task 3
6. **task 3** → **PLAY RECAP** (`summary per host`): Ok / changed / unreachable / failed / skipped.

**serial: 1**

7. **Load balancer** → **web1** (`drain web1`): Delegate_to: lb1 removes web1 from rotation.
8. **site.yml** → **web1** (`whole play on web1`): All tasks run on just one host…
9. **Load balancer** → **web1** (`add web1 back`): …then it rejoins the LB.
10. **site.yml** → **web2** (`next: web2`): Repeat host by host, no downtime.
11. **site.yml** → **web3** (`then web3`): Max_fail_percentage stops the rollout if hosts fail.

## Small example

```bash
ansible-playbook -i inventory site.yml
ansible-playbook site.yml --check --diff       # dry run with file diffs
ansible-playbook site.yml --limit web1 --tags nginx
ansible-playbook site.yml --start-at-task "Deploy site config"
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Example

```yaml
# site.yml
- name: Configure web servers
  hosts: web
  become: true
  vars:
    app_port: 8080
  tasks:
    - name: Install nginx
      ansible.builtin.apt:
        name: nginx
        state: present
        update_cache: true

    - name: Deploy site config
      ansible.builtin.template:
        src: nginx.conf.j2
        dest: /etc/nginx/sites-enabled/app.conf
      notify: Reload nginx

    - name: Ensure nginx running
      ansible.builtin.service: { name: nginx, state: started, enabled: true }

  handlers:
    - name: Reload nginx
      ansible.builtin.service: { name: nginx, state: reloaded }
```

### Rolling deploy pattern

```yaml
- hosts: web
  serial: 1
  pre_tasks:
    - name: Drain from LB
      community.general.haproxy: { state: disabled, host: "{{ inventory_hostname }}" }
      delegate_to: lb1
  roles: [app]
  post_tasks:
    - name: Back into LB
      community.general.haproxy: { state: enabled, host: "{{ inventory_hostname }}" }
      delegate_to: lb1
```

## Real project use

When patching or configuring **20 Linux servers** in one shot, DevOps teams run this automatically.

## Common mistakes

- Skipping the basics of **Playbooks** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Playbooks** locally.
- Copying a snippet from the internet without checking how **Playbooks** behaves under real production load.

## Interview corner

<details><summary>What does --check do?</summary>
A dry run: modules report what they would change without changing it (modules that don't support check mode are skipped). Combine with --diff to see file changes.
</details>

<details><summary>How do you do a rolling update with Ansible?</summary>
Use serial to process a few hosts at a time, with pre/post tasks delegated to the load balancer to drain and re-add each host, and max_fail_percentage to stop on errors.
</details>

<details><summary>Explain Playbooks in simple words.</summary>
A playbook is a YAML list of plays. Think of it like this: Think of Ansible like sending one clear checklist to 50 laptops at once so every single one gets configured identically.
</details>

## Quick revision

- **What it is:** A playbook is a YAML list of plays.
- name: Configure web servers
- Default **linear** strategy: task 1 on all hosts → task 2 on all hosts…
- A host that fails is removed from the rest of the play; others continue (`any_errors_fatal` to stop all).
- `serial: 2` (or `"25%"`) for **rolling updates**: do the whole play on 2 hosts at a time.
