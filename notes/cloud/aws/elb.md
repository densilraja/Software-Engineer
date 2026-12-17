# Elastic Load Balancing (ALB, NLB, GWLB)

> A load balancer is the single, highly available entry point that spreads traffic across healthy targets in several AZs. **ALB** works at layer 7 (HTTP), **NLB** at layer 4 (TCP/UDP), **GWLB** inserts security appliances.

## The three types
| | ALB | NLB | GWLB |
|---|---|---|---|
| Layer | 7 (HTTP/HTTPS, gRPC, WebSocket) | 4 (TCP, UDP, TLS) | 3 (IP, GENEVE) |
| Routing | Host, path, header, query, method | Port only | To firewall appliances |
| IP | Changes (use DNS name) | **Static IP / Elastic IP per AZ** | — |
| Latency | ms | ~100 µs, millions of req/s | — |
| Targets | Instances, IPs, **Lambda**, ECS tasks | Instances, IPs, ALB | Appliances |
| Use | Web apps, microservices | Games, IoT, PrivateLink, extreme throughput | Third-party firewalls |

## Building blocks
- **Listener**: port + protocol (`HTTPS:443`) plus a TLS certificate from ACM.
- **Rules**: ordered conditions → actions (forward, redirect, fixed response, authenticate with Cognito/OIDC).
- **Target group**: the set of targets plus a **health check** (`GET /actuator/health` → 200).
- **Cross-zone load balancing**: spread evenly across all targets in all AZs (on by default for ALB).

```text
https://api.acme.com/orders/*   → tg-orders  (ECS service)
https://api.acme.com/users/*    → tg-users   (EC2 ASG)
http://*                        → redirect to https
```

## Health checks
The ALB probes each target every N seconds. After `unhealthy threshold` failures the target stops receiving traffic; after `healthy threshold` successes it returns. An Auto Scaling group can use ELB health checks to **replace** unhealthy instances.

## Useful features
- **Sticky sessions** (cookie based); prefer stateless apps + Redis sessions instead.
- **Connection draining / deregistration delay**: in-flight requests finish before a target is removed (important for deployments).
- **Slow start**: ramp traffic to new targets gradually (JVM warm-up).
- **Weighted target groups**: blue/green and canary releases (90/10).
- **Access logs** to S3, metrics in CloudWatch (`HTTPCode_Target_5XX_Count`, `TargetResponseTime`).
- Attach **AWS WAF** to an ALB to block SQLi/XSS and rate-limit IPs.

## Terraform sketch
```hcl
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

## Real-world view
ALB in public subnets, targets in private subnets, `app-sg` only allows traffic from `alb-sg`. Route 53 alias record points `api.acme.com` at the ALB. Deployments rely on deregistration delay so users never see dropped requests.

## Interview questions
<details><summary>ALB vs NLB?</summary>ALB understands HTTP and can route on path/host and integrate with WAF/Cognito. NLB is layer-4, ultra-low latency, preserves client IP and offers static IPs. Choose NLB for non-HTTP or when you need fixed IPs.</details>
<details><summary>How does an ALB avoid being a single point of failure?</summary>It is a managed fleet of nodes across every AZ you enable; AWS scales it automatically. You reach it by DNS name, which resolves to multiple node IPs.</details>
<details><summary>What happens to in-flight requests when a target is deregistered?</summary>The deregistration delay (default 300 s) lets existing connections finish while new requests go elsewhere.</details>

## Quick recap
- ALB = L7 smart routing, NLB = L4 speed + static IP, GWLB = appliances.
- Listener → rules → target group → health-checked targets.
- Combine with ASG, ACM, WAF and Route 53 for a production entry point.
