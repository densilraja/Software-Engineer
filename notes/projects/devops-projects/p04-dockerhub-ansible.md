# Project 4: Docker Hub and Ansible

> **Level:** Intermediate · Separate building from running: build and push to Docker Hub, then Ansible pulls and runs the image on the app servers.

## In one line

The ansible node builds the image and pushes it to Docker Hub with a version tag; a second play makes every app host pull that tag and run it.

## Real-life analogy

A central warehouse (registry). The factory ships to the warehouse once, and every shop collects from there.

## Why it exists

App servers no longer need the source, the WAR or a Dockerfile. They only pull a tested image.

## How it works

Servers: jenkins, ansible (with Docker for building), one or more app hosts (Docker only).

1. Create a Docker Hub repo `<user>/webapp` and an access token.
2. Store the token with Ansible Vault (`group_vars/all/vault.yml`) or as a Jenkins credential passed in with `-e`.
3. Playbook:

```yaml
- hosts: localhost
  tasks:
    - community.docker.docker_login: { username: "{{ hub_user }}", password: "{{ hub_token }}" }
    - community.docker.docker_image:
        name: "{{ hub_user }}/webapp"
        tag: "{{ build_no }}"
        source: build
        build: { path: /opt/docker }
        push: true
- hosts: app
  become: true
  tasks:
    - community.docker.docker_container:
        name: webapp
        image: "{{ hub_user }}/webapp:{{ build_no }}"
        pull: true
        state: started
        restart_policy: always
        published_ports: ["8080:8080"]
```

## Small example

```bash
ansible-playbook -i hosts hub-deploy.yml -e build_no=43 --vault-password-file ~/.vault_pass
docker pull <user>/webapp:43     # anyone with access can pull the same image
```

## Hands-on: more code and commands

```bash
ansible-vault create group_vars/all/vault.yml     # hub_token: ...
ansible-playbook hub-deploy.yml -e build_no=42 --ask-vault-pass   # roll back to 42
```

## Real project use

Same pattern with ECR, ACR, GHCR or a private registry; only the login step changes.

## Common mistakes

- Pushing with your Docker Hub password instead of an access token.
- Public repo for a private app.
- App hosts not logged in when the repo is private.

## Interview corner

<details><summary>How do you roll back?</summary>

Re-run the deploy play with the previous build number. The image is already in the registry, so the hosts just pull and run it.
</details>

## Quick revision

- Build and push with a version tag.
- App hosts pull and run, nothing else.
- Tokens in Vault, roll back by tag.
