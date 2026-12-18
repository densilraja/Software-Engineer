# Mockito (Mock, Spy & Verify)

> **Level:** Intermediate · Mockito replaces collaborators with controllable test doubles so unit tests stay fast and isolated.

## In one line

Mockito replaces collaborators with controllable test doubles so unit tests stay fast and isolated.

## Real-life analogy

A mock is like a flight simulator for pilots. You can practice landing in a storm without risking a real plane or burning real fuel.

## Why it exists

- **Without it:** Without **Mockito (Mock, Spy & Verify)**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Mockito replaces collaborators with controllable test doubles so unit tests stay fast and isolated.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Test** → **PaymentClient** (`when().thenReturn()`): Arrange: tell the mock what to return when charge() is invoked.
2. **Test** → **OrderService** (`checkout(order)`): Act: invoke the real method under test.
3. **OrderService** → **PaymentClient** (`charge(500)`): OrderService calls the mock instead of hitting Stripe.
4. **Test** → **PaymentClient** (`verify(times(1))`): Assert: confirm charge() was called once with the captured amount.

## Small example

```java
// Minimal example: Mockito (Mock, Spy & Verify)
@ExtendWith(MockitoExtension.class)
class OrderServiceTest {
  @Mock PaymentClient payments;
  @Captor ArgumentCaptor<ChargeReq> captor;
  @InjectMocks OrderService service;

  @Test
  void chargesExpectedAmount() {
    when(payments.charge(any())).thenReturn(Receipt.ok());
    service.checkout(new Order("o1", 500));
    verify(payments, times(1)).charge(captor.capture());
    assertEquals(500, captor.getValue().amount());
  }
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

Before merging a PR that touches **checkout discounts or UPI refunds**, these automated checks prove you didn't break existing orders.

## Common mistakes

- When stubbing a @Spy, use doReturn(x).when(spy).method() instead of when(spy.method()).thenReturn(x) — otherwise the real method executes first!
- Never mix raw values and matchers in the same call: use eq("id") alongside any().
- Skipping the basics of **Mockito (Mock, Spy & Verify)** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>What is the difference between @Mock and @Spy?</summary>
@Mock creates a completely fake object (no real code runs). @Spy wraps a real instance so real methods run unless selectively stubbed.
</details>

<details><summary>When do you use ArgumentCaptor?</summary>
When you want to inspect the exact object your code constructed and passed into a void or collaborator method.
</details>

<details><summary>Explain Mockito (Mock, Spy & Verify) in simple words.</summary>
Mockito replaces collaborators with controllable test doubles so unit tests stay fast and isolated. Think of it like this: A mock is like a flight simulator for pilots.
</details>

## Quick revision

- **What it is:** Mockito replaces collaborators with controllable test doubles so unit tests stay fast and isolated.
- @ExtendWith(MockitoExtension.class) enables @Mock, @Spy, @Captor, @InjectMocks.
- Stub with when(...).thenReturn(...) or doThrow(...).when(...).
- Assert side effects with verify(mock, times(n)).method(...) and ArgumentCaptor.
- When stubbing a @Spy, use doReturn(x).when(spy).method() instead of when(spy.method()).thenReturn(x) — otherwise the real method executes first!

<details><summary>Quick comparison table (extra reference)</summary>

| Double | Behaviour |
|---|---|
| `@Mock` | Empty shell; every method returns default (`null`, `0`, `false`, empty list) unless stubbed |
| `@Spy` | Wraps a **real** object; calls real methods unless you explicitly stub one |
| `@InjectMocks` | Creates the class under test and injects the `@Mock`/`@Spy` fields into it |

</details>
