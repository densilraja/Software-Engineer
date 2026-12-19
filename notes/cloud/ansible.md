# Ansible

> **Level:** Beginner · configure fleets of servers repeatably with playbooks and roles, understand idempotency, and know where Ansible fits next to Terraform, Docker and Kubernetes.

## In one line

configure fleets of servers repeatably with playbooks and roles, understand idempotency, and know where Ansible fits next to Terraform, Docker and Kubernetes.

## Real-life analogy

Ansible is like a head chef shouting one clear instruction over the intercom to 20 kitchen stations at once over SSH: no need to install special software on each station.

## Why it exists

- **Without it:** Without **Ansible**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** configure fleets of servers repeatably with playbooks and roles, understand idempotency, and know where Ansible fits next to Terraform, Docker and Kubernetes.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **Inventory** → **Control node** (`hosts: web`): The inventory lists hosts and groups (static INI/YAML or dynamic from AWS).
2. **site.yml** → **Control node** (`roles: nginx`): A playbook maps groups of hosts to tasks.
3. **Ansible Vault** → **Control node** (`decrypt db_password`): Secrets are stored encrypted in git and decrypted at runtime.
4. **Control node** → **web1**, **web2** (`SSH`): No agent on the targets, only SSH and Python.
5. **web1** → **Facts** (`gather_facts`): The setup module collects facts you can use in templates and conditions.
6. **Control node** → **web1**, **web2** (`apt: nginx state=present`): Each task runs a module (apt, copy, template, service) which is pushed, executed and removed.
7. **web1** → **Control node** (`ok (already installed)`): Idempotent: modules check current state first.
8. **Control node** → **web1**, **web2** (`template: nginx.conf.j2`): Jinja2 templates render per host with variables and facts.
9. **web2** → **Handler** (`changed → notify`): Only because the config changed, a handler is notified.
10. **Handler** → **web2** (`service nginx restarted`): Handlers run once at the end of the play, however many tasks notified them.
11. **Control node** → **db1** (`play 2: hosts: db`): Another play targets the db group.

## Small example

```jinja
# templates/nginx.conf.j2
server {
  listen 80;
  server_name {{ inventory_hostname }};
  location / { proxy_pass http://127.0.0.1:{{ app_port }}; }
}
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Ansible.

## Hands-on: more code and commands

### 3. Inventory

```ini
# inventory/prod.ini
[web]
web1 ansible_host=10.0.1.10
web2 ansible_host=10.0.1.11

[db]
db1 ansible_host=10.0.2.10

[all:vars]
ansible_user=ubuntu
ansible_ssh_private_key_file=~/.ssh/prod.pem
```
Group and host variables live in `group_vars/web.yml`, `host_vars/db1.yml`.

### 4. Ad-hoc commands

```bash
ansible all -i inventory/prod.ini -m ping
ansible web -i inventory/prod.ini -m apt -a "name=htop state=present" --become
ansible web -m shell -a "uptime"
```

### 5. A playbook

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

    - name: Deploy nginx config from template
      ansible.builtin.template:
        src: templates/nginx.conf.j2
        dest: /etc/nginx/sites-available/default
        mode: "0644"
      notify: Restart nginx            # only if the file changed

    - name: Ensure nginx is running and enabled
      ansible.builtin.service:
        name: nginx
        state: started
        enabled: true

  handlers:
    - name: Restart nginx
      ansible.builtin.service:
        name: nginx
        state: restarted

- name: Configure database
  hosts: db
  become: true
  roles:
    - postgresql
```
Run it:
```bash
ansible-playbook -i inventory/prod.ini site.yml --check --diff   # dry run with diffs
ansible-playbook -i inventory/prod.ini site.yml --limit web1 --tags nginx
```

### 6. Roles

```text
roles/nginx/
  tasks/main.yml
  handlers/main.yml
  templates/nginx.conf.j2
  files/
  vars/main.yml        # high precedence
  defaults/main.yml    # lowest precedence, meant to be overridden
  meta/main.yml        # dependencies
```
Create with `ansible-galaxy init nginx`; install community roles/collections with `ansible-galaxy install -r requirements.yml`.

### 7. Variables, conditionals, loops

```yaml
- name: Install packages
  ansible.builtin.package:
    name: "{{ item }}"
    state: present
  loop: [git, curl, unzip]

- name: Only on Ubuntu
  ansible.builtin.apt: { name: ufw }
  when: ansible_facts['distribution'] == "Ubuntu"

- name: Capture output
  ansible.builtin.command: java -version
  register: java_out
  changed_when: false
```
Variable precedence (simplified, low → high): role defaults → inventory/group_vars → host_vars → play vars → role vars → `set_fact`/registered → **extra vars `-e`** (highest).

### 8. Secrets: Ansible Vault

```bash
ansible-vault create group_vars/db/vault.yml
ansible-vault edit group_vars/db/vault.yml
ansible-playbook site.yml --ask-vault-pass   # or --vault-password-file
```
Encrypted files can live safely in git.

## Real project use

When patching or configuring **20 Linux servers** in one shot, DevOps teams run this automatically.

## Common mistakes

- Skipping the basics of **Ansible** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Ansible** locally.
- Copying a snippet from the internet without checking how **Ansible** behaves under real production load.

## Interview corner

<details><summary>What does idempotent mean in Ansible?</summary>
Running the same playbook again produces the same end state and reports no changes if nothing needed changing. Prefer modules over raw shell/command, or set creates/changed_when.
</details>

<details><summary>Why is Ansible called agentless?</summary>
Targets only need SSH and Python; nothing extra runs on them permanently.
</details>

<details><summary>Handlers vs tasks?</summary>
Handlers run only when notified by a task that reported changed, and only once at the end of the play even if notified many times.
</details>

<details><summary>How do you do a rolling update without downtime?</summary>
serial batches, pre_tasks that remove the host from the load balancer (delegate_to), update, health check, re-add, and max_fail_percentage to stop on errors.
</details>

<details><summary>Ansible vs Terraform?</summary>
Terraform is declarative provisioning with state; Ansible is procedural configuration with no state file. They complement each other.
</details>

## Quick revision

- **What it is:** configure fleets of servers repeatably with playbooks and roles, understand idempotency, and know where Ansible fits next to Terraform, Docker and Kubernetes.
- **Agentless** configuration management and automation: the control node connects over **SSH** (WinRM for Windows) and runs small Python **modules** on the targets.
- **Push** model (vs Puppet/Chef pull agents). Written in YAML; no master server needed.
- Uses: install packages, manage config files and services, users, deploy apps, patch OS, orchestrate rolling upgrades, network device config.
- **Idempotent:** modules check the current state and only change what's different, so re-running is safe.

<details><summary>Quick comparison table (extra reference)</summary>

| Concept | Meaning |
|---|---|
| Control node | Where `ansible` / `ansible-playbook` run |
| Managed nodes | Target hosts |
| **Inventory** | List of hosts and groups (static INI/YAML or **dynamic** from AWS, Azure…) |
| **Module** | Unit of work (`apt`, `yum`, `copy`, `template`, `service`, `user`, `git`, `docker_container`) |
| **Task** | One call to a module |
| **Play** | Tasks mapped to a group of hosts |
| **Playbook** | YAML file with one or more plays |
| **Role** | Reusable package of tasks, handlers, templates, files, vars, defaults |
| **Handler** | Task that runs only when notified by a change (e.g. restart nginx) |
| **Facts** | Info gathered from hosts (OS, IPs, memory) |
| **Collections** | Distribution format for modules/roles (Ansible Galaxy) |

</details>
