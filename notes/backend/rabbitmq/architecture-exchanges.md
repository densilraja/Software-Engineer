# RabbitMQ Architecture & Exchanges

> **Level:** Beginner · Connections, channels, exchanges, bindings and queues, and how the four exchange types route messages.

## In one line

The exchange type and its bindings decide which queues receive a message: exact key (direct), everyone (fanout), pattern (topic) or headers.

## Real-life analogy

Announcements in a college. A direct message is a letter to one roll number. Fanout is the loudspeaker everyone hears. Topic is "all final-year computer science students", matched by pattern. Headers routing is "everyone whose form says hostel=yes and year=3".

## Why it exists

- **Without exchanges:** producers would need to know every queue that wants a message and send to each one.
- **With them:** producers publish once with a key, and adding a new consumer is just a new queue and binding, with no change to the producer.

## How it works

Each numbered step below matches one move in the animation above.

**Routing styles**

1. **Producer** → **direct exchange** (`key=otp`): A direct exchange sends to queues bound with exactly that key.
2. **direct exchange** → **sms queue** (`otp = otp`): Only the sms queue is bound with key otp.
3. **Producer** → **fanout exchange** (`any key`): A fanout exchange copies every message to every bound queue. Good for broadcasts.
4. **fanout exchange** → **audit queue** (`copy`): The audit queue gets everything.
5. **Producer** → **topic exchange** (`order.in.paid`): A topic exchange matches dotted keys with * (one word) and # (zero or more words).
6. **topic exchange** → **india-orders** (`order.in.*`): This binding matches orders from India only.
7. **india-orders** → **Consumers** (`consume`): Consumers read from queues, never from exchanges.

**No matching binding**

8. **Producer** → **direct exchange** (`key=email`): No queue is bound with key email.
9. **direct exchange** (`message dropped`): Unroutable messages are dropped silently unless you publish with mandatory=true or set an alternate exchange.

## Small example

```java
@Configuration
class Topology {
    @Bean TopicExchange orders() { return new TopicExchange("orders"); }
    @Bean FanoutExchange audit() { return new FanoutExchange("audit"); }

    @Bean Queue indiaOrders() { return QueueBuilder.durable("india-orders").quorum().build(); }
    @Bean Queue auditLog()    { return QueueBuilder.durable("audit-log").build(); }

    @Bean Binding india(Queue indiaOrders, TopicExchange orders) {
        return BindingBuilder.bind(indiaOrders).to(orders).with("order.in.*");
    }
    @Bean Binding all(Queue auditLog, FanoutExchange audit) {
        return BindingBuilder.bind(auditLog).to(audit);
    }
}
```

**Expected output** for routing keys sent to the `orders` topic exchange:

```text
order.in.paid      -> india-orders
order.in.cancelled -> india-orders
order.us.paid      -> (no match, dropped)
```

## Hands-on: more code and commands

### Exchange types

| Type | Routes by | Example |
|---|---|---|
| direct | exact routing key | `otp` → sms queue |
| fanout | nothing, copies to all bound queues | cache invalidation broadcast |
| topic | dotted key with `*` (one word) and `#` (zero or more) | `order.*.paid`, `order.#` |
| headers | message headers (`x-match: all/any`) | `region=in, tier=gold` |

### Connections and channels

One TCP connection per application, many lightweight channels on it (one per thread). Opening a connection per message is a classic performance bug.

### Catch unroutable messages

```java
rabbitTemplate.setMandatory(true);
rabbitTemplate.setReturnsCallback(r ->
    log.error("unroutable: {} key={}", r.getReplyText(), r.getRoutingKey()));
```

Or declare the exchange with an `alternate-exchange` argument that collects everything that matched nothing.

### Virtual hosts

Vhosts are isolated namespaces (exchanges, queues, permissions) inside one broker, for example one per environment or team.

## Real project use

A notification platform uses a topic exchange `notify` with keys like `notify.sms.otp`, `notify.email.marketing` and `notify.push.order`. SMS, email and push workers bind with `notify.sms.#`, `notify.email.#` and `notify.push.#`, and an audit queue binds with `notify.#` to record everything.

## Common mistakes

- Publishing to the default exchange with the queue name as the key everywhere, which couples producers to queue names.
- Forgetting that topic patterns match whole words: `order.*` does not match `order.in.paid`; use `order.#`.
- Opening a new connection for each publish.
- Not handling unroutable messages, so a typo in a routing key silently drops data.

## Interview corner

<details><summary>What are the exchange types in RabbitMQ?</summary>
Direct (exact key), fanout (all bound queues), topic (wildcard patterns on dotted keys) and headers (match on header values). There is also the default exchange, a direct exchange that routes by queue name.
</details>

<details><summary>What is the difference between * and # in topic bindings?</summary>
* matches exactly one word and # matches zero or more words, where words are separated by dots.
</details>

<details><summary>What is a channel?</summary>
A lightweight virtual connection multiplexed over one TCP connection. Applications usually keep one connection and use a channel per thread.
</details>

<details><summary>What happens to a message that matches no binding?</summary>
It is dropped, unless it was published with the mandatory flag (returned to the producer) or the exchange has an alternate exchange.
</details>

## Quick revision

- **Producers publish to exchanges;** consumers read from queues.
- **direct** = exact key, **fanout** = everyone, **topic** = `*` and `#` patterns, **headers** = header match.
- **One connection, many channels.**
- **Unroutable messages** are dropped unless mandatory or an alternate exchange is used.
- **Vhosts** isolate environments or teams.
