# Single Responsibility Principle (S)

> "A class should have **one reason to change**." Each class serves one actor or concern. Mixing concerns means a change for one stakeholder can break another.

## Violation
```java
class Invoice {
  BigDecimal total() { ... }                 // business rule  (finance team)
  void saveToDb() { ... }                    // persistence    (DBA / platform)
  String toPdf() { ... }                     // presentation   (design team)
  void emailToCustomer() { ... }             // notification   (marketing)
}
```
Four reasons to change. Changing the PDF layout forces re-testing tax logic; a DB driver upgrade touches the same file as tax rules.

## Refactored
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

## How to spot violations
- Class name contains "And" or "Manager/Util" with unrelated methods.
- Imports from many layers (JDBC + HTTP + PDF library).
- Many unrelated tests for one class; frequent merge conflicts in it.
- Methods that don't use the same fields (low cohesion).

## Benefits
| Benefit | Why |
|---|---|
| Easier change | One place per concern |
| Testability | Mock the mailer, test totals alone |
| Reuse | Renderer used by other documents |
| Fewer conflicts | Teams edit different classes |

## Don't overdo it
SRP is about **reasons to change**, not "one method per class". Splitting cohesive logic into dozens of tiny classes adds indirection without benefit.

## Interview questions
<details><summary>What is a "reason to change"?</summary>A source of requirements, usually an actor or stakeholder (finance, UI, operations). Code serving different actors should be separated.</details>
<details><summary>How does SRP relate to cohesion?</summary>High cohesion (members working on the same data/purpose) is the practical signal of following SRP.</details>

## Quick recap
- One class, one actor, one reason to change.
- Separate domain, persistence, presentation and notification.
- Aim for cohesion, not tiny classes.
