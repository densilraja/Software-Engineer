# Deploying Tomcat and Docker Apps with Ansible

> **Level:** Advanced · Two real playbooks: deploy a WAR to Tomcat, and run an app as a Docker container.

## In one line

Use `copy` or `get_url` plus a handler to push a WAR into Tomcat's webapps, and the `community.docker` collection to log in, pull and run containers on many hosts at once.

## Real-life analogy

One manager sending the same written instructions to ten shops at once, and each shop confirming "done" or "already like that".

## Why it exists

SSH-ing into each server and copying files does not scale and is not repeatable. Playbooks are idempotent: run them twice and nothing changes the second time.

## How it works

Deploy a WAR built by Jenkins:

```yaml
# deploy-war.yml
- hosts: tomcat
  become: true
  vars:
    war_src: "{{ lookup('env', 'WORKSPACE') }}/target/app.war"
  tasks:
    - name: Copy WAR
      copy:
        src: "{{ war_src }}"
        dest: /opt/tomcat/webapps/app.war
        owner: tomcat
        group: tomcat
      notify: restart tomcat
  handlers:
    - name: restart tomcat
      systemd: { name: tomcat, state: restarted }
```

Run an app container:

```yaml
# deploy-docker.yml   (ansible-galaxy collection install community.docker)
- hosts: app
  become: true
  tasks:
    - name: Install Docker
      apt: { name: [docker.io, python3-docker], state: present, update_cache: true }
    - name: Log in to registry
      community.docker.docker_login:
        username: "{{ registry_user }}"
        password: "{{ registry_pass }}"
    - name: Run container
      community.docker.docker_container:
        name: shop
        image: "example/shop:{{ app_version }}"
        pull: true
        state: started
        restart_policy: always
        published_ports: ["8080:8080"]
        env: { SPRING_PROFILES_ACTIVE: prod }
```

(For production installs, use Docker's own repo as in the Docker install guide instead of `docker.io`.)

## Small example

```bash
ansible-playbook -i inventory.ini deploy-war.yml
ansible-playbook -i inventory.ini deploy-docker.yml -e app_version=1.4.2 --ask-vault-pass
```

## Hands-on: more code and commands

```bash
ansible-playbook deploy-docker.yml --check --diff     # dry run
ansible-playbook deploy-docker.yml --limit app1
ansible app -b -m community.docker.docker_container_info -a "name=shop"
ansible-vault create group_vars/app/vault.yml          # registry_pass lives here
```

Building the image on the Ansible host first: `community.docker.docker_image` with `source: build` and `push: true`.

Rolling deploys: `serial: 1` at play level updates one host at a time behind the load balancer.

## Real project use

Jenkins builds and pushes the image, then runs `ansible-playbook deploy-docker.yml -e app_version=$GIT_COMMIT` against the app group.

## Common mistakes

- Using `shell: docker run ...`, which is not idempotent and fails on the second run.
- Restarting Tomcat on every run instead of only when the WAR changed (use handlers).
- Plain text registry passwords in the inventory.

## Interview corner

<details><summary>Why use the docker_container module instead of shell?</summary>

The module compares desired and actual state: it only recreates the container when the image, ports or env change, reports changed or ok correctly, and works with --check.
</details>

## Quick revision

- copy WAR + notify handler restart tomcat.
- community.docker docker_login, docker_container with pull and restart_policy.
- Vault for secrets, serial for rolling.
