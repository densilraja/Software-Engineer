# Ansible

> **Goal:** configure fleets of servers repeatably with playbooks and roles, understand idempotency, and know where Ansible fits next to Terraform, Docker and Kubernetes.

## 1. What Ansible is
- **Agentless** configuration management and automation: the control node connects over **SSH** (WinRM for Windows) and runs small Python **modules** on the targets.
- **Push** model (vs Puppet/Chef pull agents). Written in YAML; no master server needed.
- Uses: install packages, manage config files and services, users, deploy apps, patch OS, orchestrate rolling upgrades, network device config.
- **Idempotent:** modules check the current state and only change what's different, so re-running is safe.

## 2. Key concepts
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

## 3. Inventory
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

## 4. Ad-hoc commands
```bash
ansible all -i inventory/prod.ini -m ping
ansible web -i inventory/prod.ini -m apt -a "name=htop state=present" --become
ansible web -m shell -a "uptime"
```

## 5. A playbook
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
```jinja
# templates/nginx.conf.j2
server {
  listen 80;
  server_name {{ inventory_hostname }};
  location / { proxy_pass http://127.0.0.1:{{ app_port }}; }
}
```
Run it:
```bash
ansible-playbook -i inventory/prod.ini site.yml --check --diff   # dry run with diffs
ansible-playbook -i inventory/prod.ini site.yml --limit web1 --tags nginx
```

## 6. Roles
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

## 7. Variables, conditionals, loops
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

## 8. Secrets: Ansible Vault
```bash
ansible-vault create group_vars/db/vault.yml
ansible-vault edit group_vars/db/vault.yml
ansible-playbook site.yml --ask-vault-pass   # or --vault-password-file
```
Encrypted files can live safely in git.

## 9. Execution details
- **forks** (default 5): hosts handled in parallel. `serial: 2` for rolling updates in batches.
- **Strategies:** `linear` (default: each task on all hosts before the next), `free` (each host runs as fast as it can).
- `become` for privilege escalation (sudo). `delegate_to` to run a task on another host (e.g. remove from load balancer first).
- PLAY RECAP shows `ok`, `changed`, `unreachable`, `failed`, `skipped` per host.

## 10. Where Ansible fits
| Tool | Best at |
|---|---|
| Terraform | Creating infrastructure (VPC, VMs, managed DBs) |
| **Ansible** | Configuring OS and software on VMs, one-off automation, orchestration |
| Packer + Ansible | Baking pre-configured machine images (immutable infra) |
| Docker/Kubernetes | Packaging and running apps; reduces the need for server config |

Common combo: Terraform creates EC2 instances and outputs IPs → dynamic inventory → Ansible configures them.

## 11. Real-world workflow (matches the animation)
Control node reads inventory and playbook, decrypts vault vars → SSH to web1 and web2 in parallel → gather facts → each task pushes a module that checks state and changes only if needed (idempotent) → a changed template notifies the handler → handler restarts nginx once at the end → the next play configures the db group → PLAY RECAP summarises the run.

## 12. Interview questions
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

## Resources
- docs.ansible.com, *Ansible for DevOps* (Jeff Geerling), galaxy.ansible.com
