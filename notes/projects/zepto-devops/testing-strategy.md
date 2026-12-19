# Testing Strategy

> How the Zepto clone is tested: lots of fast unit tests, focused controller tests, and real-database integration tests for the flows that matter most.

## In one line

Mockito unit tests for every service, controller slice tests with mocked services, 11 Testcontainers integration tests on MySQL 8.4 covering checkout, payments, webhooks, auth, rate limits and a stock race, all behind JaCoCo gates.

## The layers

| Layer | Tooling | Example |
| --- | --- | --- |
| Unit | JUnit 5, Mockito, AssertJ, fixed `Clock` | `OrderServiceImplTest.placeOrder_idempotencyReplay_returnsExistingOrder` |
| Controller slice | `@ControllerTest` (MockMvc, security on, service mocked) | `OrderControllersTest`: 201 + Location, 401, 403, validation 400 |
| Integration | `@SpringBootTest`, MockMvc, Testcontainers MySQL, `@MockitoBean PaymentGateway` | `CheckoutFlowIT`, `PaymentWebhookIT`, `AuthFlowIT`, `RateLimitIT`, `InventoryConcurrencyIT` |
| Frontend unit | Vitest, Testing Library, MSW | forms, guards, cart |
| End to end | Playwright + axe | login, checkout, accessibility |

## Testcontainers setup

```java
@TestConfiguration(proxyBeanMethods = false)
public class MySqlTestContainer {
  static final MySQLContainer<?> MYSQL =
      new MySQLContainer<>(DockerImageName.parse("mysql:8.4"))
          .withDatabaseName("zepto")
          .withCommand("--character-set-server=utf8mb4", "--default-time-zone=+00:00");

  @Bean
  @ServiceConnection            // Spring Boot wires the datasource to the container
  MySQLContainer<?> mysqlContainer() { return MYSQL; }
}

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@Import({MySqlTestContainer.class, TestDataFactory.class})
public abstract class IntegrationTest {
  @MockitoBean protected PaymentGateway paymentGateway;   // never call real Razorpay
  @BeforeEach void cleanDatabase() { DatabaseCleaner.clean(jdbc); }
}
```

Why real MySQL and not H2: Flyway migrations, `SELECT ... FOR UPDATE`, CHECK constraints, FULLTEXT and MySQL-specific SQL all behave differently on H2. Testing on the real engine catches what production would hit.

## A real unit test from the project

```java
Clock clock = Clock.fixed(NOW, ZoneOffset.UTC);   // in setUp(): time never moves

@Test
@DisplayName("placeOrder replays existing order when idempotency key already exists")
void placeOrder_idempotencyReplay_returnsExistingOrder() {
  Order existing = order(500L, OrderStatus.PENDING_PAYMENT);
  OrderResponse mapped = orderResponse(500L, OrderStatus.PENDING_PAYMENT);
  when(idempotencyService.findExisting(CUSTOMER_ID, "PLACE_ORDER", "key-1"))
      .thenReturn(Optional.of(500L));
  when(orderRepository.findByIdAndUserId(500L, CUSTOMER_ID)).thenReturn(Optional.of(existing));
  when(orderMapper.toResponse(existing)).thenReturn(mapped);

  OrderResponse result = service.placeOrder(CUSTOMER_ID, new PlaceOrderRequest(12L, null), "key-1");

  assertThat(result).isEqualTo(mapped);
  verifyNoInteractions(cartService, inventoryService, couponService, events);   // nothing reserved
  verify(orderRepository, never()).save(any());
}
```

`@ControllerTest` is the project's own meta-annotation: `@WebMvcTest` for the given controllers, the `test` profile, and a config that keeps the real security filter chain, so tests check 401 and 403 as well as JSON.

## Coverage gates (JaCoCo)

| Scope | Line | Branch |
| --- | --- | --- |
| Whole project | 80% | 70% |
| `service`, `security`, `payment` packages | 90% | |

Unit and integration coverage files (`jacoco.exec`, `jacoco-it.exec`) are merged before the check, so a class covered only by an IT still counts.

## Running tests

```bash
cd zepto-backend
./mvnw test                                   # unit + slice tests
./mvnw verify                                 # everything + gates (needs Docker for ITs)
./mvnw -Pquick verify                         # compile + unit tests only
./mvnw -Dtest=OrderServiceImplTest test       # one class
./mvnw -Dit.test=InventoryConcurrencyIT verify
./mvnw test -Dgroups=sanity                   # sanity tag

cd Zepto-Frontend
npm test
npm run test:coverage
npm run e2e
```

## Interview corner

<details><summary>How did you test a race condition?</summary>

`InventoryConcurrencyIT`: 12 customers, a product with 5 units, a `CountDownLatch` so all threads call `placeOrder` at the same instant on a real MySQL container. It asserts exactly 5 orders exist and `reserved_quantity` is 5. Without the row lock this test fails intermittently.
</details>

<details><summary>Why mock the payment gateway in integration tests?</summary>

Tests must be fast, repeatable and offline. The gateway is an interface (`PaymentGateway`), so tests stub `createOrder` and signature checks to cover success, bad signature, duplicate webhook and refund failure paths. The real `RazorpayPaymentGateway` is thin and its signature helper has its own unit tests.
</details>

## Quick revision

- Unit (Mockito + fixed Clock), controller slice (MockMvc + security), IT (Testcontainers MySQL 8.4).
- Gateway mocked with `@MockitoBean`; DB cleaned before each IT.
- JaCoCo 80/70 overall, 90 on critical packages, unit + IT merged.
- Race tested with 12 threads, a latch and 5 units.
