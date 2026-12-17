# Spring Boot

> **Goal:** know what Spring does for you at startup and per request, build a clean layered REST service with JPA, security, validation and tests, and explain the magic in interviews.

## 1. Spring vs Spring Boot
| Spring Framework | Spring Boot |
|---|---|
| IoC container, AOP, MVC, data, transactions | Opinionated layer on top of Spring |
| You configure everything (XML/Java config) | **Auto-configuration** based on the classpath |
| Deploy WAR to external Tomcat | **Embedded server**, runnable fat JAR |
| Manage library versions yourself | **Starters** with curated, compatible versions |
| — | **Actuator** for health, metrics, info |

## 2. IoC and Dependency Injection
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

### Bean scopes
`singleton` (default, one per container), `prototype` (new each injection), `request`, `session`, `application`. Singletons must be **stateless** or thread-safe.

### Bean life cycle
Instantiate → populate properties → `BeanNameAware`… → `BeanPostProcessor#before` → `@PostConstruct` / `afterPropertiesSet` → `BeanPostProcessor#after` (**proxies created here**) → ready → `@PreDestroy` on shutdown.

## 3. Auto-configuration: the "magic"
`@SpringBootApplication` = `@SpringBootConfiguration` + `@EnableAutoConfiguration` + `@ComponentScan`.

1. Boot reads `META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports` from every jar.
2. Each auto-config class is guarded by conditions: `@ConditionalOnClass(DataSource.class)`, `@ConditionalOnMissingBean`, `@ConditionalOnProperty`.
3. Your own beans win because of `@ConditionalOnMissingBean`.
4. Debug with `--debug` (condition evaluation report) or `/actuator/conditions`.

### Configuration and profiles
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

## 4. Building a REST API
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

### Global error handling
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

### Layering
`Controller` (HTTP, DTOs) → `Service` (business rules, transactions) → `Repository` (persistence). Never expose JPA entities directly in the API; map to DTOs.

## 5. Spring Data JPA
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

### `@Transactional`
- Works through a **proxy**, so: only on `public` methods, and **self-invocation** (`this.method()`) bypasses it.
- Rolls back on unchecked exceptions by default; use `rollbackFor = Exception.class` for checked ones.
- Propagation: `REQUIRED` (default, join or create), `REQUIRES_NEW` (suspend outer, e.g. audit log), `NESTED`, `MANDATORY`, `SUPPORTS`, `NEVER`.
- `readOnly = true` on queries for small optimisations.
- Keep remote calls (HTTP, Kafka) **outside** DB transactions where possible.

## 6. Spring Security (JWT resource server)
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

## 7. AOP
Cross-cutting concerns (logging, metrics, transactions, security) as **aspects**. Spring AOP uses JDK dynamic proxies (interfaces) or CGLIB subclasses.
```java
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

## 8. Testing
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

## 9. Production readiness
- **Actuator:** `/actuator/health` (liveness/readiness groups for Kubernetes), `/metrics`, `/prometheus` (with micrometer-registry-prometheus).
- **Observability:** Micrometer metrics + tracing (OpenTelemetry), structured JSON logs with trace ids.
- **Resilience:** Resilience4j `@CircuitBreaker`, `@Retry`, `@RateLimiter`, timeouts on every HTTP client (`RestClient`, `WebClient`).
- **Connection pool:** HikariCP; size ≈ small (10–20), not hundreds.
- Graceful shutdown: `server.shutdown=graceful`.
- Build images with `./mvnw spring-boot:build-image` or a layered Dockerfile.

## 10. Real-world workflow (matches the animation)
1. **Startup:** context created → component scan → auto-config → beans + proxies → embedded Tomcat on 8080.
2. **Request:** Tomcat thread → security filters → `DispatcherServlet` → handler mapping → argument resolution + validation → controller → service (transaction proxy) → repository → Hibernate SQL → commit → Jackson response.
3. **Error:** exception bubbles to `@RestControllerAdvice` → consistent `ProblemDetail` JSON.

## 11. Interview questions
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
<details><summary>What is the N+1 problem and how do you fix it?</summary>
1 query for parents + N queries for lazy children. Fix with fetch joins, @EntityGraph, batch size, or DTO projections.
</details>
<details><summary>Filter vs Interceptor vs AOP?</summary>
Filter: Servlet level, before Spring MVC (security, CORS, logging). Interceptor: around MVC handler execution with access to the handler. AOP: any Spring bean method.
</details>

## Resources
- docs.spring.io/spring-boot reference, spring.io/guides
- *Spring in Action* (Craig Walls), Baeldung articles
