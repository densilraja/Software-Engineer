# Exception Handling

> **Level:** Beginner · An exception is an event that disrupts normal flow.

## In one line

An exception is an event that disrupts normal flow.

## Real-life analogy

Exceptions are like a safety net under a trapeze artist, or a fuse in your home board. When a wire shorts out, the fuse trips cleanly instead of burning the whole house.

## Why it exists

- **Without it:** Without **Exception Handling**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** An exception is an event that disrupts normal flow.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Throw → catch → translate**

1. **HTTP request** → **OrderController** (`request`): A request arrives and calls down the stack: controller → service → repository.
2. **OrderController** → **OrderService** (`load(48213)`): The service tries to read the order.
3. **OrderService** → **FileRepository** (`read(48213)`): The repository asks the file system.
4. **FileRepository** → **Disk** (`readString()`): The file does not exist.
5. **Disk** → **FileRepository** (`throw NoSuchFileException`): A checked IOException subtype is thrown.
6. **FileRepository** → **OrderService** (`propagates`): FileRepository has no catch, so the exception travels to its caller (it declared throws IOException).
7. **OrderService** → **catch block** (`matching catch`): The service's catch for NoSuchFileException matches (catch blocks are checked top-down, most specific first).
8. **catch block** → **finally** (`throw OrderNotFoundException(48213, e)`): It translates to a domain exception and keeps the original as the cause.
9. **finally** (`metrics++`): Finally always runs: success, exception or return.
10. **finally** → **OrderController** (`propagates`): The new unchecked exception continues up; the controller doesn't catch it.
11. **OrderController** → **@ControllerAdvice** (`handled centrally`): Spring routes it to the @ExceptionHandler for OrderNotFoundException.
12. **@ControllerAdvice** → **HTTP request** (`404 Not Found`): The client gets a clean 404 ProblemDetail instead of a stack trace.

**Unhandled**

13. **FileRepository** → **OrderService** (`NullPointerException`): A bug throws an unchecked exception nobody expects.
14. **OrderService** → **OrderController** (`no catch`): It propagates through every frame without a matching catch.
15. **OrderController** → **HTTP request** (`500 Internal Server Error`): In a web app the framework returns 500 and logs the stack trace; in a plain program the thread dies.

## Small example

```java
// Minimal example: Exception Handling
@RestControllerAdvice
class ApiErrors {
    @ExceptionHandler(OrderNotFoundException.class)
    ProblemDetail notFound(OrderNotFoundException e) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, e.getMessage());
    }
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Hierarchy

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

### try / catch / finally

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

### try-with-resources (Java 7)

```java
try (Connection con = dataSource.getConnection();
     PreparedStatement ps = con.prepareStatement(SQL)) {
    ps.setLong(1, id);
    try (ResultSet rs = ps.executeQuery()) { … }
}   // closed automatically in reverse order, even on exceptions
```
Works with anything `AutoCloseable`. If both the body and `close()` throw, the close exception is attached as **suppressed** (`e.getSuppressed()`).

### throw vs throws

```java
void withdraw(double amt) throws InsufficientFundsException {   // declares
    if (amt > balance) throw new InsufficientFundsException(amt); // throws an instance
}
```

### Custom exceptions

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

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- `finally` runs whether or not an exception happens (even after `return`), except on `System.exit` or JVM crash. Never `return` from `finally` (it swallows exceptions).
- **Never swallow** exceptions: `catch (Exception e) {}` hides bugs. At least log with context.
- Don't use exceptions for normal control flow (they're expensive: stack trace capture).

## Interview corner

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

## Quick revision

- **What it is:** An exception is an event that disrupts normal flow.
- Catch blocks are checked top-down; a superclass before a subclass won't compile.
- **Multi-catch:** `catch (IOException | SQLException e)`.
- `finally` runs whether or not an exception happens (even after `return`), except on `System.exit` or JVM crash. Never `return` from `finally` (it swallows exceptions).
- Catch the **most specific** type you can actually handle.

<details><summary>Quick comparison table (extra reference)</summary>

| Checked | Unchecked |
|---|---|
| Checked at compile time | Not checked |
| Recoverable, external conditions (file missing, network) | Bugs or invalid input |
| Must `catch` or declare `throws` | Optional |
| `IOException`, `SQLException` | `NullPointerException`, `IllegalArgumentException` |

</details>
