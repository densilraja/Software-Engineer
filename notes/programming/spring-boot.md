# Spring Boot

> **Level:** Beginner · know what Spring does for you at startup and per request, build a clean layered REST service with JPA, security, validation and tests, and explain the magic in interviews.

## In one line

know what Spring does for you at startup and per request, build a clean layered REST service with JPA, security, validation and tests, and explain the magic in interviews.

## Real-life analogy

Plain Spring is like buying raw flour, spices, and gas to cook lunch. Spring Boot is a ready tiffin kitchen that preheats the stove and hands you the standard setup so you only write your recipe.

## Why it exists

- **Without it:** Without **Spring Boot**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** know what Spring does for you at startup and per request, build a clean layered REST service with JPA, security, validation and tests, and explain the magic in interviews.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Startup**

1. **ApplicationContext** (`SpringApplication.run()`): Main() calls SpringApplication.run, which creates the ApplicationContext (the IoC container).
2. **ApplicationContext** (`@ComponentScan`): It scans packages under the @SpringBootApplication class for @Component, @Service, @Repository and @Controller and registers bean definitions.
3. **ApplicationContext** (`auto-configuration`): Spring-boot-autoconfigure reads AutoConfiguration.imports and applies @ConditionalOnClass / @ConditionalOnMissingBean configs: DataSource, Jackson, Tomcat…
4. **ApplicationContext** → **JpaRepository**, **@Service**, **@RestController** (`create + inject beans`): Beans are instantiated as singletons and dependencies injected through constructors.
5. **ApplicationContext** → **Tomcat** (`start :8080`): The embedded Tomcat starts and the app is ready.

**POST /orders**

6. **Client** → **Tomcat** (`POST /orders`): Ravi taps Place Order. The app sends POST /orders with 2 Chicken Biryani, ₹598. Tomcat picks a worker thread for it.
7. **Tomcat** → **Filter chain** (`Bearer JWT`): Servlet filters run first.
8. **Filter chain** → **DispatcherServlet** (`authenticated`): The request reaches the DispatcherServlet, Spring MVC's front controller.
9. **DispatcherServlet** (`HandlerMapping`): It finds the controller method mapped to POST /orders and runs interceptors.
10. **DispatcherServlet** → **@RestController** (`@RequestBody OrderDto`): HttpMessageConverters (Jackson) deserialize JSON into the DTO and @Valid runs bean validation.
11. **@RestController** → **@Service** (`placeOrder(dto)`): The controller delegates.
12. **@Service** → **JpaRepository** (`save(order)`): Business rules run, then the repository is called.
13. **JpaRepository** → **PostgreSQL** (`INSERT …`): Hibernate flushes the entity as SQL using a pooled connection from HikariCP.
14. **PostgreSQL** → **JpaRepository** (`id = 48213`): The database returns the generated id.
15. **@Service** → **@RestController** (`Order`): The domain object goes back to the controller, which maps it to a response DTO.
16. **@RestController** → **Client** (`201 Created`): Jackson serializes the response, the status and Location header are set, and the worker thread returns to the pool.

**Validation error**

17. **Client** → **Tomcat** (`POST /orders {qty:-1}`): A bad payload arrives.
18. **Tomcat** → **DispatcherServlet** (`authenticated`): Security passes, MVC dispatches as before.
19. **DispatcherServlet** → **@RestController** (`@Valid fails`): Bean validation (@Min(1)) fails before the controller body runs and MethodArgumentNotValidException is thrown.
20. **@RestController** → **@ControllerAdvice** (`exception`): A global @RestControllerAdvice with @ExceptionHandler catches it.
21. **@ControllerAdvice** → **Client** (`400 ProblemDetail`): A consistent RFC 7807 error body is returned with field errors, and nothing touched the database.

## Small example

```java
// Minimal example: Spring Boot
@Aspect @Component
class TimingAspect {
    @Around("@annotation(Timed)")
    Object time(ProceedingJoinPoint pjp) throws Throwable {
        long t = System.nanoTime();
        try { return pjp.proceed(); }
        finally { log.info("{} took {} ms", pjp.getSignature(), (System.nanoTime() - t) / 1_000_000); }
    }
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### 2. IoC and Dependency Injection

**Inversion of Control:** the container creates objects (beans) and wires their dependencies, instead of your code calling `new`.

```java
@Service
public class OrderService {
    private final OrderRepository repo;
    private final PaymentClient payments;

