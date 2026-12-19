# HTTPS & TLS Handshake

> **Level:** Beginner · HTTPS is HTTP over TLS.

## In one line

HTTPS is HTTP over TLS.

## Real-life analogy

Think of it like an office ID badge. An intern's badge opens the lobby and cafeteria; only a senior admin's badge opens the server room.

## Why it exists

- **Without it:** Without **HTTPS & TLS Handshake**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** HTTPS is HTTP over TLS.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **Ravi's phone** → **api.foodapp.in** (`ClientHello + key share`): The phone proposes TLS 1.3 ciphers and sends its half of the key exchange.
2. **api.foodapp.in** → **Ravi's phone** (`ServerHello + certificate`): The server sends its half, a certificate for api.foodapp.in signed by a trusted CA, and Finished.
3. **Ravi's phone** (`verify certificate, derive key`): The phone checks the certificate chain. Someone on the café Wi-Fi cannot fake it.
4. **Ravi's phone** → **api.foodapp.in** (`encrypted GET /orders`): From now on, the order details and token are unreadable to anyone on the network.

## Small example

```bash
# Inspect certificate expiry and TLS protocol
openssl s_client -connect github.com:443 -servername github.com </dev/null 2>/dev/null | openssl x509 -noout -subject -dates
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

On **every production login, checkout, and admin endpoint**, this protects customer accounts, tokens, and money from attackers.

## Common mistakes

- Never disable TLS certificate verification (curl -k or insecure TrustManager) in production: it opens the door to trivial man-in-the-middle attacks.
- Skipping the basics of **HTTPS & TLS Handshake** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **HTTPS & TLS Handshake** locally.

## Interview corner

<details><summary>Why does TLS use BOTH asymmetric and symmetric encryption?</summary>
Asymmetric crypto solves identity and safe key exchange over an untrusted network, but is slow. Once the shared key is agreed, fast symmetric AES-GCM encrypts all actual traffic.
</details>

<details><summary>Explain HTTPS & TLS Handshake in simple words.</summary>
HTTPS is HTTP over TLS. Think of it like this: Think of it like an office ID badge.
</details>

<details><summary>When would you use HTTPS & TLS Handshake in a real backend project?</summary>
On every production login, checkout, and admin endpoint, this protects customer accounts, tokens, and money from attackers. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** HTTPS is HTTP over TLS.
- TLS provides confidentiality (encryption), integrity (MAC/AEAD) and authenticity (CA cert).
- TLS 1.3 completes in 1-RTT and mandates Perfect Forward Secrecy (ECDHE).
- Never disable TLS certificate verification (curl -k or insecure TrustManager) in production: it opens the door to trivial man-in-the-middle attacks.
- **Watch out:** Never disable TLS certificate verification (curl -k or insecure TrustManager) in production: it opens the door…
