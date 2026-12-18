# Test-Driven Development (TDD)

> Write a failing test first, write the smallest amount of code to make it pass, then refactor cleanly. Repeat in short, confident cycles.

## The Red–Green–Refactor loop

1. **Red:** Write a single failing test describing the next small behaviour. Run it and confirm it fails for the right reason.
2. **Green:** Write the simplest production code that makes the test pass — no premature abstractions.
3. **Refactor:** Clean up duplication, naming and structure while all tests stay green.

## Runnable example

```java
// 1. RED: test fails (method doesn't exist yet)
assertEquals("Fizz", fizzBuzz(3));
// 2. GREEN: return n % 3 == 0 ? "Fizz" : String.valueOf(n);
// 3. REFACTOR: generalize cleanly once 5 & 15 cases are added
```

## Common pitfalls (watch out)

- **Watch out:** Avoid writing all tests up front before implementing anything — TDD works best in tiny 2–5 minute increments.
- **Watch out:** Don't skip the Refactor step, or 'simplest code' turns into technical debt.

## Interview questions

<details><summary>What is the biggest benefit of TDD besides catching bugs?</summary>
Better API design: calling your class before implementing it forces small, cohesive methods and clear dependency injection.
</details>

## Quick recap

- Red (failing test) → Green (minimal pass) → Refactor (clean up).
- Works best for domain logic, parsers, rules and algorithms; less rigid for exploratory UI spikes.
