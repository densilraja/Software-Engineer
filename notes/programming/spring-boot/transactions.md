# @Transactional

> `@Transactional` wraps a method in a database transaction: **begin → your code → commit**, or **rollback** on a runtime exception. Spring implements it with a **proxy**, which explains most surprises.

## How it works
```text
caller → OrderService$$Proxy.placeOrder()
          → TransactionInterceptor: get connection, setAutoCommit(false)
          → real OrderService.placeOrder()
          → commit (or rollback) → release connection
```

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

## Rollback rules
- Default: rollback on **unchecked** (`RuntimeException`, `Error`), **commit** on checked exceptions.
- `@Transactional(rollbackFor = Exception.class)` to include checked ones.
- Catching the exception inside the method means no rollback (unless you rethrow).

## Propagation
| Propagation | Behaviour |
|---|---|
| **REQUIRED** (default) | Join the current transaction or start one |
| **REQUIRES_NEW** | Suspend the current, start an independent one (audit log that must persist) |
| NESTED | Savepoint inside the current |
| SUPPORTS / NOT_SUPPORTED / NEVER / MANDATORY | Variants for optional/forbidden transactions |

## Isolation
`@Transactional(isolation = Isolation.REPEATABLE_READ)`: maps to the DB level (see DBMS → isolation levels). Most apps keep the DB default (Read Committed on PostgreSQL) plus optimistic locking.

## Classic pitfalls
| Pitfall | Why |
|---|---|
| **Self-invocation** `this.placeOrder()` | Call doesn't go through the proxy → no transaction |
| Private / final methods | Proxy can't intercept them |
| Long transactions with remote calls | Hold DB connections and locks; call APIs outside |
| Checked exception expected to roll back | Needs `rollbackFor` |
| Sending events/emails inside the tx | Use `@TransactionalEventListener(phase = AFTER_COMMIT)` or outbox |

## Real-world view
Transactions at the service layer, `readOnly=true` for queries, short transactions, outbox pattern for messaging, and integration tests that verify rollback behaviour.

## Complete working example: transfer with rollback rules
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

## Interview questions
<details><summary>Why doesn't @Transactional work when calling a method from the same class?</summary>The call uses `this`, bypassing the Spring proxy that holds the transaction logic.</details>
<details><summary>REQUIRED vs REQUIRES_NEW?</summary>REQUIRED joins the existing transaction so everything commits or rolls back together; REQUIRES_NEW runs in a separate transaction that commits independently.</details>
<details><summary>Does a checked exception roll back?</summary>Not by default; configure rollbackFor.</details>

## Quick recap
- Proxy-based: begin, call, commit/rollback.
- Rolls back on unchecked exceptions by default.
- Beware self-invocation, long transactions and side effects before commit.
