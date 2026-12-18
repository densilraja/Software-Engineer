# Hashing vs Encryption

> Hashing is one-way (passwords, integrity checks). Encryption is two-way with a key (storing SSNs, sending HTTPS). Encoding (Base64) is NOT security.

## Comparison

| Technique | Reversible? | Key? | Use case | Algorithms |
|---|---|---|---|---|
| **Encoding** | Yes (anyone) | No | Transport format | Base64, URL encoding |
| **Hashing** | No (one-way) | Salt (for passwords) | Passwords, checksums | BCrypt, Argon2, SHA-256 |
| **Symmetric** | Yes | Same secret key | Bulk data at rest / TLS data | AES-256-GCM |
| **Asymmetric** | Yes | Public + Private | Key exchange, signatures | RSA, ECDSA, Ed25519 |

## Runnable example

```java
PasswordEncoder enc = new BCryptPasswordEncoder(12);
String hash = enc.encode("s3cr3t");          // includes random salt
boolean ok = enc.matches("s3cr3t", hash);   // true
```

## Common pitfalls (watch out)

- **Watch out:** Never use fast hashes (MD5, SHA-1, SHA-256) for passwords — GPUs can brute-force billions per second. Always use slow, salted Argon2 or BCrypt.

## Interview questions

<details><summary>Why add a salt when hashing passwords?</summary>
A unique random salt per user guarantees identical passwords produce completely different hashes, defeating precomputed rainbow tables.
</details>

## Quick recap

- Passwords → slow salted hash (Argon2/BCrypt).
- Secrets/PII you must read back → AES-256-GCM (symmetric).
- Signatures & TLS key exchange → asymmetric (RSA/ECDSA).
