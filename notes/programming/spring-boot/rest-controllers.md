# REST Controllers

> **Level:** Beginner · In Spring MVC every HTTP request enters the DispatcherServlet, which finds the matching handler method, converts the request into Java arguments, calls your controller, and…

## In one line

In Spring MVC every HTTP request enters the DispatcherServlet, which finds the matching handler method, converts the request into Java arguments, calls your controller, and…

## Real-life analogy

A `@RestController` is the receptionist at a hotel desk. Guests ask for a room or a bill; the receptionist checks the request, calls the right staff, and replies politely.

## Why it exists

- **Without it:** Without **REST Controllers**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** In Spring MVC every HTTP request enters the DispatcherServlet, which finds the matching handler method, converts the request into Java arguments, calls your controller, and…

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Client** → **Filter chain** (`POST /api/orders`): A Tomcat worker thread picks up the request; servlet filters run first.
2. **Filter chain** → **DispatcherServlet** (`authenticated`): Spring Security's filters have set the user.
3. **DispatcherServlet** → **HandlerMapping** (`which handler?`): Path + HTTP method select OrderController#create.
4. **DispatcherServlet** → **Jackson converter** (`@RequestBody → CreateOrder`): The message converter deserializes JSON; @Valid then validates it.
5. **DispatcherServlet** → **OrderController** (`create(req)`): Arguments are resolved and the method is invoked.
6. **OrderController** → **OrderService** (`service.create(req)`): The controller delegates; logic lives in the service.

## Small example

```bash
# Minimal example: REST Controllers
curl -s -X POST localhost:8080/api/products -H 'Content-Type: application/json' \
     -d '{"sku":"sku-9","name":"Milk 1L","pricePaise":3000}' -i
curl -s localhost:8080/api/products/1
curl -s "localhost:8080/api/products?page=0&size=5"
curl -s -X PUT localhost:8080/api/products/1 -H 'Content-Type: application/json' -d '{"sku":"sku-9","name":"Milk 1L","pricePaise":3200}'
curl -s -X DELETE localhost:8080/api/products/1 -i
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

In a **Flipkart-like e-commerce backend**, this runs inside the product, cart, or checkout microservice serving thousands of shoppers.

## Common mistakes

- Skipping the basics of **REST Controllers** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **REST Controllers** locally.
- Copying a snippet from the internet without checking how **REST Controllers** behaves under real production load.

## Interview corner

<details><summary>@Controller vs @RestController?</summary>
@RestController = @Controller + @ResponseBody, so return values are written to the body (JSON) instead of resolved as view names.
</details>

<details><summary>What does the DispatcherServlet do?</summary>
It's the front controller: it maps requests to handlers, resolves arguments, invokes the method, converts results and handles exceptions.
</details>

<details><summary>PUT vs PATCH?</summary>
PUT replaces the whole resource and is idempotent; PATCH applies a partial change.
</details>

## Quick revision

- **What it is:** In Spring MVC every HTTP request enters the DispatcherServlet, which finds the matching handler method, converts the request into Java arguments, calls your controller, and…
- DispatcherServlet → handler mapping → argument resolution → your method → message converter.
- Use proper verbs, status codes and DTOs.
- Keep controllers thin.
- **Watch out:** Skipping the basics of REST Controllers and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Annotation | Binds |
|---|---|
| `@PathVariable` | `/orders/{id}` |
| `@RequestParam` | `?page=2` |
| `@RequestBody` | JSON body → object |
| `@RequestHeader` | Header value |
| `@ResponseStatus` | Fixed status code |
| `ResponseEntity<T>` | Full control of status, headers, body |

</details>
