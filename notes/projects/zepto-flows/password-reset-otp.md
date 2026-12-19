# Password Reset with Email OTP

> A self-service reset: the user gets a 6 digit code by email, valid for 10 minutes, with at most 5 tries.

## In one line

Generate a random 6 digit OTP with `SecureRandom`, store only `sha256(userId:otp)`, email it after commit, then verify in constant time and revoke all sessions on success.

## Flow

1. `POST /auth/forgot-password {email}` (3 per minute per IP). Always returns 200, whether or not the email exists.
2. If the user exists and is enabled: invalidate old OTPs, create a new one, store its hash with `expires_at = now + 10 min`.
3. Publish `PasswordResetOtpEvent`; the email is sent by an async listener after commit.
4. `POST /auth/reset-password {email, otp, newPassword}` (5 per minute per IP).
5. Load the latest unused OTP. Expired or 5 failed attempts: mark it used and fail.
6. Compare hashes with `MessageDigest.isEqual` (constant time). Wrong: `attempts++`.
7. Right: mark used, set the new BCrypt password, reset login failures, revoke all refresh tokens.

## Code

```java
public void requestOtp(String email) {
  User user = userRepository.findByEmail(normalize(email)).orElse(null);
  if (user == null || !user.isEnabled()) return;           // same response either way
  Instant now = clock.instant();
  otpRepository.invalidateAllForUser(user.getId(), now);
  String otp = String.format(Locale.ROOT, "%06d", RANDOM.nextInt(1_000_000));
  otpRepository.save(new PasswordResetOtp(user, hashOtp(user.getId(), otp),
      now.plus(Duration.ofMinutes(10))));
  events.publishEvent(new PasswordResetOtpEvent(user.getEmail(), user.getFirstName(), otp, 10));
}

private static String hashOtp(Long userId, String otp) {
  return TokenHasher.sha256(userId + ":" + otp);   // userId salts the hash
}
```

```java
if (!MessageDigest.isEqual(expected.getBytes(UTF_8), record.getOtpHash().getBytes(UTF_8))) {
  record.recordFailedAttempt(MAX_ATTEMPTS, now);
  throw new InvalidCredentialsException("Invalid or expired verification code");
}
record.markUsed(now);
user.setPassword(passwordEncoder.encode(request.newPassword()));
user.resetFailedLogins();
refreshTokenService.revokeAll(user.getId());
```

`resetPassword` is `@Transactional(noRollbackFor = BusinessException.class)` so a wrong attempt is still counted.

## Table

```sql
CREATE TABLE password_reset_otps (
  id BIGINT NOT NULL AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  otp_hash VARCHAR(64) NOT NULL,
  expires_at DATETIME(6) NOT NULL,
  attempts INT NOT NULL DEFAULT 0,
  used_at DATETIME(6) NULL,
  ...
  CONSTRAINT chk_password_reset_otps_attempts CHECK (attempts >= 0)
);
CREATE INDEX idx_password_reset_otps_user_active ON password_reset_otps (user_id, used_at, expires_at);
```

## Locally

The OTP email lands in Mailpit at `http://localhost:8025`.

## Interview corner

<details><summary>A 6 digit code has only a million values. Is it safe?</summary>

Brute force is blocked three ways: 5 attempts per code, then it is burned; 5 reset calls per minute per IP; and 10 minute expiry. An attacker gets 5 guesses out of a million per code, a 0.0005% chance.
</details>

<details><summary>Why hash an OTP that lives 10 minutes?</summary>

Anyone with read access to the database (a backup, a support tool, a SQL injection) could otherwise reset any account. Hashing with the user id mixed in makes the stored value useless on its own.
</details>

<details><summary>Why send the email after commit?</summary>

If the email went out and then the transaction rolled back, the user would get a code that does not exist. `@TransactionalEventListener` only fires once the OTP row is committed.
</details>

## Quick revision

- SecureRandom 6 digits, 10 min, 5 attempts, stored as sha256(userId:otp).
- Same response for unknown emails; constant-time compare.
- Success revokes all refresh tokens; email via after-commit async listener.
