# Handlers & Loops

> **Handlers** are tasks that run only when **notified** by a task that actually **changed** something — and only once, at the end of the play. Perfect for "restart nginx if its config changed". **Loops** repeat a task over a list; **block/rescue** handles errors.

## Handlers
```yaml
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
- Both tasks change → handler runs **once**, after all tasks.
- Nothing changed → handler doesn't run.
- `meta: flush_handlers` runs pending handlers right away.
- If a later task fails, notified handlers don't run (use `--force-handlers`).
- Validate before restarting: `template: … validate: "nginx -t -c %s"`.

## Loops
```yaml
- name: Create users
  ansible.builtin.user:
    name: "{{ item.name }}"
    groups: "{{ item.groups }}"
  loop:
    - { name: alice, groups: dev }
    - { name: bob,   groups: ops }
  loop_control: { label: "{{ item.name }}" }

- name: Install packages
  ansible.builtin.apt:
    name: [git, curl, jq]          # better: pass a list, one transaction
```

## Errors: block / rescue / always
```yaml
- block:
    - name: Deploy new release
      ansible.builtin.unarchive: { src: app-1.5.tgz, dest: /opt/app }
    - name: Health check
      ansible.builtin.uri: { url: "http://localhost:8080/health", status_code: 200 }
      retries: 5
      delay: 3
      register: hc
      until: hc.status == 200
  rescue:
    - name: Roll back
      ansible.builtin.file: { src: /opt/app/releases/previous, dest: /opt/app/current, state: link }
  always:
    - name: Notify chat
      ansible.builtin.debug: { msg: "Deploy finished on {{ inventory_hostname }}" }
```
Also: `ignore_errors`, `failed_when`, `changed_when`.

## Interview questions
<details><summary>Why use a handler instead of a restart task?</summary>A handler restarts only when something changed, and only once even if several tasks notify it — avoiding needless restarts on every run.</details>
<details><summary>How do you roll back on failure?</summary>Wrap deploy steps in block, put rollback steps in rescue, and cleanup/notifications in always.</details>

## Quick recap
notify → handler runs once at end if changed. loop for repetition. block/rescue/always for try/catch/finally.
