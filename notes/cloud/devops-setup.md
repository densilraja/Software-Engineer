# Tool Install Guides (Ubuntu)

> **Level:** Beginner · Copy paste friendly installs for a fresh Ubuntu 24.04 server, with the instance size each tool really needs.

## In one line

Each page here takes a clean Ubuntu 24.04 box (local VM or EC2) to a working tool, using the vendor's own package repo or release where possible.

## Real-life analogy

A set of recipe cards: same kitchen prep every time, then the specific steps for each dish.

## Why it exists

Labs and interviews keep asking "set up Jenkins / Nexus / Sonar on a server". Doing it from memory wastes hours on missing Java, wrong ports or too little RAM.

## How it works

Common prep on every new server:

```bash
sudo apt update && sudo apt upgrade -y
sudo hostnamectl set-hostname jenkins
sudo timedatectl set-timezone Asia/Kolkata
sudo apt install -y curl wget unzip gnupg ca-certificates git
```

Suggested sizes (AWS names, similar on Azure or local VMs):

| Tool | Min size | RAM | Port |
| --- | --- | --- | --- |
| MySQL (lab) | t3.micro | 1 GB | 3306 |
| Docker host | t3.small | 2 GB | depends |
| Jenkins | t3.medium | 4 GB | 8080 |
| SonarQube | t3.medium | 4 GB (more is better) | 9000 |
| Nexus | t3.medium (t3.large better) | 4 to 8 GB | 8081 |
| Prometheus + Grafana | t3.small | 2 GB | 9090, 3000 |
| Node Exporter | any | tiny | 9100 |
| Ansible control node | t3.micro | 1 GB | 22 out |
| kubeadm control plane | t3.medium | 2 vCPU, 4 GB | 6443 |

Rules that save pain:

- Install from the vendor repo, not random blog tarballs.
- Check the current version on the official site; versions below are examples.
- Open the port in **both** the security group and ufw (if ufw is on).
- Stop lab instances when you are done.

## Small example

```bash
sudo ufw allow OpenSSH
sudo ufw allow 8080/tcp
sudo ufw enable
sudo ufw status
```

## Hands-on: more code and commands

```bash
free -h; nproc; df -h /          # check the box is big enough
sudo ss -tulpn                    # what is listening
journalctl -u <service> -f        # follow a service's logs
```

## Real project use

Turn each of these into an Ansible role or a Packer image once you have done it by hand twice.

## Common mistakes

- Running SonarQube or Nexus on 1 GB RAM.
- Forgetting the security group and blaming the tool.

## Interview corner

<details><summary>A tool is installed but you cannot open its page. What do you check?</summary>

Service status and logs, `ss -tulpn` to see it listens on the right port and address, ufw, the security group or NSG, then the URL and protocol.
</details>

## Quick revision

- apt update, set hostname, install basics.
- Right size the instance.
- Open port in SG and ufw, check logs with journalctl.
