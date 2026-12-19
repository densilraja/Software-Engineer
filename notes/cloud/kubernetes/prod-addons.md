# Production Add-ons (cert-manager, IRSA, Karpenter)

> **Level:** Advanced · Raw Kubernetes only schedules pods; production clusters rely on add-ons for auto-TLS, keyless AWS access, secret sync, and fast node scaling.

## In one line

Raw Kubernetes only schedules pods; production clusters rely on add-ons for auto-TLS, keyless AWS access, secret sync, and fast node scaling.

## Real-life analogy

A newly built flat gives you bare walls and floors. Add-ons are the automatic water pump (`Karpenter`), auto-renewing building pass (`cert-manager`), and smart locker (`External Secrets`).

## Why it exists

- **Without it:** TLS certs expire at 3 AM, developers paste static AWS access keys into K8s Secrets, and new nodes take 4 minutes to boot during traffic spikes.
- **With it:** Certificates auto-renew via Let's Encrypt, pods assume IAM roles with zero keys (IRSA / Pod Identity), and Karpenter launches right-sized nodes in ~45 seconds.

## How it works

Each numbered step below matches one move in the animation above.

1. **invoice-pod** → **AWS STS** (`projected JWT`): Pod sends its Kubernetes ServiceAccount OIDC token to AWS STS.
2. **AWS STS** → **invoice-pod** (`temp creds (1h)`): STS returns short-lived credentials scoped only to invoice-s3-role.
3. **invoice-pod** → **S3 Bucket** (`PUT receipt.pdf`): Uploads receipt safely; no other pod on the node can access S3.

## Small example

```yaml
# 1. Automatic HTTPS cert via cert-manager on Ingress
metadata:
  annotations:
    cert-manager.io/cluster-issuer: letsencrypt-prod
---
# 2. AWS IRSA: bind K8s ServiceAccount to an IAM Role (no access keys!)
apiVersion: v1
kind: ServiceAccount
metadata:
  name: order-api-sa
  annotations:
    eks.amazonaws.com/role-arn: arn:aws:iam::123456789012:role/order-s3-role
```

**Expected output:** Pods running with `order-api-sa` automatically receive short-lived AWS STS credentials for S3 without any static keys in Kubernetes.

## Hands-on: more code and commands

| Add-on | Job it automates |
|---|---|
| **cert-manager** | Issues & renews Let's Encrypt / ACM TLS certificates automatically |
| **ExternalDNS** | Syncs Ingress hostnames to Route 53 / Cloud DNS automatically |
| **External Secrets Operator (ESO)** | Syncs AWS Secrets Manager / Vault into K8s Secrets |
| **IRSA / EKS Pod Identity** | Maps a K8s ServiceAccount to an AWS IAM Role (zero static keys) |
| **Karpenter** | Provisions right-sized EC2/Spot nodes directly in ~45s and consolidates idle nodes |

## Real project use

In our EKS cluster, **Karpenter** cuts compute spend 35% by packing pods onto Spot instances and consolidating idle nodes at night, while **IRSA** gives the invoice service S3 access with zero credentials stored.

## Common mistakes

- Giving the EC2 node IAM role broad S3/DB permissions — then EVERY pod on that node inherits them! Use IRSA/Pod Identity per ServiceAccount.
- Storing production secrets as base64 YAML in Git instead of syncing them via External Secrets Operator.
- Letting TLS certificates renew manually instead of automating with cert-manager.

## Interview corner

<details><summary>How does AWS IRSA (or EKS Pod Identity) work?</summary>
The pod's ServiceAccount is linked to an IAM Role. AWS injects a short-lived projected OIDC token that the AWS SDK exchanges via STS for temporary credentials scoped only to that pod.
</details>

<details><summary>Why is Karpenter replacing Cluster Autoscaler on EKS?</summary>
Cluster Autoscaler scales rigid pre-defined Auto Scaling Groups slowly. Karpenter inspects pending pods directly, picks the cheapest matching EC2/Spot instance type, boots it in ~45s, and consolidates underutilized nodes.
</details>

<details><summary>What does External Secrets Operator do?</summary>
It polls an external store (AWS Secrets Manager, Vault, GCP Secret Manager) and creates/refreshes native Kubernetes Secrets automatically so real secrets never enter Git.
</details>

## Quick revision

- **cert-manager:** Automatically issues and renews TLS certificates (Let's Encrypt) for Ingresses.
- **IRSA / Pod Identity:** Gives each pod its own least-privilege AWS IAM Role with temporary STS tokens.
- **External Secrets Operator:** Syncs secrets from Vault or AWS Secrets Manager into K8s Secrets.
- **Karpenter:** Fast, right-sized node provisioning (~45s) plus automatic idle-node consolidation.
- **ExternalDNS:** Automatically creates and updates Route 53 DNS records from Ingress annotations.
