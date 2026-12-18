# Ansible

> **Level:** Beginner · configure fleets of servers repeatably with playbooks and roles, understand idempotency, and know where Ansible fits next to Terraform, Docker and Kubernetes.

## In one line

configure fleets of servers repeatably with playbooks and roles, understand idempotency, and know where Ansible fits next to Terraform, Docker and Kubernetes.

## Real-life analogy

Ansible is like a head chef shouting one clear instruction over the intercom to 20 kitchen stations at once over SSH—no need to install special software on each station.

## Why it exists

- **Without it:** Without **Ansible**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** configure fleets of servers repeatably with playbooks and roles, understand idempotency, and know where Ansible fits next to Terraform, Docker and Kubernetes.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Inventory** → **Control node** (`hosts: web`): The inventory lists hosts and groups (static INI/YAML or dynamic from AWS).
2. **site.yml** → **Control node** (`roles: nginx`): A playbook maps groups of hosts to tasks.
3. **Ansible Vault** → **Control node** (`decrypt db_password`): Secrets are stored encrypted in git and decrypted at runtime.
4. **Control node** → **web1, web2** (`SSH`): No agent on the targets, only SSH and Python.
5. **web1** → **Facts** (`gather_facts`): The setup module collects facts you can use in templates and conditions.
6. **Control node** → **web1, web2** (`apt: nginx state=present`): Each task runs a module (apt, copy, template, service) which is pushed, executed and removed.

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
