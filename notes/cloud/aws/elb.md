# Elastic Load Balancing (ALB / NLB)

> **Level:** Intermediate · A load balancer is the single, highly available entry point that spreads traffic across healthy targets in several AZs.

## In one line

A load balancer is the single, highly available entry point that spreads traffic across healthy targets in several AZs.

## Real-life analogy

Think of AWS like renting a fully furnished flat with electricity and water instead of buying land and constructing a building.

## Why it exists

- **Without it:** Without **Elastic Load Balancing (ALB / NLB)**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A load balancer is the single, highly available entry point that spreads traffic across healthy targets in several AZs.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Client** → **ALB** (`GET /orders/42`): TLS terminates at the ALB using a free ACM certificate.
2. **ALB** (`rule: /orders/* → tg-orders`): Listener rules are evaluated by priority; the first match wins.
3. **ALB** → **orders-1** (`forward`): Requests are spread across healthy targets in both AZs.
4. **Client** → **ALB** (`GET /users/7`): Another request on the same hostname.
5. **ALB** → **users-2** (`rule: /users/* → tg-users`): A different target group serves the users service.
6. **ALB** → **orders-1, orders-2** (`GET /actuator/health`): Health checks run every 15 s against each target.

## Small example

```hcl
// Minimal example: Elastic Load Balancing (ALB / NLB)
resource "aws_lb_target_group" "orders" {
  name     = "tg-orders"
  port     = 8080
  protocol = "HTTP"
  vpc_id   = aws_vpc.main.id
  health_check { path = "/actuator/health" matcher = "200" }
}
resource "aws_lb_listener_rule" "orders" {
  listener_arn = aws_lb_listener.https.arn
  condition { path_pattern { values = ["/orders/*"] } }
  action { type = "forward" target_group_arn = aws_lb_target_group.orders.arn }
}
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Elastic Load Balancing (ALB / NLB).

## Real project use

When deploying a **real startup or enterprise backend** to the cloud, this is one of the core building blocks in your AWS account.

## Common mistakes

- **Sticky sessions** (cookie based); prefer stateless apps + Redis sessions instead.
- **Slow start**: ramp traffic to new targets gradually (JVM warm-up).
- Skipping the basics of **Elastic Load Balancing (ALB / NLB)** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>ALB vs NLB?</summary>
ALB understands HTTP and can route on path/host and integrate with WAF/Cognito. NLB is layer-4, ultra-low latency, preserves client IP and offers static IPs. Choose NLB for non-HTTP or when you need fixed IPs.
</details>

<details><summary>How does an ALB avoid being a single point of failure?</summary>
It is a managed fleet of nodes across every AZ you enable; AWS scales it automatically. You reach it by DNS name, which resolves to multiple node IPs.
</details>

<details><summary>What happens to in-flight requests when a target is deregistered?</summary>
The deregistration delay (default 300 s) lets existing connections finish while new requests go elsewhere.
</details>

## Quick revision

- **What it is:** A load balancer is the single, highly available entry point that spreads traffic across healthy targets in several AZs.
- ALB = L7 smart routing, NLB = L4 speed + static IP, GWLB = appliances.
- Listener → rules → target group → health-checked targets.
- Combine with ASG, ACM, WAF and Route 53 for a production entry point.
- **Listener**: port + protocol (`HTTPS:443`) plus a TLS certificate from ACM.

<details><summary>Quick comparison table (extra reference)</summary>

| | ALB | NLB | GWLB |
|---|---|---|---|
| Layer | 7 (HTTP/HTTPS, gRPC, WebSocket) | 4 (TCP, UDP, TLS) | 3 (IP, GENEVE) |
| Routing | Host, path, header, query, method | Port only | To firewall appliances |
| IP | Changes (use DNS name) | **Static IP / Elastic IP per AZ** | — |
| Latency | ms | ~100 µs, millions of req/s | — |
| Targets | Instances, IPs, **Lambda**, ECS tasks | Instances, IPs, ALB | Appliances |
| Use | Web apps, microservices | Games, IoT, PrivateLink, extreme throughput | Third-party firewalls |

</details>
