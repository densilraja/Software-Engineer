# Transactional Outbox and Retries

> The classic dual-write problem: you cannot atomically commit to MySQL and call an external system. The outbox turns "call later" into a database row.

## In one line

Write the intent (`ORDER_REFUND_REQUESTED`, `PAYMENT_SUCCEEDED_EMAIL`) into `outbox_events` in the same transaction as the business change; a scheduled relay picks pending rows every 5 seconds, calls the handler, and retries with backoff up to 5 times before DEAD_LETTER.

## The problem it solves

```text
@Transactional cancelOrder():  UPDATE orders ...  -> COMMIT
after commit:                  call Razorpay refund   <- JVM crashes here
result: order CANCELLED, money never refunded, nobody knows
```

With after-commit listeners (what most flows use today) a crash between commit and the call loses the side effect. The outbox stores the intent durably first.

## The table (V7)

```sql
CREATE TABLE outbox_events (
  id              BIGINT       NOT NULL AUTO_INCREMENT,
  aggregate_type  VARCHAR(64)  NOT NULL,      -- ORDER, PAYMENT
  aggregate_id    VARCHAR(64)  NOT NULL,      -- 42
  event_type      VARCHAR(64)  NOT NULL,      -- ORDER_REFUND_REQUESTED
  payload         TEXT         NOT NULL,      -- JSON
  status          VARCHAR(20)  NOT NULL DEFAULT 'PENDING',
  attempts        INT          NOT NULL DEFAULT 0,
  last_error      VARCHAR(500) NULL,
  next_attempt_at DATETIME(6)  NOT NULL,
  processed_at    DATETIME(6)  NULL,
  ...
  INDEX idx_outbox_status_next (status, next_attempt_at)
);
```

## Enqueue

```java
@Transactional(propagation = Propagation.REQUIRED)   // joins the caller's transaction
public OutboxEvent enqueue(String aggregateType, String aggregateId, String eventType, Object payload) {
  String json = objectMapper.writeValueAsString(payload);
  return repository.save(new OutboxEvent(aggregateType, aggregateId, eventType, json, clock.instant()));
}
```

## Relay

```java
@Scheduled(fixedDelayString = "${app.outbox.poll-interval-ms:5000}")
@Transactional
public void relayPendingEvents() {
  List<OutboxEvent> due = repository
      .findTop50ByStatusAndNextAttemptAtLessThanEqualOrderByIdAsc(OutboxStatus.PENDING, clock.instant());
  for (OutboxEvent event : due) processOne(event);
}

void processOne(OutboxEvent event) {
  OutboxHandler handler = handlers.get(event.getEventType());
  try {
    handler.handle(event.getPayload());
    event.markProcessed(clock.instant());
    processedCounter.increment();                       // zepto.outbox.processed
  } catch (RuntimeException ex) {
    event.recordFailure(ex.getMessage(), clock.instant(), MAX_ATTEMPTS);   // 5
    if (event.getStatus() == OutboxStatus.DEAD_LETTER) deadLetterCounter.increment();
  }
}
```

Handlers implement `OutboxHandler { String eventType(); void handle(String json); }` and are collected into a map by event type. Today there are two: `RefundOutboxHandler` and `PaymentEmailOutboxHandler`.

## Current state in the code (be precise in interviews)

The outbox table, relay job, retry and dead-letter logic and both handlers exist. The live flows still trigger refunds and emails through `@Async @TransactionalEventListener`. Switching a flow over means calling `outboxService.enqueue(...)` inside the business transaction instead of (or in addition to) publishing the Spring event. That is a natural next step to describe.

## At-least-once means handlers must be idempotent

If the handler succeeds but the relay crashes before `markProcessed` commits, the event runs again. `refundOrder` is safe because it only refunds a payment in SUCCESS state; a second run sees REFUND_PENDING and does nothing.

## Interview corner

<details><summary>Outbox polling vs CDC (Debezium)?</summary>

Polling is simple and needs no extra infrastructure, at the cost of a small delay and a query every few seconds. CDC reads the MySQL binlog and streams new outbox rows to Kafka with lower latency, but needs Kafka Connect and Debezium to operate. For a monolith with a few event types, polling is the right size.
</details>

<details><summary>Two instances run the relay. Can an event be processed twice at the same time?</summary>

Yes with plain `SELECT`. Fix with `SELECT ... FOR UPDATE SKIP LOCKED` so each instance claims different rows, or ShedLock so only one instance runs the job. Handlers stay idempotent regardless.
</details>

## Quick revision

- Dual-write problem: DB commit + external call cannot be atomic.
- Outbox row in the same transaction; relay every 5 s, batch 50, max 5 attempts, DEAD_LETTER.
- Metrics `zepto.outbox.processed`, `zepto.outbox.dead_letter` on the Grafana dashboard.
- At-least-once, so handlers are idempotent; multi-instance needs SKIP LOCKED or ShedLock.
