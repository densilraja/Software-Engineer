# HTTPS & TLS Handshake

> HTTPS is HTTP over TLS. The handshake uses asymmetric crypto to authenticate the server and agree on a fast symmetric session key in just 1 round trip (TLS 1.3).

## TLS 1.3 handshake (1-RTT)

1. **ClientHello:** TLS version, cipher suites, client's ECDHE key share.
2. **ServerHello:** chosen cipher, server's key share, **X.509 certificate** (signed by a trusted CA), and `Finished`.
3. **Client verifies** certificate chain & expiry against OS/browser root CAs, derives the same symmetric session key via ECDHE, sends `Finished` + encrypted HTTP request.

## Runnable example

```bash
# Inspect certificate expiry and TLS protocol
openssl s_client -connect github.com:443 -servername github.com </dev/null 2>/dev/null | openssl x509 -noout -subject -dates
```

## Common pitfalls (watch out)

- **Watch out:** Never disable TLS certificate verification (curl -k or insecure TrustManager) in production — it opens the door to trivial man-in-the-middle attacks.

## Interview questions

<details><summary>Why does TLS use BOTH asymmetric and symmetric encryption?</summary>
Asymmetric crypto solves identity and safe key exchange over an untrusted network, but is slow. Once the shared key is agreed, fast symmetric AES-GCM encrypts all actual traffic.
</details>

## Quick recap

- TLS provides confidentiality (encryption), integrity (MAC/AEAD) and authenticity (CA cert).
- TLS 1.3 completes in 1-RTT and mandates Perfect Forward Secrecy (ECDHE).
