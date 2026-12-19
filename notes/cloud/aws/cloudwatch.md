# CloudWatch & CloudTrail

> **Level:** Intermediate · CloudWatch collects metrics, logs and alarms for your AWS resources and apps.

## In one line

CloudWatch collects metrics, logs and alarms for your AWS resources and apps.

## Real-life analogy

Think of AWS like renting a fully furnished flat with electricity and water instead of buying land and constructing a building.

## Why it exists

- **Without it:** Without **CloudWatch & CloudTrail**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** CloudWatch collects metrics, logs and alarms for your AWS resources and apps.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Audit**

1. **Engineer** → **CloudTrail** (`AuthorizeSecurityGroupIngress 0.0.0.0/0:22`): Someone opens SSH to the world.
2. **CloudTrail** → **S3 audit bucket** (`event record`): Who, when, from which IP, with what parameters: kept for audit.
3. **CloudTrail** → **EventBridge** (`matches rule`): An EventBridge rule watches for risky API calls.
4. **EventBridge** → **SNS on-call** (`security alert`): The security team is alerted in seconds; a Lambda could even revert the rule.

**Error alarm**

5. **Spring app** → **Log group** (`ERROR DB timeout`): Structured logs stream to CloudWatch Logs.
6. **ALB** → **Metrics** (`HTTPCode_Target_5XX_Count=40`): The ALB publishes per-minute metrics automatically.
7. **Metrics** → **Alarm** (`3 of 3 periods breached`): Evaluating over several periods avoids paging for a single blip.
8. **Alarm** (`OK → ALARM`): The state change triggers its actions.
9. **Alarm** → **SNS on-call** (`notify`): On-call is paged.

## Small example

```sql
-- Minimal example: CloudWatch & CloudTrail
fields @timestamp, @message
| filter @message like /ERROR/
| parse @message "orderId=* " as orderId
| stats count(*) as errors by bin(5m)
| sort @timestamp desc
```

**Expected output:** Returns matching rows (or prints `CREATE TABLE` / `INSERT 0 1`).

## Hands-on: more code and commands

### Logs Insights example

```sql
fields @timestamp, @message
| filter @message like /ERROR/
| stats count(*) as errors by bin(5m)
| sort errors desc
```

### Alarm states

`OK → ALARM → OK`, plus `INSUFFICIENT_DATA`. Example: `HTTPCode_Target_5XX_Count > 10 for 3 of 3 minutes → SNS → PagerDuty/Slack`.

```hcl
resource "aws_cloudwatch_metric_alarm" "api_5xx" {
  alarm_name          = "api-5xx"
  namespace           = "AWS/ApplicationELB"
  metric_name         = "HTTPCode_Target_5XX_Count"
  statistic           = "Sum"
  period              = 60
  evaluation_periods  = 3
  threshold           = 10
  comparison_operator = "GreaterThanThreshold"
  dimensions          = { LoadBalancer = aws_lb.api.arn_suffix }
  alarm_actions       = [aws_sns_topic.oncall.arn]
}
```

### logs, a metric alarm and a dashboard

**Console steps**
1. CloudWatch → **Log groups** → `/aws/ecs/orders` (created by the awslogs driver) → set retention 30 days.
2. **Logs Insights** → select the log group → run the query below.
3. Log group → **Metric filters** → pattern `"ERROR"` → metric `OrdersErrors` in namespace `Shop`.
4. **Alarms** → Create alarm → metric `ApplicationELB > TargetGroup > HTTPCode_Target_5XX_Count` → Sum over 5 min > 10 → notify SNS topic `oncall`.
5. **Dashboards** → Create `shop` → add widgets: ALB RequestCount, TargetResponseTime p95, ECS CPU, RDS connections.
6. CloudTrail → Event history → filter by user or event name (e.g. `DeleteBucket`) to see who did what.

**AWS CLI**
```bash
aws logs put-retention-policy --log-group-name /aws/ecs/orders --retention-in-days 30
aws logs tail /aws/ecs/orders --since 15m --follow --filter-pattern ERROR

aws cloudwatch put-metric-alarm --alarm-name orders-5xx \
  --namespace AWS/ApplicationELB --metric-name HTTPCode_Target_5XX_Count \
  --dimensions Name=TargetGroup,Value=targetgroup/orders-tg/abc123 Name=LoadBalancer,Value=app/shop-alb/def456 \
  --statistic Sum --period 300 --evaluation-periods 1 --threshold 10 \
  --comparison-operator GreaterThanThreshold \
  --alarm-actions arn:aws:sns:ap-south-1:123456789012:oncall

aws cloudwatch put-metric-data --namespace Shop --metric-name OrdersCreated --value 1 --unit Count
aws cloudtrail lookup-events --lookup-attributes AttributeKey=EventName,AttributeValue=DeleteBucket --max-results 5
```

## Real project use

When deploying a **real startup or enterprise backend** to the cloud, this is one of the core building blocks in your AWS account.

## Common mistakes

- Skipping the basics of **CloudWatch & CloudTrail** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **CloudWatch & CloudTrail** locally.
- Copying a snippet from the internet without checking how **CloudWatch & CloudTrail** behaves under real production load.

## Interview corner

<details><summary>Why can't you see EC2 memory usage by default?</summary>
The hypervisor can't see inside the guest OS; install the CloudWatch agent to publish memory and disk metrics.
</details>

<details><summary>CloudWatch vs CloudTrail?</summary>
CloudWatch is performance monitoring (metrics/logs/alarms); CloudTrail is an audit log of API activity.
</details>

<details><summary>How do you avoid alert fatigue?</summary>
Alarm on user-facing symptoms (errors, latency) over several periods, use composite alarms, and route only actionable alerts to on-call.
</details>

## Quick revision

- **What it is:** CloudWatch collects metrics, logs and alarms for your AWS resources and apps.
- Metrics + logs + alarms + dashboards = CloudWatch.
- CloudTrail = who did what, keep it in S3.
- Alarm on symptoms and wire actions to SNS / Auto Scaling.
- Logs every API call: identity, time, source IP, request, response.

<details><summary>Quick comparison table (extra reference)</summary>

| Feature | What it does |
|---|---|
| **Metrics** | Time series per namespace/dimension (`AWS/EC2 CPUUtilization InstanceId=i-…`), 1-min (or 1-s high resolution) |
| Custom metrics | Your own: `PutMetricData`, Micrometer, or **Embedded Metric Format** in logs |
| **Logs** | Log groups → streams; retention per group; subscriptions to Lambda/Kinesis |
| **Logs Insights** | Query language over logs |
| **Alarms** | Metric vs threshold over N periods → SNS, Auto Scaling, EC2 action |
| Composite alarms | Combine alarms to reduce noise |
| Dashboards | Graphs across services and regions |
| Agent | OS memory/disk metrics and log files from EC2/on-prem |
| X-Ray / Application Signals | Distributed tracing, service maps |

</details>
