# @Transactional

> **Level:** Intermediate · @Transactional wraps a method in a database transaction: begin → your code → commit, or rollback on a runtime exception.

## In one line

@Transactional wraps a method in a database transaction: begin → your code → commit, or rollback on a runtime exception.

## Real-life analogy

A `@Transactional` block is like a UPI transfer. Debiting your account and crediting your friend's account must both happen: or neither happens.

## Why it exists

- **Without it:** Without **@Transactional**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** @Transactional wraps a method in a database transaction: begin → your code → commit, or rollback on a runtime exception.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Commit**

1. **Controller** → **Service proxy** (`placeOrder(req)`): The controller holds a reference to the proxy, not the real object.
2. **Service proxy** → **TransactionManager** (`begin`): A connection is taken from the pool, autocommit off.
3. **TransactionManager** → **Database** (`BEGIN`): Transaction starts.
4. **Service proxy** → **Real OrderService** (`invoke real method`): Your code runs inside the transaction.
5. **Real OrderService** → **InventoryService** (`reserve() (joins: REQUIRED)`): Inner @Transactional methods join the same transaction.
6. **TransactionManager** → **Database** (`COMMIT`): Method returned normally, so everything is committed together.

**Rollback**

7. **Controller** → **Service proxy** (`placeOrder(req)`): Same call.
8. **Service proxy** → **Real OrderService** (`invoke`): The order is inserted first.
9. **InventoryService** → **Real OrderService** (`throw OutOfStock (Runtime)`): An unchecked exception escapes.
10. **TransactionManager** → **Database** (`ROLLBACK`): The interceptor rolls back: the order insert disappears too.
11. **Service proxy** → **Controller** (`exception rethrown`): The caller still sees the exception (mapped to 409 by advice).

**Self-invocation trap**

12. **Controller** → **Real OrderService** (`service.bulkImport()`): BulkImport() is not @Transactional and calls this.placeOrder().
13. **Real OrderService** (`this.placeOrder()`): This is the real object: the proxy is skipped, so no transaction is started.
14. **Service proxy** (`fix: call via another bean`): Move the method to a separate bean, or put @Transactional on the outer method.

## Small example

```java
@Service
class OrderService {
  @Transactional
  public Order placeOrder(CreateOrder req) {
    Order o = orders.save(new Order(req));
    inventory.reserve(req.lines());     // throws OutOfStock → both changes rolled back
    return o;
  }
  @Transactional(readOnly = true)
  public Order find(long id) { ... }     // hints: no dirty checking flush, read replica routing
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### How it works

```text
caller → OrderService$$Proxy.placeOrder()
          → TransactionInterceptor: get connection, setAutoCommit(false)
          → real OrderService.placeOrder()
          → commit (or rollback) → release connection
```

### Complete working example: transfer with rollback rules

```java
@Service
@RequiredArgsConstructor
public class TransferService {
    private final AccountRepository accounts;
    private final LedgerRepository ledger;
    private final AuditService audit;

    @Transactional(isolation = Isolation.READ_COMMITTED, timeout = 5,
                   rollbackFor = InsufficientFundsException.class)          // checked exceptions don't roll back by default
    public void transfer(long fromId, long toId, long amount) throws InsufficientFundsException {
        Account from = accounts.findByIdForUpdate(fromId).orElseThrow();      // SELECT … FOR UPDATE
        Account to   = accounts.findByIdForUpdate(toId).orElseThrow();
        if (from.getBalance() < amount) throw new InsufficientFundsException(fromId);
        from.debit(amount);
        to.credit(amount);                     // dirty checking: UPDATEs flushed at commit
        ledger.save(new LedgerEntry(fromId, toId, amount));
        audit.record("TRANSFER", fromId + "->" + toId);   // REQUIRES_NEW: kept even if we roll back
    }

    @Transactional(readOnly = true)
    public long balance(long id) { return accounts.findById(id).orElseThrow().getBalance(); }
}

@Service
class AuditService {
    @Transactional(propagation = Propagation.REQUIRES_NEW)    // separate transaction
    public void record(String type, String detail) { /* insert audit row */ }
}

// Pitfall: self-invocation bypasses the proxy, so NO transaction here
@Service
class BrokenService {
    public void outer() { inner(); }          // called on "this", not the proxy
    @Transactional public void inner() { }
}

// Programmatic alternative
@Service
@RequiredArgsConstructor
class BatchJob {
    private final TransactionTemplate tx;
    void run(List<Long> ids) {
        for (Long id : ids) {
            tx.executeWithoutResult(status -> process(id));    // one transaction per item
        }
    }
}
```

## Real project use

In a **Flipkart-like e-commerce backend**, this runs inside the product, cart, or checkout microservice serving thousands of shoppers.

## Common mistakes

- Skipping the basics of **@Transactional** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **@Transactional** locally.
- Copying a snippet from the internet without checking how **@Transactional** behaves under real production load.

## Interview corner

<details><summary>Why doesn't @Transactional work when calling a method from the same class?</summary>
The call uses this, bypassing the Spring proxy that holds the transaction logic.
</details>

<details><summary>REQUIRED vs REQUIRES_NEW?</summary>
REQUIRED joins the existing transaction so everything commits or rolls back together; REQUIRES_NEW runs in a separate transaction that commits independently.
</details>

<details><summary>Does a checked exception roll back?</summary>
Not by default; configure rollbackFor.
</details>

## Quick revision

- **What it is:** @Transactional wraps a method in a database transaction: begin → your code → commit, or rollback on a runtime exception.
- Proxy-based: begin, call, commit/rollback.
- Rolls back on unchecked exceptions by default.
- Beware self-invocation, long transactions and side effects before commit.
- Default: rollback on **unchecked** (`RuntimeException`, `Error`), **commit** on checked exceptions.

<details><summary>Quick comparison table (extra reference)</summary>

| Propagation | Behaviour |
|---|---|
| **REQUIRED** (default) | Join the current transaction or start one |
| **REQUIRES_NEW** | Suspend the current, start an independent one (audit log that must persist) |
| NESTED | Savepoint inside the current |
| SUPPORTS / NOT_SUPPORTED / NEVER / MANDATORY | Variants for optional/forbidden transactions |

</details>
