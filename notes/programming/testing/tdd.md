# Test-Driven Development (TDD)

> **Level:** Beginner · Write a failing test first, write the smallest amount of code to make it pass, then refactor cleanly.

## In one line

Write a failing test first, write the smallest amount of code to make it pass, then refactor cleanly.

## Real-life analogy

TDD is like writing the exam question before writing the textbook chapter. First the test fails (Red), you write the shortest answer that passes (Green), then you clean up the wording (Refactor).

## Why it exists

- **Without it:** Without **Test-Driven Development (TDD)**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Write a failing test first, write the smallest amount of code to make it pass, then refactor cleanly.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **1. Red** (`assert fails`): Write one failing test and watch it fail for the expected reason.
2. **1. Red** → **2. Green** (`implement`): Write the smallest code needed to pass.
3. **2. Green** → **3. Refactor** (`clean up`): Improve readability and remove duplication while keeping tests green.
4. **3. Refactor** → **1. Red** (`next case`): Pick the next edge case and repeat.

## Small example

```java
// 1. RED: test fails (method doesn't exist yet)
assertEquals("Fizz", fizzBuzz(3));
// 2. GREEN: return n % 3 == 0 ? "Fizz" : String.valueOf(n);
// 3. REFACTOR: generalize cleanly once 5 & 15 cases are added
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

Before merging a PR that touches **checkout discounts or UPI refunds**, these automated checks prove you didn't break existing orders.

## Common mistakes

- Avoid writing all tests up front before implementing anything — TDD works best in tiny 2–5 minute increments.
- Don't skip the Refactor step, or 'simplest code' turns into technical debt.
- Skipping the basics of **Test-Driven Development (TDD)** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>What is the biggest benefit of TDD besides catching bugs?</summary>
Better API design: calling your class before implementing it forces small, cohesive methods and clear dependency injection.
</details>

<details><summary>Explain Test-Driven Development (TDD) in simple words.</summary>
Write a failing test first, write the smallest amount of code to make it pass, then refactor cleanly. Think of it like this: TDD is like writing the exam question before writing the textbook chapter.
</details>

<details><summary>When would you use Test-Driven Development (TDD) in a real backend project?</summary>
Before merging a PR that touches checkout discounts or UPI refunds, these automated checks prove you didn't break existing orders. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Write a failing test first, write the smallest amount of code to make it pass, then refactor cleanly.
- Red (failing test) → Green (minimal pass) → Refactor (clean up).
- Works best for domain logic, parsers, rules and algorithms; less rigid for exploratory UI spikes.
- Avoid writing all tests up front before implementing anything — TDD works best in tiny 2–5 minute increments.
- Don't skip the Refactor step, or 'simplest code' turns into technical debt.
