# SSH & SCP

> **Level:** Intermediate · Connect securely to remote Linux hosts with Ed25519 keys, copy files with scp/rsync, and tunnel private ports safely.

## In one line

Connect securely to remote Linux hosts with Ed25519 keys, copy files with scp/rsync, and tunnel private ports safely.

## Real-life analogy

Think of the Linux shell like a chef's sharp knife: a few short moves get work done faster than clicking through ten menus.

## Why it exists

- **Without it:** Without **SSH & SCP**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Connect securely to remote Linux hosts with Ed25519 keys, copy files with scp/rsync, and tunnel private ports safely.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Laptop** → **Bastion** (`SSH key auth`): Private key never leaves your laptop; bastion checks public key.
2. **Bastion** → **Private DB** (`forward :5432`): Encrypted tunnel exposes private DB safely on localhost:15432.
3. **Result**: The workflow finishes cleanly and returns the updated state to the caller.

## Small example

```bash
ssh-keygen -t ed25519 -C "you@company.com"
ssh-copy-id ubuntu@10.0.1.50
ssh ubuntu@10.0.1.50
scp app.jar ubuntu@10.0.1.50:/opt/
rsync -avz --progress dist/ ubuntu@10.0.1.50:/var/www/
# Local port forward: reach private DB on localhost:15432
ssh -L 15432:db.internal:5432 bastion
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

When you **SSH into an EC2 server or inspect a Docker container** to debug a failing API, you run this directly.

## Common mistakes

- Skipping the basics of **SSH & SCP** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **SSH & SCP** locally.
- Copying a snippet from the internet without checking how **SSH & SCP** behaves under real production load.

## Interview corner

<details><summary>What is the advantage of rsync over scp?</summary>
rsync transfers only the changed file deltas, can resume interrupted transfers, and supports --delete for mirroring directories.
</details>

<details><summary>Explain SSH & SCP in simple words.</summary>
Connect securely to remote Linux hosts with Ed25519 keys, copy files with scp/rsync, and tunnel private ports safely. Think of it like this: Think of the Linux shell like a chef's sharp knife, a few short moves get work done faster than clicking through ten menus.
</details>

<details><summary>When would you use SSH & SCP in a real backend project?</summary>
When you SSH into an EC2 server or inspect a Docker container to debug a failing API, you run this directly. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Connect securely to remote Linux hosts with Ed25519 keys, copy files with scp/rsync, and tunnel private ports safely.
- ssh-keygen -t ed25519 · chmod 600 ~/.ssh/id_ed25519 · define aliases in ~/.ssh/config.
- ssh -L local:remote:port bastion for secure port forwarding.
- Disable password login (PasswordAuthentication no) and root SSH login on public servers: use Ed25519 keys with chmod 600.
- **Watch out:** Skipping the basics of SSH & SCP and jumping straight into advanced tuning before measuring.
