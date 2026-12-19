# Testing Spring Boot

> **Level:** Intermediate · Test at the right level: fast unit tests with plain JUnit + Mockito, slice tests that start only part of Spring (@WebMvcTest, @DataJpaTest), and a few integration tests with…

## In one line

Test at the right level: fast unit tests with plain JUnit + Mockito, slice tests that start only part of Spring (@WebMvcTest, @DataJpaTest), and a few integration tests with…

## Real-life analogy

Think of a pilot's pre-flight check: or a quick 'Are you awake?' tap on a friend's shoulder before handing them an urgent call.

## Why it exists

- **Without it:** Without **Testing Spring Boot**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Test at the right level: fast unit tests with plain JUnit + Mockito, slice tests that start only part of Spring (@WebMvcTest, @DataJpaTest), and a few integration tests with…

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Unit**

1. **Unit test** → **Mocks** (`mock(repo), mock(gw)`): No Spring at all.
2. **Unit test** → **Service** (`new OrderService(repo, gw).place()`): Runs in milliseconds; verifies business logic only.

**Web slice**

3. **@WebMvcTest** → **Controller** (`MockMvc POST /api/orders`): Only the MVC layer starts: controller, advice, Jackson, validation.
4. **Controller** → **Service** (`@MockitoBean service`): The service is replaced by a mock bean.
5. **Controller** → **@WebMvcTest** (`400 + JSON errors asserted`): Checks mapping, validation and error format.

**Integration**

6. **@SpringBootTest** → **Postgres container** (`start postgres:16`): Testcontainers launches a real database in Docker; @ServiceConnection injects its URL.
7. **@SpringBootTest** → **Controller** (`HTTP POST on random port`): The full application context runs, like production.
8. **Controller** → **Service** (`real service`): Nothing is mocked.
9. **Service** → **Repository** (`save()`): Flyway migrations already ran on startup.
10. **Repository** → **Postgres container** (`INSERT`): Verifies SQL, constraints and wiring end to end.

## Small example

```java
// Minimal example: Testing Spring Boot
class OrderServiceTest {
  OrderRepository repo = mock(OrderRepository.class);
  PaymentGateway gw = mock(PaymentGateway.class);
  OrderService service = new OrderService(repo, gw);

  @Test void chargesAndSaves() {
    when(gw.charge(any())).thenReturn(PaymentResult.ok());
    service.place(new CreateOrder("u1", List.of(new Line("A1", 2))));
    verify(repo).save(argThat(o -> o.status() == Status.PAID));
  }
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Web slice

```java
@WebMvcTest(OrderController.class)
class OrderControllerTest {
  @Autowired MockMvc mvc;
  @MockitoBean OrderService service;

  @Test void validationError() throws Exception {
    mvc.perform(post("/api/orders").contentType(APPLICATION_JSON).content("{\"lines\":[]}"))
       .andExpect(status().isBadRequest())
       .andExpect(jsonPath("$.errors[0].field").value("lines"));
  }
}
```

### Integration test with Testcontainers

```java
@SpringBootTest(webEnvironment = RANDOM_PORT)
@Testcontainers
class OrderFlowIT {
  @Container @ServiceConnection
  static PostgreSQLContainer<?> pg = new PostgreSQLContainer<>("postgres:16");

  @Autowired TestRestTemplate http;

  @Test void createAndFetch() {
    var created = http.postForEntity("/api/orders", sampleOrder(), OrderDto.class);
    assertThat(created.getStatusCode()).isEqualTo(HttpStatus.CREATED);
  }
}
```
`@ServiceConnection` wires the container's URL into Spring automatically.

## Real project use

In a **Flipkart-like e-commerce backend**, this runs inside the product, cart, or checkout microservice serving thousands of shoppers.

## Common mistakes

- Prefer real databases over H2 to avoid dialect surprises.
- Skipping the basics of **Testing Spring Boot** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Testing Spring Boot** locally.

## Interview corner

<details><summary>@WebMvcTest vs @SpringBootTest?</summary>
@WebMvcTest loads only the web layer (controllers, advice, converters) with mocked services; @SpringBootTest loads the full application context.
</details>

<details><summary>Why Testcontainers instead of H2?</summary>
It runs the same database engine as production, catching SQL dialect, constraint and migration issues.
</details>

<details><summary>How do you speed up Spring tests?</summary>
More unit tests, slices instead of full contexts, context caching, and reusing containers.
</details>

## Quick revision

- **What it is:** Test at the right level: fast unit tests with plain JUnit + Mockito, slice tests that start only part of Spring (@WebMvcTest, @DataJpaTest), and a few integration tests with…
- Many unit tests, some slices, few full integration tests.
- MockMvc for controllers, @DataJpaTest for repositories.
- Testcontainers + @ServiceConnection for realistic integration tests.
- Prefer real databases over H2 to avoid dialect surprises.

<details><summary>Quick comparison table (extra reference)</summary>

| Level | Tool | Starts | Speed |
|---|---|---|---|
| Unit | JUnit 5 + Mockito | Nothing | ms |
| Web slice | `@WebMvcTest(OrderController.class)` | MVC layer only, services mocked | ~1 s |
| JPA slice | `@DataJpaTest` | JPA + DataSource, rolls back each test | ~2 s |
| Integration | `@SpringBootTest` + Testcontainers | Whole app + real Postgres/Kafka | seconds |

</details>
