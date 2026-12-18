# Roles & Galaxy

> **Level:** Intermediate · A role packages tasks, handlers, templates, files, variables and defaults into a standard folder layout so it can be reused across playbooks and projects.

## In one line

A role packages tasks, handlers, templates, files, variables and defaults into a standard folder layout so it can be reused across playbooks and projects.

## Real-life analogy

Think of Ansible like sending one clear checklist to 50 laptops at once so every single one gets configured identically.

## Why it exists

- **Without it:** Without **Roles & Galaxy**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A role packages tasks, handlers, templates, files, variables and defaults into a standard folder layout so it can be reused across playbooks and projects.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Galaxy** → **site.yml** (`ansible-galaxy install -r`): Third-party roles and collections are installed first.
2. **site.yml** → **role: common** (`1. common`): Roles run in the order listed.
3. **site.yml** → **role: app** (`2. app (needs java)`): App's meta/main.yml declares a dependency…
4. **role: app** → **role: java** (`dependency runs first`): …so java runs before app's tasks.
5. **role: app** → **web hosts** (`tasks, templates, handlers`): Everything the app needs, packaged and reusable across projects.

## Small example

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

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Layout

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

### Using roles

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

### Dependencies

```yaml
# roles/app/meta/main.yml
dependencies:
  - role: java
    vars: { java_version: 21 }
```

### Galaxy & collections

```bash
ansible-galaxy install -r requirements.yml
```
Use fully-qualified names: `ansible.builtin.copy`, `amazon.aws.ec2_instance`.

## Real project use

When patching or configuring **20 Linux servers** in one shot, DevOps teams run this automatically.

## Common mistakes

- Skipping the basics of **Roles & Galaxy** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Roles & Galaxy** locally.
- Copying a snippet from the internet without checking how **Roles & Galaxy** behaves under real production load.

## Interview corner

<details><summary>defaults vs vars in a role?</summary>
defaults have the lowest precedence and are meant to be overridden by users; vars have high precedence and are for internal constants.
</details>

<details><summary>import_role vs include_role?</summary>
import is static (processed when the playbook is parsed, tags/when apply to every task); include is dynamic (evaluated at run time, can be looped or conditional).
</details>

<details><summary>Explain Roles & Galaxy in simple words.</summary>
A role packages tasks, handlers, templates, files, variables and defaults into a standard folder layout so it can be reused across playbooks and projects. Think of it like this: Think of Ansible like sending one clear checklist to 50 laptops at once so every single one gets configured identically.
</details>

## Quick revision

- **What it is:** A role packages tasks, handlers, templates, files, variables and defaults into a standard folder layout so it can be reused across playbooks and projects.
- **Watch out:** Skipping the basics of Roles & Galaxy and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `ansible-galaxy install -r` and finishes at `tasks, templates, handlers`.
- **Remember the analogy:** Think of Ansible like sending one clear checklist to 50 laptops at once so every single one gets configured…
- Practice **Roles & Galaxy** once with a small snippet before moving to the next lesson.
