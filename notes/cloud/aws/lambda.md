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

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **S3 upload** → **Lambda service** (`event: cat.jpg`): An async event invokes the function.
2. **Lambda service** → **Environment 1** (`no warm env → create`): Cold start: download code, start JVM, run static init (~1–3 s for Java without SnapStart).
3. **Environment 1** (`handler() 120 ms`): The handler resizes the image.
4. **Environment 1** → **CloudWatch Logs** (`logs`): Each environment writes its own log stream.
5. **S3 upload** → **Lambda service** (`event: dog.jpg`): Another event arrives a few seconds later.
6. **Lambda service** → **Environment 1** (`reuse warm env`): No init this time: the S3 client and other statics are already there.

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