    // Constructor injection: immutable, testable, no @Autowired needed with one constructor
    public OrderService(OrderRepository repo, PaymentClient payments) {
        this.repo = repo;
        this.payments = payments;
    }
}
```
- Prefer **constructor injection** over field injection (`@Autowired` on fields hides dependencies and blocks immutability).
- Stereotypes: `@Component`, `@Service`, `@Repository` (adds exception translation), `@Controller` / `@RestController`.
- `@Configuration` + `@Bean` for third-party objects.
- Multiple implementations: `@Primary` or `@Qualifier("upi")`.

#### Bean scopes
`singleton` (default, one per container), `prototype` (new each injection), `request`, `session`, `application`. Singletons must be **stateless** or thread-safe.

#### Bean life cycle
Instantiate → populate properties → `BeanNameAware`… → `BeanPostProcessor#before` → `@PostConstruct` / `afterPropertiesSet` → `BeanPostProcessor#after` (**proxies created here**) → ready → `@PreDestroy` on shutdown.

### 3. Auto-configuration: the "magic"

`@SpringBootApplication` = `@SpringBootConfiguration` + `@EnableAutoConfiguration` + `@ComponentScan`.

1. Boot reads `META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports` from every jar.
2. Each auto-config class is guarded by conditions: `@ConditionalOnClass(DataSource.class)`, `@ConditionalOnMissingBean`, `@ConditionalOnProperty`.
3. Your own beans win because of `@ConditionalOnMissingBean`.
4. Debug with `--debug` (condition evaluation report) or `/actuator/conditions`.

#### Configuration and profiles
```yaml
# application.yml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/shop
  jpa:
    open-in-view: false        # avoid lazy-loading surprises in the web layer
app:
  payment:
    timeout: 2s
---
spring:
  config:
    activate:
      on-profile: prod
  datasource:
    url: ${DB_URL}
```
```java
@ConfigurationProperties(prefix = "app.payment")
public record PaymentProps(Duration timeout) {}
```
Property precedence (high → low, simplified): command-line args → env variables → profile-specific files → `application.yml` → defaults.

### 4. Building a REST API

```java
@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {
    private final OrderService service;

    @PostMapping
    public ResponseEntity<OrderResponse> create(@Valid @RequestBody CreateOrderRequest req) {
        OrderResponse created = service.place(req);
        return ResponseEntity.created(URI.create("/api/orders/" + created.id())).body(created);
    }

    @GetMapping("/{id}")
    public OrderResponse get(@PathVariable Long id) { return service.get(id); }

    @GetMapping
    public Page<OrderResponse> list(@RequestParam(defaultValue = "0") int page,
                                    @RequestParam(defaultValue = "20") int size) {
        return service.list(PageRequest.of(page, size, Sort.by("createdAt").descending()));
    }
}

public record CreateOrderRequest(@NotNull Long productId, @Min(1) int quantity) {}
```

#### Global error handling
```java
@RestControllerAdvice
public class ApiErrors {
    @ExceptionHandler(EntityNotFoundException.class)
    ProblemDetail notFound(EntityNotFoundException e) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, e.getMessage());
    }
    @ExceptionHandler(MethodArgumentNotValidException.class)
    ProblemDetail invalid(MethodArgumentNotValidException e) {
        var pd = ProblemDetail.forStatus(HttpStatus.BAD_REQUEST);
        pd.setProperty("errors", e.getFieldErrors().stream()
            .collect(Collectors.toMap(FieldError::getField, FieldError::getDefaultMessage, (a, b) -> a)));
        return pd;
    }
}
```

#### Layering
`Controller` (HTTP, DTOs) → `Service` (business rules, transactions) → `Repository` (persistence). Never expose JPA entities directly in the API; map to DTOs.

### 5. Spring Data JPA

