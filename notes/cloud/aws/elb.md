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

Follow along with the animation above: each numbered step matches one move in the diagram:

**Path routing**

1. **Client** → **ALB** (`GET /orders/42`): TLS terminates at the ALB using a free ACM certificate.
2. **ALB** (`rule: /orders/* → tg-orders`): Listener rules are evaluated by priority; the first match wins.
3. **ALB** → **orders-1** (`forward`): Requests are spread across healthy targets in both AZs.
4. **Client** → **ALB** (`GET /users/7`): Another request on the same hostname.
5. **ALB** → **users-2** (`rule: /users/* → tg-users`): A different target group serves the users service.

**Unhealthy target**

6. **ALB** → **orders-1**, **orders-2** (`GET /actuator/health`): Health checks run every 15 s against each target.
7. **orders-2** → **ALB** (`503 ×3`): Orders-2 fails the unhealthy threshold.
8. **ALB** (`o2 marked unhealthy`): New requests only go to orders-1; in-flight ones drain.
9. **ALB** → **CloudWatch** (`UnHealthyHostCount=1`): Metrics and alarms show the problem.
10. **Auto Scaling** → **orders-2** (`terminate & replace`): With ELB health checks enabled, the ASG launches a fresh instance which joins the target group once healthy.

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

## Hands-on: more code and commands

### Building blocks

- **Listener**: port + protocol (`HTTPS:443`) plus a TLS certificate from ACM.
- **Rules**: ordered conditions → actions (forward, redirect, fixed response, authenticate with Cognito/OIDC).
- **Target group**: the set of targets plus a **health check** (`GET /actuator/health` → 200).
- **Cross-zone load balancing**: spread evenly across all targets in all AZs (on by default for ALB).

```text
https://api.acme.com/orders/*   → tg-orders  (ECS service)
https://api.acme.com/users/*    → tg-users   (EC2 ASG)
http://*                        → redirect to https
```

### create an Application Load Balancer

**Console steps**
1. EC2 → **Target Groups** → Create → type *Instances* (or *IP* for ECS) → protocol HTTP **8080** → VPC `shop` → health check path `/actuator/health`.
2. Register your app instances → Create.
3. EC2 → **Load Balancers** → Create → **Application Load Balancer** → Internet-facing → select **2 public subnets** → security group `alb-sg`.
4. Listener HTTPS 443 → default action *Forward* to the target group → choose an **ACM certificate** (request one in ACM for `shop.example.com` first).
5. Add listener HTTP 80 → *Redirect* to HTTPS 443.
6. Copy the ALB DNS name → point Route 53 alias at it.

**AWS CLI**
```bash
TG=$(aws elbv2 create-target-group --name orders-tg --protocol HTTP --port 8080 --vpc-id $VPC \
  --health-check-path /actuator/health --target-type instance --query "TargetGroups[0].TargetGroupArn" --output text)
aws elbv2 register-targets --target-group-arn $TG --targets Id=i-0abc123def4567890 Id=i-0def456abc7890123

ALB=$(aws elbv2 create-load-balancer --name shop-alb --type application --scheme internet-facing \
  --subnets subnet-pub-a subnet-pub-b --security-groups $ALB_SG --query "LoadBalancers[0].LoadBalancerArn" --output text)

aws elbv2 create-listener --load-balancer-arn $ALB --protocol HTTPS --port 443 \
  --certificates CertificateArn=arn:aws:acm:ap-south-1:123456789012:certificate/abcd-1234 \
  --default-actions Type=forward,TargetGroupArn=$TG
aws elbv2 create-listener --load-balancer-arn $ALB --protocol HTTP --port 80 \
  --default-actions 'Type=redirect,RedirectConfig={Protocol=HTTPS,Port=443,StatusCode=HTTP_301}'

aws elbv2 describe-target-health --target-group-arn $TG    # healthy / unhealthy + reason
```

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
| IP | Changes (use DNS name) | **Static IP / Elastic IP per AZ** | - |
| Latency | ms | ~100 µs, millions of req/s | - |
| Targets | Instances, IPs, **Lambda**, ECS tasks | Instances, IPs, ALB | Appliances |
| Use | Web apps, microservices | Games, IoT, PrivateLink, extreme throughput | Third-party firewalls |

</details>
