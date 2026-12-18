# Spring Cloud Gateway

> **Level:** Intermediate · A single entry point that routes requests to services and applies cross-cutting filters like auth, rate limiting and headers.

## In one line

The gateway is the front door: every external request enters here, gets checked, and is forwarded to the right service.

## Real-life analogy

The reception of a large office. Visitors don't wander the corridors looking for the accounts team. Reception checks their ID once, gives them a visitor badge, limits how many people can come in at once, and sends each one to the right floor.

## Why it exists

- **Without it:** the mobile app knows the address of every service, and each service re-implements JWT checks, CORS, rate limiting and logging.
- **With it:** clients use one domain, and cross-cutting rules live in one place.

## How it works

Each numbered step below matches one move in the animation above.

**Allowed request**

1. **Client** → **Gateway** (`GET /orders/42`): The request matches the Path=/orders/** predicate.
2. **Gateway** → **Auth filter** (`validate JWT`): A global filter checks the token once, so services don't each repeat it.
3. **Gateway** → **Redis** (`token bucket`): RequestRateLimiter checks the caller's bucket in Redis.
4. **Gateway** → **Eureka** (`resolve lb://order-service`): The route target is a service name.
5. **Gateway** → **order-service** (`forward + X-Request-Id`): Filters can add headers, rewrite paths or set timeouts.

**Too many requests**

6. **Client** → **Gateway** (`burst of 500`): A client sends a burst.
7. **Gateway** → **Redis** (`bucket empty`): No tokens left.
8. **Gateway** → **Client** (`429 Too Many Requests`): The gateway rejects it before it reaches any service.

## Small example

```yaml
spring:
  cloud:
    gateway:
      routes:
        - id: orders
          uri: lb://order-service
          predicates:
            - Path=/api/orders/**
          filters:
            - StripPrefix=1
            - name: RequestRateLimiter
              args:
                redis-rate-limiter.replenishRate: 10
                redis-rate-limiter.burstCapacity: 20
                key-resolver: "#{@userKeyResolver}"
            - name: CircuitBreaker
              args:
                name: orders
                fallbackUri: forward:/fallback/orders
        - id: users
          uri: lb://user-service
          predicates:
            - Path=/api/users/**
          filters:
            - StripPrefix=1
```

```java
@Bean
KeyResolver userKeyResolver() {
    return exchange -> Mono.justOrEmpty(exchange.getRequest().getHeaders().getFirst("X-User-Id"))
                           .defaultIfEmpty("anonymous");
}
```

**Expected output** (`for i in $(seq 25); do curl -s -o /dev/null -w "%{http_code}\n" localhost:8080/api/orders/1 -H 'X-User-Id: 7'; done | sort | uniq -c`):

```text
     20 200
      5 429
```

## Hands-on: more code and commands

### A global filter for a request id

```java
@Component
class RequestIdFilter implements GlobalFilter, Ordered {
    public Mono<Void> filter(ServerWebExchange ex, GatewayFilterChain chain) {
        String id = Optional.ofNullable(ex.getRequest().getHeaders().getFirst("X-Request-Id"))
                            .orElse(UUID.randomUUID().toString());
        ServerHttpRequest req = ex.getRequest().mutate().header("X-Request-Id", id).build();
        ex.getResponse().getHeaders().add("X-Request-Id", id);
        return chain.filter(ex.mutate().request(req).build());
    }
    public int getOrder() { return -1; }
}
```

### JWT validation at the edge

```yaml
spring.security.oauth2.resourceserver.jwt.issuer-uri: https://auth.example.com/realms/shop
```

```java
@Bean
SecurityWebFilterChain security(ServerHttpSecurity http) {
    return http.authorizeExchange(e -> e.pathMatchers("/api/public/**").permitAll().anyExchange().authenticated())
               .oauth2ResourceServer(o -> o.jwt(Customizer.withDefaults()))
               .csrf(ServerHttpSecurity.CsrfSpec::disable)
               .build();
}
```

### Inspect routes

```bash
curl localhost:8080/actuator/gateway/routes | jq '.[].route_id'
```

## Real project use

An e-commerce app exposes `api.shop.com`. The gateway validates JWTs, rate-limits per user with Redis, adds a request id for tracing, rewrites `/api/orders/**` to the order service, and serves a friendly fallback when the order service is down. Services behind it trust the forwarded user headers and focus on business logic.

## Common mistakes

- Putting business logic in the gateway. Keep it to routing and cross-cutting concerns.
- Blocking calls inside gateway filters. The gateway runs on Netty and WebFlux, so blocking code stalls the event loop.
- Forgetting `StripPrefix`, so services receive `/api/orders/1` instead of `/orders/1`.
- Running a single gateway instance. It becomes the single point of failure for the whole system.

## Interview corner

<details><summary>Why use an API gateway?</summary>
One entry point for clients, central routing, authentication, rate limiting, CORS, request logging and aggregation, and the freedom to change internal services without changing clients.
</details>

<details><summary>What are predicates and filters?</summary>
Predicates decide whether a route matches a request (path, host, header, method). Filters modify the request or response before or after forwarding (strip prefix, add header, rate limit, circuit breaker).
</details>

<details><summary>Spring Cloud Gateway vs Kubernetes Ingress?</summary>
Ingress controllers handle routing and TLS at the cluster edge. Spring Cloud Gateway adds Java-programmable filters, per-user rate limiting, service-discovery routing and circuit breakers. Many setups use both.
</details>

## Quick revision

- **Route = predicates + URI + filters.**
- **lb://name** routes through service discovery.
- **RequestRateLimiter** uses Redis token buckets and returns 429.
- **Reactive:** never block inside filters.
- **Keep it thin:** no business logic, at least two instances.
