# Jinja2 Templates

> The `template` module renders a **Jinja2** file on the control node using variables and facts, then copies the result to each host. One template → correct config for every host and environment.

## Template
```jinja
{# templates/app.properties.j2 #}
# Managed by Ansible — do not edit
server.port={{ app_port }}
spring.datasource.url=jdbc:postgresql://{{ hostvars[groups['db'][0]]['ansible_host'] }}:5432/{{ db_name }}
app.workers={{ ansible_facts['processor_vcpus'] * 2 }}
{% if env == "prod" %}
logging.level.root=WARN
{% else %}
logging.level.root=DEBUG
{% endif %}
{% for host in groups['web'] %}
allowed.peer={{ hostvars[host]['ansible_host'] }}
{% endfor %}
```

## Task
```yaml
- name: Render app config
  ansible.builtin.template:
    src: app.properties.j2
    dest: /opt/app/config/app.properties
    owner: app
    mode: "0640"
    backup: true
  notify: Restart app
```
If the rendered result is identical to the file on the host, the task is `ok` (no change, no restart).

## Jinja2 essentials
| Syntax | Meaning |
|---|---|
| `{{ var }}` | Output a value |
| `{% if %}…{% endif %}` | Conditional |
| `{% for x in list %}` | Loop |
| `{{ list \| join(',') }}` | Filter |
| `{{ var \| default('x') }}` | Fallback |
| `{{ password \| password_hash('sha512') }}` | Hashing |
| `{# … #}` | Comment |

Filters like `to_nice_yaml`, `to_json`, `regex_replace`, `ipaddr` make generating config easy.

## Interview questions
<details><summary>template vs copy?</summary>copy transfers a file as-is; template renders Jinja2 with variables/facts first, so the same source produces host-specific files.</details>
<details><summary>Where does rendering happen?</summary>On the control node; only the rendered file is sent to the managed host.</details>

## Quick recap
Jinja2 + variables + facts = per-host config; unchanged output means no change and no handler.
