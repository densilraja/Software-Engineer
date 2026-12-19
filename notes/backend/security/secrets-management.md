# Secrets Management

> **Level:** Advanced · Never commit API keys, DB passwords or private keys to Git.

## In one line

Never commit API keys, DB passwords or private keys to Git.

## Real-life analogy

Hardcoding a password in Git is like taping your ATM PIN onto the front of your card. A secrets manager is a bank locker that hands out a temporary key only to verified staff.

## Why it exists

- **Without it:** Without **Secrets Management**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Never commit API keys, DB passwords or private keys to Git.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **order-service pod** → **Secrets Manager** (`authenticate with IAM role`): The pod proves who it is. No key in git, the image or env files.
2. **Secrets Manager** → **order-service pod** (`payment API key + DB password`): The secret is delivered into memory and the access is audited.
3. **order-service pod** → **Database** (`connect`): When the secret is rotated every 30 days, new pods get the new one automatically.

## Small example

```bash
# Fetch a secret at runtime with AWS CLI
aws secretsmanager get-secret-value --secret-id prod/orders/db --query SecretString --output text
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

On **every production login, checkout, and admin endpoint**, this protects customer accounts, tokens, and money from attackers.

## Common mistakes

- Scan repos with gitleaks and rotate immediately on any leak.
- Skipping the basics of **Secrets Management** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Secrets Management** locally.

## Interview corner

<details><summary>Why prefer a dedicated secrets manager over plain Kubernetes Secrets?</summary>
Default Kubernetes Secrets are only Base64-encoded in etcd unless encryption-at-rest is enabled. Secrets managers add KMS encryption, audit logs, fine-grained IAM, and automatic rotation.
</details>

<details><summary>Explain Secrets Management in simple words.</summary>
Never commit API keys, DB passwords or private keys to Git. Think of it like this: Hardcoding a password in Git is like taping your ATM PIN onto the front of your card.
</details>

<details><summary>When would you use Secrets Management in a real backend project?</summary>
On every production login, checkout, and admin endpoint, this protects customer accounts, tokens, and money from attackers. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Never commit API keys, DB passwords or private keys to Git.
- Zero secrets in Git, Docker images, or application logs.
- Use Vault / AWS Secrets Manager + automatic rotation.
- Scan repos with gitleaks and rotate immediately on any leak.
- If a secret is ever pushed to Git, consider it permanently compromised: rotate it immediately (simply deleting it in a later commit leaves it in Git history).
