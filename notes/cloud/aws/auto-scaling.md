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

## Hands-on: launch template + Auto Scaling group behind the ALB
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

## Interview questions
<details><summary>Why must instances in an ASG be stateless?</summary>Any instance can be terminated at any time during scale-in or replacement. Sessions, files and caches must live in shared stores.</details>
<details><summary>Target tracking vs step scaling?</summary>Target tracking computes the adjustment for you to hold a metric at a value and handles both directions. Step scaling needs hand-written thresholds and is useful for unusual metrics.</details>
<details><summary>How does an ASG achieve high availability?</summary>It spans multiple AZs, rebalances across them and replaces failed instances automatically, keeping at least `min` running.</details>

## Quick recap
- Launch template (what) + ASG (where/how many) + policy (when).
- Prefer target tracking; add scheduled/predictive for known patterns.
- Use ELB health checks, warm-up and stateless design.
