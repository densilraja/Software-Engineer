# Open/Closed (O)

> **Level:** Beginner · "Software entities should be open for extension, closed for modification." Add new behaviour by adding new code (new classes), not by editing tested code.

## In one line

"Software entities should be open for extension, closed for modification." Add new behaviour by adding new code (new classes), not by editing tested code.

## Real-life analogy

Think of LLD like drawing a neat room plan before buying furniture, so you can swap a sofa later without breaking a wall.

## Why it exists

- **Without it:** Without **Open/Closed (O)**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** "Software entities should be open for extension, closed for modification." Add new behaviour by adding new code (new classes), not by editing tested code.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Modification**

1. **New requirement** → **switch(customerType)** (`add case FESTIVAL`): The tested class is opened and edited.
2. **switch(customerType)** → **Regression risk** (`redeploy + retest every branch`): A typo could break Premium or Employee discounts.

**Extension**

3. **New requirement** → **FestivalDiscount** (`new class implements DiscountPolicy`): No existing file changes.
4. **FestivalDiscount** → **DiscountCalculator** (`auto-registered by Spring`): The calculator receives all policies as a list.
5. **DiscountCalculator** → **PremiumDiscount** (`supports(order)?`): Each policy decides if it applies.
6. **DiscountCalculator** → **FestivalDiscount** (`supports → 15%`): The best applicable discount wins.

## Small example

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

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Refactored with polymorphism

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

## Real project use

In a **real feature PR** (like adding a new payment partner or coupon rule), this lets you add code cleanly without rewriting old classes.

## Common mistakes

- Skipping the basics of **Open/Closed (O)** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Open/Closed (O)** locally.
- Copying a snippet from the internet without checking how **Open/Closed (O)** behaves under real production load.

## Interview corner

<details><summary>How does OCP reduce risk?</summary>
Existing, tested code isn't edited when adding features, so regressions in old behaviour are less likely.
</details>

<details><summary>Which design patterns support OCP?</summary>
Strategy, decorator, observer, template method, factory with registration, chain of responsibility.
</details>

<details><summary>Explain Open/Closed (O) in simple words.</summary>
"Software entities should be open for extension, closed for modification." Add new behaviour by adding new code (new classes), not by editing tested code. Think of it like this: Think of LLD like drawing a neat room plan before buying furniture, so you can swap a sofa later without breaking a wall.
</details>

## Quick revision

- **What it is:** "Software entities should be open for extension, closed for modification." Add new behaviour by adding new code (new classes), not by editing tested code.
- Extend by adding classes, not editing switches.
- Use interfaces + polymorphism; let DI collect implementations.
- Apply where change is expected.
- **Watch out:** Skipping the basics of Open/Closed (O) and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Technique | Example |
|---|---|
| Polymorphism / interfaces | Strategy, policy classes |
| Plug-ins / registries | Spring collecting `List<Handler>` |
| Template method | Abstract steps, subclasses fill in |
| Decorators | Add behaviour by wrapping |
| Configuration / rules | Data-driven behaviour |

</details>
