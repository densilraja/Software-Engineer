# Auto Scaling Groups

> **Level:** Intermediate · An Auto Scaling group (ASG) keeps the right number of identical EC2 instances running: it replaces unhealthy ones and adds or removes capacity as load changes, across…

## In one line

An Auto Scaling group (ASG) keeps the right number of identical EC2 instances running: it replaces unhealthy ones and adds or removes capacity as load changes, across…

## Real-life analogy

Think of AWS like renting a fully furnished flat with electricity and water instead of buying land and constructing a building.

## Why it exists

- **Without it:** Without **Auto Scaling Groups**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** An Auto Scaling group (ASG) keeps the right number of identical EC2 instances running: it replaces unhealthy ones and adds or removes capacity as load changes, across…

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **ASG** → **CloudWatch alarm** (`avg CPU 20% for 15 min`): The sale ends.
2. **CloudWatch alarm** → **ASG** (`desired 4→2`): Scale-in is deliberately slower than scale-out to avoid flapping.
3. **ALB** → **app-4** (`deregister & drain`): In-flight requests finish before termination.
4. **ASG** → **app-3, app-4** (`terminate`): You stop paying for capacity you don't need.
5. **Traffic** → **ALB** (`5× normal traffic`): A sale starts and requests surge.
6. **ALB** → **app-1, app-2** (`requests`): Only two instances are serving.

## Small example

```hcl
// Minimal example: Auto Scaling Groups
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
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Auto Scaling Groups.

## Real project use

When deploying a **real startup or enterprise backend** to the cloud, this is one of the core building blocks in your AWS account.

## Common mistakes

- Skipping the basics of **Auto Scaling Groups** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Auto Scaling Groups** locally.
- Copying a snippet from the internet without checking how **Auto Scaling Groups** behaves under real production load.

## Interview corner

<details><summary>Why must instances in an ASG be stateless?</summary>
Any instance can be terminated at any time during scale-in or replacement. Sessions, files and caches must live in shared stores.
</details>

<details><summary>Target tracking vs step scaling?</summary>
Target tracking computes the adjustment for you to hold a metric at a value and handles both directions. Step scaling needs hand-written thresholds and is useful for unusual metrics.
</details>

<details><summary>How does an ASG achieve high availability?</summary>
It spans multiple AZs, rebalances across them and replaces failed instances automatically, keeping at least min running.
</details>

## Quick revision

- **What it is:** An Auto Scaling group (ASG) keeps the right number of identical EC2 instances running: it replaces unhealthy ones and adds or removes capacity as load changes, across…
- Launch template (what) + ASG (where/how many) + policy (when).
- Prefer target tracking; add scheduled/predictive for known patterns.
- Use ELB health checks, warm-up and stateless design.
- **Instance refresh** rolls a new launch template version through the group gradually.

<details><summary>Quick comparison table (extra reference)</summary>

| Piece | What it says |
|---|---|
| **Launch template** | *What* to launch: AMI, instance type, SG, IAM role, user data |
| **ASG** | *Where and how many*: subnets (AZs), `min`, `desired`, `max` |
| **Scaling policy** | *When* to change `desired` |
| **Health checks** | EC2 status checks and optionally ELB health checks |

</details>
