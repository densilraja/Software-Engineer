# Lambda

> **Level:** Intermediate · Lambda runs your function in response to events without servers to manage.

## In one line

Lambda runs your function in response to events without servers to manage.

## Real-life analogy

Think of AWS like renting a fully furnished flat with electricity and water instead of buying land and constructing a building.

## Why it exists

- **Without it:** Without **Lambda**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Lambda runs your function in response to events without servers to manage.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Cold vs warm**

1. **S3 upload** → **Lambda service** (`event: cat.jpg`): An async event invokes the function.
2. **Lambda service** → **Environment 1** (`no warm env → create`): Cold start: download code, start JVM, run static init (~1–3 s for Java without SnapStart).
3. **Environment 1** (`handler() 120 ms`): The handler resizes the image.
4. **Environment 1** → **CloudWatch Logs** (`logs`): Each environment writes its own log stream.
5. **S3 upload** → **Lambda service** (`event: dog.jpg`): Another event arrives a few seconds later.
6. **Lambda service** → **Environment 1** (`reuse warm env`): No init this time: the S3 client and other statics are already there.

**Scale out**

7. **API Gateway** → **Lambda service** (`3 concurrent requests`): Each environment handles one request at a time.
8. **Lambda service** → **Environment 1** (`request A`): The warm environment takes one.
9. **Lambda service** → **Environment 2**, **Environment 3** (`requests B, C (cold)`): Two new environments are created in parallel.
10. **Lambda service** → **API Gateway** (`3 responses`): Concurrency = 3.

## Small example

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

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### How it runs

```text
event → Lambda service → find a warm execution environment
                         └─ none? create one: download code, start runtime, run init (cold start)
                       → call handler(event, context) → result
```
- An environment handles **one request at a time**; concurrency = number of environments.
- Code outside the handler (SDK clients, DB pools) runs once per environment and is reused.

### create and invoke a Lambda function (Java)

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

## Real project use

When deploying a **real startup or enterprise backend** to the cloud, this is one of the core building blocks in your AWS account.

## Common mistakes

- Skipping the basics of **Lambda** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Lambda** locally.
- Copying a snippet from the internet without checking how **Lambda** behaves under real production load.

## Interview corner

<details><summary>What is a cold start?</summary>
The first request to a new execution environment must download code, start the runtime and run init code, adding latency. Warm environments skip this.
</details>

<details><summary>How does Lambda scale?</summary>
By creating more execution environments, one per concurrent request, up to the account/function concurrency limit.
</details>

<details><summary>How do you avoid overwhelming a database from Lambda?</summary>
Reserved concurrency to cap parallelism, RDS Proxy for connection pooling, or buffering through SQS.
</details>

## Quick revision

- **What it is:** Lambda runs your function in response to events without servers to manage.
- Event in, function runs, pay per ms; no servers.
- Sync, async and poll-based invocations differ in retries.
- Manage cold starts, concurrency and idempotency.
- An environment handles **one request at a time**; concurrency = number of environments.

<details><summary>Quick comparison table (extra reference)</summary>

| Type | Who | Retries |
|---|---|---|
| **Synchronous** | API Gateway, ALB, SDK `invoke` | Caller handles errors |
| **Asynchronous** | S3, SNS, EventBridge | 2 retries, then DLQ / on-failure destination |
| **Poll-based (event source mapping)** | SQS, Kinesis, DynamoDB Streams, Kafka | Lambda polls in batches; failures retried per batch |

</details>
