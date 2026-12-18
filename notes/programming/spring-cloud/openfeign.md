# OpenFeign Declarative Clients

> **Level:** Beginner · Write a Java interface with Spring MVC annotations and Feign generates the HTTP client for it.

## In one line

OpenFeign turns `paymentClient.charge(req)` into a load-balanced HTTP call with JSON encoding, so you never write RestTemplate code by hand.

## Real-life analogy

A speed-dial button. You press "Mom" and the phone knows the number, dials it and connects you. You don't type the digits each time, and if the number changes you update it in one place.

## Why it exists

- **Without it:** every call builds URLs, headers, JSON bodies and error handling with RestTemplate or WebClient, repeated across the codebase.
- **With it:** one interface describes the remote API, and calling it looks like calling a local method.

## How it works

Each numbered step below matches one move in the animation above.

**Successful call**

1. **OrderService** → **Feign proxy** (`payments.charge(req)`): You call a Java method on an interface.
2. **Feign proxy** → **LoadBalancer** (`name: payment-service`): Feign builds the HTTP request from annotations and asks the load balancer for an instance.
3. **LoadBalancer** → **payment-service** (`POST /payments`): The JSON request goes to one instance.
4. **payment-service** → **Feign proxy** (`201 + JSON`): The response body is decoded into PaymentResponse.

**Error response**

5. **payment-service** → **Feign proxy** (`402 Payment Required`): The service rejects the card.
6. **Feign proxy** → **ErrorDecoder** (`decode error`): A custom ErrorDecoder turns status codes into your own exceptions.
7. **ErrorDecoder** → **OrderService** (`CardDeclinedException`): The caller handles a meaningful exception instead of a raw HTTP error.

## Small example

```java
@SpringBootApplication
@EnableFeignClients
public class OrderApp { }

@FeignClient(name = "payment-service", path = "/payments")
public interface PaymentClient {
    @PostMapping
    PaymentResponse charge(@RequestBody ChargeRequest request);

    @GetMapping("/{id}")
    PaymentResponse get(@PathVariable("id") String id);
}

@Service
class CheckoutService {
    private final PaymentClient payments;
    CheckoutService(PaymentClient payments) { this.payments = payments; }

    String checkout(long orderId, BigDecimal amount) {
        return payments.charge(new ChargeRequest(orderId, amount)).status();
    }
}
```

**Expected output** (with `logging.level.com.shop.PaymentClient=DEBUG` and `loggerLevel: basic`):

```text
[PaymentClient#charge] ---> POST http://payment-service/payments HTTP/1.1
[PaymentClient#charge] <--- HTTP/1.1 201 (84ms)
```

## Hands-on: more code and commands

### Timeouts and logging

```yaml
spring:
  cloud:
    openfeign:
      client:
        config:
          default:
            connect-timeout: 1000
            read-timeout: 2000
            logger-level: basic
          payment-service:
            read-timeout: 5000
```

### Map errors to your own exceptions

```java
@Component
class PaymentErrorDecoder implements ErrorDecoder {
    private final ErrorDecoder fallback = new Default();
    @Override
    public Exception decode(String methodKey, Response r) {
        return switch (r.status()) {
            case 402 -> new CardDeclinedException();
            case 404 -> new PaymentNotFoundException();
            default -> fallback.decode(methodKey, r);
        };
    }
}
```

### Pass the user's token along

```java
@Bean
RequestInterceptor bearerForwarder() {
    return template -> {
        var attrs = (ServletRequestAttributes) RequestContextHolder.getRequestAttributes();
        if (attrs != null) template.header("Authorization", attrs.getRequest().getHeader("Authorization"));
    };
}
```

### Fallback with a circuit breaker

```yaml
spring.cloud.openfeign.circuitbreaker.enabled: true
```

```java
@FeignClient(name = "payment-service", fallbackFactory = PaymentFallback.class)
interface PaymentClient { ... }

@Component
class PaymentFallback implements FallbackFactory<PaymentClient> {
    public PaymentClient create(Throwable cause) {
        return new PaymentClient() {
            public PaymentResponse charge(ChargeRequest r) { return PaymentResponse.pending(); }
            public PaymentResponse get(String id) { throw new ServiceUnavailableException(cause); }
        };
    }
}
```

## Real project use

A checkout service calls payment, inventory and shipping. Each gets a Feign client with its own timeout, an ErrorDecoder that maps status codes to domain exceptions, a request interceptor that forwards the trace id and JWT, and a fallback for the calls where a degraded answer is acceptable.

## Common mistakes

- No timeouts, so a hung downstream service blocks request threads.
- Treating every non-2xx as the same `FeignException` and losing the meaning of 404 versus 409.
- Adding retries on non-idempotent POSTs, which can charge a card twice. Use an idempotency key.
- Sharing one huge client interface across teams instead of one client per service.

## Interview corner

<details><summary>How does Feign work under the hood?</summary>
At startup Spring creates a JDK dynamic proxy for each @FeignClient interface. Each method call is turned into an HTTP request using the annotations, encoded with Jackson, sent through the load balancer, and the response is decoded into the return type.
</details>

<details><summary>Feign vs RestTemplate vs WebClient vs RestClient?</summary>
Feign is declarative and blocking. RestTemplate is the older imperative client in maintenance mode. RestClient is its modern synchronous replacement. WebClient is reactive and non-blocking. Spring also offers HTTP Interface clients, a built-in declarative style similar to Feign.
</details>

<details><summary>How do you handle errors from a Feign client?</summary>
Implement an ErrorDecoder to translate status codes into exceptions, and add a fallback or fallbackFactory with a circuit breaker for cases where a default response is acceptable.
</details>

## Quick revision

- **@EnableFeignClients + @FeignClient(name):** interface becomes an HTTP client.
- **Name-based:** resolves through Eureka or Kubernetes with load balancing.
- **Always set timeouts** per client.
- **ErrorDecoder** maps status codes to domain exceptions.
- **Fallbacks** need `spring.cloud.openfeign.circuitbreaker.enabled=true`.
