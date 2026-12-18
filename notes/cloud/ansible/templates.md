# Jinja2 Templates

> **Level:** Intermediate · The template module renders a Jinja2 file on the control node using variables and facts, then copies the result to each host.

## In one line

The template module renders a Jinja2 file on the control node using variables and facts, then copies the result to each host.

## Real-life analogy

Think of it like a printed birthday card template with blank lines for Name and Age: you reuse the same card and only swap the values per person.

## Why it exists

- **Without it:** Without **Jinja2 Templates**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** The template module renders a Jinja2 file on the control node using variables and facts, then copies the result to each host.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **app.properties.j2** → **Control node** (`template`): Rendering happens on the control node.
2. **vars + facts** → **Control node** (`variables & facts`): Each host's variables and facts are plugged in.
3. **Control node** → **dev-web1** (`env=dev → DEBUG`): Different output per host…
4. **Control node** → **prod-web1** (`env=prod → WARN, vcpus×2`): …from the same template.
5. **prod-web1** → **Restart app** (`file changed → notify`): If the rendered file differs, the handler restarts the app.

## Small example

```yaml
# Minimal example: Jinja2 Templates
- name: Render app config
  ansible.builtin.template:
    src: app.properties.j2
    dest: /opt/app/config/app.properties
    owner: app
    mode: "0640"
    backup: true
  notify: Restart app
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Template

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

## Real project use

When patching or configuring **20 Linux servers** in one shot, DevOps teams run this automatically.

## Common mistakes

- Skipping the basics of **Jinja2 Templates** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Jinja2 Templates** locally.
- Copying a snippet from the internet without checking how **Jinja2 Templates** behaves under real production load.

## Interview corner

<details><summary>template vs copy?</summary>
copy transfers a file as-is; template renders Jinja2 with variables/facts first, so the same source produces host-specific files.
</details>

<details><summary>Where does rendering happen?</summary>
On the control node; only the rendered file is sent to the managed host.
</details>

<details><summary>Explain Jinja2 Templates in simple words.</summary>
The template module renders a Jinja2 file on the control node using variables and facts, then copies the result to each host. Think of it like this: Think of it like a printed birthday card template with blank lines for Name and Age: you reuse the same card and only swap the values per person.
</details>

## Quick revision

- **What it is:** The template module renders a Jinja2 file on the control node using variables and facts, then copies the result to each host.
- name: Render app config
- **Watch out:** Skipping the basics of Jinja2 Templates and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `template` and finishes at `file changed → notify`.
- **Remember the analogy:** Think of it like a printed birthday card template with blank lines for Name and Age: you reuse the same card and…

<details><summary>Quick comparison table (extra reference)</summary>

| Syntax | Meaning |
|---|---|
| `{{ var }}` | Output a value |
| `{% if %}…{% endif %}` | Conditional |
| `{% for x in list %}` | Loop |
| `{{ list \| join(',') }}` | Filter |
| `{{ var \| default('x') }}` | Fallback |
| `{{ password \| password_hash('sha512') }}` | Hashing |
| `{# … #}` | Comment |

</details>
