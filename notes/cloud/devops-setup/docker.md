# Docker Engine and Compose

> **Level:** Beginner · Install Docker from Docker's own apt repo, with the Compose plugin.

## In one line

Add Docker's GPG key and repo, install docker-ce with the buildx and compose plugins, and add your user to the docker group.

## Real-life analogy

Getting the engine straight from the manufacturer instead of an old one from the corner shop (Ubuntu's docker.io package).

## Why it exists

The official repo has current versions and the `docker compose` plugin.

## How it works

```bash
sudo apt remove -y docker.io docker-compose podman-docker containerd runc 2>/dev/null
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] \
https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo $VERSION_CODENAME) stable" \
 | sudo tee /etc/apt/sources.list.d/docker.list
sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
sudo usermod -aG docker $USER        # log out and in again
```

## Small example

```bash
docker run --rm hello-world
docker compose version
```

## Hands-on: more code and commands

```bash
sudo systemctl enable --now docker
docker info | head
sudo usermod -aG docker jenkins && sudo systemctl restart jenkins   # let Jenkins run docker
```

## Real project use

Jenkins agents and app servers both get Docker this way, usually through an Ansible role.

## Common mistakes

- "permission denied on /var/run/docker.sock": the user is not in the docker group or did not log in again.
- Using `docker-compose` (old v1) instead of `docker compose`.

## Interview corner

<details><summary>Is adding a user to the docker group safe?</summary>

It is effectively root access, since that user can start a container mounting the host filesystem. Only give it to trusted users and service accounts, or use rootless Docker.
</details>

## Quick revision

- Official repo, docker-ce + compose plugin.
- usermod -aG docker, re-login.
- docker group equals root.
