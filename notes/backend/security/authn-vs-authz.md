# Authentication vs Authorization

> Authentication (AuthN) verifies who you are; Authorization (AuthZ) decides what you are allowed to access. AuthN always runs first.

## Comparison

| | Authentication (AuthN) | Authorization (AuthZ) |
|---|---|---|
| Question | Who are you? | What can you do? |
| Mechanism | Password, passkey, MFA, OIDC | Roles (RBAC), attributes (ABAC), scopes, ACLs |
| Failure code | `401 Unauthorized` | `403 Forbidden` |
| Example | Logging in with email + password | Deleting another user's order |

## Runnable example

```java
// Spring Security: role check (RBAC) + ownership check (ABAC)
@PreAuthorize("hasRole('ADMIN') or #order.ownerId == authentication.name")
public void cancelOrder(Order order) { /* ... */ }
```

## Common pitfalls (watch out)

- **Watch out:** Always check object-level ownership (e.g. GET /orders/123 belongs to current user) to prevent BOLA/IDOR — the #1 API vulnerability.

## Interview questions

<details><summary>When should an API return 401 vs 403?</summary>
Return 401 when credentials are missing, invalid or expired (please log in). Return 403 when the caller is authenticated but lacks permission for the action.
</details>

## Quick recap

- AuthN = identity (401). AuthZ = permission (403).
- RBAC checks roles (ADMIN); ABAC checks attributes (ownerId, department, region).
