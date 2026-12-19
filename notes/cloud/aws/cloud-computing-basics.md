# Cloud Computing Basics

> **Level:** Beginner · Renting computers by the minute instead of buying them, and choosing how much of the work you hand over.

## In one line

Cloud computing means using someone else's servers, storage and services over the internet, paying for what you use, and scaling up or down in minutes.

## Real-life analogy

Owning a car (on-premise), leasing a car (IaaS), taking a taxi (PaaS), taking a bus (SaaS). The further you go, the less you maintain and the less you control.

## Why it exists

- Buying servers takes weeks and money up front, and they sit idle at night.
- Cloud gives on-demand self service, broad network access, shared resource pools, rapid elasticity and measured (metered) usage. These five traits are the standard NIST definition.

## How it works

**Deployment models (where it runs, who shares it):**

| Model | Meaning | Example |
| --- | --- | --- |
| Public | Shared provider infra, open to anyone who pays | AWS, Azure, GCP |
| Private | Cloud style infra used by one organisation only | OpenStack or VMware in a bank's own data centre |
| Hybrid | Private plus public, connected | Core DB on premise, web tier on AWS over VPN |
| Community | Shared by organisations with common needs | A government cloud for several agencies |
| Multi-cloud | More than one public provider | AWS for compute, GCP for analytics |

**Service models (who manages what):**

| Layer | On-premise | IaaS | PaaS | SaaS |
| --- | --- | --- | --- | --- |
| Application | you | you | you | provider |
| Data | you | you | you | provider (you own the content) |
| Runtime, middleware | you | you | provider | provider |
| OS | you | you | provider | provider |
| Virtualisation, servers, storage, network | you | provider | provider | provider |

- **IaaS**: EC2, Azure VM, Compute Engine. You get a VM and patch it yourself.
- **PaaS**: Elastic Beanstalk, Azure App Service, Heroku, RDS. You push code or data, the platform runs it.
- **SaaS**: Gmail, Jira, Salesforce. You just use the software.
- Newer: **FaaS / serverless** (Lambda) and **CaaS** (ECS, EKS).

## Small example

Same Spring Boot app three ways: on EC2 you install Java, Tomcat and patches (IaaS). On Elastic Beanstalk you upload the jar (PaaS). If you just used a hosted shop builder, it would be SaaS.

## Hands-on: more code and commands

```bash
# IaaS: you own the VM
aws ec2 run-instances --image-id ami-xxxx --instance-type t3.micro --key-name demo
# PaaS: you hand over the app
eb init -p corretto-21 demo-app && eb create demo-env
# Serverless: you hand over a function
aws lambda invoke --function-name hello out.json
```

## Real project use

- Start on PaaS or managed services (RDS, ECS) to move fast, drop to IaaS when you need full OS control.
- Shared responsibility: the provider secures the cloud, you secure what you put in it (IAM, security groups, patches on IaaS).
- Pricing models: on-demand, reserved or savings plans, spot.

## Common mistakes

- Thinking cloud means "no ops". On IaaS you still patch the OS.
- Leaving resources running: cloud bills by the hour.
- Mixing up hybrid (private plus public) with multi-cloud (two public providers).

## Interview corner

<details><summary>Explain IaaS, PaaS and SaaS with examples.</summary>

IaaS gives raw VMs and network (EC2), you manage OS upward. PaaS runs your code and manages OS and runtime (Beanstalk, App Service). SaaS is finished software you just use (Gmail, Jira).
</details>

<details><summary>What is the shared responsibility model?</summary>

The provider is responsible for the physical data centre, hardware and hypervisor. The customer is responsible for their data, IAM, network rules and, on IaaS, the OS and apps.
</details>

## Quick revision

- Deployment: public, private, hybrid, community (plus multi-cloud).
- Service: IaaS (VM), PaaS (platform), SaaS (software), plus serverless.
- Five traits: on-demand, network access, pooling, elasticity, metered.
