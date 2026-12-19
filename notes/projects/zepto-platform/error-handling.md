# Error Handling and Error Codes

> Every failure, from a bad field to a Razorpay outage, comes back in the same JSON shape with a stable code the frontend can switch on.

## In one line

Business code throws typed exceptions carrying an `ErrorCode`; `GlobalExceptionHandler` turns them into RFC 9457 `ProblemDetail` responses with `errorCode`, `traceId` and, for validation, field errors.

## The error codes (status)

| Code | Status | Example |
| --- | --- | --- |
| `VALIDATION_FAILED` | 400 | quantity is 0 |
| `MALFORMED_REQUEST` | 400 | broken JSON or bad encrypted envelope |
| `INVALID_WEBHOOK_SIGNATURE` | 400 | forged webhook |
| `UNAUTHORIZED`, `INVALID_CREDENTIALS`, `INVALID_REFRESH_TOKEN` | 401 | |
| `ACCESS_DENIED`, `ACCOUNT_DISABLED`, `VENDOR_NOT_APPROVED` | 403 | |
| `RESOURCE_NOT_FOUND` | 404 | not found or not yours |
| `RESOURCE_ALREADY_EXISTS`, `CONCURRENT_MODIFICATION`, `IDEMPOTENCY_KEY_REUSED` | 409 | duplicate email, optimistic lock |
| `ACCOUNT_LOCKED` | 423 | 5 failed logins |
| `BUSINESS_RULE_VIOLATION`, `INVALID_STATE_TRANSITION`, `INSUFFICIENT_STOCK`, `CART_EMPTY`, `PRODUCT_UNAVAILABLE`, `COUPON_NOT_APPLICABLE`, `PAYMENT_VERIFICATION_FAILED` | 422 | valid request, rule says no |
| `RATE_LIMITED` | 429 | |
| `PAYMENT_GATEWAY_ERROR` | 502 | Razorpay down |
| `STORAGE_ERROR`, `INTERNAL_ERROR` | 500 | |

## The enum and a typed exception

```java
public enum ErrorCode {
  INSUFFICIENT_STOCK(HttpStatus.UNPROCESSABLE_ENTITY, "Insufficient stock"),
  RATE_LIMITED(HttpStatus.TOO_MANY_REQUESTS, "Too many requests"),
  ...;
  ErrorCode(HttpStatus status, String title) { ... }
}

public class InsufficientStockException extends BusinessException {
  public InsufficientStockException(String product, int requested, int available) {
    super(ErrorCode.INSUFFICIENT_STOCK,
        "Only %d unit(s) of %s available, %d requested".formatted(available, product, requested));
  }
}
```

## The global handler

```java
@RestControllerAdvice
public class GlobalExceptionHandler {
  @ExceptionHandler(BusinessException.class)
  public ProblemDetail handleBusiness(BusinessException ex, HttpServletRequest req) {
    return problems.create(ex.getErrorCode(), ex.getMessage(), req.getRequestURI());
  }

  @ExceptionHandler(OptimisticLockingFailureException.class)
  public ProblemDetail handleOptimisticLock(OptimisticLockingFailureException ex, HttpServletRequest req) {
    return problems.create(ErrorCode.CONCURRENT_MODIFICATION,
        "The resource was modified concurrently; reload it and try again", req.getRequestURI());
  }

  @ExceptionHandler(DataIntegrityViolationException.class)
  public ProblemDetail handleDataIntegrity(DataIntegrityViolationException ex, HttpServletRequest req) {
    return problems.create(ErrorCode.RESOURCE_ALREADY_EXISTS, ..., req.getRequestURI());
  }

  @ExceptionHandler(Exception.class)          // last resort: log it, hide it
  public ProblemDetail handleUnexpected(Exception ex, HttpServletRequest req) { ... }
}
```

`ProblemDetailFactory` sets `type` (`https://zepto.example.com/problems/insufficient-stock`), `title`, `status`, `detail`, `instance`, plus `errorCode`, `timestamp` and `traceId` from the MDC.

## Validation errors

```json
{
  "status": 400,
  "errorCode": "VALIDATION_FAILED",
  "errors": [
    { "field": "quantity", "message": "must be greater than or equal to 1" },
    { "field": "addressId", "message": "must not be null" }
  ],
  "traceId": "8f2c1d..."
}
```

The React forms map each `field` back onto the matching input.

## 401 and 403 outside controllers

Spring Security errors happen before the DispatcherServlet, so `RestAuthenticationEntryPoint` (401) and `RestAccessDeniedHandler` (403) write the same problem format by hand. The rate limiter does the same for 429.

## Interview corner

<details><summary>Why 422 and not 400 for business errors?</summary>

400 means the request itself is broken (bad JSON, missing field). 422 means the request is well formed but a business rule rejects it (out of stock, coupon expired). Clients can treat them differently: fix the form vs tell the user why.
</details>

<details><summary>Why a stable `errorCode` when you have HTTP status?</summary>

Many different failures share 422 or 409. The frontend needs to know which one to show the right message or action (for example, refresh the cart on INSUFFICIENT_STOCK). Message text can change; codes are a contract.
</details>

## Quick revision

- Typed exceptions with an `ErrorCode` enum (status + title).
- One `@RestControllerAdvice`; RFC 9457 body with `errorCode`, `traceId`, field errors.
- 400 broken, 401/403 auth, 404 missing or not yours, 409 conflict, 422 business rule, 429 limit, 502 gateway.
