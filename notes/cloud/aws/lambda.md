# AWS Lambda

> **Lambda** runs your function in response to events without servers to manage. You pay per request and per millisecond of compute, and it scales from zero to thousands of concurrent executions automatically.

## How it runs
```text
event → Lambda service → find a warm execution environment
                         └─ none? create one: download code, start runtime, run init (cold start)
                       → call handler(event, context) → result
```
- An environment handles **one request at a time**; concurrency = number of environments.
- Code outside the handler (SDK clients, DB pools) runs once per environment and is reused.

```java
public class ResizeHandler implements RequestHandler<S3Event, String> {
  private static final S3Client s3 = S3Client.create();   // init: reused while warm
  @Override public String handleRequest(S3Event event, Context ctx) {
    var rec = event.getRecords().get(0).getS3();
    // download, resize, upload thumbnail
    return "ok";
  }
}
```

## Invocation types
| Type | Who | Retries |
|---|---|---|
| **Synchronous** | API Gateway, ALB, SDK `invoke` | Caller handles errors |
| **Asynchronous** | S3, SNS, EventBridge | 2 retries, then DLQ / on-failure destination |
| **Poll-based (event source mapping)** | SQS, Kinesis, DynamoDB Streams, Kafka | Lambda polls in batches; failures retried per batch |

## Limits and settings
| Setting | Value |
|---|---|
| Timeout | up to 15 minutes |
| Memory | 128 MB – 10 GB (CPU scales with memory) |
| Package | 50 MB zip / 250 MB unzipped, or 10 GB container image |
| /tmp | up to 10 GB |
| Concurrency | account default 1,000 per region (raisable) |

## Cold starts
- Bigger for JVM functions. Mitigate with **SnapStart** (Java), **provisioned concurrency**, smaller packages, lazy loading.
- Lambda in a VPC uses shared ENIs (no longer a big penalty) but needs NAT or VPC endpoints for internet/AWS APIs.

## Good practices
- Keep functions **idempotent**: async and stream sources may deliver twice.
- Set **reserved concurrency** to protect downstream databases; use **RDS Proxy** for SQL.
- Least-privilege execution role; secrets from Secrets Manager / Parameter Store.
- Structured logs to CloudWatch, X-Ray tracing.

## Real-world view
Image thumbnails on S3 upload, SQS consumers, scheduled cron jobs (EventBridge), webhooks behind API Gateway and glue code between services. Long-running, steady, high-throughput work is often cheaper on ECS/EC2.

## Interview questions
<details><summary>What is a cold start?</summary>The first request to a new execution environment must download code, start the runtime and run init code, adding latency. Warm environments skip this.</details>
<details><summary>How does Lambda scale?</summary>By creating more execution environments, one per concurrent request, up to the account/function concurrency limit.</details>
<details><summary>How do you avoid overwhelming a database from Lambda?</summary>Reserved concurrency to cap parallelism, RDS Proxy for connection pooling, or buffering through SQS.</details>

## Quick recap
- Event in, function runs, pay per ms; no servers.
- Sync, async and poll-based invocations differ in retries.
- Manage cold starts, concurrency and idempotency.
