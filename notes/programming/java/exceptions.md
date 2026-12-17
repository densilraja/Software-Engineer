# Exception Handling

> An **exception** is an event that disrupts normal flow. Java lets you **throw** it, it **propagates** up the call stack until a matching **catch** handles it, and `finally`/try-with-resources guarantee cleanup.

## Hierarchy
```text
Throwable
├── Error                       (JVM problems: OutOfMemoryError, StackOverflowError) → don't catch
└── Exception
    ├── IOException, SQLException, …       ← CHECKED: compiler forces handle-or-declare
    └── RuntimeException                   ← UNCHECKED: programming bugs / business rule violations
        ├── NullPointerException
        ├── IllegalArgumentException / IllegalStateException
        ├── ArithmeticException, ArrayIndexOutOfBoundsException
        └── ClassCastException, ConcurrentModificationException, …
```
| Checked | Unchecked |
|---|---|
| Checked at compile time | Not checked |
| Recoverable, external conditions (file missing, network) | Bugs or invalid input |
| Must `catch` or declare `throws` | Optional |
| `IOException`, `SQLException` | `NullPointerException`, `IllegalArgumentException` |

## try / catch / finally
```java
public Order load(long id) {
    try {
        String json = Files.readString(Path.of("orders/" + id + ".json"));
        return mapper.readValue(json, Order.class);
    } catch (NoSuchFileException e) {                 // most specific first
        throw new OrderNotFoundException(id, e);       // translate, keep the cause
    } catch (IOException e) {
        throw new UncheckedIOException("Failed to read order " + id, e);
    } finally {
        metrics.increment("order.load");               // always runs
    }
}
```
- Catch blocks are checked top-down; a superclass before a subclass won't compile.
- **Multi-catch:** `catch (IOException | SQLException e)`.
- `finally` runs whether or not an exception happens (even after `return`), except on `System.exit` or JVM crash. Never `return` from `finally` (it swallows exceptions).

## try-with-resources (Java 7)
```java
try (Connection con = dataSource.getConnection();
     PreparedStatement ps = con.prepareStatement(SQL)) {
    ps.setLong(1, id);
    try (ResultSet rs = ps.executeQuery()) { … }
}   // closed automatically in reverse order, even on exceptions
```
Works with anything `AutoCloseable`. If both the body and `close()` throw, the close exception is attached as **suppressed** (`e.getSuppressed()`).

## throw vs throws
```java
void withdraw(double amt) throws InsufficientFundsException {   // declares
    if (amt > balance) throw new InsufficientFundsException(amt); // throws an instance
}
```

## Custom exceptions
```java
public class OrderNotFoundException extends RuntimeException {
    private final long orderId;
    public OrderNotFoundException(long orderId, Throwable cause) {
        super("Order " + orderId + " not found", cause);
        this.orderId = orderId;
    }
    public long getOrderId() { return orderId; }
}
```
Modern practice (Spring) favours **unchecked** business exceptions, mapped centrally to HTTP responses with `@RestControllerAdvice`.

## Propagation
If a method doesn't catch an exception, it's thrown to its caller, and so on up the stack. If nothing catches it, the thread dies and the stack trace is printed (or in a web app, the framework returns 500).

## Best practices
- Catch the **most specific** type you can actually handle.
- **Never swallow** exceptions: `catch (Exception e) {}` hides bugs. At least log with context.
- **Keep the cause** when wrapping (`new X(msg, e)`).
- Don't use exceptions for normal control flow (they're expensive: stack trace capture).
- Log **or** rethrow, not both (avoids duplicate logs).
- Validate early: `Objects.requireNonNull(arg, "arg")`.
- Release resources with try-with-resources, not manual `finally`.

## Real-world view
```java
@RestControllerAdvice
class ApiErrors {
    @ExceptionHandler(OrderNotFoundException.class)
    ProblemDetail notFound(OrderNotFoundException e) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, e.getMessage());
    }
}
```
`@Transactional` rolls back on unchecked exceptions by default, not on checked ones.

## Interview questions
<details><summary>Checked vs unchecked exceptions?</summary>
Checked extend Exception (not RuntimeException) and must be caught or declared; unchecked extend RuntimeException and aren't enforced by the compiler.
</details>
<details><summary>Does finally run if there's a return in try?</summary>
Yes, finally runs before the method returns. A return inside finally would override the try's return or swallow an exception, so avoid it.
</details>
<details><summary>Error vs Exception?</summary>
Errors are serious JVM-level problems applications shouldn't try to handle; exceptions are conditions programs can handle.
</details>
<details><summary>What are suppressed exceptions?</summary>
Exceptions thrown while closing resources in try-with-resources after the main exception; they're attached to it via addSuppressed.
</details>
<details><summary>Can we have try without catch?</summary>
Yes: try-finally, or try-with-resources with neither.
</details>

## Quick recap
Error vs Exception · checked (handle or declare) vs unchecked (bugs) · specific catches first · finally / try-with-resources for cleanup · wrap with cause · never swallow · map to HTTP centrally.
