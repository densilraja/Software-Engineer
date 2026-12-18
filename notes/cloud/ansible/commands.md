# Ansible Commands Cheat Sheet

> Ad-hoc commands, playbook flags, inventory checks, Galaxy, Vault and debugging, all in one page.

## Install & check
```bash
pipx install ansible-core   # or: pip install ansible
ansible --version
ansible-config dump --only-changed
ansible-doc -l | grep aws         # list modules
ansible-doc ansible.builtin.apt   # module docs + examples
```

## Inventory
```bash
ansible-inventory -i inventory/ --graph
ansible-inventory -i inventory/aws_ec2.yml --list | jq
ansible all -i inventory/ --list-hosts
ansible web -m ping
```

## Ad-hoc
```bash
ansible all -m ping
ansible web -a "uptime"
ansible web -m shell -a "df -h / | tail -1"
ansible web -b -m apt -a "name=nginx state=present update_cache=true"
ansible web -b -m service -a "name=nginx state=restarted"
ansible web -m copy -a "src=app.conf dest=/etc/app/app.conf mode=0644" -b
ansible db -m setup -a "filter=ansible_memtotal_mb"
ansible all -m reboot -b --limit web1
ansible web -f 20 -a "systemctl is-active orders"     # 20 parallel forks
```

## Playbooks
```bash
ansible-playbook -i inventory/ site.yml
ansible-playbook site.yml --check --diff          # dry run with diffs
ansible-playbook site.yml --limit web1,web2       # subset of hosts
ansible-playbook site.yml --tags nginx            # only tagged tasks
ansible-playbook site.yml --skip-tags slow
ansible-playbook site.yml -e "app_version=1.5.0 env=prod"
ansible-playbook site.yml --start-at-task "Deploy config"
ansible-playbook site.yml --step                  # confirm each task
ansible-playbook site.yml --syntax-check
ansible-playbook site.yml --list-tasks
ansible-playbook site.yml --list-hosts
ansible-playbook site.yml -vvv                    # verbose (SSH details)
ansible-playbook site.yml --ask-become-pass
```

## Roles & collections
```bash
ansible-galaxy role init roles/nginx
ansible-galaxy install -r requirements.yml
ansible-galaxy collection install amazon.aws community.general
ansible-galaxy collection list
molecule test                                     # test a role in containers
ansible-lint site.yml
```

## Vault
```bash
ansible-vault create group_vars/prod/vault.yml
ansible-vault edit group_vars/prod/vault.yml
ansible-vault view group_vars/prod/vault.yml
ansible-vault encrypt secrets.yml
ansible-vault decrypt secrets.yml
ansible-vault rekey group_vars/prod/vault.yml
ansible-vault encrypt_string 's3cr3t' --name db_password
ansible-playbook site.yml --ask-vault-pass
ansible-playbook site.yml --vault-password-file ~/.vault_pass
```

## Debug helpers in playbooks
```yaml
- ansible.builtin.debug: var=ansible_facts.distribution
- ansible.builtin.debug: msg="Port is {{ app_port }} on {{ inventory_hostname }}"
- ansible.builtin.assert:
    that: [app_port | int > 1024]
```

## Interview questions
<details><summary>How do you test a playbook safely before running it in production?</summary>--syntax-check, ansible-lint, --check --diff against a limited host group, Molecule for roles, then roll out with serial.</details>

## Quick recap
ansible (ad-hoc) / ansible-playbook (--check --diff --limit --tags -e -vvv) / ansible-inventory / ansible-galaxy / ansible-vault / ansible-doc.
