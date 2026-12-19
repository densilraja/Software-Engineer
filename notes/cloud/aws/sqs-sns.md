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

Follow along with the animation above: each numbered step matches one move in the diagram:

**Fan-out**

1. **Order service** → **SNS topic** (`Publish OrderPlaced #9002`): The order service doesn't know who listens.
2. **SNS topic** → **payment-queue**, **email-queue**, **inventory-queue** (`copy to each subscription`): Each queue gets its own copy of the message.
3. **Payment svc** → **payment-queue** (`ReceiveMessage (long poll)`): Consumers pull at their own pace.
4. **Payment svc** (`charge card`): Processing succeeds.
5. **Payment svc** → **payment-queue** (`DeleteMessage`): Deleting acknowledges the message; otherwise it would reappear.

**Retry & DLQ**

6. **Email svc** → **email-queue** (`ReceiveMessage`): The message becomes invisible for the visibility timeout (30 s).
7. **Email svc** (`SMTP down → crash`): No DeleteMessage is sent.
8. **email-queue** (`visible again (receive count 2)`): After the timeout the message is retried.
9. **Email svc** → **email-queue** (`fails again (count 3)`): The redrive policy allows maxReceiveCount = 3.
10. **email-queue** → **email-dlq** (`move to DLQ`): Poison messages are parked so they don't block others.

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

## Hands-on: more code and commands

### SQS: queue

| | Standard | FIFO |
|---|---|---|
| Throughput | Nearly unlimited | 300 msg/s (3,000 batched, more with high-throughput mode) |
| Ordering | Best effort | Strict per **message group id** |
| Delivery | **At least once** (duplicates possible) | Exactly-once processing within dedup window |

Lifecycle of a message:
```text
SendMessage → visible → ReceiveMessage (now invisible for VisibilityTimeout)
           → consumer processes → DeleteMessage ✅
           → crash / timeout → visible again → retried
           → after maxReceiveCount → Dead-Letter Queue (DLQ)
```
- **Long polling** (`WaitTimeSeconds=20`) reduces empty receives and cost.
- Retention 1 min – 14 days, message up to 256 KB (use S3 for bigger payloads).

```java
@SqsListener("orders-queue")          // Spring Cloud AWS
public void onOrder(OrderPlaced e) {
  if (processed.contains(e.id())) return;   // idempotent consumer
  shipping.create(e);
}
```

### SNS topic fanning out to SQS queues

**Console steps**
1. SQS → **Create queue** → Standard → `orders-billing` → visibility timeout 60 s → **Dead-letter queue**: create `orders-billing-dlq`, max receives 5.
2. Repeat for `orders-shipping`.
3. SNS → **Create topic** → Standard → `order-events`.
4. Topic → **Create subscription** → protocol *Amazon SQS* → select each queue. Enable *raw message delivery*.
5. The console offers to add the queue access policy that allows SNS to send. Accept it.
6. Topic → **Publish message** → check that both queues receive it (Send and receive messages → *Poll*).

**AWS CLI**
```bash
DLQ=$(aws sqs create-queue --queue-name orders-billing-dlq --query QueueUrl --output text)
DLQ_ARN=$(aws sqs get-queue-attributes --queue-url $DLQ --attribute-names QueueArn --query Attributes.QueueArn --output text)
Q=$(aws sqs create-queue --queue-name orders-billing --attributes '{
  "VisibilityTimeout":"60",
  "RedrivePolicy":"{\"deadLetterTargetArn\":\"'$DLQ_ARN'\",\"maxReceiveCount\":\"5\"}"}' --query QueueUrl --output text)

TOPIC=$(aws sns create-topic --name order-events --query TopicArn --output text)
aws sns subscribe --topic-arn $TOPIC --protocol sqs \
  --notification-endpoint arn:aws:sqs:ap-south-1:123456789012:orders-billing \
  --attributes RawMessageDelivery=true
# (also set the queue policy allowing sns.amazonaws.com with aws:SourceArn = $TOPIC)

aws sns publish --topic-arn $TOPIC --message '{"orderId":1001,"amount":499}'
aws sqs receive-message --queue-url $Q --wait-time-seconds 10 --max-number-of-messages 10
aws sqs delete-message --queue-url $Q --receipt-handle "<handle>"
```

**Spring Boot consumer (Spring Cloud AWS 3)**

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
