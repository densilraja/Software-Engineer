# REST Controllers

> In Spring MVC every HTTP request enters the **DispatcherServlet**, which finds the matching **handler method**, converts the request into Java arguments, calls your controller, and converts the return value back to JSON.

## A typical controller
```java
@RestController
@RequestMapping("/api/orders")
class OrderController {
  private final OrderService service;
  OrderController(OrderService service) { this.service = service; }

  @GetMapping("/{id}")
  OrderDto get(@PathVariable long id) { return service.find(id); }

  @GetMapping
  Page<OrderDto> list(@RequestParam(defaultValue = "0") int page,
                      @RequestParam(defaultValue = "20") int size) { return service.list(page, size); }

  @PostMapping
  ResponseEntity<OrderDto> create(@Valid @RequestBody CreateOrder req, UriComponentsBuilder uri) {
    OrderDto saved = service.create(req);
    return ResponseEntity.created(uri.path("/api/orders/{id}").build(saved.id())).body(saved);
  }

  @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT)
  void delete(@PathVariable long id) { service.delete(id); }
}
```

## Request pipeline
```text
Tomcat thread → Filters (security, CORS, logging)
 → DispatcherServlet → HandlerMapping (find method by path + verb)
 → HandlerInterceptors (preHandle)
 → HandlerAdapter: argument resolvers (@PathVariable, @RequestBody via Jackson, @Valid)
 → your method → return value → HttpMessageConverter (Jackson → JSON)
 → interceptors (postHandle/afterCompletion) → response
 (exceptions → @ExceptionHandler / @ControllerAdvice)
```

## Annotations cheat sheet
| Annotation | Binds |
|---|---|
| `@PathVariable` | `/orders/{id}` |
| `@RequestParam` | `?page=2` |
| `@RequestBody` | JSON body → object |
| `@RequestHeader` | Header value |
| `@ResponseStatus` | Fixed status code |
| `ResponseEntity<T>` | Full control of status, headers, body |

## REST conventions
| Action | Verb + path | Status |
|---|---|---|
| List | `GET /orders` | 200 |
| Read | `GET /orders/42` | 200 / 404 |
| Create | `POST /orders` | 201 + Location |
| Replace / update | `PUT` / `PATCH /orders/42` | 200 / 204 |
| Delete | `DELETE /orders/42` | 204 |

Use **DTOs**, not JPA entities, in the API to avoid leaking internals and lazy-loading problems.

## Real-world view
Thin controllers (validate, map, delegate), business logic in services, versioned paths (`/api/v1`), pagination on lists, OpenAPI docs via springdoc. With virtual threads (`spring.threads.virtual.enabled=true`) each request can block cheaply.

## Complete working example: CRUD API
```java
// Product.java (JPA entity)
@Entity
public class Product {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, unique = true) private String sku;
    @Column(nullable = false) private String name;
    private long pricePaise;
    // getters/setters
}

// DTOs (records)
public record CreateProductRequest(@NotBlank String sku, @NotBlank String name, @PositiveOrZero long pricePaise) {}
public record ProductResponse(Long id, String sku, String name, long pricePaise) {
    static ProductResponse from(Product p) { return new ProductResponse(p.getId(), p.getSku(), p.getName(), p.getPricePaise()); }
}

// ProductRepository.java
public interface ProductRepository extends JpaRepository<Product, Long> {
    Optional<Product> findBySku(String sku);
}

// ProductController.java
@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class ProductController {
    private final ProductRepository repo;

    @GetMapping
    public Page<ProductResponse> list(@RequestParam(defaultValue = "0") int page,
                                      @RequestParam(defaultValue = "20") int size) {
        return repo.findAll(PageRequest.of(page, size, Sort.by("id"))).map(ProductResponse::from);
    }

    @GetMapping("/{id}")
    public ProductResponse get(@PathVariable Long id) {
        return repo.findById(id).map(ProductResponse::from)
                   .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "product " + id));
    }

    @PostMapping
    public ResponseEntity<ProductResponse> create(@Valid @RequestBody CreateProductRequest req) {
        Product p = new Product();
        p.setSku(req.sku()); p.setName(req.name()); p.setPricePaise(req.pricePaise());
        Product saved = repo.save(p);
        return ResponseEntity.created(URI.create("/api/products/" + saved.getId())).body(ProductResponse.from(saved));
    }

    @PutMapping("/{id}")
    public ProductResponse update(@PathVariable Long id, @Valid @RequestBody CreateProductRequest req) {
        Product p = repo.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
        p.setName(req.name()); p.setPricePaise(req.pricePaise());
        return ProductResponse.from(repo.save(p));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { repo.deleteById(id); }
}
```
Try it:
```bash
curl -s -X POST localhost:8080/api/products -H 'Content-Type: application/json' \
     -d '{"sku":"sku-9","name":"Milk 1L","pricePaise":3000}' -i
curl -s localhost:8080/api/products/1
curl -s "localhost:8080/api/products?page=0&size=5"
curl -s -X PUT localhost:8080/api/products/1 -H 'Content-Type: application/json' -d '{"sku":"sku-9","name":"Milk 1L","pricePaise":3200}'
curl -s -X DELETE localhost:8080/api/products/1 -i
```

## Interview questions
<details><summary>@Controller vs @RestController?</summary>@RestController = @Controller + @ResponseBody, so return values are written to the body (JSON) instead of resolved as view names.</details>
<details><summary>What does the DispatcherServlet do?</summary>It's the front controller: it maps requests to handlers, resolves arguments, invokes the method, converts results and handles exceptions.</details>
<details><summary>PUT vs PATCH?</summary>PUT replaces the whole resource and is idempotent; PATCH applies a partial change.</details>

## Quick recap
- DispatcherServlet → handler mapping → argument resolution → your method → message converter.
- Use proper verbs, status codes and DTOs.
- Keep controllers thin.
