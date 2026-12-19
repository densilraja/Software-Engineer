# JUnit 5 (Annotations & Parameterized)

> **Level:** Beginner · JUnit 5 is the standard Java testing framework (Platform + Jupiter + Vintage).

## In one line

JUnit 5 is the standard Java testing framework (Platform + Jupiter + Vintage).

## Real-life analogy

JUnit 5 is a teacher's automated answer-key checker. You list your test questions (`@Test`) and expected answers (`assertEquals`), and it grades all of them in a second.

## Why it exists

- **Without it:** Without **JUnit 5 (Annotations & Parameterized)**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** JUnit 5 is the standard Java testing framework (Platform + Jupiter + Vintage).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **@BeforeAll** → **@BeforeEach** (`init suite`): @BeforeAll runs once before any test method starts.
2. **@BeforeEach** → **@Test** (`fresh fixture`): @BeforeEach sets up clean state for a single test.
3. **@Test** (`assertEquals`): The test adds 2 Chicken Biryani at ₹299 and checks the total is ₹598.
4. **@Test** → **@AfterEach** (`reset`): @AfterEach cleans up per-test resources.
5. **@AfterEach** → **@AfterAll** (`finish`): @AfterAll runs once after all tests in the class complete.

## Small example

```java
// Minimal example: JUnit 5 (Annotations & Parameterized)
class PriceCalculatorTest {
  @ParameterizedTest
  @CsvSource({ "100,10,90", "200,0,200", "50,100,0" })
  void appliesPercentageDiscount(int price, int pct, int expected) {
    assertEquals(expected, PriceCalculator.discount(price, pct));
  }

  @Test
  void rejectsNegativePrice() {
    assertThrows(IllegalArgumentException.class,
        () -> PriceCalculator.discount(-1, 10));
  }
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

Before merging a PR that touches **checkout discounts or UPI refunds**, these automated checks prove you didn't break existing orders.

## Common mistakes

- Avoid sharing mutable state across test methods: JUnit 5 creates a fresh test class instance per method by default, but static fields still leak state.
- Skipping the basics of **JUnit 5 (Annotations & Parameterized)** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **JUnit 5 (Annotations & Parameterized)** locally.

## Interview corner

<details><summary>What are the three sub-projects of JUnit 5?</summary>
JUnit Platform (launches tests on JVM), JUnit Jupiter (new programming/extension model), and JUnit Vintage (runs legacy JUnit 3/4 tests).
</details>

<details><summary>What does assertAll() do?</summary>
Runs all grouped assertions even if an earlier one fails, reporting every failure together in one run.
</details>

<details><summary>Explain JUnit 5 (Annotations & Parameterized) in simple words.</summary>
JUnit 5 is the standard Java testing framework (Platform + Jupiter + Vintage). Think of it like this: JUnit 5 is a teacher's automated answer-key checker.
</details>

## Quick revision

- **What it is:** JUnit 5 is the standard Java testing framework (Platform + Jupiter + Vintage).
- @BeforeAll → (@BeforeEach → @Test → @AfterEach)* → @AfterAll.
- Use @ParameterizedTest + @CsvSource / @MethodSource to eliminate copy-pasted tests.
- Use assertThrows() to assert both exception type and message.
- Avoid sharing mutable state across test methods: JUnit 5 creates a fresh test class instance per method by default, but static fields still leak state.

<details><summary>Quick comparison table (extra reference)</summary>

| Annotation | Purpose |
|---|---|
| `@Test` | Marks a test method (no `public` needed in JUnit 5) |
| `@BeforeEach` / `@AfterEach` | Runs before/after **each** test |
| `@BeforeAll` / `@AfterAll` | Runs once per class (must be `static` by default) |
| `@DisplayName` | Readable test description in reports |
| `@Nested` | Groups related tests (e.g. `WhenEmpty`, `WhenFull`) |
| `@Disabled` | Temporarily skips a test with a reason |
| `@ParameterizedTest` | Runs one test with many inputs (`@ValueSource`, `@CsvSource`, `@MethodSource`) |

</details>
