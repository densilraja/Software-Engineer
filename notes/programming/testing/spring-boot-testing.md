# Spring Boot Testing & MockMvc

> **Level:** Intermediate · Use Spring Boot test slices to boot only the layer you need: keeping tests fast while still verifying annotations, validation, security and SQL.

## In one line

Use Spring Boot test slices to boot only the layer you need: keeping tests fast while still verifying annotations, validation, security and SQL.

## Real-life analogy

Think of a pilot's pre-flight check: or a quick 'Are you awake?' tap on a friend's shoulder before handing them an urgent call.

## Why it exists

- **Without it:** Without **Spring Boot Testing & MockMvc**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Use Spring Boot test slices to boot only the layer you need: keeping tests fast while still verifying annotations, validation, security and SQL.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Valid request**

1. **MockMvc** → **Controller** (`POST /orders`): MockMvc sends a simulated HTTP request through DispatcherServlet.
2. **Controller** → **OrderService** (`create()`): Controller delegates to the mocked service bean.
3. **Controller** → **MockMvc** (`201 Created`): MockMvc asserts status code and JSON body.

**Validation error**

4. **MockMvc** → **Controller** (`POST {}`): Missing required fields trigger @Valid.
5. **Controller** → **MockMvc** (`400 Bad Request`): @ControllerAdvice returns 400 without calling OrderService.

## Small example

```java
// Minimal example: Spring Boot Testing & MockMvc
@WebMvcTest(OrderController.class)
class OrderControllerTest {
  @Autowired MockMvc mvc;
  @MockitoBean OrderService service;

  @Test
  void returns400OnInvalidPayload() throws Exception {
    mvc.perform(post("/api/orders")
        .contentType(MediaType.APPLICATION_JSON)
        .content("{}"))
      .andExpect(status().isBadRequest());
  }
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

Before merging a PR that touches **checkout discounts or UPI refunds**, these automated checks prove you didn't break existing orders.

## Common mistakes

- Avoid putting @SpringBootTest on every test class: booting the full context repeatedly wastes minutes in CI. Prefer slices.
- Skipping the basics of **Spring Boot Testing & MockMvc** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Spring Boot Testing & MockMvc** locally.

## Interview corner

<details><summary>What is the difference between @WebMvcTest and @SpringBootTest?</summary>
@WebMvcTest starts only the MVC web slice (controllers, advices, filters) without services/repositories, making it much faster. @SpringBootTest loads the entire Spring context.
</details>

<details><summary>Why does @DataJpaTest roll back transactions automatically?</summary>
Each test is wrapped in a transaction rolled back at the end so tests leave the database clean and stay independent.
</details>

<details><summary>Explain Spring Boot Testing & MockMvc in simple words.</summary>
Use Spring Boot test slices to boot only the layer you need: keeping tests fast while still verifying annotations, validation, security and SQL. Think of it like this: Think of a pilot's pre-flight check, or a quick 'Are you awake?' tap on a friend's shoulder before handing them an urgent call.
</details>

## Quick revision

- **What it is:** Use Spring Boot test slices to boot only the layer you need: keeping tests fast while still verifying annotations, validation, security and SQL.
- @WebMvcTest + MockMvc + @MockitoBean for fast controller tests.
- @DataJpaTest for repository queries (pair with Testcontainers for real Postgres).
- Keep @SpringBootTest configurations consistent so Spring caches the context across tests.
- Avoid putting @SpringBootTest on every test class: booting the full context repeatedly wastes minutes in CI. Prefer slices.

<details><summary>Quick comparison table (extra reference)</summary>

| Annotation | What boots | Use for |
|---|---|---|
| `@WebMvcTest(Ctrl.class)` | Only web layer, filters, Jackson | Controller routing, `@Valid`, status codes, JSON |
| `@DataJpaTest` | Only JPA repos, Hibernate, DataSource (auto-rollback) | Custom queries, entity mappings |
| `@JsonTest` | Only Jackson/Gson | Custom serializers/deserializers |
| `@SpringBootTest` | Entire application context | Full integration tests |

</details>
