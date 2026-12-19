# Hashing vs Encryption

> **Level:** Beginner · Hashing is one-way (passwords, integrity checks).

## In one line

Hashing is one-way (passwords, integrity checks).

## Real-life analogy

Encryption is locking a letter in a box: with the right key, you can read it back. Hashing is grinding a spice into powder: you can check if another batch matches the same powder, but you can never turn it back into whole seeds.

## Why it exists

- **Without it:** Without **Hashing vs Encryption**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Hashing is one-way (passwords, integrity checks).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **Password** → **BCrypt + Salt** (`signup`): A random salt is added and BCrypt runs 4,096 rounds (cost 12), about 250 ms on purpose.
2. **BCrypt + Salt** → **$2a$12$...** (`store hash only`): Only the hash is saved. If the database leaks, attackers cannot turn it back into Ravi@2026, and the salt stops lookup tables.

## Small example

```java
PasswordEncoder enc = new BCryptPasswordEncoder(12);
String hash = enc.encode("s3cr3t");          // includes random salt
boolean ok = enc.matches("s3cr3t", hash);   // true
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

On **every production login, checkout, and admin endpoint**, this protects customer accounts, tokens, and money from attackers.

## Common mistakes

- Never use fast hashes (MD5, SHA-1, SHA-256) for passwords: GPUs can brute-force billions per second. Always use slow, salted Argon2 or BCrypt.
- Passwords → slow salted hash (Argon2/BCrypt).
- Skipping the basics of **Hashing vs Encryption** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>Why add a salt when hashing passwords?</summary>
A unique random salt per user guarantees identical passwords produce completely different hashes, defeating precomputed rainbow tables.
</details>

<details><summary>Explain Hashing vs Encryption in simple words.</summary>
Hashing is one-way (passwords, integrity checks). Think of it like this: Encryption is locking a letter in a box, with the right key, you can read it back.
</details>

<details><summary>When would you use Hashing vs Encryption in a real backend project?</summary>
On every production login, checkout, and admin endpoint, this protects customer accounts, tokens, and money from attackers. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Hashing is one-way (passwords, integrity checks).
- Passwords → slow salted hash (Argon2/BCrypt).
- Secrets/PII you must read back → AES-256-GCM (symmetric).
- Signatures & TLS key exchange → asymmetric (RSA/ECDSA).
- Never use fast hashes (MD5, SHA-1, SHA-256) for passwords: GPUs can brute-force billions per second. Always use slow, salted Argon2 or BCrypt.

<details><summary>Quick comparison table (extra reference)</summary>

| Technique | Reversible? | Key? | Use case | Algorithms |
|---|---|---|---|---|
| **Encoding** | Yes (anyone) | No | Transport format | Base64, URL encoding |
| **Hashing** | No (one-way) | Salt (for passwords) | Passwords, checksums | BCrypt, Argon2, SHA-256 |
| **Symmetric** | Yes | Same secret key | Bulk data at rest / TLS data | AES-256-GCM |
| **Asymmetric** | Yes | Public + Private | Key exchange, signatures | RSA, ECDSA, Ed25519 |

</details>
