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

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Engineer** → **CloudTrail** (`AuthorizeSecurityGroupIngress 0.0.0.0/0:22`): Someone opens SSH to the world.
2. **CloudTrail** → **S3 audit bucket** (`event record`): Who, when, from which IP, with what parameters: kept for audit.
3. **CloudTrail** → **EventBridge** (`matches rule`): An EventBridge rule watches for risky API calls.
4. **EventBridge** → **SNS on-call** (`security alert`): The security team is alerted in seconds; a Lambda could even revert the rule.
5. **Spring app** → **Log group** (`ERROR DB timeout`): Structured logs stream to CloudWatch Logs.
6. **ALB** → **Metrics** (`HTTPCode_Target_5XX_Count=40`): The ALB publishes per-minute metrics automatically.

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
