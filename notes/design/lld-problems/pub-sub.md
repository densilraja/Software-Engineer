# Design a Pub Sub System

> **Level:** Intermediate · Design an in-memory publish-subscribe system: topics, publishers, subscribers, async delivery, per-subscriber offsets, retries and dead letters.

## In one line

In pub-sub, publishers send messages to a topic without knowing who listens, and every subscriber of that topic receives its own copy.

## Real-life analogy

A WhatsApp broadcast channel for your society. The secretary posts "water cut tomorrow" once. Everyone who joined the channel gets it, people who join later can scroll up, and the secretary never needs to know who has read it.

## Why it exists

- **Without it:** OrderService calls EmailService, SmsService and AnalyticsService directly; one slow service slows every order, and adding a fourth means changing OrderService.
- **With it:** OrderService publishes once; subscribers come and go independently and process at their own speed.

## How it works

Each numbered step below matches one move in the animation above.

1. **Publisher** → **Broker** (`publish(orders, m42)`): The publisher only knows the topic name, not who listens.
2. **Broker** → **Topic: orders** (`append, offset 42`): The message is stored with a sequence number (offset).
3. **Topic: orders** → **EmailSub** (`deliver`): Each subscriber reads from its own offset on its own thread.
4. **Topic: orders** → **AnalyticsSub** (`catch up 39..42`): A subscriber that fell behind reads several messages to catch up.
5. **Topic: orders** → **SlowSub** (`deliver`): A slow subscriber doesn't block the others, because delivery is per subscriber.
6. **SlowSub** (`crash, restart at offset`): On restart it resumes from its committed offset, so nothing is lost.

## Small example

```java
import java.util.*;
import java.util.concurrent.*;
import java.util.function.Consumer;

class Topic {
    final List<String> log = new CopyOnWriteArrayList<>();   // append-only messages
}

class Broker {
    private final Map<String, Topic> topics = new ConcurrentHashMap<>();
    private final Map<String, List<Consumer<String>>> subs = new ConcurrentHashMap<>();
    private final ExecutorService pool = Executors.newFixedThreadPool(4);

    void subscribe(String topic, Consumer<String> handler) {
        subs.computeIfAbsent(topic, k -> new CopyOnWriteArrayList<>()).add(handler);
    }

    void publish(String topic, String msg) {
        topics.computeIfAbsent(topic, k -> new Topic()).log.add(msg);
        for (Consumer<String> h : subs.getOrDefault(topic, List.of()))
            pool.submit(() -> h.accept(msg));                  // each subscriber independently
    }

    void shutdown() throws InterruptedException { pool.shutdown(); pool.awaitTermination(5, TimeUnit.SECONDS); }
}

public class Main {
    public static void main(String[] args) throws Exception {
        Broker b = new Broker();
        List<String> email = new CopyOnWriteArrayList<>(), analytics = new CopyOnWriteArrayList<>();
        b.subscribe("orders", m -> email.add("mail for " + m));
        b.subscribe("orders", m -> analytics.add(m));
        b.subscribe("payments", m -> System.out.println("never called"));
        b.publish("orders", "order-1");
        b.publish("orders", "order-2");
        b.shutdown();
        Collections.sort(email); Collections.sort(analytics);
        System.out.println(email);
        System.out.println(analytics);
    }
}
```

**Expected output:**

```text
[mail for order-1, mail for order-2]
[order-1, order-2]
```

## Hands-on: more code and commands

### 1. Requirements

- Create topics; publishers publish to a topic; subscribers subscribe and unsubscribe.
- Every subscriber gets every message published after it subscribed (optionally replay from an offset).
- Delivery is asynchronous; a slow subscriber must not block others.
- Ordering per topic per subscriber; at-least-once delivery with retries; dead-letter after N failures.

### 2. Classes

```text
Broker (topics, subscriptions)       Topic (name, messages: append-only list)
Message (id, payload, timestamp, offset)
Subscriber (interface onMessage)     Subscription (topic, subscriber, offset, worker thread)
Publisher (publish(topic, payload))  DeadLetterQueue
```

### 3. Ordered delivery with offsets (one worker per subscription)

```java
class Subscription implements Runnable {
    private final Topic topic; private final Subscriber sub;
    private volatile int offset;                     // next message to read
    Subscription(Topic t, Subscriber s, int startOffset) { topic = t; sub = s; offset = startOffset; }

    public void run() {
        while (!Thread.currentThread().isInterrupted()) {
            synchronized (topic) {
                while (offset >= topic.size()) { try { topic.wait(); } catch (InterruptedException e) { return; } }
            }
            Message m = topic.get(offset);
            if (deliverWithRetry(m, 3)) offset++;    // commit only after success
            else { deadLetters.add(m); offset++; }
        }
    }
}
// Topic.append() adds the message and calls notifyAll() so waiting subscriptions wake up.
```

One thread per subscription keeps that subscriber's messages in order, while subscriptions run in parallel.

### 4. Delivery guarantees

| Guarantee | How |
|---|---|
| At most once | move offset before processing |
| At least once | move offset after successful processing (duplicates possible, so consumers must be idempotent) |
| Exactly once (effect) | at least once + idempotent consumer keyed by message id |

### 5. Patterns used

- **Observer:** subscribers notified of new messages.
- **Mediator:** the broker decouples publishers from subscribers.
- **Producer-consumer:** queues and worker threads.

## Real project use

Kafka, RabbitMQ, Google Pub/Sub, Redis Pub/Sub and Spring's `ApplicationEventPublisher` are all versions of this. See [Kafka](#lesson=kafka) and [RabbitMQ vs Kafka](#lesson=rabbitmq/rabbitmq-vs-kafka).

## Common mistakes

- Delivering synchronously on the publisher's thread.
- One shared thread for all subscribers, so one slow subscriber blocks everyone.
- Committing the offset before processing and losing messages on a crash.
- Unbounded retries that block the subscription forever.

## Interview corner

<details><summary>How do you keep messages in order for each subscriber?</summary>
Store messages in an append-only list per topic and give each subscription its own offset and single worker thread, which reads messages in offset order.
</details>

<details><summary>How do you stop a slow subscriber from slowing the others?</summary>
Each subscription has its own thread or queue and offset, so subscribers progress independently. The publisher only appends to the topic and returns.
</details>

<details><summary>What delivery guarantee would you give?</summary>
At least once: commit the offset after successful processing, retry a few times, then dead-letter. Consumers de-duplicate by message id to get exactly-once effects.
</details>

## Quick revision

- **Roles:** Publisher, Broker, Topic, Subscriber, Subscription.
- **Topic:** append-only log with offsets.
- **Subscription:** own offset + own thread = order + isolation.
- **Guarantee:** at-least-once, idempotent consumers, dead-letter queue.
- **Patterns:** Observer, Mediator, producer-consumer.
