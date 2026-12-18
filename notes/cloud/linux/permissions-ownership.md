# Permissions & Ownership

> Every file has an owner, a group, and three permission triplets: user (u), group (g), others (o) — each with read (4), write (2), and execute (1).

## Common octal modes

| Octal | Symbolic | Meaning |
|---|---|---|
| `600` | `rw-------` | Owner only (required for SSH private keys!) |
| `644` | `rw-r--r--` | Standard config/source files |
| `755` | `rwxr-xr-x` | Scripts, binaries, directories |
| `777` | `rwxrwxrwx` | **Avoid!** Everyone can edit/execute |

## Runnable example

```bash
chmod 600 ~/.ssh/id_ed25519
chmod +x deploy.sh
sudo chown -R appuser:appgroup /opt/myapp
```

## Common pitfalls (watch out)

- **Watch out:** Never fix a permission error with `chmod 777` — give the exact service user ownership with `chown` and use 640/644/755.

## Interview questions

<details><summary>What does the execute bit (`x`) do on a directory?</summary>
It lets you `cd` into the directory and access files inside it by name (whereas `r` lets you list the filenames with `ls`).
</details>

## Quick recap

- r=4, w=2, x=1. Sum per triplet (user, group, other).
- 600 for private keys, 644 for files, 755 for scripts/dirs.
