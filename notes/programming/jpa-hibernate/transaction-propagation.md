# @Transactional Propagation & Isolation

> **Level:** Advanced · Propagation decides whether a method joins the current transaction or starts its own, isolation decides what it can see from others, and rollback rules decide what undoes the work.

## In one line

`REQUIRED` joins the caller's transaction, `REQUIRES_NEW` pauses it and runs a separate one, and only calls through the Spring proxy get any of this.

## Real-life analogy

A family shopping trip with one bill (REQUIRED): if the card is declined, the whole cart goes back. REQUIRES_NEW is grandpa paying for his own newspaper at a separate counter: even if the family's bill fails, his newspaper is already paid for.

## Why it exists

- **Without it:** you manage commits and rollbacks by hand and partial failures leave half-written data.
- **With it:** you declare the rules once per method: what should roll back together, what must be saved even on failure (audit logs), and how isolated reads are.

## How it works

Each numbered step below matches one move in the animation above.

**Payment fails**

1. **Controller** → **Spring proxy** (`placeOrder()`): Calls go through a proxy that starts or joins transactions.
2. **Spring proxy** → **OrderService** (`REQUIRED: begin Tx 1`): No transaction exists, so REQUIRED starts one.
3. **OrderService** → **Tx 1** (`INSERT order`): Order rows are written inside Tx 1.
4. **OrderService** → **AuditService** (`audit.log()`): AuditService.log is REQUIRES_NEW.
5. **AuditService** → **Tx 2** (`suspend Tx 1, begin Tx 2`): Tx 1 is paused and a brand-new transaction runs.
6. **Tx 2** (`commit audit`): Tx 2 commits on its own.
7. **OrderService** → **Tx 1** (`RuntimeException`): Payment throws, so Tx 1 rolls back the order.
8. **Tx 2** → **Controller** (`audit row survives`): The audit row stays because it was committed in its own transaction.

**Self-invocation trap**

9. **OrderService** (`this.log()`): Calling a @Transactional method on this skips the proxy, so its propagation setting is ignored.
10. **Controller** → **Spring proxy** (`call via another bean`): Move the method to another bean (or inject self) so the call goes through the proxy.

## Small example

```java
@Service
public class OrderService {
    private final AuditService audit;
    private final OrderRepository orders;

    @Transactional                                   // REQUIRED
    public void placeOrder(Cart cart) {
        audit.log("order attempt " + cart.id());      // REQUIRES_NEW: committed separately
        orders.save(new Order(cart));
        payments.charge(cart);                        // throws PaymentFailedException (runtime)
    }
}

@Service
public class AuditService {
    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void log(String msg) { auditRepo.save(new Audit(msg)); }
}
```

**Expected output** after a failed payment:

```text
audit table:  1 row  "order attempt 17"
orders table: 0 rows (rolled back)
```

## Hands-on: more code and commands

### Propagation types

| Propagation | If a transaction exists | If none exists |
|---|---|---|
| `REQUIRED` (default) | join it | start one |
| `REQUIRES_NEW` | suspend it, start a new one | start one |
| `NESTED` | savepoint inside it (JDBC only) | start one |
| `SUPPORTS` | join it | run without |
| `NOT_SUPPORTED` | suspend it, run without | run without |
| `MANDATORY` | join it | throw |
| `NEVER` | throw | run without |

### Rollback rules

```java
@Transactional(rollbackFor = Exception.class)   // checked exceptions do NOT roll back by default
public void importFile(Path p) throws IOException { ... }

@Transactional(noRollbackFor = DuplicateKeyException.class)
public void upsert(...) { ... }
```

### Isolation

```java
@Transactional(isolation = Isolation.REPEATABLE_READ, timeout = 5)
public Report monthly() { ... }
```

| Level | Prevents |
|---|---|
| READ_COMMITTED (Postgres default) | dirty reads |
| REPEATABLE_READ (MySQL InnoDB default) | + non-repeatable reads |
| SERIALIZABLE | + phantoms (may throw serialization failures; retry) |

### The inner REQUIRED trap: "Transaction silently rolled back"

```java
@Transactional
public void outer() {
    try { inner.save(); }          // inner is @Transactional REQUIRED and throws
    catch (RuntimeException e) { } // swallowed...
}                                  // UnexpectedRollbackException: the shared tx was marked rollback-only
```

## Real project use

Payment flows keep the order and payment record in one `REQUIRED` transaction so they succeed or fail together, write audit and outbox-style "attempt" records with `REQUIRES_NEW` so they survive failures, and mark report queries `readOnly = true` with a timeout so they cannot hold locks for long.

## Common mistakes

- Calling a `@Transactional` method from the same class (`this.method()`), which bypasses the proxy so no transaction rules apply.
- Putting `@Transactional` on private methods. Spring's proxy cannot intercept them.
- Expecting checked exceptions to roll back. By default only runtime exceptions and errors do.
- Catching an exception from an inner REQUIRED method and expecting the outer one to commit.
- Overusing `REQUIRES_NEW`, which needs a second connection and can exhaust the pool or deadlock against the suspended transaction.

## Interview corner

<details><summary>What is the difference between REQUIRED and REQUIRES_NEW?</summary>
REQUIRED joins an existing transaction or starts one, so everything commits or rolls back together. REQUIRES_NEW suspends the current transaction and runs in a new, independent one with its own commit or rollback, using a separate connection.
</details>

<details><summary>Why doesn't @Transactional work on a self-invoked method?</summary>
Spring applies transactions through a proxy around the bean. A call on this goes straight to the target object and never passes the proxy, so no transaction behaviour is applied.
</details>

<details><summary>Which exceptions cause a rollback by default?</summary>
Unchecked exceptions (RuntimeException and subclasses) and Errors. Checked exceptions commit unless you add rollbackFor.
</details>

<details><summary>What is NESTED propagation?</summary>
It creates a savepoint inside the existing transaction. If the nested part fails, only work since the savepoint is rolled back. It needs a JDBC transaction manager that supports savepoints and is not supported by JPA's transaction manager for all providers.
</details>

<details><summary>What causes UnexpectedRollbackException?</summary>
An inner method joined the outer transaction with REQUIRED, threw, and marked the transaction rollback-only. The outer method caught the exception and tried to commit, so Spring rolls back and throws.
</details>

## Quick revision

- **REQUIRED:** join or start. Everything succeeds or fails together.
- **REQUIRES_NEW:** separate transaction and connection. Good for audit logs.
- **Self-invocation and private methods** skip the proxy.
- **Rollback:** runtime exceptions only, unless `rollbackFor` says otherwise.
- **Isolation:** READ_COMMITTED by default on Postgres; SERIALIZABLE needs retries.
