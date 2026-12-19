# Login, JWT and Refresh Tokens

> How the Zepto clone logs users in, keeps them logged in for 7 days, and still detects a stolen token.

## In one line

A 15 minute HS256 JWT kept in memory, plus a random refresh token in an HttpOnly `SameSite=Strict` cookie that rotates on every use; reusing an old one revokes the whole family.

## Why not one long JWT in localStorage

- A JWT cannot be revoked before it expires. A 7 day JWT stolen once works for 7 days.
- `localStorage` is readable by any script, so one XSS bug leaks it.
- Our split: the access token is short and only in memory; the refresh token is long but JavaScript cannot read it, and it is single use.

## Login flow

1. `POST /auth/login` with email and password (rate limited to 5 per minute per IP).
2. Unknown email: still run a BCrypt comparison against a dummy hash, so response time does not reveal which emails exist.
3. Locked account (`locked_until > now`): 423 `ACCOUNT_LOCKED`.
4. Wrong password: `failed_login_attempts++`; at 5 the account locks for 15 minutes.
5. Right password: reset the counter, check the account is enabled and, for vendors, APPROVED.
6. Issue an access token and a refresh token (new family id).

```java
public AuthResult login(LoginRequest request) {
  Instant now = clock.instant();
  User user = userRepository.findByEmail(normalizeEmail(request.email())).orElse(null);
  if (user == null) {
    passwordEncoder.matches(request.password(), dummyHash());   // same timing
    throw new InvalidCredentialsException(BAD_CREDENTIALS);
  }
  if (user.isLockedAt(now)) {
    throw new AccountLockedException("Too many failed attempts; try again later");
  }
  if (!passwordEncoder.matches(request.password(), user.getPassword())) {
    user.registerFailedLogin(authProperties.maxFailedAttempts(),
        authProperties.lockDuration(), now);
    throw new InvalidCredentialsException(BAD_CREDENTIALS);
  }
  user.resetFailedLogins();
  ensureMayLogIn(user);   // enabled, vendor approved
  return issueTokens(user, refreshTokenService.issue(user));
}
```

The method is `@Transactional(noRollbackFor = BusinessException.class)` so the failed-attempt counter is saved even though we throw.

## The access token

```java
Jwts.builder()
    .id(UUID.randomUUID().toString())
    .subject(String.valueOf(userId))
    .issuer("zepto-backend")
    .audience().add("zepto-web").and()
    .issuedAt(Date.from(now))
    .expiration(Date.from(now.plus(Duration.ofMinutes(15))))
    .claim("email", email)
    .claim("role", role.name())
    .signWith(key, Jwts.SIG.HS256)
    .compact();
```

The secret must be Base64 and at least 256 bits, otherwise the app does not start (`openssl rand -base64 48`). Parsing checks signature, issuer, audience and expiry.

## The refresh token and rotation

```java
public Rotation rotate(String rawToken) {
  RefreshToken token = repository.findByTokenHash(TokenHasher.sha256(rawToken))
      .orElseThrow(() -> new InvalidTokenException(INVALID_MESSAGE));
  if (token.isRevoked()) {
    // an already-used token came back: someone copied it
    familyRevoker.revokeFamily(token.getFamilyId(), now);   // REQUIRES_NEW
    throw new InvalidTokenException(INVALID_MESSAGE);
  }
  if (token.isExpiredAt(now)) throw new InvalidTokenException(INVALID_MESSAGE);
  token.revoke(now);
  return new Rotation(token.getUser(), issueInFamily(token.getUser(), token.getFamilyId()));
}
```

- Only the SHA-256 hash is stored, so a database leak does not leak usable tokens.
- `revokeFamily` runs in `REQUIRES_NEW` so the revocation is committed even though the outer call throws.
- Logout, password change, password reset and admin disable revoke all of the user's tokens.

## The cookie

```java
ResponseCookie.from("zepto_refresh", token)
    .httpOnly(true)          // JS cannot read it
    .secure(true)            // HTTPS only
    .sameSite("Strict")      // not sent on cross-site requests (CSRF safe)
    .path("/api/v1/auth")    // only sent to auth endpoints
    .maxAge(Duration.ofDays(7))
    .build();
```

## On the frontend

On page load the SPA calls `/auth/refresh`; the cookie restores the session without storing tokens. A 401 on any call triggers one shared refresh and one retry. Concurrent refreshes are de-duplicated, because with rotation a second parallel refresh would look like token reuse and log the user out.

## Interview corner

<details><summary>How do you log someone out if JWTs cannot be revoked?</summary>

Access tokens live only 15 minutes, so we revoke the refresh token family. Within at most 15 minutes the user cannot get a new access token. If instant revocation were needed, I would add a small Redis deny-list keyed by the token's `jti` with a TTL equal to its remaining lifetime.
</details>

<details><summary>What is refresh token reuse detection?</summary>

Every refresh token is single use and belongs to a family. When used, it is revoked and a new one is issued in the same family. If a revoked token shows up again, either the attacker or the real user is replaying an old copy, so we revoke the whole family and both must log in again.
</details>

<details><summary>Why BCrypt with strength 12?</summary>

BCrypt is slow on purpose and salted per password. Strength 12 means 2^12 rounds, roughly 250 ms per hash, which is fine for a login but makes offline brute force very expensive. Passwords are capped at 72 characters because BCrypt ignores anything after 72 bytes.
</details>

## Quick revision

- Access: HS256 JWT, 15 min, in memory, claims sub, role, email, iss, aud, jti.
- Refresh: 256-bit random, 7 days, HttpOnly Strict cookie on `/api/v1/auth`, SHA-256 hash stored.
- Rotation on every refresh; reuse revokes the family (REQUIRES_NEW).
- 5 failed logins lock for 15 min; dummy BCrypt for unknown emails.
