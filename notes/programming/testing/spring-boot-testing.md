# Spring Boot Testing & MockMvc

> Use Spring Boot test slices to boot only the layer you need — keeping tests fast while still verifying annotations, validation, security and SQL.

## Choosing the right annotation

| Annotation | What boots | Use for |
|---|---|---|
| `@WebMvcTest(Ctrl.class)` | Only web layer, filters, Jackson | Controller routing, `@Valid`, status codes, JSON |
| `@DataJpaTest` | Only JPA repos, Hibernate, DataSource (auto-rollback) | Custom queries, entity mappings |
| `@JsonTest` | Only Jackson/Gson | Custom serializers/deserializers |
| `@SpringBootTest` | Entire application context | Full integration tests |

## Runnable example

```java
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

## Common pitfalls (watch out)

- **Watch out:** Avoid putting @SpringBootTest on every test class — booting the full context repeatedly wastes minutes in CI. Prefer slices.
- **Watch out:** In Spring Boot 3.4+, @MockBean is replaced by @MockitoBean.

## Interview questions

<details><summary>What is the difference between @WebMvcTest and @SpringBootTest?</summary>
@WebMvcTest starts only the MVC web slice (controllers, advices, filters) without services/repositories, making it much faster. @SpringBootTest loads the entire Spring context.
</details>

<details><summary>Why does @DataJpaTest roll back transactions automatically?</summary>
Each test is wrapped in a transaction rolled back at the end so tests leave the database clean and stay independent.
</details>

## Quick recap

- @WebMvcTest + MockMvc + @MockitoBean for fast controller tests.
- @DataJpaTest for repository queries (pair with Testcontainers for real Postgres).
- Keep @SpringBootTest configurations consistent so Spring caches the context across tests.
