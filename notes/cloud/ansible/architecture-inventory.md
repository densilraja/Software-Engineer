# Architecture & Inventory

> **Level:** Beginner · Ansible is agentless: a control node connects to managed hosts over SSH (WinRM for Windows), copies small Python modules, runs them, and removes them.

## In one line

Ansible is agentless: a control node connects to managed hosts over SSH (WinRM for Windows), copies small Python modules, runs them, and removes them.

## Real-life analogy

Think of Ansible like sending one clear checklist to 50 laptops at once so every single one gets configured identically.

## Why it exists

- **Without it:** Without **Architecture & Inventory**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Ansible is agentless: a control node connects to managed hosts over SSH (WinRM for Windows), copies small Python modules, runs them, and removes them.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Run a task**

1. **Inventory** → **EC2 API** (`list instances`): Dynamic inventory asks the cloud which hosts exist right now.
2. **EC2 API** → **Control node** (`groups: role_web, role_db`): Hosts are grouped by tags.
3. **Control node** → **web1** (`SSH: copy apt module`): For each task, the module (Python) is copied to the host…
4. **Control node** → **web2** (`SSH: in parallel (forks)`): …on several hosts in parallel.
5. **web1** → **Results** (`{changed: true}`): The module runs, returns JSON, and is removed.
6. **web2** → **Results** (`{changed: false}`): Already in the desired state: nothing done.

**Unreachable host**

7. **Control node** → **db1** (`SSH connect`): SSH connect
8. **db1** (`UNREACHABLE`): SSH fails (security group, key, host down).
9. **db1** → **Results** (`removed from rest of play`): Other hosts continue; the recap shows unreachable=1.

## Small example

```yaml
# inventory/aws_ec2.yml
plugin: amazon.aws.aws_ec2
regions: [ap-south-1]
filters: { "tag:Env": prod }
keyed_groups:
  - key: tags.Role       # creates groups like role_web, role_db
    prefix: role
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Static inventory

```ini
[web]
web1.example.com
web2.example.com ansible_host=10.0.1.12

[db]
db1.example.com ansible_user=ubuntu

[prod:children]
web
db
```
YAML form works too. Special groups: `all`, `ungrouped`.

### Dynamic inventory

Cloud hosts change constantly, so query the cloud instead:
```bash
ansible-inventory -i inventory/aws_ec2.yml --graph
```

## Real project use

When patching or configuring **20 Linux servers** in one shot, DevOps teams run this automatically.

## Common mistakes

- Skipping the basics of **Architecture & Inventory** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Architecture & Inventory** locally.
- Copying a snippet from the internet without checking how **Architecture & Inventory** behaves under real production load.

## Interview corner

<details><summary>What does agentless mean and why does it matter?</summary>
No daemon is installed on managed hosts; Ansible uses SSH and Python already there. Less to maintain and secure, but it's push-based and needs network access from the control node.
</details>

<details><summary>Static vs dynamic inventory?</summary>
Static is a file you maintain; dynamic queries a source (AWS, Azure, VMware) at run time, so autoscaled hosts are included automatically.
</details>

<details><summary>Explain Architecture & Inventory in simple words.</summary>
Ansible is agentless: a control node connects to managed hosts over SSH (WinRM for Windows), copies small Python modules, runs them, and removes them. Think of it like this: Think of Ansible like sending one clear checklist to 50 laptops at once so every single one gets configured identically.
</details>

## Quick revision

- **What it is:** Ansible is agentless: a control node connects to managed hosts over SSH (WinRM for Windows), copies small Python modules, runs them, and removes them.
- **Watch out:** Skipping the basics of Architecture & Inventory and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `list instances` and finishes at `removed from rest of play`.
- **Remember the analogy:** Think of Ansible like sending one clear checklist to 50 laptops at once so every single one gets configured…
- Practice **Architecture & Inventory** once with a small snippet before moving to the next lesson.

<details><summary>Quick comparison table (extra reference)</summary>

| Piece | Role |
|---|---|
| Control node | Where `ansible`/`ansible-playbook` runs (laptop, CI runner, AWX) |
| Managed hosts | Servers being configured; need SSH + Python |
| Inventory | List of hosts and groups (static file or dynamic plugin) |
| Modules | Units of work (`apt`, `copy`, `service`, `user`) |
| Playbooks | YAML describing desired state |
| `ansible.cfg` | Settings: inventory path, remote user, forks |

</details>
