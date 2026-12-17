# Architecture & Inventory

> Ansible is **agentless**: a **control node** connects to **managed hosts** over **SSH** (WinRM for Windows), copies small Python modules, runs them, and removes them. The **inventory** says which hosts exist and how they're grouped.

## Components
| Piece | Role |
|---|---|
| Control node | Where `ansible`/`ansible-playbook` runs (laptop, CI runner, AWX) |
| Managed hosts | Servers being configured; need SSH + Python |
| Inventory | List of hosts and groups (static file or dynamic plugin) |
| Modules | Units of work (`apt`, `copy`, `service`, `user`) |
| Playbooks | YAML describing desired state |
| `ansible.cfg` | Settings: inventory path, remote user, forks |

## Static inventory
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

## Dynamic inventory
Cloud hosts change constantly, so query the cloud instead:
```yaml
# inventory/aws_ec2.yml
plugin: amazon.aws.aws_ec2
regions: [ap-south-1]
filters: { "tag:Env": prod }
keyed_groups:
  - key: tags.Role       # creates groups like role_web, role_db
    prefix: role
```
```bash
ansible-inventory -i inventory/aws_ec2.yml --graph
```

## How a run works
1. Read inventory, pick hosts matching the pattern.
2. Open SSH connections in parallel (`forks`, default 5).
3. For each task: copy module → execute with arguments → return JSON (`changed`, `ok`, `failed`) → clean up.

Speed-ups: SSH pipelining, ControlPersist, more forks, `strategy: free`.

## Ansible vs Terraform
| | Ansible | Terraform |
|---|---|---|
| Focus | Configure software on servers | Provision infrastructure |
| Style | Procedural tasks, idempotent modules | Declarative with state |
| State | None (checks live system) | State file |
Common combo: Terraform creates EC2, Ansible configures it (or bake images with Packer + Ansible).

## Interview questions
<details><summary>What does agentless mean and why does it matter?</summary>No daemon is installed on managed hosts; Ansible uses SSH and Python already there. Less to maintain and secure, but it's push-based and needs network access from the control node.</details>
<details><summary>Static vs dynamic inventory?</summary>Static is a file you maintain; dynamic queries a source (AWS, Azure, VMware) at run time, so autoscaled hosts are included automatically.</details>

## Quick recap
Control node pushes modules over SSH to inventory hosts; groups organize them; dynamic inventory follows the cloud.
