# OAuth2 & OpenID Connect

> **Level:** Advanced · OAuth2 is delegated authorization (granting an app an access token without sharing your password).

## In one line

OAuth2 is delegated authorization (granting an app an access token without sharing your password).

## Real-life analogy

OAuth2 is giving a hotel valet a special valet key: it opens the car door and starts the engine, not your locked glovebox. OIDC also tells the valet your name.

## Why it exists

- **Without it:** Without **OAuth2 & OpenID Connect**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** OAuth2 is delegated authorization (granting an app an access token without sharing your password).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Client App** → **Browser** (`redirect + challenge`): App redirects browser with SHA-256(code_verifier).
2. **Browser** → **Auth Server** (`login + consent`): User authenticates directly at the Identity Provider.
3. **Auth Server** → **Client App** (`auth code`): Short-lived one-time code returns via callback URL.
4. **Client App** → **Auth Server** (`code + verifier`): App proves it initiated the flow and receives access + ID tokens.
5. **Client App** → **Resource API** (`Bearer access_token`): App calls the API on the user's behalf.

## Small example

```bash
# Client Credentials (service-to-service) token request
curl -X POST https://auth.example.com/oauth/token \
  -d "grant_type=client_credentials&client_id=billing&client_secret=$SECRET&scope=invoices:read"
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

On **every production login, checkout, and admin endpoint**, this protects customer accounts, tokens, and money from attackers.

## Common mistakes

- Never use the deprecated Implicit flow or Resource Owner Password flow in new apps: always use Authorization Code + PKCE.
- Skipping the basics of **OAuth2 & OpenID Connect** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **OAuth2 & OpenID Connect** locally.

## Interview corner

<details><summary>What is the difference between OAuth2 and OIDC?</summary>
OAuth2 gives an app permission to call APIs (access token). OIDC runs on top of OAuth2 to authenticate the user and return their identity (ID token).
</details>

<details><summary>Why does PKCE exist?</summary>
Even if an attacker intercepts the authorization code in transit, they cannot exchange it for tokens without the original secret code_verifier.
</details>

<details><summary>Explain OAuth2 & OpenID Connect in simple words.</summary>
OAuth2 is delegated authorization (granting an app an access token without sharing your password). Think of it like this: OAuth2 is giving a hotel valet a special valet key, it opens the car door and starts the engine, not your locked glovebox.
</details>

## Quick revision

- **What it is:** OAuth2 is delegated authorization (granting an app an access token without sharing your password).
- OAuth2 = authorization (access token). OIDC = authentication (ID token).
- Use Authorization Code + PKCE for users; Client Credentials for services.
- **Authorization Code + PKCE:** Standard for web apps, SPAs and mobile apps. Front-channel returns only a short-lived `code`; back-channel exchanges `code` + `code_verifier` for tokens.
- **Client Credentials:** Machine-to-machine (service A → service B) with `client_id` and `client_secret`.
