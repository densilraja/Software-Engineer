# Spring Cloud

> **Level:** Intermediate · Spring Cloud adds the pieces a group of Spring Boot services needs to work together: discovery, central config, HTTP clients, a gateway and fault tolerance.

## In one line

Spring Cloud is the toolbox that turns many separate Spring Boot apps into one working microservice system.

## Real-life analogy

A food court. Eureka is the directory board that shows which stall is open and where. Config Server is the management office that sends every stall the same rules. The gateway is the entrance with a security guard. Feign is the waiter who knows how to place an order at another stall, and Resilience4j is the rule "if the dosa counter is jammed, don't make customers wait forever: offer idli instead".

## Why it exists

- **Without it:** every service hard-codes the IP addresses of the others, copies configuration files around, writes its own HTTP client code, and hangs when a downstream service is slow.
- **With it:** services find each other by name, read config from one place, call each other through simple interfaces, and fail gracefully.

## How it works

Each numbered step below matches one move in the animation above.

**Startup**

1. **order-service** → **Config Server** (`fetch config`): On startup each service pulls its settings (URLs, timeouts, feature flags) from the Config Server.
2. **order-service** → **Eureka** (`register`): It registers itself in Eureka with its host and port, then sends heartbeats.
3. **payment-service** → **Eureka** (`register x2`): Both payment instances register too.

**Place an order**

4. **Mobile app** → **API Gateway** (`POST /orders`): All traffic enters through the gateway.
5. **API Gateway** → **Eureka** (`lb://order-service`): The gateway asks the registry where order-service runs.
6. **API Gateway** → **order-service** (`route`): It forwards the request to a healthy instance.
7. **order-service** → **Orders DB** (`INSERT order`): The order is saved.
8. **order-service** → **payment-service** (`Feign: charge()`): A Feign client calls payment-service by name, load balanced across instances.
9. **payment-service** → **order-service** (`timeout`): Payment is slow. Resilience4j times out the call.
10. **order-service** → **Mobile app** (`fallback: PENDING`): The circuit breaker returns a fallback instead of hanging, and after repeated failures it opens to protect both services.

## Small example

```xml
<dependencyManagement>
  <dependencies>
    <dependency>
      <groupId>org.springframework.cloud</groupId>
      <artifactId>spring-cloud-dependencies</artifactId>
      <version>2025.0.0</version>
      <type>pom</type>
      <scope>import</scope>
    </dependency>
  </dependencies>
</dependencyManagement>
<dependencies>
  <dependency><groupId>org.springframework.cloud</groupId><artifactId>spring-cloud-starter-netflix-eureka-client</artifactId></dependency>
  <dependency><groupId>org.springframework.cloud</groupId><artifactId>spring-cloud-starter-openfeign</artifactId></dependency>
  <dependency><groupId>org.springframework.cloud</groupId><artifactId>spring-cloud-starter-circuitbreaker-resilience4j</artifactId></dependency>
  <dependency><groupId>org.springframework.cloud</groupId><artifactId>spring-cloud-starter-config</artifactId></dependency>
</dependencies>
```

```yaml
spring:
  application.name: order-service
  config.import: "optional:configserver:http://localhost:8888"
eureka.client.service-url.defaultZone: http://localhost:8761/eureka
```

**Expected output** in the Eureka dashboard at `http://localhost:8761`:

```text
Application      Status
ORDER-SERVICE    UP (1) - order-service:8080
PAYMENT-SERVICE  UP (2) - payment-service:8090, payment-service:8091
```

## Hands-on: more code and commands

### What each piece does

| Piece | Problem it solves | Kubernetes alternative |
|---|---|---|
| Eureka | find instances by name | Kubernetes Service + DNS |
| Config Server | central, versioned config | ConfigMaps, Secrets, Vault |
| OpenFeign | declarative HTTP clients | (still useful) or Spring HTTP Interface |
| Gateway | single entry, routing, auth, rate limits | Ingress / Gateway API, Kong |
| Resilience4j | timeouts, retries, circuit breakers | partly a service mesh (Istio) |
| Cloud Bus | broadcast config refresh | rolling restart |

### Run the infrastructure locally

```bash
docker run -d --name kafka -p 9092:9092 apache/kafka:latest      # for Cloud Bus (optional)
./mvnw -pl eureka-server spring-boot:run                          # :8761
./mvnw -pl config-server spring-boot:run                          # :8888
./mvnw -pl order-service spring-boot:run
curl http://localhost:8888/order-service/default                  # see served config
```

## Real project use

A food delivery backend runs order, restaurant, payment and delivery services. The mobile app talks only to Spring Cloud Gateway, which validates JWTs and rate-limits by user. Services call each other through Feign clients wrapped with Resilience4j, so when the payment provider slows down, orders go to a PENDING state instead of the whole app timing out.

## Common mistakes

- Using Spring Cloud versions that don't match the Spring Boot version. Always import the release train BOM that matches Boot.
- Running Eureka on Kubernetes without a reason. Kubernetes already does discovery.
- Calling other services without timeouts, so one slow dependency blocks every thread.
- Putting secrets in plain text in the config Git repo.

## Interview corner

<details><summary>What problems does Spring Cloud solve in microservices?</summary>
Service discovery, centralised configuration, client-side load balancing, declarative HTTP clients, API gateway routing and security, and resilience patterns like circuit breakers, retries and bulkheads.
</details>

<details><summary>Do you need Eureka on Kubernetes?</summary>
Usually not. Kubernetes Services give stable DNS names and load balancing. Spring Cloud Kubernetes can read services and ConfigMaps if you want the same programming model.
</details>

<details><summary>What is client-side load balancing?</summary>
The caller gets a list of instances (from Eureka or DNS) and picks one itself, for example round robin, instead of sending everything to a central load balancer.
</details>

## Quick revision

- **Eureka:** registry; services register and discover each other by name.
- **Config Server:** serves config from Git per app and profile.
- **OpenFeign:** interface-based HTTP clients with load balancing.
- **Gateway:** single entry point for routing, auth and rate limiting.
- **Resilience4j:** circuit breaker, retry, rate limiter, bulkhead, time limiter.
