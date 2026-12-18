# SQS, SNS & EventBridge

> These services **decouple** producers from consumers. **SQS** is a queue (one message, one consumer group pulls it). **SNS** is pub/sub (one message pushed to many subscribers). **EventBridge** is an event bus that routes events by content rules.

## SQS: queue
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

## SNS: pub/sub
- A **topic** pushes each message to all subscriptions: SQS, Lambda, HTTP(S), email, SMS, mobile push.
- **Filter policies** let a subscriber receive only matching messages (`{"type": ["ORDER_PLACED"]}`).
- **Fan-out pattern**: SNS topic → several SQS queues, each service consumes at its own pace with its own retries/DLQ.

## EventBridge
- Event bus with **rules** that match on event content and route to 20+ targets.
- Receives AWS service events, SaaS events and your own; supports **schedules** (cron), archive & replay, and Pipes.

## Which one?
| Need | Choose |
|---|---|
| Buffer work, smooth spikes, one consumer service | SQS |
| Broadcast to many services | SNS (+ SQS per subscriber) |
| Content-based routing, AWS/SaaS events, cron | EventBridge |
| Ordered replayable stream, many readers | Kinesis or Kafka (MSK) |

## Real-world view
Order service publishes `OrderPlaced` to SNS. Queues for payment, inventory and email subscribe. Each consumer is idempotent, has a DLQ with an alarm, and scales on queue depth (`ApproximateNumberOfMessagesVisible`).

## Hands-on: SNS topic fanning out to SQS queues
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
```java
@Component
class BillingListener {
    @SqsListener("orders-billing")
    void onOrder(OrderCreated event) {
        billing.charge(event);      // exception → message becomes visible again → DLQ after 5 tries
    }
}
```

## Interview questions
<details><summary>What is the visibility timeout?</summary>The time a received message stays hidden from other consumers. If not deleted before it expires, the message becomes visible and is redelivered.</details>
<details><summary>Why must SQS consumers be idempotent?</summary>Standard queues deliver at least once, and timeouts cause redelivery, so the same message may be processed twice.</details>
<details><summary>SQS vs SNS?</summary>SQS is pull-based and each message is consumed once; SNS is push-based and copies each message to every subscriber.</details>

## Quick recap
- SQS = queue with visibility timeout, retries and DLQ.
- SNS = fan-out pub/sub; combine with SQS.
- EventBridge = rule-based event routing and schedules.
