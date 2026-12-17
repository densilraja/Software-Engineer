# Interface Segregation Principle (I)

> "Clients should not be forced to depend on methods they do not use." Prefer several **small, role-specific interfaces** over one fat interface.

## Violation
```java
interface Machine {
  void print(Document d);
  void scan(Document d);
  void fax(Document d);
}
class BasicPrinter implements Machine {
  public void print(Document d) { ... }
  public void scan(Document d) { throw new UnsupportedOperationException(); }
  public void fax(Document d)  { throw new UnsupportedOperationException(); }
}
```
Problems: fake implementations (also an LSP smell), clients recompile/retest when unrelated methods change, mocks need to stub everything.

## Segregated
```java
interface Printer { void print(Document d); }
interface Scanner { void scan(Document d); }
interface Fax     { void fax(Document d); }

class BasicPrinter implements Printer { ... }
class OfficeMachine implements Printer, Scanner, Fax { ... }

class PayslipService {
  private final Printer printer;            // depends only on what it uses
  PayslipService(Printer printer) { this.printer = printer; }
}
```

## In real code
| Fat interface | Segregated |
|---|---|
| `UserService` with 40 methods | `UserQueries`, `UserRegistration`, `PasswordReset` |
| Repository exposing everything | Spring Data lets you declare only needed methods via `Repository<T, ID>` |
| Java's `List` for read-only callers | Accept `Iterable`/`Collection` or `List` views |

Role interfaces pair well with **CQRS** (separate read and write models) and make test doubles tiny.

## Interview questions
<details><summary>How does ISP relate to LSP?</summary>Fat interfaces force implementations to throw for unsupported methods, which breaks substitutability; splitting them avoids that.</details>
<details><summary>Doesn't ISP create too many interfaces?</summary>Split by client roles that actually exist, not per method. A class can implement several role interfaces.</details>

## Quick recap
- Small interfaces per client role.
- No "not supported" implementations.
- Depend on the narrowest interface you need.
