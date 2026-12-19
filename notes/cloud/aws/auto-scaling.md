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

Follow along with the animation above: each numbered step matches one move in the diagram:

**Scale in**

1. **ASG** → **CloudWatch alarm** (`avg CPU 20% for 15 min`): The sale ends.
2. **CloudWatch alarm** → **ASG** (`desired 4→2`): Scale-in is deliberately slower than scale-out to avoid flapping.
3. **ALB** → **app-4** (`deregister & drain`): In-flight requests finish before termination.
4. **ASG** → **app-3**, **app-4** (`terminate`): You stop paying for capacity you don't need.

**Scale out**

5. **Traffic** → **ALB** (`5× normal traffic`): A sale starts and requests surge.
6. **ALB** → **app-1**, **app-2** (`requests`): Only two instances are serving.
7. **ASG** → **CloudWatch alarm** (`avg CPU 85%`): Average CPU is well above the 50% target.
8. **CloudWatch alarm** → **ASG** (`alarm → desired 2→4`): Target tracking computes how many instances bring CPU back to ~50%.
9. **Launch template** → **ASG** (`what to launch`): The launch template supplies the AMI, type, role and user data.
10. **ASG** → **app-3**, **app-4** (`launch in AZ-a, AZ-b`): New instances are balanced across AZs.
11. **ALB** → **app-3**, **app-4** (`healthy → receive traffic`): After warm-up and passing health checks they join the target group.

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

## Hands-on: more code and commands

### Pieces

| Piece | What it says |
|---|---|
| **Launch template** | *What* to launch: AMI, instance type, SG, IAM role, user data |
| **ASG** | *Where and how many*: subnets (AZs), `min`, `desired`, `max` |
| **Scaling policy** | *When* to change `desired` |
| **Health checks** | EC2 status checks and optionally ELB health checks |

```text
min=2  desired=3  max=10   subnets = private-a, private-b, private-c
```

### Lifecycle

```text
Pending → (lifecycle hook: install agent) → InService → Terminating → (hook: drain/upload logs) → Terminated
```
- **Instance refresh** rolls a new launch template version through the group gradually.
- **Mixed instances + Spot**: e.g. 30% On-Demand base + Spot for the rest, across several instance types.
- Termination policy: by default rebalance AZs, then remove the oldest launch template.

### launch template + Auto Scaling group behind the ALB

**Console steps**
1. EC2 → **Launch Templates** → Create → AMI Amazon Linux 2023, `t3.small`, security group `app-sg`, IAM profile `orders-ec2-role`, user data (the EC2 page's script).
2. EC2 → **Auto Scaling Groups** → Create → choose the template → VPC `shop` → **2 private subnets** (two AZs).
3. Attach to existing load balancer → target group `orders-tg` → turn on **ELB health checks**, grace period 120s.
4. Group size: desired 2, min 2, max 6.
5. Scaling policy: **Target tracking**, metric *Average CPU utilization*, target **60**.
6. Create → watch Activity history as instances launch and register.
7. Test: Instance refresh (Actions → *Start instance refresh*) rolls out a new template version.

**AWS CLI**
```bash
aws ec2 create-launch-template --launch-template-name orders-lt --launch-template-data '{
  "ImageId":"'$AMI'","InstanceType":"t3.small",
  "IamInstanceProfile":{"Name":"orders-ec2-role"},
  "SecurityGroupIds":["'$APP_SG'"],
  "UserData":"'$(base64 -w0 userdata.sh)'"}'

aws autoscaling create-auto-scaling-group --auto-scaling-group-name orders-asg \
  --launch-template LaunchTemplateName=orders-lt,Version='$Latest' \
  --min-size 2 --max-size 6 --desired-capacity 2 \
  --vpc-zone-identifier "subnet-priv-a,subnet-priv-b" \
  --target-group-arns $TG --health-check-type ELB --health-check-grace-period 120

aws autoscaling put-scaling-policy --auto-scaling-group-name orders-asg --policy-name cpu60 \
  --policy-type TargetTrackingScaling --target-tracking-configuration '{
    "PredefinedMetricSpecification":{"PredefinedMetricType":"ASGAverageCPUUtilization"},
    "TargetValue":60.0}'

aws autoscaling start-instance-refresh --auto-scaling-group-name orders-asg \
  --preferences '{"MinHealthyPercentage":90}'
aws autoscaling describe-scaling-activities --auto-scaling-group-name orders-asg --max-items 5
```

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
