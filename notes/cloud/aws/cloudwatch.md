# CloudWatch & CloudTrail

> **CloudWatch** collects **metrics, logs and alarms** for your AWS resources and apps. **CloudTrail** records **who did what** through the AWS API. Together they answer "is it healthy?" and "who changed it?".

## CloudWatch building blocks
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

## Logs Insights example
```sql
fields @timestamp, @message
| filter @message like /ERROR/
| stats count(*) as errors by bin(5m)
| sort errors desc
```

## Alarm states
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

## CloudTrail
- Logs every API call: identity, time, source IP, request, response.
- 90 days of management events free in Event history; create a **trail** to keep them in S3 (organisation-wide, multi-region).
- Data events (S3 object reads, Lambda invokes) are optional and paid.
- Feed into EventBridge for real-time alerts, e.g. "root user signed in" or "security group opened to 0.0.0.0/0".

## Related
- **AWS Config**: resource configuration history and compliance rules.
- **GuardDuty**: threat detection using CloudTrail, VPC Flow Logs and DNS logs.
- Many teams also run Prometheus/Grafana (Amazon Managed Service for Prometheus / Managed Grafana).

## Real-world view
Every service ships JSON logs to CloudWatch with 30-day retention, key business metrics via Micrometer, alarms on golden signals routed through SNS to on-call, and an org-wide CloudTrail to a locked S3 bucket for audit.

## Interview questions
<details><summary>Why can't you see EC2 memory usage by default?</summary>The hypervisor can't see inside the guest OS; install the CloudWatch agent to publish memory and disk metrics.</details>
<details><summary>CloudWatch vs CloudTrail?</summary>CloudWatch is performance monitoring (metrics/logs/alarms); CloudTrail is an audit log of API activity.</details>
<details><summary>How do you avoid alert fatigue?</summary>Alarm on user-facing symptoms (errors, latency) over several periods, use composite alarms, and route only actionable alerts to on-call.</details>

## Quick recap
- Metrics + logs + alarms + dashboards = CloudWatch.
- CloudTrail = who did what, keep it in S3.
- Alarm on symptoms and wire actions to SNS / Auto Scaling.
