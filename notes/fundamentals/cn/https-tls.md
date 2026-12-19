# HTTPS & TLS

> **Level:** Beginner · HTTPS is HTTP inside TLS.

## In one line

HTTPS is HTTP inside TLS.

## Real-life analogy

HTTP is sending a postcard anyone on the train can read. HTTPS puts the postcard inside a locked steel box that only the sender and receiver can open.

## Why it exists

- **Without it:** Without **HTTPS & TLS**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** HTTPS is HTTP inside TLS.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Handshake**

1. **Browser** → **api.acme.com** (`ClientHello + key share, SNI`): Supported ciphers, an ephemeral X25519 public key and the hostname.
2. **api.acme.com** → **Browser** (`ServerHello + key share`): Both sides can now compute the same shared secret (ECDHE).
3. **api.acme.com** → **Browser** (`{Certificate, CertificateVerify, Finished}`): Already encrypted.
4. **Browser** → **Leaf cert** (`hostname & dates ok?`): SAN must match api.acme.com and the cert must be valid now.
5. **Leaf cert** → **Intermediate CA** (`signature check`): The intermediate's public key verifies the leaf's signature.
6. **Intermediate CA** → **Root CA** (`signature check`): The root is in the browser's trust store: chain trusted.
7. **Browser** → **api.acme.com** (`Finished`): 1 RTT total.

**MITM blocked**

8. **Browser** → **Attacker** (`ClientHello (intercepted)`): An attacker on public Wi-Fi intercepts the connection.
9. **Attacker** → **Browser** (`self-signed cert for api.acme.com`): The attacker can't get a trusted CA to sign for a domain they don't control.
10. **Browser** (`chain doesn't reach a trusted root`): NET::ERR_CERT_AUTHORITY_INVALID: the browser refuses to continue.

## Small example

```bash
openssl s_client -connect api.acme.com:443 -servername api.acme.com -showcerts
curl -v https://api.acme.com
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### TLS 1.3 handshake (1 RTT)

```text
ClientHello: supported ciphers, key share (ECDHE public key), SNI=api.acme.com, ALPN=h2
ServerHello: chosen cipher, server key share
  {EncryptedExtensions, Certificate, CertificateVerify (signature), Finished}
Client: verifies certificate chain + signature, sends Finished
→ both derive the same session keys from ECDHE; application data flows encrypted
```
- **ECDHE** gives **forward secrecy**: stealing the server's private key later can't decrypt past sessions.
- Resumption with PSK allows **0-RTT** (replay-risky, only for idempotent requests).
- TLS 1.2 needed 2 RTTs; TLS 1.0/1.1 are deprecated.

### Certificates and chain of trust

```text
Root CA (in OS/browser trust store)
 └─ Intermediate CA  (signed by root)
     └─ api.acme.com leaf certificate (signed by intermediate)
        subject/SAN: api.acme.com, public key, validity dates
```
The client checks: signatures up to a trusted root, hostname matches SAN, not expired, not revoked (OCSP stapling). Servers must send the intermediate(s).

Let's Encrypt / ACM issue free certs after proving domain control (HTTP-01 / DNS-01 challenges). Certificates now last 90 days or less: automate renewal.

## Real project use

Every time a user taps **'Place Order' on a mobile app**, this is what carries their request safely across Wi-Fi/5G to your backend.

## Common mistakes

- Skipping the basics of **HTTPS & TLS** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **HTTPS & TLS** locally.
- Copying a snippet from the internet without checking how **HTTPS & TLS** behaves under real production load.

## Interview corner

<details><summary>How does HTTPS prevent man-in-the-middle attacks?</summary>
The server proves possession of the private key matching a certificate signed by a trusted CA for that hostname; an attacker can't produce such a certificate.
</details>

<details><summary>Why use both asymmetric and symmetric encryption?</summary>
Asymmetric crypto securely establishes a shared secret; fast symmetric ciphers encrypt the actual data.
</details>

<details><summary>What is forward secrecy?</summary>
Session keys come from ephemeral key exchange, so compromise of the long-term key doesn't reveal past traffic.
</details>

## Quick revision

- **What it is:** HTTPS is HTTP inside TLS.
- TLS = encryption + integrity + authentication.
- TLS 1.3: 1-RTT handshake with ECDHE and certificate verification.
- Chain of trust: leaf → intermediate → root; automate renewal.
- **ECDHE** gives **forward secrecy**: stealing the server's private key later can't decrypt past sessions.

<details><summary>Quick comparison table (extra reference)</summary>

| Purpose | Mechanism |
|---|---|
| Key exchange | ECDHE (X25519) |
| Authentication | Certificate + signature (RSA, ECDSA) |
| Bulk encryption | Symmetric AEAD: AES-GCM, ChaCha20-Poly1305 |
| Integrity | AEAD tag |

</details>
