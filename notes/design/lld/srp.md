# Single Responsibility (S)

> **Level:** Beginner · "A class should have one reason to change." Each class serves one actor or concern.

## In one line

"A class should have one reason to change." Each class serves one actor or concern.

## Real-life analogy

Think of LLD like drawing a neat room plan before buying furniture, so you can swap a sofa later without breaking a wall.

## Why it exists

- **Without it:** Without **Single Responsibility (S)**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** "A class should have one reason to change." Each class serves one actor or concern.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**God class**

1. **Change request** → **Invoice (god class)** (`edit toPdf()`): The PDF code lives next to tax and DB code.
2. **Invoice (god class)** (`shared fields changed`): A helper field used by both PDF and total() is modified.
3. **Invoice (god class)** → **All invoice tests** (`re-test everything`): A layout tweak breaks the tax calculation.

**SRP**

4. **Change request** → **InvoicePdfRenderer** (`edit renderer only`): Presentation has its own class.
5. **InvoicePdfRenderer** → **Invoice** (`reads total()`): The renderer depends on the domain, not the other way round.
6. **InvoiceMailer** (`no change`): Mailer and repository code are untouched.
7. **Invoice** (`tax tests unaffected`): Only renderer tests need to change.

## Small example

```java
class Invoice {
  BigDecimal total() { ... }                 // business rule  (finance team)
  void saveToDb() { ... }                    // persistence    (DBA / platform)
  String toPdf() { ... }                     // presentation   (design team)
  void emailToCustomer() { ... }             // notification   (marketing)
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Refactored

```java
class Invoice            { BigDecimal total() { ... } }          // domain only
class InvoiceRepository  { void save(Invoice i) { ... } }
class InvoicePdfRenderer { byte[] render(Invoice i) { ... } }
class InvoiceMailer      { void send(Invoice i, byte[] pdf) { ... } }

class InvoiceService {   // orchestrates the use case
  void issue(Invoice i) {
    repo.save(i);
    mailer.send(i, renderer.render(i));
  }
}
```

## Real project use

In a **real feature PR** (like adding a new payment partner or coupon rule), this lets you add code cleanly without rewriting old classes.

## Common mistakes

- Methods that don't use the same fields (low cohesion).
- Skipping the basics of **Single Responsibility (S)** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Single Responsibility (S)** locally.

## Interview corner

<details><summary>What is a "reason to change"?</summary>
A source of requirements, usually an actor or stakeholder (finance, UI, operations). Code serving different actors should be separated.
</details>

<details><summary>How does SRP relate to cohesion?</summary>
High cohesion (members working on the same data/purpose) is the practical signal of following SRP.
</details>

<details><summary>Explain Single Responsibility (S) in simple words.</summary>
"A class should have one reason to change." Each class serves one actor or concern. Think of it like this: Think of LLD like drawing a neat room plan before buying furniture, so you can swap a sofa later without breaking a wall.
</details>

## Quick revision

- **What it is:** "A class should have one reason to change." Each class serves one actor or concern.
- One class, one actor, one reason to change.
- Separate domain, persistence, presentation and notification.
- Aim for cohesion, not tiny classes.
- Class name contains "And" or "Manager/Util" with unrelated methods.

<details><summary>Quick comparison table (extra reference)</summary>

| Benefit | Why |
|---|---|
| Easier change | One place per concern |
| Testability | Mock the mailer, test totals alone |
| Reuse | Renderer used by other documents |
| Fewer conflicts | Teams edit different classes |

</details>
