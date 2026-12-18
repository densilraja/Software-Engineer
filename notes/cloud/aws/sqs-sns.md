# SQS, SNS & EventBridge

> **Level:** Intermediate · These services decouple producers from consumers.

## In one line

These services decouple producers from consumers.

## Real-life analogy

Think of it like the order clip rail at a busy restaurant kitchen. Waiters clip slips on the left; chefs cook them steadily from the right without shouting.

## Why it exists

- **Without it:** Without **SQS, SNS & EventBridge**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** These services decouple producers from consumers.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Order service** → **SNS topic** (`Publish OrderPlaced #9002`): The order service doesn't know who listens.
2. **SNS topic** → **payment-queue, email-queue, inventory-queue** (`copy to each subscription`): Each queue gets its own copy of the message.
3. **Payment svc** → **payment-queue** (`ReceiveMessage (long poll)`): Consumers pull at their own pace.
4. **Payment svc** (`charge card`): Processing succeeds.
5. **Payment svc** → **payment-queue** (`DeleteMessage`): Deleting acknowledges the message; otherwise it would reappear.
6. **Email svc** → **email-queue** (`ReceiveMessage`): The message becomes invisible for the visibility timeout (30 s).

## Small example

```java
@Component
class BillingListener {
    @SqsListener("orders-billing")
    void onOrder(OrderCreated event) {
        billing.charge(event);      // exception → message becomes visible again → DLQ after 5 tries
    }
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

When deploying a **real startup or enterprise backend** to the cloud, this is one of the core building blocks in your AWS account.

## Common mistakes

- Skipping the basics of **SQS, SNS & EventBridge** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **SQS, SNS & EventBridge** locally.
- Copying a snippet from the internet without checking how **SQS, SNS & EventBridge** behaves under real production load.

## Interview corner

<details><summary>What is the visibility timeout?</summary>
The time a received message stays hidden from other consumers. If not deleted before it expires, the message becomes visible and is redelivered.
</details>

<details><summary>Why must SQS consumers be idempotent?</summary>
Standard queues deliver at least once, and timeouts cause redelivery, so the same message may be processed twice.
</details>

<details><summary>SQS vs SNS?</summary>
SQS is pull-based and each message is consumed once; SNS is push-based and copies each message to every subscriber.
</details>

## Quick revision

- **What it is:** These services decouple producers from consumers.
- SQS = queue with visibility timeout, retries and DLQ.
- SNS = fan-out pub/sub; combine with SQS.
- EventBridge = rule-based event routing and schedules.
- **Long polling** (`WaitTimeSeconds=20`) reduces empty receives and cost.

<details><summary>Quick comparison table (extra reference)</summary>

| | Standard | FIFO |
|---|---|---|
| Throughput | Nearly unlimited | 300 msg/s (3,000 batched, more with high-throughput mode) |
| Ordering | Best effort | Strict per **message group id** |
| Delivery | **At least once** (duplicates possible) | Exactly-once processing within dedup window |

</details>
