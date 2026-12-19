# Microsoft Azure

> **Level:** Beginner · Microsoft's public cloud. Same ideas as AWS, different names and a stronger tie to Microsoft tools.

## In one line

Azure lets you rent compute, storage, networking and managed services from Microsoft, organised as tenant, management groups, subscriptions, resource groups and resources.

## Real-life analogy

The tenant is the company, a subscription is one department's credit card, a resource group is a project folder, and resources are the things inside the folder.

## Why it exists

- Many enterprises already use Microsoft 365, Active Directory and Windows, so Azure fits in easily.
- Interviews and job ads often ask for "AWS or Azure". Knowing the mapping makes you useful on both.

## How it works

| Level | What it is |
| --- | --- |
| Tenant (Entra ID) | Your organisation's identity directory |
| Management group | Groups subscriptions for policy |
| Subscription | Billing and quota boundary |
| Resource group | Logical folder; delete it and everything inside goes |
| Resource | A VM, storage account, database, and so on |

Every change goes through **Azure Resource Manager (ARM)**, whether you use the Portal, `az` CLI, PowerShell, Bicep, ARM templates or Terraform.

Regions are paired (for example Central India with South India) and many regions have availability zones 1, 2 and 3.

## Small example

```bash
az login
az group create -n rg-demo -l centralindia
az vm create -g rg-demo -n vm1 --image Ubuntu2404 --size Standard_B1s --admin-username azureuser --generate-ssh-keys
az group delete -n rg-demo --yes      # clean up everything
```

## Hands-on: more code and commands

```bash
az account list -o table
az account set --subscription "<name or id>"
az group list -o table
az resource list -g rg-demo -o table
```

## Real project use

One resource group per app per environment (rg-shop-dev, rg-shop-prod), tags for cost, and Terraform or Bicep for everything.

## Common mistakes

- Creating resources in random groups and forgetting them (costs).
- Confusing tenant with subscription.

## Interview corner

<details><summary>What is a resource group?</summary>

A logical container for resources that share a lifecycle. You apply access and policies to it and can delete everything in it at once. A resource lives in exactly one group.
</details>

## Quick revision

- Tenant > management group > subscription > resource group > resource.
- Everything goes through ARM.
- az CLI, Bicep or Terraform for repeatable work.
