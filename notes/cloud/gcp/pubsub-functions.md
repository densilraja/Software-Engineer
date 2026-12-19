# Pub/Sub, Cloud Functions & Cloud Scheduler

> **Level:** Intermediate · OrderPlaced events fan out to email and analytics, and a nightly job runs without a server.

## In one line

Pub/Sub is GCP's managed messaging (topics and subscriptions, at-least-once, pull or push, dead-letter topics, optional ordering keys); Cloud Run functions (Cloud Functions) run code on events; Cloud Scheduler triggers HTTP or Pub/Sub on a cron.

## Real-life analogy

Pub/Sub is the announcement system in a mall: one announcement, every shop that subscribed hears it. Cloud Scheduler is the timer that makes the announcement at 11 PM every night.

## Why it exists

Services should not call each other for every side effect. Managed messaging and functions remove servers to patch for glue work.

## How it works

- Topic: where publishers send messages. Subscription: each one gets every message (fan out); consumers on the same subscription share the work.
- Pull subscriptions (your workers pull) or push (Pub/Sub POSTs to an HTTPS endpoint like Cloud Run).
- Ack deadline (10 to 600 s); unacked messages are redelivered: at-least-once, so consumers must be idempotent. Exactly-once delivery is an option on pull subscriptions.
- Ordering keys keep order per key (like a Kafka key) at some throughput cost.
- Dead-letter topic after N delivery attempts; retry policy with backoff.
- Retention up to 7 days on the subscription (longer on the topic), replay with seek.
- Comparison: SNS + SQS on AWS; Service Bus/Event Grid on Azure.

## Small example

```bash
gcloud pubsub topics create order-placed
gcloud pubsub topics create order-placed-dlq
gcloud pubsub subscriptions create email-sub --topic=order-placed \
  --ack-deadline=30 --dead-letter-topic=order-placed-dlq --max-delivery-attempts=5
gcloud pubsub subscriptions create analytics-sub --topic=order-placed
gcloud pubsub topics publish order-placed --message='{"orderId":48213,"total":598}' \
  --attribute=type=OrderPlaced
gcloud pubsub subscriptions pull email-sub --auto-ack --limit=1
```

## Hands-on: more code and commands

```java
// Spring Cloud GCP
@Service
class OrderEvents {
    private final PubSubTemplate pubSub;
    OrderEvents(PubSubTemplate pubSub) { this.pubSub = pubSub; }
    void placed(Order o) { pubSub.publish("order-placed", new OrderPlaced(o.getId(), o.getTotal())); }
}

@Bean
ApplicationRunner subscribe(PubSubTemplate pubSub) {
    return args -> pubSub.subscribe("email-sub", msg -> {
        mailer.sendReceipt(msg.getPubsubMessage().getData().toStringUtf8());
        msg.ack();
    });
}
```

```bash
# Function triggered by the topic, and a nightly scheduler job
gcloud functions deploy send-receipt --gen2 --runtime=java21 --region=asia-south1 \
  --trigger-topic=order-placed --entry-point=com.shop.SendReceipt
gcloud scheduler jobs create pubsub nightly-report --location=asia-south1 \
  --schedule="0 23 * * *" --time-zone="Asia/Kolkata" --topic=reports --message-body='{"type":"daily"}'
```

## Real project use

- Order events to email, SMS, analytics and search indexing.
- Image upload to Cloud Storage triggers a resize function.
- Nightly settlements kicked off by Cloud Scheduler.

## Common mistakes

- Non-idempotent consumers (duplicates do happen).
- Ack deadline shorter than processing time, causing redelivery loops.
- No dead-letter topic, so a poison message retries forever.
- Expecting global ordering (only per ordering key).

## Interview corner

<details><summary>Push vs pull subscription?</summary>

Pull: your workers request messages and control the rate; good for high throughput. Push: Pub/Sub sends HTTPS requests to your endpoint (Cloud Run); simple, scales with the endpoint, but you must handle bursts and authenticate requests.
</details>

<details><summary>Pub/Sub vs Kafka?</summary>

Pub/Sub is fully managed with per-message acks, auto-scaling and no partitions to manage. Kafka gives a partitioned log with long retention, replay by offset and stream processing, but you (or a vendor) run the cluster.
</details>

## Quick revision

- Topic, subscriptions (fan out), pull or push.
- At-least-once, ack deadline, DLQ, ordering keys, seek.
- Functions on events; Scheduler for cron.
