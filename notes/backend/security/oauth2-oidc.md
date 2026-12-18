# OAuth2 & OpenID Connect

> OAuth2 is delegated authorization (granting an app an access token without sharing your password). OpenID Connect (OIDC) adds an identity layer (ID Token + /userinfo) on top of OAuth2.

## Key flows

- **Authorization Code + PKCE:** Standard for web apps, SPAs and mobile apps. Front-channel returns only a short-lived `code`; back-channel exchanges `code` + `code_verifier` for tokens.
- **Client Credentials:** Machine-to-machine (service A → service B) with `client_id` and `client_secret`.
- **OIDC:** Add `scope=openid profile email` to receive a signed **ID Token** (JWT) proving who logged in.

## Runnable example

```bash
# Client Credentials (service-to-service) token request
curl -X POST https://auth.example.com/oauth/token \
  -d "grant_type=client_credentials&client_id=billing&client_secret=$SECRET&scope=invoices:read"
```

## Common pitfalls (watch out)

- **Watch out:** Never use the deprecated Implicit flow or Resource Owner Password flow in new apps — always use Authorization Code + PKCE.

## Interview questions

<details><summary>What is the difference between OAuth2 and OIDC?</summary>
OAuth2 gives an app permission to call APIs (access token). OIDC runs on top of OAuth2 to authenticate the user and return their identity (ID token).
</details>

<details><summary>Why does PKCE exist?</summary>
Even if an attacker intercepts the authorization code in transit, they cannot exchange it for tokens without the original secret code_verifier.
</details>

## Quick recap

- OAuth2 = authorization (access token). OIDC = authentication (ID token).
- Use Authorization Code + PKCE for users; Client Credentials for services.
