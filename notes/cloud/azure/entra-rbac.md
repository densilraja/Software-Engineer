# Entra ID, RBAC and Key Vault

> **Level:** Intermediate · Identity (Entra ID, formerly Azure AD), permissions (RBAC) and secrets (Key Vault).

## In one line

Entra ID holds users, groups, service principals and managed identities; Azure RBAC assigns them roles at a scope; Key Vault stores secrets they are allowed to read.

## Real-life analogy

Entra ID is the HR department issuing ID cards, RBAC is the list of which rooms each card opens, Key Vault is the safe.

## Why it exists

Least privilege access for people, pipelines and apps without passwords in code.

## How it works

- **Role assignment** = who (security principal) + what (role definition) + where (scope: management group, subscription, resource group or resource).
- Built in roles: Owner, Contributor (everything but access), Reader, plus service roles like AcrPush, Storage Blob Data Reader, Key Vault Secrets User.
- **Service principal**: an app identity for CI tools. Prefer **workload identity federation** (OIDC from GitHub Actions) so no client secret is stored.
- **Managed identity**: an identity Azure gives a VM, App Service or AKS pod.
- **Key Vault**: secrets, keys and certificates, with RBAC.

## Small example

```bash
az ad group create --display-name devs --mail-nickname devs
az role assignment create --assignee-object-id <groupId> --role Contributor --scope /subscriptions/<sub>/resourceGroups/rg-shop-dev
az keyvault create -g rg-demo -n kv-shop-demo --enable-rbac-authorization true
az keyvault secret set --vault-name kv-shop-demo -n db-password --value 'example-only'
az webapp identity assign -g rg-demo -n shop-api-demo123
```

## Hands-on: more code and commands

```bash
az role assignment list --assignee <id> -o table
az ad sp create-for-rbac -n sp-ci --role Contributor --scopes /subscriptions/<sub>/resourceGroups/rg-shop-dev
az keyvault secret show --vault-name kv-shop-demo -n db-password --query value -o tsv
```

## Real project use

GitHub Actions signs in with OIDC federation to a service principal that is Contributor on one resource group only; the app reads its DB password from Key Vault with its managed identity.

## Common mistakes

- Giving Owner at subscription level to a pipeline.
- Storing client secrets in repo variables when OIDC is available.

## Interview corner

<details><summary>Service principal vs managed identity?</summary>

Both are non human identities. A service principal is created and managed by you (with a secret, certificate or federation). A managed identity is created and rotated by Azure for one Azure resource, so there is nothing to store.
</details>

## Quick revision

- Who + role + scope = role assignment.
- Managed identity for Azure resources, OIDC federation for CI.
- Secrets in Key Vault.
