# HTTPS & TLS

> **HTTPS** is HTTP inside **TLS**. TLS gives **confidentiality** (encryption), **integrity** (tamper detection) and **authentication** (you are talking to the real `acme.com`, proven by a certificate).

## TLS 1.3 handshake (1 RTT)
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

## Crypto building blocks
| Purpose | Mechanism |
|---|---|
| Key exchange | ECDHE (X25519) |
| Authentication | Certificate + signature (RSA, ECDSA) |
| Bulk encryption | Symmetric AEAD: AES-GCM, ChaCha20-Poly1305 |
| Integrity | AEAD tag |

Asymmetric crypto is slow, so it's used only to agree on symmetric keys.

## Certificates and chain of trust
```text
Root CA (in OS/browser trust store)
 └─ Intermediate CA  (signed by root)
     └─ api.acme.com leaf certificate (signed by intermediate)
        subject/SAN: api.acme.com, public key, validity dates
```
The client checks: signatures up to a trusted root, hostname matches SAN, not expired, not revoked (OCSP stapling). Servers must send the intermediate(s).

Let's Encrypt / ACM issue free certs after proving domain control (HTTP-01 / DNS-01 challenges). Certificates now last 90 days or less: automate renewal.

## mTLS
Both sides present certificates: used between microservices (service mesh) and for B2B APIs.

## Where TLS terminates
- At the **load balancer/CDN** (simplest; backend traffic inside VPC may be plain or re-encrypted).
- End-to-end to the pod (service mesh mTLS).

## Debugging
```bash
openssl s_client -connect api.acme.com:443 -servername api.acme.com -showcerts
curl -v https://api.acme.com
```
Common errors: expired certificate, missing intermediate, hostname mismatch, clock skew.

## Interview questions
<details><summary>How does HTTPS prevent man-in-the-middle attacks?</summary>The server proves possession of the private key matching a certificate signed by a trusted CA for that hostname; an attacker can't produce such a certificate.</details>
<details><summary>Why use both asymmetric and symmetric encryption?</summary>Asymmetric crypto securely establishes a shared secret; fast symmetric ciphers encrypt the actual data.</details>
<details><summary>What is forward secrecy?</summary>Session keys come from ephemeral key exchange, so compromise of the long-term key doesn't reveal past traffic.</details>

## Quick recap
- TLS = encryption + integrity + authentication.
- TLS 1.3: 1-RTT handshake with ECDHE and certificate verification.
- Chain of trust: leaf → intermediate → root; automate renewal.
