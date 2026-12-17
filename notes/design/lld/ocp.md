# Open/Closed Principle (O)

> "Software entities should be **open for extension, closed for modification**." Add new behaviour by adding new code (new classes), not by editing tested code.

## Violation: growing switch
```java
class DiscountCalculator {
  BigDecimal discount(Order o) {
    switch (o.customerType()) {
      case REGULAR: return BigDecimal.ZERO;
      case PREMIUM: return o.total().multiply(new BigDecimal("0.10"));
      case EMPLOYEE: return o.total().multiply(new BigDecimal("0.30"));
      // every new type = edit this class, redeploy, re-test all cases
    }
    throw new IllegalStateException();
  }
}
```

## Refactored with polymorphism
```java
interface DiscountPolicy {
  boolean supports(Order o);
  BigDecimal discount(Order o);
}
@Component class PremiumDiscount implements DiscountPolicy { ... }
@Component class EmployeeDiscount implements DiscountPolicy { ... }
@Component class FestivalDiscount implements DiscountPolicy { ... }   // NEW: just add a class

@Service
class DiscountCalculator {
  private final List<DiscountPolicy> policies;          // Spring injects all implementations
  DiscountCalculator(List<DiscountPolicy> policies) { this.policies = policies; }
  BigDecimal discount(Order o) {
    return policies.stream().filter(p -> p.supports(o))
        .map(p -> p.discount(o)).max(Comparator.naturalOrder()).orElse(BigDecimal.ZERO);
  }
}
```

## Techniques
| Technique | Example |
|---|---|
| Polymorphism / interfaces | Strategy, policy classes |
| Plug-ins / registries | Spring collecting `List<Handler>` |
| Template method | Abstract steps, subclasses fill in |
| Decorators | Add behaviour by wrapping |
| Configuration / rules | Data-driven behaviour |

## Balance
You can't be closed against every change. Apply OCP where variation is **likely** (payment methods, discount rules, export formats), not everywhere up front (YAGNI).

## Interview questions
<details><summary>How does OCP reduce risk?</summary>Existing, tested code isn't edited when adding features, so regressions in old behaviour are less likely.</details>
<details><summary>Which design patterns support OCP?</summary>Strategy, decorator, observer, template method, factory with registration, chain of responsibility.</details>

## Quick recap
- Extend by adding classes, not editing switches.
- Use interfaces + polymorphism; let DI collect implementations.
- Apply where change is expected.
