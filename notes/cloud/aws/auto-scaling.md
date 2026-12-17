# Auto Scaling

> An **Auto Scaling group (ASG)** keeps the right number of identical EC2 instances running: it replaces unhealthy ones and adds or removes capacity as load changes, across multiple AZs.

## Pieces
| Piece | What it says |
|---|---|
| **Launch template** | *What* to launch: AMI, instance type, SG, IAM role, user data |
| **ASG** | *Where and how many*: subnets (AZs), `min`, `desired`, `max` |
| **Scaling policy** | *When* to change `desired` |
| **Health checks** | EC2 status checks and optionally ELB health checks |

```text
min=2  desired=3  max=10   subnets = private-a, private-b, private-c
```

## Scaling policies
| Policy | How it works | Example |
|---|---|---|
| **Target tracking** (recommended) | Keep a metric near a target, like a thermostat | Avg CPU = 50%, `ALBRequestCountPerTarget` = 1000 |
| **Step scaling** | Add/remove N based on alarm breach size | CPU > 70% → +2, > 90% → +4 |
| **Scheduled** | Change capacity at fixed times | 09:00 weekdays → min 6 |
| **Predictive** | ML forecast from 14 days of history | Daily traffic pattern |

**Cooldown / warm-up**: after scaling, wait before acting again so new instances can start serving (Spring Boot JVMs need time).

## Lifecycle
```text
Pending → (lifecycle hook: install agent) → InService → Terminating → (hook: drain/upload logs) → Terminated
```
- **Instance refresh** rolls a new launch template version through the group gradually.
- **Mixed instances + Spot**: e.g. 30% On-Demand base + Spot for the rest, across several instance types.
- Termination policy: by default rebalance AZs, then remove the oldest launch template.

## Terraform sketch
```hcl
resource "aws_autoscaling_group" "app" {
  min_size            = 2
  max_size            = 10
  desired_capacity    = 3
  vpc_zone_identifier = aws_subnet.private[*].id
  target_group_arns   = [aws_lb_target_group.app.arn]
  health_check_type   = "ELB"
  launch_template { id = aws_launch_template.app.id version = "$Latest" }
}
resource "aws_autoscaling_policy" "cpu" {
  autoscaling_group_name = aws_autoscaling_group.app.name
  policy_type            = "TargetTrackingScaling"
  target_tracking_configuration {
    predefined_metric_specification { predefined_metric_type = "ASGAverageCPUUtilization" }
    target_value = 50
  }
}
```

## Beyond EC2
Application Auto Scaling uses the same ideas for ECS service task count, DynamoDB capacity, Aurora replicas and Lambda provisioned concurrency. In Kubernetes the equivalents are HPA (pods) and Cluster Autoscaler / Karpenter (nodes).

## Real-world view
Stateless app servers behind an ALB, target tracking on request count per target, scheduled scale-up before a known sale, instance refresh for deployments, Spot for cost. State lives in RDS/Redis/S3, never on the instance.

## Interview questions
<details><summary>Why must instances in an ASG be stateless?</summary>Any instance can be terminated at any time during scale-in or replacement. Sessions, files and caches must live in shared stores.</details>
<details><summary>Target tracking vs step scaling?</summary>Target tracking computes the adjustment for you to hold a metric at a value and handles both directions. Step scaling needs hand-written thresholds and is useful for unusual metrics.</details>
<details><summary>How does an ASG achieve high availability?</summary>It spans multiple AZs, rebalances across them and replaces failed instances automatically, keeping at least `min` running.</details>

## Quick recap
- Launch template (what) + ASG (where/how many) + policy (when).
- Prefer target tracking; add scheduled/predictive for known patterns.
- Use ELB health checks, warm-up and stateless design.
