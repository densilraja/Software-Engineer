# SSH & SCP

> Connect securely to remote Linux hosts with Ed25519 keys, copy files with scp/rsync, and tunnel private ports safely.

## Runnable example

```bash
ssh-keygen -t ed25519 -C "you@company.com"
ssh-copy-id ubuntu@10.0.1.50
ssh ubuntu@10.0.1.50
scp app.jar ubuntu@10.0.1.50:/opt/
rsync -avz --progress dist/ ubuntu@10.0.1.50:/var/www/
# Local port forward: reach private DB on localhost:15432
ssh -L 15432:db.internal:5432 bastion
```

## Common pitfalls (watch out)

- **Watch out:** Disable password login (PasswordAuthentication no) and root SSH login on public servers — use Ed25519 keys with chmod 600.

## Interview questions

<details><summary>What is the advantage of `rsync` over `scp`?</summary>
rsync transfers only the changed file deltas, can resume interrupted transfers, and supports --delete for mirroring directories.
</details>

## Quick recap

- ssh-keygen -t ed25519 · chmod 600 ~/.ssh/id_ed25519 · define aliases in ~/.ssh/config.
- ssh -L local:remote:port bastion for secure port forwarding.
