# Permissions & Ownership

> **Level:** Beginner · Every file has an owner, a group, and three permission triplets: user (u), group (g), others (o), each with read (4), write (2), and execute (1).

## In one line

Every file has an owner, a group, and three permission triplets: user (u), group (g), others (o), each with read (4), write (2), and execute (1).

## Real-life analogy

Linux permissions are like hostel room keys: Owner (`u`) is you, Group (`g`) is your roommates, Others (`o`) is the whole corridor. Each gets Read (4), Write (2), and Execute (1).

## Why it exists

- **Without it:** Without **Permissions & Ownership**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Every file has an owner, a group, and three permission triplets: user (u), group (g), others (o), each with read (4), write (2), and execute (1).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **Owner deployer: rwx** (`owner matches, 7`): The deployer user can read, edit and run the deploy script.
2. **Group devops: r-x** (`group matches, 5`): DevOps team members can read and run it, not change it.
3. **Everyone else: r--** (`anyone else, 4`): Other users can only read it. The app user cannot change how deploys work.

## Small example

```bash
# Minimal example: Permissions & Ownership
chmod 600 ~/.ssh/id_ed25519
chmod +x deploy.sh
sudo chown -R appuser:appgroup /opt/myapp
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

When you **SSH into an EC2 server or inspect a Docker container** to debug a failing API, you run this directly.

## Common mistakes

- Never fix a permission error with `chmod 777` - give the exact service user ownership with `chown` and use 640/644/755.
- Skipping the basics of **Permissions & Ownership** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Permissions & Ownership** locally.

## Interview corner

<details><summary>What does the execute bit (x) do on a directory?</summary>
It lets you cd into the directory and access files inside it by name (whereas r lets you list the filenames with ls).
</details>

<details><summary>Explain Permissions & Ownership in simple words.</summary>
Every file has an owner, a group, and three permission triplets: user (u), group (g), others (o), each with read (4), write (2), and execute (1).
</details>

<details><summary>When would you use Permissions & Ownership in a real backend project?</summary>
When you SSH into an EC2 server or inspect a Docker container to debug a failing API, you run this directly. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Every file has an owner, a group, and three permission triplets: user (u), group (g), others (o), each with read (4), write (2), and execute (1).
- r=4, w=2, x=1. Sum per triplet (user, group, other).
- 600 for private keys, 644 for files, 755 for scripts/dirs.
- Never fix a permission error with `chmod 777` - give the exact service user ownership with `chown` and use 640/644/755.
- **Watch out:** Never fix a permission error with chmod 777, give the exact service user ownership with chown and use 640/644/755.

<details><summary>Quick comparison table (extra reference)</summary>

| Octal | Symbolic | Meaning |
|---|---|---|
| `600` | `rw-------` | Owner only (required for SSH private keys!) |
| `644` | `rw-r--r--` | Standard config/source files |
| `755` | `rwxr-xr-x` | Scripts, binaries, directories |
| `777` | `rwxrwxrwx` | **Avoid!** Everyone can edit/execute |

</details>
