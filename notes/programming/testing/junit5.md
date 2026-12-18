# JUnit 5 (Annotations & Parameterized)

> JUnit 5 is the standard Java testing framework (Platform + Jupiter + Vintage). Master its lifecycle annotations, assertions, nested suites and parameterized tests.

## Core annotations

| Annotation | Purpose |
|---|---|
| `@Test` | Marks a test method (no `public` needed in JUnit 5) |
| `@BeforeEach` / `@AfterEach` | Runs before/after **each** test |
| `@BeforeAll` / `@AfterAll` | Runs once per class (must be `static` by default) |
| `@DisplayName` | Readable test description in reports |
| `@Nested` | Groups related tests (e.g. `WhenEmpty`, `WhenFull`) |
| `@Disabled` | Temporarily skips a test with a reason |
| `@ParameterizedTest` | Runs one test with many inputs (`@ValueSource`, `@CsvSource`, `@MethodSource`) |

## Runnable example

```java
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

## Common pitfalls (watch out)

- **Watch out:** Avoid sharing mutable state across test methods — JUnit 5 creates a fresh test class instance per method by default, but static fields still leak state.
- **Watch out:** Always check the expected value comes FIRST in assertEquals(expected, actual) — or prefer AssertJ's assertThat(actual).isEqualTo(expected) to prevent swapping.

## Interview questions

<details><summary>What are the three sub-projects of JUnit 5?</summary>
JUnit Platform (launches tests on JVM), JUnit Jupiter (new programming/extension model), and JUnit Vintage (runs legacy JUnit 3/4 tests).
</details>

<details><summary>What does assertAll() do?</summary>
Runs all grouped assertions even if an earlier one fails, reporting every failure together in one run.
</details>

## Quick recap

- @BeforeAll → (@BeforeEach → @Test → @AfterEach)* → @AfterAll.
- Use @ParameterizedTest + @CsvSource / @MethodSource to eliminate copy-pasted tests.
- Use assertThrows() to assert both exception type and message.
