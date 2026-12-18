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

## Hands-on: create and invoke a Lambda function (Java)
**Console steps**
1. Lambda → **Create function** → *Author from scratch* → name `order-created-handler` → runtime **Java 21** → architecture arm64.
2. Execution role: *Create a new role with basic Lambda permissions* (CloudWatch Logs).
3. Upload the shaded JAR (`mvn package`) → Runtime settings → handler `com.acme.OrderHandler::handleRequest`.
4. Configuration → General: memory 512 MB, timeout 15 s. Turn on **SnapStart** (Published versions) to cut Java cold starts.
5. Test tab → create test event → **Test** → check logs in CloudWatch.
6. Add trigger: SQS queue `orders-created` (batch size 10) or API Gateway.

**Handler**
```java
package com.acme;

public class OrderHandler implements RequestHandler<SQSEvent, SQSBatchResponse> {
    @Override
    public SQSBatchResponse handleRequest(SQSEvent event, Context ctx) {
        List<SQSBatchResponse.BatchItemFailure> failures = new ArrayList<>();
        for (SQSEvent.SQSMessage m : event.getRecords()) {
            try {
                ctx.getLogger().log("processing " + m.getMessageId());
                process(m.getBody());
            } catch (Exception e) {
                failures.add(new SQSBatchResponse.BatchItemFailure(m.getMessageId()));   // retry only this one
            }
        }
        return new SQSBatchResponse(failures);
    }
}
```

**AWS CLI**
```bash
mvn -q package    # produces target/order-handler-1.0.jar (shade plugin)
aws lambda create-function --function-name order-created-handler \
  --runtime java21 --architectures arm64 --memory-size 512 --timeout 15 \
  --handler com.acme.OrderHandler::handleRequest \
  --role arn:aws:iam::123456789012:role/order-handler-role \
  --zip-file fileb://target/order-handler-1.0.jar

aws lambda invoke --function-name order-created-handler \
  --cli-binary-format raw-in-base64-out --payload file://test-event.json out.json && cat out.json

aws lambda create-event-source-mapping --function-name order-created-handler \
  --event-source-arn arn:aws:sqs:ap-south-1:123456789012:orders-created \
  --batch-size 10 --function-response-types ReportBatchItemFailures

aws lambda update-function-code --function-name order-created-handler --zip-file fileb://target/order-handler-1.0.jar
aws logs tail /aws/lambda/order-created-handler --follow
```

## Interview questions
<details><summary>What is a cold start?</summary>The first request to a new execution environment must download code, start the runtime and run init code, adding latency. Warm environments skip this.</details>
<details><summary>How does Lambda scale?</summary>By creating more execution environments, one per concurrent request, up to the account/function concurrency limit.</details>
<details><summary>How do you avoid overwhelming a database from Lambda?</summary>Reserved concurrency to cap parallelism, RDS Proxy for connection pooling, or buffering through SQS.</details>

## Quick recap
- Event in, function runs, pay per ms; no servers.
- Sync, async and poll-based invocations differ in retries.
- Manage cold starts, concurrency and idempotency.
