# Validation & Error Handling

> Validate input at the edge with **Jakarta Bean Validation** (`@Valid`), and turn exceptions into consistent HTTP responses in one place with **`@RestControllerAdvice`**, ideally using RFC 9457 **ProblemDetail**.

## Bean Validation
```java
record CreateOrder(
  @NotBlank String customerId,
  @NotEmpty List<@Valid Line> lines,
  @Email String notifyEmail) {}

record Line(@NotBlank String sku, @Min(1) @Max(100) int qty) {}

@PostMapping
OrderDto create(@Valid @RequestBody CreateOrder req) { ... }
```
| Annotation | Checks |
|---|---|
| `@NotNull` / `@NotBlank` / `@NotEmpty` | Presence |
| `@Size(min,max)` | Length / collection size |
| `@Min` `@Max` `@Positive` | Numbers |
| `@Email` `@Pattern` | Format |
| `@Past` `@Future` | Dates |

Invalid body → `MethodArgumentNotValidException` (400). For `@PathVariable`/`@RequestParam` put `@Validated` on the class.

Custom rule:
```java
@Constraint(validatedBy = PinCodeValidator.class) @Target(FIELD) @Retention(RUNTIME)
@interface PinCode { String message() default "invalid PIN code"; Class<?>[] groups() default {}; Class<? extends Payload>[] payload() default {}; }
```

## Central error handling
```java
@RestControllerAdvice
class ApiErrors {
  @ExceptionHandler(OrderNotFound.class)
  ProblemDetail notFound(OrderNotFound e) {
    ProblemDetail pd = ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, e.getMessage());
    pd.setTitle("Order not found");
    return pd;
  }
  @ExceptionHandler(MethodArgumentNotValidException.class)
  ProblemDetail invalid(MethodArgumentNotValidException e) {
    ProblemDetail pd = ProblemDetail.forStatus(HttpStatus.BAD_REQUEST);
    pd.setProperty("errors", e.getFieldErrors().stream()
        .map(f -> Map.of("field", f.getField(), "message", f.getDefaultMessage())).toList());
    return pd;
  }
}
```
Response:
```json
{ "type": "about:blank", "title": "Bad Request", "status": 400,
  "errors": [{ "field": "lines[0].qty", "message": "must be greater than or equal to 1" }] }
```

## Mapping guidelines
| Situation | Status |
|---|---|
| Invalid input | 400 |
| Not authenticated / not allowed | 401 / 403 |
| Not found | 404 |
| Conflict (duplicate, version clash) | 409 |
| Business rule violated | 422 |
| Unexpected | 500 (log it, don't leak stack traces) |

## Real-world view
A shared error library defines the ProblemDetail format for all services, includes a trace id for support, and logs 5xx with stack traces while 4xx are logged at info.

## Interview questions
<details><summary>@Valid vs @Validated?</summary>@Valid (Jakarta) triggers validation of an argument or nested object. @Validated (Spring) on a class enables method-level validation and supports validation groups.</details>
<details><summary>Why use @ControllerAdvice?</summary>To keep error-to-response mapping in one place, giving consistent responses and removing try/catch from controllers.</details>
<details><summary>What is ProblemDetail?</summary>Spring's implementation of RFC 9457, a standard JSON error body with type, title, status, detail and extension fields.</details>

## Quick recap
- Annotate DTOs, add @Valid; nested objects need @Valid too.
- One @RestControllerAdvice maps exceptions to ProblemDetail.
- Use the right status codes and never leak internals.
