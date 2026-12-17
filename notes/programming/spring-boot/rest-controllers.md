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

## Interview questions
<details><summary>@Controller vs @RestController?</summary>@RestController = @Controller + @ResponseBody, so return values are written to the body (JSON) instead of resolved as view names.</details>
<details><summary>What does the DispatcherServlet do?</summary>It's the front controller: it maps requests to handlers, resolves arguments, invokes the method, converts results and handles exceptions.</details>
<details><summary>PUT vs PATCH?</summary>PUT replaces the whole resource and is idempotent; PATCH applies a partial change.</details>

## Quick recap
- DispatcherServlet → handler mapping → argument resolution → your method → message converter.
- Use proper verbs, status codes and DTOs.
- Keep controllers thin.
