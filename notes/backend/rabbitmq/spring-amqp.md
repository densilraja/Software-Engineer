# Spring AMQP with RabbitMQ

> **Level:** Intermediate · RabbitTemplate sends, @RabbitListener receives, Jackson converts objects to JSON, and publisher confirms tell you the broker really has the message.

## In one line

Spring AMQP lets you send and receive RabbitMQ messages as Java objects with a few annotations and beans.

## Real-life analogy

A company mailroom. You drop an envelope in the out tray (RabbitTemplate) and the mailroom handles stamps and routes (converters, exchanges). Incoming mail is delivered straight to your desk with your name on it (@RabbitListener), and registered post comes with a receipt (publisher confirms).

## Why it exists

- **Without it:** you manage connections, channels, serialization, acks and threads with the raw client.
- **With it:** Spring Boot auto-configures the connection, declares your exchanges and queues from beans, and runs listener containers with retries and concurrency.

## How it works

Each numbered step below matches one move in the animation above.

1. **OrderController** → **RabbitTemplate** (`convertAndSend()`): The controller hands an OrderPlaced object to RabbitTemplate.
2. **RabbitTemplate** → **orders.exchange** (`JSON + routing key`): Jackson2JsonMessageConverter turns it into JSON with a content-type header.
3. **orders.exchange** → **RabbitTemplate** (`confirm ack`): With publisher confirms, the broker tells you the message is safely stored.
4. **orders.exchange** → **orders.email** (`binding order.*`): The binding declared as a Spring bean routes it to the queue.
5. **orders.email** → **@RabbitListener** (`onOrderPlaced(evt)`): The listener method gets a typed object. Returning normally acks it; throwing triggers retry or DLQ.

## Small example

```xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-amqp</artifactId>
</dependency>
```

```java
public record OrderPlaced(String eventId, long orderId, BigDecimal total) { }

@Configuration
class RabbitConfig {
    @Bean MessageConverter json() { return new Jackson2JsonMessageConverter(); }
    @Bean TopicExchange orders() { return new TopicExchange("orders.exchange"); }
    @Bean Queue email() { return QueueBuilder.durable("orders.email").deadLetterExchange("orders.dlx").build(); }
    @Bean Binding emailBinding() { return BindingBuilder.bind(email()).to(orders()).with("order.*"); }
}

@Service
class OrderEvents {
    private final RabbitTemplate rabbit;
    OrderEvents(RabbitTemplate rabbit) { this.rabbit = rabbit; }
    void placed(Order o) {
        rabbit.convertAndSend("orders.exchange", "order.placed",
            new OrderPlaced(UUID.randomUUID().toString(), o.getId(), o.getTotal()));
    }
}

@Component
class EmailListener {
    @RabbitListener(queues = "orders.email")
    void on(OrderPlaced e) {
        log.info("sending confirmation for order {}", e.orderId());
    }
}
```

**Expected output:**

```text
INFO EmailListener : sending confirmation for order 42
```

## Hands-on: more code and commands

### Publisher confirms and returns

```yaml
spring.rabbitmq:
  publisher-confirm-type: correlated
  publisher-returns: true
  template.mandatory: true
```

```java
rabbit.setConfirmCallback((corr, ack, cause) -> {
    if (!ack) log.error("broker did not confirm {}: {}", corr, cause);
});
```

### Test with Testcontainers

```java
@SpringBootTest
@Testcontainers
class EmailListenerIT {
    @Container @ServiceConnection
    static RabbitMQContainer rabbit = new RabbitMQContainer("rabbitmq:4-management");

    @Autowired RabbitTemplate template;
    @MockitoBean MailSender mail;

    @Test
    void sendsConfirmation() {
        template.convertAndSend("orders.exchange", "order.placed", new OrderPlaced("e1", 42, BigDecimal.TEN));
        Awaitility.await().untilAsserted(() -> verify(mail).sendConfirmation(any()));
    }
}
```

### Don't lose events when the DB commits but the publish fails

Publishing inside a database transaction is not atomic with the commit. Use the transactional outbox: write the event to an `outbox` table in the same transaction, and have a relay publish and mark it sent.

## Real project use

The order service publishes `OrderPlaced` with publisher confirms through an outbox relay, while email, invoice and loyalty services each have an `@RabbitListener` on their own queue with retries and a DLQ. Integration tests use a Testcontainers RabbitMQ so the real topology is exercised in CI.

## Common mistakes

- Using Java serialization instead of JSON, tying producers and consumers to the same class versions.
- Not setting a JSON converter on both sides, so listeners receive raw bytes.
- Publishing before the database commit and sending events for orders that were rolled back.
- Long-running work in a listener with a short consumer timeout, causing redelivery while still processing.

## Interview corner

<details><summary>How does @RabbitListener acknowledge messages?</summary>
In the default AUTO mode the container acks when the method returns normally and rejects (requeue or DLQ depending on configuration) when it throws.
</details>

<details><summary>What are publisher confirms?</summary>
The broker acknowledges each published message once it is safely stored (and replicated for quorum queues). Without confirms, a publish can be lost if the broker fails right after you send.
</details>

<details><summary>How do you guarantee an event is published when the DB transaction commits?</summary>
Use the transactional outbox pattern: insert the event into an outbox table in the same transaction, then a relay or CDC tool publishes it and marks it sent, so commit and publish can't diverge.
</details>

## Quick revision

- **spring-boot-starter-amqp** auto-configures connection, template and listeners.
- **Declare** exchanges, queues and bindings as beans.
- **Jackson2JsonMessageConverter** on both sides.
- **Publisher confirms + mandatory** for reliable sends.
- **Outbox** to tie publishing to the DB commit.
