# Mockito (Mock, Spy & Verify)

> Mockito replaces collaborators with controllable test doubles so unit tests stay fast and isolated. Know @Mock vs @Spy, stubbing, verify(), and ArgumentCaptor.

## Mock vs Spy vs Stub

| Double | Behaviour |
|---|---|
| `@Mock` | Empty shell; every method returns default (`null`, `0`, `false`, empty list) unless stubbed |
| `@Spy` | Wraps a **real** object; calls real methods unless you explicitly stub one |
| `@InjectMocks` | Creates the class under test and injects the `@Mock`/`@Spy` fields into it |

## Runnable example

```java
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

## Common pitfalls (watch out)

- **Watch out:** When stubbing a @Spy, use doReturn(x).when(spy).method() instead of when(spy.method()).thenReturn(x) — otherwise the real method executes first!
- **Watch out:** Never mix raw values and matchers in the same call: use eq("id") alongside any().

## Interview questions

<details><summary>What is the difference between @Mock and @Spy?</summary>
@Mock creates a completely fake object (no real code runs). @Spy wraps a real instance so real methods run unless selectively stubbed.
</details>

<details><summary>When do you use ArgumentCaptor?</summary>
When you want to inspect the exact object your code constructed and passed into a void or collaborator method.
</details>

## Quick recap

- @ExtendWith(MockitoExtension.class) enables @Mock, @Spy, @Captor, @InjectMocks.
- Stub with when(...).thenReturn(...) or doThrow(...).when(...).
- Assert side effects with verify(mock, times(n)).method(...) and ArgumentCaptor.
