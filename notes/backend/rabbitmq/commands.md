# RabbitMQ Commands Cheat Sheet

> **Level:** Beginner · rabbitmqctl, rabbitmq-plugins, rabbitmqadmin and the HTTP API for everyday checks and debugging.

## In one line

These are the commands you use to check queue depth, declare topology, publish test messages and find stuck consumers.

## Real-life analogy

The control room panel of a railway station: one screen for train counts (queues), one for platforms (exchanges), one for staff on duty (consumers), and buttons to make announcements (publish).

## Why it exists

- **Without them:** you guess why orders aren't processed.
- **With them:** in a minute you can see that the queue has 50,000 ready messages and zero consumers.

## How it works

Each numbered step below matches one move in the animation above.

1. **You** → **rabbitmqctl** (`list_queues`): See queue depth and consumers.
2. **rabbitmqctl** → **RabbitMQ node** (`status`): Node health, memory and alarms.
3. **You** → **rabbitmqadmin** (`declare queue`): Create exchanges, queues and bindings through the management API.
4. **rabbitmqadmin** → **RabbitMQ node** (`publish test msg`): Publish and fetch messages for debugging.

## Small example

```bash
docker run -d --name rabbit -p 5672:5672 -p 15672:15672 rabbitmq:4-management
docker exec rabbit rabbitmqctl status
docker exec rabbit rabbitmqctl list_queues name type messages_ready messages_unacknowledged consumers
```

**Expected output:**

```text
name            type     messages_ready  messages_unacknowledged  consumers
orders.email    quorum   0               3                        2
payments.dlq    classic  12              0                        0
```

## Hands-on: more code and commands

### rabbitmqctl (node and cluster admin)

```bash
rabbitmqctl status                          # node health, memory, alarms
rabbitmqctl cluster_status
rabbitmqctl list_exchanges name type
rabbitmqctl list_bindings source_name destination_name routing_key
rabbitmqctl list_consumers queue_name channel_pid prefetch_count
rabbitmqctl list_connections name user state
rabbitmqctl purge_queue payments.dlq        # careful: deletes messages
rabbitmqctl add_user app 's3cret' && rabbitmqctl set_permissions -p / app ".*" ".*" ".*"
rabbitmqctl add_vhost staging
```

### Plugins

```bash
rabbitmq-plugins enable rabbitmq_management rabbitmq_shovel rabbitmq_shovel_management rabbitmq_prometheus
```

### rabbitmqadmin (management HTTP API)

```bash
rabbitmqadmin declare exchange name=orders type=topic durable=true
rabbitmqadmin declare queue name=orders.email durable=true arguments='{"x-queue-type":"quorum"}'
rabbitmqadmin declare binding source=orders destination=orders.email routing_key='order.*'
rabbitmqadmin publish exchange=orders routing_key=order.paid payload='{"orderId":42}'
rabbitmqadmin get queue=orders.email count=1 ackmode=ack_requeue_true
rabbitmqadmin list queues name messages consumers
```

### HTTP API with curl

```bash
curl -s -u guest:guest localhost:15672/api/queues | jq '.[] | {name, messages, consumers}'
curl -s -u guest:guest localhost:15672/api/overview | jq '.message_stats'
```

### Prometheus metrics

```bash
curl -s localhost:15692/metrics | grep rabbitmq_queue_messages_ready
```

## Real project use

The on-call runbook for "orders not being emailed" is: `list_queues` (is the queue growing?), `list_consumers` (are any consumers connected?), check the DLQ with `rabbitmqadmin get`, then check the email service logs. Prometheus alerts on ready messages and DLQ depth.

## Common mistakes

- Running `purge_queue` on the wrong queue in production.
- Leaving the default `guest` user enabled on a reachable broker.
- Using `rabbitmqadmin get` with the default ack mode in production, which removes the message.
- Not enabling the Prometheus plugin, so problems are found by customers.

## Interview corner

<details><summary>How do you find out why messages are piling up in a queue?</summary>
Check messages_ready and messages_unacknowledged and the consumer count with rabbitmqctl or the UI. Zero consumers means the service is down or disconnected; high unacked means consumers are slow or stuck; check the consumer logs, prefetch and the DLQ.
</details>

<details><summary>How do you monitor RabbitMQ?</summary>
Enable the rabbitmq_prometheus plugin and scrape it, then alert on queue depth, unacked messages, consumer count, DLQ depth, memory and disk alarms.
</details>

## Quick revision

- **Depth and consumers:** `rabbitmqctl list_queues name messages_ready messages_unacknowledged consumers`.
- **Topology:** `list_exchanges`, `list_bindings`.
- **Declare and test:** `rabbitmqadmin declare ...`, `publish`, `get ackmode=ack_requeue_true`.
- **Metrics:** `rabbitmq_prometheus` on port 15692.
- **Never purge** without double-checking the queue name.