```java
@Entity
@Table(name = "orders")
public class Order {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch = FetchType.LAZY) private Customer customer;
    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<OrderItem> items = new ArrayList<>();
    @Version private long version;          // optimistic locking
}

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByCustomerIdAndStatus(Long customerId, Status status);   // derived query

    @Query("select o from Order o join fetch o.items where o.id = :id")      // fixes N+1
    Optional<Order> findWithItems(Long id);
}
```
- **N+1 problem:** loading 100 orders then touching each `items` triggers 100 extra queries. Fix with `join fetch`, `@EntityGraph`, or batch fetching.
- Entity states: transient → managed (persistence context, dirty checking) → detached → removed.
- Use `FetchType.LAZY` on `@ManyToOne` too (it's EAGER by default).

#### `@Transactional`
- Works through a **proxy**, so: only on `public` methods, and **self-invocation** (`this.method()`) bypasses it.
- Rolls back on unchecked exceptions by default; use `rollbackFor = Exception.class` for checked ones.
- Propagation: `REQUIRED` (default, join or create), `REQUIRES_NEW` (suspend outer, e.g. audit log), `NESTED`, `MANDATORY`, `SUPPORTS`, `NEVER`.
- `readOnly = true` on queries for small optimisations.
- Keep remote calls (HTTP, Kafka) **outside** DB transactions where possible.

### 6. Spring Security (JWT resource server)

```java
@Configuration
@EnableMethodSecurity
class SecurityConfig {
    @Bean
    SecurityFilterChain api(HttpSecurity http) throws Exception {
        return http
            .csrf(csrf -> csrf.disable())                         // stateless API
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(a -> a
                .requestMatchers("/actuator/health", "/api/auth/**").permitAll()
                .requestMatchers(HttpMethod.DELETE, "/api/**").hasRole("ADMIN")
                .anyRequest().authenticated())
            .oauth2ResourceServer(o -> o.jwt(Customizer.withDefaults()))
            .build();
    }
}
```
Flow: request → `SecurityFilterChain` → authentication (JWT decoded and verified) → `SecurityContextHolder` → authorization (URL rules, `@PreAuthorize("hasRole('ADMIN')")`). Store passwords with `BCryptPasswordEncoder`.

### 8. Testing

| Annotation | Loads | Use for |
|---|---|---|
| `@WebMvcTest(OrderController.class)` | MVC layer only + `MockMvc` | Controller, validation, JSON |
| `@DataJpaTest` | JPA + embedded/test DB | Repositories, queries |
| `@SpringBootTest` | Whole context | Integration tests |
| Testcontainers | Real Postgres/Kafka in Docker | Production-like integration tests |

```java
@WebMvcTest(OrderController.class)
class OrderControllerTest {
    @Autowired MockMvc mvc;
    @MockitoBean OrderService service;

    @Test void rejectsZeroQuantity() throws Exception {
        mvc.perform(post("/api/orders").contentType(APPLICATION_JSON)
                .content("{\"productId\":1,\"quantity\":0}"))
           .andExpect(status().isBadRequest());
    }
}
```

## Real project use

In a **Flipkart-like e-commerce backend**, this runs inside the product, cart, or checkout microservice serving thousands of shoppers.

## Common mistakes

- Propagation: `REQUIRED` (default, join or create), `REQUIRES_NEW` (suspend outer, e.g. audit log), `NESTED`, `MANDATORY`, `SUPPORTS`, `NEVER`.
- Skipping the basics of **Spring Boot** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Spring Boot** locally.

## Interview corner

<details><summary>What does @SpringBootApplication do?</summary>
Combines @Configuration, @EnableAutoConfiguration and @ComponentScan (of its package and sub-packages).
</details>

<details><summary>How does auto-configuration decide what to configure?</summary>
Candidate classes listed in AutoConfiguration.imports, filtered by @Conditional annotations on classpath, existing beans and properties.
</details>

<details><summary>Why doesn't my @Transactional work?</summary>
Common causes: called from the same class (self-invocation bypasses the proxy), method not public, checked exception thrown (no rollback by default), or the bean isn't Spring-managed.
</details>

<details><summary>@Component vs @Bean?</summary>
@Component marks your class for scanning. @Bean is a factory method in a @Configuration class, used for classes you don't own or need custom construction.
</details>

<details><summary>How do you handle circular dependencies?</summary>
Redesign (extract a third bean or use events). Constructor injection makes cycles fail fast, which is good; Boot 2.6+ forbids them by default.
</details>

## Quick revision

- **What it is:** know what Spring does for you at startup and per request, build a clean layered REST service with JPA, security, validation and tests, and explain the magic in interviews.
- Prefer **constructor injection** over field injection (`@Autowired` on fields hides dependencies and blocks immutability).
- Stereotypes: `@Component`, `@Service`, `@Repository` (adds exception translation), `@Controller` / `@RestController`.
- `@Configuration` + `@Bean` for third-party objects.
- Multiple implementations: `@Primary` or `@Qualifier("upi")`.

<details><summary>Quick comparison table (extra reference)</summary>

| Spring Framework | Spring Boot |
|---|---|
| IoC container, AOP, MVC, data, transactions | Opinionated layer on top of Spring |
| You configure everything (XML/Java config) | **Auto-configuration** based on the classpath |
| Deploy WAR to external Tomcat | **Embedded server**, runnable fat JAR |
| Manage library versions yourself | **Starters** with curated, compatible versions |
| - | **Actuator** for health, metrics, info |

</details>
