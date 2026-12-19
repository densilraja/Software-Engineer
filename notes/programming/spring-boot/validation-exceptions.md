# Validation & Error Handling

> **Level:** Beginner · Validate input at the edge with Jakarta Bean Validation (@Valid), and turn exceptions into consistent HTTP responses in one place with @RestControllerAdvice, ideally using…

## In one line

Validate input at the edge with Jakarta Bean Validation (@Valid), and turn exceptions into consistent HTTP responses in one place with @RestControllerAdvice, ideally using…

## Real-life analogy

Think of Spring Boot as a smart restaurant manager who wires up the waiters, kitchen, and billing counter automatically so you focus only on cooking.

## Why it exists

- **Without it:** Without **Validation & Error Handling**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Validate input at the edge with Jakarta Bean Validation (@Valid), and turn exceptions into consistent HTTP responses in one place with @RestControllerAdvice, ideally using…

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Validation fails**

1. **Client** → **DispatcherServlet** (`{ lines: [{ sku: "A1", qty: 0 }] }`): Qty violates @Min(1).
2. **DispatcherServlet** → **Validator** (`validate CreateOrder`): @Valid triggers Bean Validation, including nested @Valid lines.
3. **Validator** → **DispatcherServlet** (`1 violation`): MethodArgumentNotValidException is thrown before the controller runs.
4. **DispatcherServlet** → **@RestControllerAdvice** (`find @ExceptionHandler`): The advice has a handler for this exception type.
5. **@RestControllerAdvice** → **Client** (`400 ProblemDetail + errors[]`): The client gets field-level messages in a standard format.

**Business error**

6. **Client** → **DispatcherServlet** (`valid order`): Input passes validation.
7. **DispatcherServlet** → **Controller** (`create(req)`): The controller runs.
8. **Controller** → **Service** (`placeOrder()`): The service checks stock.
9. **Service** → **Controller** (`throw OutOfStock("A1")`): A domain exception, no HTTP knowledge inside the service.
10. **Controller** → **@RestControllerAdvice** (`propagates`): No try/catch needed in the controller.
11. **@RestControllerAdvice** → **Client** (`409 Conflict: "A1 out of stock"`): The advice maps the domain exception to an HTTP status.

## Small example

```java
// Minimal example: Validation & Error Handling
record CreateOrder(
  @NotBlank String customerId,
  @NotEmpty List<@Valid Line> lines,
  @Email String notifyEmail) {}

record Line(@NotBlank String sku, @Min(1) @Max(100) int qty) {}

@PostMapping
OrderDto create(@Valid @RequestBody CreateOrder req) { ... }
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Bean Validation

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

### Central error handling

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

## Real project use

In a **Flipkart-like e-commerce backend**, this runs inside the product, cart, or checkout microservice serving thousands of shoppers.

## Common mistakes

- Use the right status codes and never leak internals.
- Skipping the basics of **Validation & Error Handling** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Validation & Error Handling** locally.

## Interview corner

<details><summary>@Valid vs @Validated?</summary>
@Valid (Jakarta) triggers validation of an argument or nested object. @Validated (Spring) on a class enables method-level validation and supports validation groups.
</details>

<details><summary>Why use @ControllerAdvice?</summary>
To keep error-to-response mapping in one place, giving consistent responses and removing try/catch from controllers.
</details>

<details><summary>What is ProblemDetail?</summary>
Spring's implementation of RFC 9457, a standard JSON error body with type, title, status, detail and extension fields.
</details>

## Quick revision

- **What it is:** Validate input at the edge with Jakarta Bean Validation (@Valid), and turn exceptions into consistent HTTP responses in one place with @RestControllerAdvice, ideally using…
- Annotate DTOs, add @Valid; nested objects need @Valid too.
- One @RestControllerAdvice maps exceptions to ProblemDetail.
- Use the right status codes and never leak internals.
- **Watch out:** Use the right status codes and never leak internals.

<details><summary>Quick comparison table (extra reference)</summary>

| Annotation | Checks |
|---|---|
| `@NotNull` / `@NotBlank` / `@NotEmpty` | Presence |
| `@Size(min,max)` | Length / collection size |
| `@Min` `@Max` `@Positive` | Numbers |
| `@Email` `@Pattern` | Format |
| `@Past` `@Future` | Dates |

</details>
