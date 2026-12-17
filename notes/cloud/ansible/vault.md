# Ansible Vault & Secrets

> Playbooks live in Git, but passwords and keys must not be in plain text. **Ansible Vault** encrypts files or single values with AES-256; they're decrypted in memory at run time with a vault password.

## Encrypting
```bash
ansible-vault create group_vars/prod/vault.yml
ansible-vault edit   group_vars/prod/vault.yml
ansible-vault encrypt secrets.yml
ansible-vault view   group_vars/prod/vault.yml
ansible-vault rekey  group_vars/prod/vault.yml          # change password
ansible-vault encrypt_string 's3cr3t' --name 'db_password'
```
Stored file looks like:
```
$ANSIBLE_VAULT;1.1;AES256
6638643965393837…
```

## Recommended pattern
```yaml
# group_vars/prod/vars.yml   (plain, readable)
db_password: "{{ vault_db_password }}"

# group_vars/prod/vault.yml  (encrypted)
vault_db_password: s3cr3t
```
You can grep where a secret is used without decrypting.

## Running
```bash
ansible-playbook site.yml --ask-vault-pass
ansible-playbook site.yml --vault-password-file ~/.vault_pass     # CI: from a secret
ansible-playbook site.yml --vault-id prod@prompt --vault-id dev@~/.dev_pass
```
Add `no_log: true` to tasks that handle secrets so they don't appear in output/logs.

## External secret stores
Instead of storing secrets at all, fetch them at run time:
```yaml
db_password: "{{ lookup('amazon.aws.aws_secret', 'prod/orders/db') }}"
api_key: "{{ lookup('community.hashi_vault.hashi_vault', 'secret=kv/data/orders:api_key') }}"
```

## Interview questions
<details><summary>How do you keep secrets in an Ansible repo?</summary>Encrypt them with Ansible Vault (variables prefixed vault_ and referenced from plain vars), keep the vault password out of Git (CI secret or password manager), use no_log, or look secrets up from a secret manager at run time.</details>

## Quick recap
Vault encrypts files/strings in Git; password supplied at run time; no_log hides output; secret-manager lookups avoid storing secrets at all.
