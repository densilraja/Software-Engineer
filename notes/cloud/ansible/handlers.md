# Handlers & Loops

> **Level:** Intermediate · Handlers are tasks that run only when notified by a task that actually changed something — and only once, at the end of the play.

## In one line

Handlers are tasks that run only when notified by a task that actually changed something — and only once, at the end of the play.

## Real-life analogy

Think of Ansible like sending one clear checklist to 50 laptops at once so every single one gets configured identically.

## Why it exists

- **Without it:** Without **Handlers & Loops**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Handlers are tasks that run only when notified by a task that actually changed something — and only once, at the end of the play.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **template nginx.conf** → **Notified handlers** (`notify: Restart nginx`): A changed task notifies the handler…
2. **template site.conf** → **Notified handlers** (`notify: Restart nginx`): …another one notifies the same handler.
3. **copy robots.txt** → **Notified handlers** (`no change → no notify`): Unchanged tasks don't notify.
4. **Notified handlers** → **Restart nginx** (`run once at end of play`): The handler runs once after all tasks — not twice.
5. **template site.conf** (`deploy step fails`): A task inside a block fails (health check never returns 200).
6. **template site.conf** → **rescue: rollback** (`jump to rescue`): Rescue tasks run like a catch block: switch symlink back to previous release.

## Small example

```yaml
# Minimal example: Handlers & Loops
tasks:
  - name: Update nginx.conf
    ansible.builtin.template: { src: nginx.conf.j2, dest: /etc/nginx/nginx.conf }
    notify: Restart nginx

  - name: Update site config
    ansible.builtin.template: { src: site.conf.j2, dest: /etc/nginx/conf.d/site.conf }
    notify: Restart nginx

handlers:
  - name: Restart nginx
    ansible.builtin.service: { name: nginx, state: restarted }
```

**Expected output:** Config is loaded when the service/tool starts—no error means the syntax is valid.

## Real project use

When patching or configuring **20 Linux servers** in one shot, DevOps teams run this automatically.

## Common mistakes

- If a later task fails, notified handlers don't run (use `--force-handlers`).
- Skipping the basics of **Handlers & Loops** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Handlers & Loops** locally.

## Interview corner

<details><summary>Why use a handler instead of a restart task?</summary>
A handler restarts only when something changed, and only once even if several tasks notify it — avoiding needless restarts on every run.
</details>

<details><summary>How do you roll back on failure?</summary>
Wrap deploy steps in block, put rollback steps in rescue, and cleanup/notifications in always.
</details>

<details><summary>Explain Handlers & Loops in simple words.</summary>
Handlers are tasks that run only when notified by a task that actually changed something — and only once, at the end of the play. Think of it like this: Think of Ansible like sending one clear checklist to 50 laptops at once so every single one gets configured identically.
</details>

## Quick revision

- **What it is:** Handlers are tasks that run only when notified by a task that actually changed something — and only once, at the end of the play.
- Both tasks change → handler runs **once**, after all tasks.
- Nothing changed → handler doesn't run.
- `meta: flush_handlers` runs pending handlers right away.
- If a later task fails, notified handlers don't run (use `--force-handlers`).
