# Ansible Control Node and Workers

> **Level:** Beginner · One control node with Ansible, many workers that only need SSH and Python.

## In one line

Install Ansible on the control node, create an SSH key, copy it to each worker, list the workers in an inventory and run `ansible all -m ping`.

## Real-life analogy

The control node is the manager with a walkie talkie (SSH); workers do not need any special app, just to be able to hear.

## Why it exists

Ansible is agentless, so setup is only about SSH access and an inventory.

## How it works

On the control node:

```bash
sudo apt update
sudo apt install -y software-properties-common
sudo add-apt-repository --yes --update ppa:ansible/ansible
sudo apt install -y ansible
ansible --version
ssh-keygen -t ed25519 -N '' -f ~/.ssh/id_ed25519
```

Get the public key onto each worker. With password login: `ssh-copy-id ubuntu@10.0.1.11`. On EC2 (keys only), append `~/.ssh/id_ed25519.pub` to the worker's `~/.ssh/authorized_keys` using your existing key, or put it in user data at launch.

Inventory:

```ini
# /etc/ansible/hosts  (or ./inventory.ini)
[web]
10.0.1.11
10.0.1.12

[db]
10.0.2.10

[all:vars]
ansible_user=ubuntu
ansible_ssh_private_key_file=~/.ssh/id_ed25519
```

## Small example

```bash
ansible all -m ping
ansible web -a "uptime"
ansible web -b -m apt -a "name=nginx state=present update_cache=yes"
```

## Hands-on: more code and commands

```bash
ansible-inventory --graph
ansible all -m setup -a "filter=ansible_distribution*"
export ANSIBLE_HOST_KEY_CHECKING=False      # labs only, or pre-populate known_hosts
```

## Real project use

Keep inventory and playbooks in git; for AWS use the `amazon.aws.aws_ec2` dynamic inventory plugin to find hosts by tag.

## Common mistakes

- Permission denied (publickey): key not in authorized_keys for that user.
- Using `sudo ansible`, which uses root's SSH keys instead of yours.

## Interview corner

<details><summary>What does a worker need for Ansible?</summary>

SSH access and Python 3. No agent or daemon. Ubuntu already has Python.
</details>

## Quick revision

- PPA install on control node, ssh-keygen, copy key.
- Inventory groups, ansible all -m ping.
- Agentless: SSH + Python.
