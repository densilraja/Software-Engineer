# Design: Notification System

> **Level:** Advanced · "Your order is out for delivery" sent to the right person, on the right channel, once, in seconds.

## In one line

Services publish notification events to a queue; a notification service checks preferences and rate limits, renders a template and hands it to channel workers (push, SMS, email) that call providers with retries and record delivery status.

## Real-life analogy

A post office: letters arrive at one counter, are sorted by type (speed post, normal, parcel), and each van takes its own route. If an address is wrong the letter comes back and is logged.

## Why it exists

Every product sends order updates, OTPs, offers and alerts. Sending from inside each service duplicates provider code, ignores user preferences and loses messages when a provider is down.

## How it works

Requirements: push (FCM/APNs), SMS, email; OTPs within seconds; marketing can wait; user opt-outs; no duplicates; 50M notifications a day (about 600 per second average, 5,000 at peak).

Flow:

1. Order service publishes `OrderOutForDelivery{orderId, userId}` to Kafka topic `notifications`.
2. Notification service consumes it, loads user preferences and device tokens (cached in Redis), checks quiet hours and per-user rate limits.
3. Renders the template ("Your order #48213 is on the way") in the user's language.
4. Writes a row to `notification_log` with status QUEUED and an idempotency key (eventId + channel).
5. Puts it on a per-channel queue: `push-high`, `sms-high`, `email-low`. OTPs and order updates go to high-priority queues; marketing to low.
6. Channel workers call the provider (FCM, an SMS gateway, SES), update status to SENT, and process delivery callbacks to mark DELIVERED or FAILED.
7. Failures retry with exponential backoff; after N tries they go to a dead-letter queue. SMS can fall back to a second provider.

Data: `notification_log(id, user_id, channel, template, status, idempotency_key UNIQUE, created_at)`, partitioned by day; `user_prefs(user_id, channel, enabled, quiet_from, quiet_to)`; `devices(user_id, token, platform)`.

## Small example

Ravi's order goes out for delivery at 8:41 PM. One event produces one push (high priority) and, because his push token is stale, an SMS fallback. Both rows share the eventId, so a retry of the event doesn't send twice.

## Hands-on: more code and commands

```java
@KafkaListener(topics = "notifications", groupId = "notifier")
public void onEvent(NotificationEvent e) {
    UserPrefs prefs = prefsCache.get(e.userId());
    for (Channel ch : prefs.enabledChannels(e.type())) {
        String key = e.eventId() + ":" + ch;
        if (!log.insertIfAbsent(key, e.userId(), ch)) continue;   // already queued once
        if (!rateLimiter.tryAcquire(e.userId(), ch)) { log.mark(key, "THROTTLED"); continue; }
        String body = templates.render(e.type(), prefs.locale(), e.params());
        queues.publish(ch.queueFor(e.priority()), new Delivery(key, ch, body));
    }
}
```

```sql
CREATE TABLE notification_log (
  id BIGINT PRIMARY KEY,
  idempotency_key VARCHAR(100) NOT NULL UNIQUE,
  user_id BIGINT NOT NULL,
  channel VARCHAR(10) NOT NULL,
  status VARCHAR(12) NOT NULL,
  created_at TIMESTAMP NOT NULL
);
```

## Real project use

- Food and grocery apps: order status, rider arriving, OTP.
- Banks: transaction alerts must be fast and never lost; marketing is separate.

## Common mistakes

- One shared queue, so a marketing blast delays OTPs.
- No idempotency key, so a consumer retry sends two SMS.
- Calling providers synchronously from the order service.
- Ignoring quiet hours and opt-outs (also a legal issue).

## Interview corner

<details><summary>How do you keep OTPs fast during a marketing campaign?</summary>

Separate queues and workers per priority. OTPs use their own high-priority queue with reserved capacity; marketing is rate limited and can be delayed.
</details>

<details><summary>How do you avoid sending the same notification twice?</summary>

An idempotency key per event and channel with a unique constraint. Consumers insert first; if the insert fails the message was already handled.
</details>

## Quick revision

- Event in, preferences and limits, template, log row, per-channel priority queue, provider, callback.
- Idempotency key, retries with backoff, dead-letter queue, provider fallback.
- Separate high and low priority paths.
