# Ansible Vault & Secrets

> **Level:** Advanced · Playbooks live in Git, but passwords and keys must not be in plain text.

## In one line

Playbooks live in Git, but passwords and keys must not be in plain text.

## Real-life analogy

Think of it like an office ID badge. An intern's badge opens the lobby and cafeteria; only a senior admin's badge opens the server room.

## Why it exists

- **Without it:** Without **Ansible Vault & Secrets**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Playbooks live in Git, but passwords and keys must not be in plain text.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Vault**

1. **Engineer** → **Git repo** (`commit encrypted vault.yml`): Only ciphertext ever reaches Git.
2. **Git repo** → **CI runner** (`checkout`): Checkout
3. **Vault password** → **CI runner** (`--vault-password-file`): The password comes from a CI secret, never from the repo.
4. **CI runner** → **db host** (`decrypted in memory, no_log`): Values are used in templates; no_log keeps them out of logs.

**Lookup instead**

5. **CI runner** → **Secrets Manager** (`lookup aws_secret prod/orders/db`): Alternatively, fetch secrets at run time and store nothing in Git.
6. **Secrets Manager** → **CI runner** (`secret value`): Secret value
7. **CI runner** → **db host** (`render config`): Rotation happens in the secret manager only.

## Small example

```bash
ansible-vault create group_vars/prod/vault.yml
ansible-vault edit   group_vars/prod/vault.yml
ansible-vault encrypt secrets.yml
ansible-vault view   group_vars/prod/vault.yml
ansible-vault rekey  group_vars/prod/vault.yml          # change password
ansible-vault encrypt_string 's3cr3t' --name 'db_password'
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Encrypting

Stored file looks like:
```
$ANSIBLE_VAULT;1.1;AES256
6638643965393837…
```

### Recommended pattern

```yaml
# group_vars/prod/vars.yml   (plain, readable)
db_password: "{{ vault_db_password }}"

# group_vars/prod/vault.yml  (encrypted)
vault_db_password: s3cr3t
```
You can grep where a secret is used without decrypting.

### Running

```bash
ansible-playbook site.yml --ask-vault-pass
ansible-playbook site.yml --vault-password-file ~/.vault_pass     # CI: from a secret
ansible-playbook site.yml --vault-id prod@prompt --vault-id dev@~/.dev_pass
```
Add `no_log: true` to tasks that handle secrets so they don't appear in output/logs.

### External secret stores

Instead of storing secrets at all, fetch them at run time:
```yaml
db_password: "{{ lookup('amazon.aws.aws_secret', 'prod/orders/db') }}"
api_key: "{{ lookup('community.hashi_vault.hashi_vault', 'secret=kv/data/orders:api_key') }}"
```

## Real project use

When patching or configuring **20 Linux servers** in one shot, DevOps teams run this automatically.

## Common mistakes

- Skipping the basics of **Ansible Vault & Secrets** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Ansible Vault & Secrets** locally.
- Copying a snippet from the internet without checking how **Ansible Vault & Secrets** behaves under real production load.

## Interview corner

<details><summary>How do you keep secrets in an Ansible repo?</summary>
Encrypt them with Ansible Vault (variables prefixed vault_ and referenced from plain vars), keep the vault password out of Git (CI secret or password manager), use no_log, or look secrets up from a secret manager at run time.
</details>

<details><summary>Explain Ansible Vault & Secrets in simple words.</summary>
Playbooks live in Git, but passwords and keys must not be in plain text. Think of it like this: Think of it like an office ID badge.
</details>

<details><summary>When would you use Ansible Vault & Secrets in a real backend project?</summary>
When patching or configuring 20 Linux servers in one shot, DevOps teams run this automatically. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Playbooks live in Git, but passwords and keys must not be in plain text.
- **Watch out:** Skipping the basics of Ansible Vault & Secrets and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `commit encrypted vault.yml` and finishes at `render config`.
- **Remember the analogy:** Think of it like an office ID badge.
- Practice **Ansible Vault & Secrets** once with a small snippet before moving to the next lesson.
