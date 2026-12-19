# AES-GCM Payload Encryption

> On top of HTTPS, API request and response bodies can be wrapped in an AES-256-GCM envelope so the JSON is not readable in proxies, logs or the browser's network tab.

## In one line

A servlet filter decrypts `{"payload": "<base64(iv + ciphertext + tag)>"}` request bodies, lets the controller see plain JSON, and encrypts the JSON response the same way, tagging it with `X-Payload-Encrypted: true` and `X-Key-Id`.

## How it works

1. The SPA builds the JSON body, encrypts it with AES-256-GCM using a random 12 byte IV, and sends `{"payload": "..."}` with `X-Key-Id: v1`.
2. `PayloadEncryptionFilter` (order HIGHEST_PRECEDENCE + 20) reads the raw body, decrypts it with the key for that id, and wraps the request in `DecryptedRequestWrapper`.
3. Controllers and validation see normal JSON; nothing else changes.
4. The response goes through `ContentCachingResponseWrapper`; if it is JSON, it is encrypted and sent as `{"payload": "..."}`.
5. Skipped for non-`/api/v1/` paths and for the Razorpay webhook (Razorpay signs plain JSON).

## Encryption

```java
public String encrypt(String plaintext) {
  byte[] iv = new byte[12];
  secureRandom.nextBytes(iv);                                  // fresh IV every time
  Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
  cipher.init(Cipher.ENCRYPT_MODE, activeKey, new GCMParameterSpec(128, iv));
  byte[] cipherText = cipher.doFinal(plaintext.getBytes(UTF_8));   // includes 16 byte tag
  byte[] combined = new byte[iv.length + cipherText.length];
  System.arraycopy(iv, 0, combined, 0, iv.length);
  System.arraycopy(cipherText, 0, combined, iv.length, cipherText.length);
  return Base64.getEncoder().encodeToString(combined);
}
```

- **GCM** gives confidentiality and integrity: a tampered payload fails the tag check and the request is rejected with 400 `MALFORMED_REQUEST`.
- **Never reuse an IV** with the same key in GCM; a random 96-bit IV per message avoids that.
- **Key rotation**: `app.encryption.previous-keys` maps old key ids to keys; the server decrypts with whichever key `X-Key-Id` names and always encrypts with the active one.

## Config

```bash
PAYLOAD_ENCRYPTION_ENABLED=true
PAYLOAD_ENCRYPTION_KEY=$(openssl rand -base64 32)   # exactly 32 bytes
PAYLOAD_ENCRYPTION_KEY_ID=v1
```

## The honest limitation

The frontend needs the same key to encrypt, so the key ships inside the JavaScript bundle. Anyone who opens the bundle can find it. So this is **obfuscation against casual inspection** (network tab, corporate proxies that terminate TLS, accidental logging), not a security boundary against a determined user. HTTPS is still what protects data in transit. Say this clearly in an interview; it shows you understand the trade-off.

## Interview corner

<details><summary>Why AES-GCM and not AES-CBC?</summary>

GCM is authenticated encryption: it detects tampering via the tag, so no separate HMAC is needed, and it is not vulnerable to padding oracle attacks. CBC needs padding and a MAC done correctly by hand.
</details>

<details><summary>If HTTPS already encrypts, why add this?</summary>

HTTPS protects the wire. This layer keeps bodies unreadable in places where TLS has ended: browser devtools, TLS-inspecting proxies, and any log that dumps bodies. Because the key is in the client, it is a privacy and obfuscation measure, not authentication. Real end-to-end secrecy would need per-user keys from a key exchange.
</details>

## Quick revision

- AES-256-GCM, random 12 byte IV, 128-bit tag, Base64(iv + ciphertext).
- Filter decrypts request, encrypts JSON response; skips webhook and non-API paths.
- Key ids + previous keys for rotation; tamper means 400.
- Key is in the SPA bundle: obfuscation, not a trust boundary.
