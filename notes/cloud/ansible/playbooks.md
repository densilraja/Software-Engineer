# Playbooks

> A **playbook** is a YAML list of **plays**. Each play maps a group of hosts to an ordered list of **tasks**. Tasks run in order, each one on all targeted hosts (in parallel) before the next starts.

## Example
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
```bash
ansible-playbook -i inventory site.yml
ansible-playbook site.yml --check --diff       # dry run with file diffs
ansible-playbook site.yml --limit web1 --tags nginx
ansible-playbook site.yml --start-at-task "Deploy site config"
```

## Execution model
- Default **linear** strategy: task 1 on all hosts → task 2 on all hosts…
- A host that fails is removed from the rest of the play; others continue (`any_errors_fatal` to stop all).
- `serial: 2` (or `"25%"`) for **rolling updates**: do the whole play on 2 hosts at a time.
- Output recap: `ok=5 changed=2 unreachable=0 failed=0 skipped=1`.

## Useful keywords
`become`, `gather_facts`, `tags`, `when`, `serial`, `max_fail_percentage`, `delegate_to` (e.g. remove host from LB), `run_once`.

## Rolling deploy pattern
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

## Interview questions
<details><summary>What does --check do?</summary>A dry run: modules report what they would change without changing it (modules that don't support check mode are skipped). Combine with --diff to see file changes.</details>
<details><summary>How do you do a rolling update with Ansible?</summary>Use serial to process a few hosts at a time, with pre/post tasks delegated to the load balancer to drain and re-add each host, and max_fail_percentage to stop on errors.</details>

## Quick recap
Playbook → plays → tasks in order across hosts. Check/diff for dry runs, serial for rolling updates, handlers for restarts.
