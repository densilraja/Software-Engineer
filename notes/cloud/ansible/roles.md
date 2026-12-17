# Roles & Galaxy

> A **role** packages tasks, handlers, templates, files, variables and defaults into a standard folder layout so it can be reused across playbooks and projects. **Collections** bundle roles + modules; **Ansible Galaxy** shares them.

## Layout
```
roles/
  nginx/
    defaults/main.yml    # lowest-precedence variables (overridable)
    vars/main.yml        # higher-precedence role variables
    tasks/main.yml
    handlers/main.yml
    templates/site.conf.j2
    files/
    meta/main.yml        # dependencies, platforms
```
`ansible-galaxy role init nginx` scaffolds it.

## Using roles
```yaml
- hosts: web
  become: true
  roles:
    - common
    - role: nginx
      vars: { nginx_port: 8080 }
    - app

# or inside tasks:
  tasks:
    - ansible.builtin.include_role: { name: app }   # dynamic, can use when/loop
    - ansible.builtin.import_role:  { name: app }   # static, parsed up front
```

## Dependencies
```yaml
# roles/app/meta/main.yml
dependencies:
  - role: java
    vars: { java_version: 21 }
```

## Galaxy & collections
```yaml
# requirements.yml
collections:
  - name: amazon.aws
    version: ">=8.0.0"
  - name: community.general
roles:
  - name: geerlingguy.docker
    version: 7.4.1
```
```bash
ansible-galaxy install -r requirements.yml
```
Use fully-qualified names: `ansible.builtin.copy`, `amazon.aws.ec2_instance`.

## Testing
**Molecule** spins up containers, runs the role, checks idempotency (second run must have 0 changes) and runs verifications. **ansible-lint** for style.

## Interview questions
<details><summary>defaults vs vars in a role?</summary>defaults have the lowest precedence and are meant to be overridden by users; vars have high precedence and are for internal constants.</details>
<details><summary>import_role vs include_role?</summary>import is static (processed when the playbook is parsed, tags/when apply to every task); include is dynamic (evaluated at run time, can be looped or conditional).</details>

## Quick recap
Role = reusable standard folder; collections + Galaxy for sharing; defaults for user-tunable settings; test with Molecule.
