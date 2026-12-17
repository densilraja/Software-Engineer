# Testing Spring Boot

> Test at the right level: fast **unit tests** with plain JUnit + Mockito, **slice tests** that start only part of Spring (`@WebMvcTest`, `@DataJpaTest`), and a few **integration tests** with `@SpringBootTest` and **Testcontainers** for real dependencies.

## Test pyramid in Spring
| Level | Tool | Starts | Speed |
|---|---|---|---|
| Unit | JUnit 5 + Mockito | Nothing | ms |
| Web slice | `@WebMvcTest(OrderController.class)` | MVC layer only, services mocked | ~1 s |
| JPA slice | `@DataJpaTest` | JPA + DataSource, rolls back each test | ~2 s |
| Integration | `@SpringBootTest` + Testcontainers | Whole app + real Postgres/Kafka | seconds |

## Unit test
```java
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

## Web slice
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

## Integration test with Testcontainers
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

## Tips
- Prefer real databases over H2 to avoid dialect surprises.
- Reuse the Spring context: keep configuration identical across tests to benefit from context caching.
- Use AssertJ, test data builders, and `@Sql` for fixtures.
- Contract tests (Spring Cloud Contract, Pact) between services.

## Real-world view
CI runs unit and slice tests on every push, integration tests with Testcontainers in Docker, and coverage/mutation reports on main. Flaky tests are quarantined and fixed, not ignored.

## Interview questions
<details><summary>@WebMvcTest vs @SpringBootTest?</summary>@WebMvcTest loads only the web layer (controllers, advice, converters) with mocked services; @SpringBootTest loads the full application context.</details>
<details><summary>Why Testcontainers instead of H2?</summary>It runs the same database engine as production, catching SQL dialect, constraint and migration issues.</details>
<details><summary>How do you speed up Spring tests?</summary>More unit tests, slices instead of full contexts, context caching, and reusing containers.</details>

## Quick recap
- Many unit tests, some slices, few full integration tests.
- MockMvc for controllers, @DataJpaTest for repositories.
- Testcontainers + @ServiceConnection for realistic integration tests.
