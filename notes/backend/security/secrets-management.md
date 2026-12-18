# Secrets Management

> Never commit API keys, DB passwords or private keys to Git. Inject them at runtime from a dedicated secrets manager with auditing and automatic rotation.

## Best practices

1. **Local dev:** `.env` (listed in `.gitignore`) + `.env.example` with placeholders.
2. **Production:** AWS Secrets Manager, GCP Secret Manager, or HashiCorp Vault (mounted as tmpfs files or env vars via External Secrets Operator).
3. **CI/CD:** Prefer short-lived **OIDC** tokens over static cloud access keys.
4. **Rotation & scanning:** Rotate on a schedule and run `gitleaks` / GitHub secret scanning on every push.

## Runnable example

```bash
# Fetch a secret at runtime with AWS CLI
aws secretsmanager get-secret-value --secret-id prod/orders/db --query SecretString --output text
```

## Common pitfalls (watch out)

- **Watch out:** If a secret is ever pushed to Git, consider it permanently compromised — rotate it immediately (simply deleting it in a later commit leaves it in Git history).

## Interview questions

<details><summary>Why prefer a dedicated secrets manager over plain Kubernetes Secrets?</summary>
Default Kubernetes Secrets are only Base64-encoded in etcd unless encryption-at-rest is enabled. Secrets managers add KMS encryption, audit logs, fine-grained IAM, and automatic rotation.
</details>

## Quick recap

- Zero secrets in Git, Docker images, or application logs.
- Use Vault / AWS Secrets Manager + automatic rotation.
- Scan repos with gitleaks and rotate immediately on any leak.
