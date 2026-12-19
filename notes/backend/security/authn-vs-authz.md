# Authentication vs Authorization

> **Level:** Beginner · Authentication (AuthN) verifies who you are; Authorization (AuthZ) decides what you are allowed to access.

## In one line

Authentication (AuthN) verifies who you are; Authorization (AuthZ) decides what you are allowed to access.

## Real-life analogy

At an airport, showing your Aadhaar/passport at the gate is **Authentication** (who you are). Checking if your boarding pass lets you into the Business Lounge is **Authorization** (what you can enter).

## Why it exists

- **Without it:** Without **Authentication vs Authorization**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Authentication (AuthN) verifies who you are; Authorization (AuthZ) decides what you are allowed to access.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Wrong role (403)**

1. **Ravi** → **AuthN** (`valid JWT`): Authentication: who are you? Ravi, role USER.
2. **AuthN** → **AuthZ** (`needs ADMIN`): Authorisation: may you do this? The page needs ADMIN.
3. **AuthZ** → **Ravi** (`403 Forbidden`): We know who Ravi is, he just is not allowed here.

**Missing token (401)**

4. **Ravi** → **AuthN** (`no Authorization header`): His session expired and the app forgot to send a token.
5. **AuthN** → **Ravi** (`401 Unauthorized`): We do not know who this is, so authorisation never runs.

## Small example

```java
// Spring Security: role check (RBAC) + ownership check (ABAC)
@PreAuthorize("hasRole('ADMIN') or #order.ownerId == authentication.name")
public void cancelOrder(Order order) { /* ... */ }
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

On **every production login, checkout, and admin endpoint**, this protects customer accounts, tokens, and money from attackers.

## Common mistakes

- Skipping the basics of **Authentication vs Authorization** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Authentication vs Authorization** locally.
- Copying a snippet from the internet without checking how **Authentication vs Authorization** behaves under real production load.

## Interview corner

<details><summary>When should an API return 401 vs 403?</summary>
Return 401 when credentials are missing, invalid or expired (please log in). Return 403 when the caller is authenticated but lacks permission for the action.
</details>

<details><summary>Explain Authentication vs Authorization in simple words.</summary>
Authentication (AuthN) verifies who you are; Authorization (AuthZ) decides what you are allowed to access. Think of it like this: At an airport, showing your Aadhaar/passport at the gate is **Authentication** (who you are).
</details>

<details><summary>When would you use Authentication vs Authorization in a real backend project?</summary>
On every production login, checkout, and admin endpoint, this protects customer accounts, tokens, and money from attackers. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Authentication (AuthN) verifies who you are; Authorization (AuthZ) decides what you are allowed to access.
- AuthN = identity (401). AuthZ = permission (403).
- RBAC checks roles (ADMIN); ABAC checks attributes (ownerId, department, region).
- Always check object-level ownership (e.g. GET /orders/123 belongs to current user) to prevent BOLA/IDOR: the #1 API vulnerability.
- **Watch out:** Skipping the basics of Authentication vs Authorization and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| | Authentication (AuthN) | Authorization (AuthZ) |
|---|---|---|
| Question | Who are you? | What can you do? |
| Mechanism | Password, passkey, MFA, OIDC | Roles (RBAC), attributes (ABAC), scopes, ACLs |
| Failure code | `401 Unauthorized` | `403 Forbidden` |
| Example | Logging in with email + password | Deleting another user's order |

</details>
