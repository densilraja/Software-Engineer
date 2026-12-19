# Firewalls (ufw/nftables) & SSH Hardening

> **Level:** Intermediate · Lock every Linux server down to default-deny inbound traffic with `ufw` (or `nftables`), ban SSH brute-forcers with `fail2ban`, and disable password/root SSH login.

## In one line

Lock every Linux server down to default-deny inbound traffic with `ufw` (or `nftables`), ban SSH brute-forcers with `fail2ban`, and disable password/root SSH login.

## Real-life analogy

Default-deny firewall is a bouncer with a short guest list (`22, 80, 443`). `fail2ban` is the guard who bans anyone knocking with the wrong key 5 times in a row.

## Why it exists

- **Without it:** Public EC2 servers receive thousands of automated SSH brute-force logins every hour, and an accidentally bound Redis port `6379` gets wiped by ransomware in minutes.
- **With it:** Only ports 80/443 (and SSH from your VPN/bastion) are reachable, SSH accepts Ed25519 keys only, and brute-forcers get auto-banned.

## How it works

Each numbered step below matches one move in the animation above.

1. **Scanner Bot** → **ufw / nftables** (`probe :6379`): ufw drops port 6379 silently.
2. **Scanner Bot** → **fail2ban** (`5 bad SSH`): fail2ban bans the attacker IP for 1 hour.
3. **ufw / nftables** → **Nginx :443** (`HTTPS :443`): Legitimate HTTPS traffic reaches Nginx cleanly.

## Small example

```bash
# 1. Allow SSH FIRST before enabling ufw (or you lock yourself out!)
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow from 10.0.0.0/8 to any port 22 proto tcp
sudo ufw allow 80/tcp && sudo ufw allow 443/tcp
sudo ufw enable && sudo ufw status verbose
```

**Expected output:** `Status: active` — only 22 (private), 80, and 443 allowed; everything else dropped.

## Real project use

Our Ansible baseline role configures `ufw`, `fail2ban`, `PasswordAuthentication no`, `PermitRootLogin no`, and unattended security upgrades on every new Ubuntu VM.

## Common mistakes

- Running `ufw enable` BEFORE adding `ufw allow 22/tcp` — instant self-lockout over SSH!
- Forgetting Docker bypasses `ufw` when you publish `-p 6379:6379`! Bind internal containers to `127.0.0.1:6379:6379`.
- Testing `sshd_config` edits without running `sudo sshd -t` first and keeping a second open SSH session as backup.

## Interview corner

<details><summary>Why does Docker's `-p 5432:5432` expose a port even when `ufw` denies 5432?</summary>
Docker adds its own NAT and `DOCKER` rules to `iptables`. Traffic to a published port is redirected to the container and goes through the FORWARD chain, so UFW's INPUT rules never see it. Always bind private ports to `127.0.0.1:5432:5432` or rely on cloud Security Groups.
</details>

<details><summary>What 3 lines harden `/etc/ssh/sshd_config` the most?</summary>
`PermitRootLogin no`, `PasswordAuthentication no`, and `PubkeyAuthentication yes` (test with `sshd -t` before reloading).
</details>

<details><summary>What does `fail2ban` do?</summary>
It watches logs (like `/var/log/auth.log`) and automatically adds a temporary firewall ban for any IP that fails login N times.
</details>

## Quick revision

- **Default deny:** Allow SSH first, then `ufw default deny incoming` and open only needed ports.
- **SSH hardening:** `PermitRootLogin no` + `PasswordAuthentication no` + Ed25519 keys.
- **fail2ban:** Watches auth logs and auto-bans brute-force IPs.
- **Docker + ufw trap:** Publish internal ports to `127.0.0.1:PORT:PORT` so Docker doesn't bypass ufw.
- **Test safely:** Run `sudo sshd -t` and keep an existing SSH terminal open while reloading.
