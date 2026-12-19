# Interface Segregation (I)

> **Level:** Beginner · "Clients should not be forced to depend on methods they do not use." Prefer several small, role-specific interfaces over one fat interface.

## In one line

"Clients should not be forced to depend on methods they do not use." Prefer several small, role-specific interfaces over one fat interface.

## Real-life analogy

Think of LLD like drawing a neat room plan before buying furniture, so you can swap a sofa later without breaking a wall.

## Why it exists

- **Without it:** Without **Interface Segregation (I)**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** "Clients should not be forced to depend on methods they do not use." Prefer several small, role-specific interfaces over one fat interface.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Fat interface**

1. **BasicPrinter** → **interface Machine** (`implements Machine`): A simple printer must implement scan() and fax().
2. **BasicPrinter** (`scan() → UnsupportedOperation`): Fake methods that throw at runtime.
3. **PayslipService** → **interface Machine** (`depends on whole Machine`): A change to fax() forces PayslipService to rebuild and its mocks to grow.

**Segregated**

4. **PayslipService** → **Printer** (`depends on Printer only`): The client sees exactly what it needs.
5. **BasicPrinter** → **Printer** (`implements Printer`): No fake methods.
6. **OfficeMachine** → **Scanner** (`implements Printer, Scanner, Fax`): Richer devices implement several roles.
7. **PayslipService** → **OfficeMachine** (`also works (it's a Printer)`): Any Printer can be injected.

## Small example

```java
// Minimal example: Interface Segregation (I)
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

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Segregated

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

## Real project use

In a **real feature PR** (like adding a new payment partner or coupon rule), this lets you add code cleanly without rewriting old classes.

## Common mistakes

- Skipping the basics of **Interface Segregation (I)** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Interface Segregation (I)** locally.
- Copying a snippet from the internet without checking how **Interface Segregation (I)** behaves under real production load.

## Interview corner

<details><summary>How does ISP relate to LSP?</summary>
Fat interfaces force implementations to throw for unsupported methods, which breaks substitutability; splitting them avoids that.
</details>

<details><summary>Doesn't ISP create too many interfaces?</summary>
Split by client roles that actually exist, not per method. A class can implement several role interfaces.
</details>

<details><summary>Explain Interface Segregation (I) in simple words.</summary>
"Clients should not be forced to depend on methods they do not use." Prefer several small, role-specific interfaces over one fat interface. Think of it like this: Think of LLD like drawing a neat room plan before buying furniture, so you can swap a sofa later without breaking a wall.
</details>

## Quick revision

- **What it is:** "Clients should not be forced to depend on methods they do not use." Prefer several small, role-specific interfaces over one fat interface.
- Small interfaces per client role.
- No "not supported" implementations.
- Depend on the narrowest interface you need.
- **Watch out:** Skipping the basics of Interface Segregation (I) and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Fat interface | Segregated |
|---|---|
| `UserService` with 40 methods | `UserQueries`, `UserRegistration`, `PasswordReset` |
| Repository exposing everything | Spring Data lets you declare only needed methods via `Repository<T, ID>` |
| Java's `List` for read-only callers | Accept `Iterable`/`Collection` or `List` views |

</details>
