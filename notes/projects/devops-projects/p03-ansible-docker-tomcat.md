# Project 3: Ansible Builds a Tomcat Container

> **Level:** Intermediate · Instead of copying a WAR into a Tomcat server, bake it into a Tomcat Docker image and run that container.

## In one line

Jenkins sends the WAR and a Dockerfile to the Docker host; Ansible builds the image and replaces the running container.

## Real-life analogy

Instead of delivering bread to a shop, you deliver a sealed food truck with the bread already inside. Any parking spot (server) can run it.

## Why it exists

The image holds the exact Java, Tomcat and app versions, so it runs the same everywhere.

## How it works

Servers: jenkins, ansible, docker-host (Docker installed, ansadmin in the docker group).

```dockerfile
# Dockerfile
FROM tomcat:10.1-jre21
RUN rm -rf /usr/local/tomcat/webapps/*
COPY app.war /usr/local/tomcat/webapps/ROOT.war
EXPOSE 8080
```

```yaml
# docker-deploy.yml
- hosts: docker
  become: true
  tasks:
    - name: Copy WAR and Dockerfile
      copy: { src: "/opt/ansible/{{ item }}", dest: "/opt/docker/{{ item }}" }
      loop: [app.war, Dockerfile]
    - name: Build image
      community.docker.docker_image:
        name: webapp
        tag: "{{ build_no }}"
        source: build
        build: { path: /opt/docker }
        force_source: true
    - name: Run container
      community.docker.docker_container:
        name: webapp
        image: "webapp:{{ build_no }}"
        state: started
        recreate: true
        published_ports: ["8080:8080"]
```

Jenkins exec command: `ansible-playbook -i /opt/ansible/hosts /opt/ansible/docker-deploy.yml -e build_no=$BUILD_NUMBER`.

## Small example

```bash
docker ps
curl -I http://<docker-host>:8080/
docker logs -f webapp
```

## Hands-on: more code and commands

```bash
ansible-galaxy collection install community.docker
sudo apt install -y python3-docker       # on the docker host, used by the module
docker images webapp
```

## Real project use

The step from "servers we configure" to "images we ship". Next projects push the image to a registry.

## Common mistakes

- The official Tomcat image has empty webapps in recent tags; copying as ROOT.war avoids 404 at /.
- Tagging every build as latest, so you cannot roll back.
- `python3-docker` missing on the target, so the module fails.

## Interview corner

<details><summary>What improved compared to copying WARs?</summary>

The runtime (Java and Tomcat versions) now ships with the app, deployments are a container swap, and rollback is running the previous tag.
</details>

## Quick revision

- Dockerfile FROM tomcat, COPY WAR as ROOT.war.
- Ansible docker_image (build) + docker_container (recreate).
- Tag with the build number.
