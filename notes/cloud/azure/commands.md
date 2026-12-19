# Azure CLI Commands Cheat Sheet

> **Level:** Beginner · The az commands you reach for most.

## In one line

`az <group> <subgroup> <action>` with `-g` for resource group, `-n` for name and `-o table` for readable output.

## Real-life analogy

A TV remote with labelled buttons for each channel.

## Why it exists

Faster and scriptable compared to clicking in the Portal.

## How it works

```bash
# install on Ubuntu
curl -sL https://aka.ms/InstallAzureCLIDeb | sudo bash
az version
az login                       # browser login; az login --use-device-code on servers
az account show -o table
az account set -s <subscription>
az config set defaults.group=rg-demo defaults.location=centralindia
# groups and resources
az group create -n rg-demo -l centralindia
az group list -o table
az resource list -g rg-demo -o table
az group delete -n rg-demo --yes --no-wait
# VMs
az vm create -g rg-demo -n vm1 --image Ubuntu2404 --size Standard_B1s --generate-ssh-keys
az vm list -d -o table
az vm open-port -g rg-demo -n vm1 --port 8080
az vm deallocate -g rg-demo -n vm1
# storage
az storage account create -n stdemo$RANDOM -g rg-demo --sku Standard_LRS
az storage blob upload --account-name <acct> -c backups -f file.txt -n file.txt --auth-mode login
# containers
az acr create -g rg-demo -n acrdemo$RANDOM --sku Basic
az acr build -r <acr> -t api:1.0 .          # build in the cloud
az aks get-credentials -g rg-demo -n aks1
# web apps
az webapp up -n api-demo$RANDOM --runtime "JAVA:21-java21"
az webapp log tail -g rg-demo -n <app>
# queries
az vm list --query "[].{name:name, rg:resourceGroup}" -o table
```

## Small example

`az vm list -d --query "[?powerState=='VM running'].name" -o tsv` lists running VMs by name.

## Hands-on: more code and commands

```bash
az find "az aks create"        # examples from the docs
az interactive                 # shell with autocomplete
```

## Real project use

Wrap common tasks in scripts and run them from CI with an OIDC login.

## Common mistakes

Forgetting `--auth-mode login` on storage commands and falling back to account keys.

## Interview corner

<details><summary>How do you script az output?</summary>

Use `--query` (JMESPath) with `-o tsv` to get plain values into shell variables.
</details>

## Quick revision

- az login, account set, -g, -n, -o table, --query.
