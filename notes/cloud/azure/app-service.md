# App Service

> **Level:** Intermediate · Azure's PaaS for web apps: push code or a container, get HTTPS, scaling and slots.

## In one line

App Service runs your web app (Java, Node, .NET, Python or a container) on Microsoft managed servers in an App Service Plan you pay for.

## Real-life analogy

A serviced apartment: you bring your clothes (code), they clean, fix and secure the place (OS, runtime, patches).

## Why it exists

Teams that just want to run a Spring Boot app without patching VMs.

## How it works

- **App Service Plan**: the compute (tier and size, for example B1, P1v3). Many apps can share one plan.
- **Web App**: your app, with a runtime stack like JAVA 21 or a Docker image.
- **Deployment slots**: staging and production; swap slots for near zero downtime deploys.
- **Scale up** (bigger plan) or **scale out** (more instances, autoscale rules).
- Settings go in App Settings (environment variables), secrets in Key Vault references.

## Small example

```bash
az appservice plan create -g rg-demo -n plan-shop --sku B1 --is-linux
az webapp create -g rg-demo -p plan-shop -n shop-api-demo123 --runtime "JAVA:21-java21"
az webapp deploy -g rg-demo -n shop-api-demo123 --src-path target/shop.jar --type jar
az webapp config appsettings set -g rg-demo -n shop-api-demo123 --settings SPRING_PROFILES_ACTIVE=prod
```

## Hands-on: more code and commands

```bash
az webapp log tail -g rg-demo -n shop-api-demo123
az webapp deployment slot create -g rg-demo -n shop-api-demo123 --slot staging
az webapp deployment slot swap -g rg-demo -n shop-api-demo123 --slot staging --target-slot production
az webapp list-runtimes --os linux
```

## Real project use

GitHub Actions builds the jar and deploys to the staging slot, smoke tests run, then a slot swap goes live.

## Common mistakes

- Expecting a free tier for production (no always on, no slots).
- Writing files to local disk and losing them on restart or scale out.

## Interview corner

<details><summary>How do deployment slots give zero downtime?</summary>

You deploy to a staging slot, it warms up, then a swap redirects production traffic to it. If anything is wrong you swap back.
</details>

## Quick revision

- Plan = compute, Web App = your app.
- Slots and swap for safe deploys.
- App settings for env vars, Key Vault for secrets.
