# Private Docker Registry

> **Level:** Intermediate · Host your own image store with the official registry image.

## In one line

`docker run -d -p 5000:5000 registry:2` gives you a registry; add TLS and basic auth for anything beyond your laptop, then tag images as `host:5000/name:tag` and push.

## Real-life analogy

Docker Hub is a public library. A private registry is your company's own bookshelf: only your books, only your people.

## Why it exists

Keep internal images private, avoid Docker Hub pull limits, and keep images close to your servers.

## How it works

- Image name decides the registry: `registry.example.com:5000/shop-api:1.0`.
- Docker only talks HTTPS to registries unless you list them in `insecure-registries` (labs only).
- Storage: a volume on disk, or S3 with the storage driver config.

```bash
mkdir -p auth certs
docker run --rm --entrypoint htpasswd httpd:2 -Bbn ci 'Change-Me-1' > auth/htpasswd
# certs/domain.crt and certs/domain.key from your CA or Let's Encrypt
docker run -d --restart=always --name registry -p 5000:5000 \
  -v registry-data:/var/lib/registry \
  -v $PWD/auth:/auth -v $PWD/certs:/certs \
  -e REGISTRY_AUTH=htpasswd -e REGISTRY_AUTH_HTPASSWD_REALM=Registry \
  -e REGISTRY_AUTH_HTPASSWD_PATH=/auth/htpasswd \
  -e REGISTRY_HTTP_TLS_CERTIFICATE=/certs/domain.crt \
  -e REGISTRY_HTTP_TLS_KEY=/certs/domain.key \
  registry:2
```

## Small example

```bash
docker login registry.example.com:5000
docker tag shop-api:1.0 registry.example.com:5000/shop-api:1.0
docker push registry.example.com:5000/shop-api:1.0
docker pull registry.example.com:5000/shop-api:1.0
```

Lab without TLS: add `{"insecure-registries": ["10.0.1.20:5000"]}` to `/etc/docker/daemon.json` on each client and restart Docker.

## Hands-on: more code and commands

```bash
curl -u ci:Change-Me-1 https://registry.example.com:5000/v2/_catalog
curl -u ci:Change-Me-1 https://registry.example.com:5000/v2/shop-api/tags/list
docker exec registry bin/registry garbage-collect /etc/docker/registry/config.yml   # after deleting tags
```

Kubernetes pulls: `kubectl create secret docker-registry regcred --docker-server=registry.example.com:5000 --docker-username=ci --docker-password=...` and `imagePullSecrets: [{name: regcred}]`.

## Real project use

Many teams use a managed registry (ECR, ACR, GHCR) or Nexus / Harbor with scanning and roles. registry:2 is fine for labs and small setups.

## Common mistakes

- "http: server gave HTTP response to HTTPS client": no TLS and not in insecure-registries.
- No auth on a registry with a public IP.
- Forgetting the volume, losing every image when the container is removed.

## Interview corner

<details><summary>How does Docker know which registry to push to?</summary>

From the image name. If the first part has a dot or a port (like host:5000/), that is the registry; otherwise it defaults to Docker Hub.
</details>

## Quick revision

- registry:2 on 5000 with a volume.
- htpasswd auth plus TLS, or insecure-registries for labs.
- tag host:5000/name:tag, push, pull.
