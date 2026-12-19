# Kafka CLI Commands Cheat Sheet

> **Level:** Beginner · Run Kafka locally and practise the CLI tools for topics, producing, consuming, consumer groups and configs.

## In one line

Run Kafka locally and practise the CLI tools for topics, producing, consuming, consumer groups and configs.

## Real-life analogy

Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two seconds.

## Why it exists

- **Without it:** Without **Kafka CLI Commands Cheat Sheet**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Run Kafka locally and practise the CLI tools for topics, producing, consuming, consumer groups and configs.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **kafka CLI tools** → **order-events** (`kafka-topics.sh --create --partitions 6`): Create the topic the food app will use.
2. **console-producer** → **order-events** (`48213:{"status":"PLACED"}`): Send Ravi's order with parse.key=true so the order id is the key.
3. **order-events** → **console-consumer** (`--group billing`): Read it as a member of the billing group. You see the key, value and offset.
4. **kafka CLI tools** → **consumer-groups** (`--describe --group billing`): Check lag: how far billing is behind the latest event.
5. **consumer-groups** → **order-events** (`--reset-offsets --to-earliest`): Stop the consumers, rewind, and replay every order again, for example after fixing a billing bug.

## Small example

```bash
./kafka-topics.sh --bootstrap-server $BS --list
./kafka-topics.sh --bootstrap-server $BS --create --topic orders --partitions 6 --replication-factor 1
./kafka-topics.sh --bootstrap-server $BS --describe --topic orders      # leaders, ISR per partition
./kafka-topics.sh --bootstrap-server $BS --alter --topic orders --partitions 12   # can only increase
./kafka-topics.sh --bootstrap-server $BS --delete --topic orders
./kafka-topics.sh --bootstrap-server $BS --describe --under-replicated-partitions
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Local Kafka (KRaft, single node)

```bash
docker run -d --name kafka -p 9092:9092 apache/kafka:3.9.0
docker exec -it kafka bash
cd /opt/kafka/bin
BS=localhost:9092
```

## Real project use

When a user places an order on **Swiggy**, the Order service drops an event into Kafka so Billing, Kitchen, and Notification services each react independently.

## Common mistakes

- Skipping the basics of **Kafka CLI Commands Cheat Sheet** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Kafka CLI Commands Cheat Sheet** locally.
- Copying a snippet from the internet without checking how **Kafka CLI Commands Cheat Sheet** behaves under real production load.

## Interview corner

<details><summary>How do you check consumer lag?</summary>
kafka-consumer-groups.sh --describe --group &lt;group&gt; shows current offset, log-end offset and lag per partition (or use Burrow / kafka-exporter metrics).
</details>

<details><summary>How do you replay a topic for a consumer group?</summary>
Stop the group's consumers, run kafka-consumer-groups.sh --reset-offsets with --to-earliest / --to-datetime (dry run first, then --execute), and restart them.
</details>

<details><summary>Explain Kafka CLI Commands Cheat Sheet in simple words.</summary>
Run Kafka locally and practise the CLI tools for topics, producing, consuming, consumer groups and configs. Think of it like this: Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two…
</details>

## Quick revision

- **What it is:** Run Kafka locally and practise the CLI tools for topics, producing, consuming, consumer groups and configs.
- **Watch out:** Skipping the basics of Kafka CLI Commands Cheat Sheet and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `kafka-topics.sh --create --partitions 6` and finishes at `--reset-offsets --to-earliest --execute`.
- **Remember the analogy:** Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every…
- Practice **Kafka CLI Commands Cheat Sheet** once with a small snippet before moving to the next lesson.

## Full command reference

```bash
./kafka-topics.sh --bootstrap-server $BS --list
./kafka-topics.sh --bootstrap-server $BS --create --topic orders --partitions 6 --replication-factor 1
./kafka-topics.sh --bootstrap-server $BS --describe --topic orders      # leaders, ISR per partition
./kafka-topics.sh --bootstrap-server $BS --alter --topic orders --partitions 12   # can only increase
./kafka-topics.sh --bootstrap-server $BS --delete --topic orders
./kafka-topics.sh --bootstrap-server $BS --describe --under-replicated-partitions
```

```bash
./kafka-console-producer.sh --bootstrap-server $BS --topic orders \
  --property parse.key=true --property key.separator=:
> order-1001:{"status":"CREATED"}
> order-1001:{"status":"PAID"}

./kafka-console-consumer.sh --bootstrap-server $BS --topic orders --from-beginning \
  --property print.key=true --property print.partition=true --property print.offset=true

./kafka-console-consumer.sh --bootstrap-server $BS --topic orders --group billing   # as a group member
./kafka-console-consumer.sh --bootstrap-server $BS --topic orders --partition 2 --offset 10 --max-messages 5
```

```bash
./kafka-consumer-groups.sh --bootstrap-server $BS --list
./kafka-consumer-groups.sh --bootstrap-server $BS --describe --group billing    # CURRENT-OFFSET, LOG-END, LAG, owner
./kafka-consumer-groups.sh --bootstrap-server $BS --describe --group billing --members
# reset (group must be stopped); use --dry-run first
./kafka-consumer-groups.sh --bootstrap-server $BS --group billing --topic orders \
  --reset-offsets --to-earliest --execute
#   other options: --to-latest | --to-offset 42 | --shift-by -100 | --to-datetime 2026-12-18T00:00:00.000
./kafka-consumer-groups.sh --bootstrap-server $BS --delete --group old-group
```

```bash
./kafka-configs.sh --bootstrap-server $BS --entity-type topics --entity-name orders --describe
./kafka-configs.sh --bootstrap-server $BS --entity-type topics --entity-name orders \
  --alter --add-config retention.ms=259200000,min.insync.replicas=2
./kafka-configs.sh --bootstrap-server $BS --entity-type topics --entity-name customers \
  --alter --add-config cleanup.policy=compact
./kafka-configs.sh --bootstrap-server $BS --entity-type brokers --entity-default --describe
```

```bash
./kafka-get-offsets.sh --bootstrap-server $BS --topic orders           # latest offset per partition
./kafka-dump-log.sh --files /var/lib/kafka/data/orders-0/00000000000000000000.log --print-data-log | head
./kafka-producer-perf-test.sh --topic perf --num-records 1000000 --record-size 200 --throughput -1 \
  --producer-props bootstrap.servers=$BS acks=all
./kafka-consumer-perf-test.sh --bootstrap-server $BS --topic perf --messages 1000000
./kafka-metadata-quorum.sh --bootstrap-server $BS describe --status    # KRaft controllers
```

```bash
kcat -b localhost:9092 -L                        # metadata
kcat -b localhost:9092 -t orders -C -o beginning -f '%k => %s (p%p @%o)\n'
echo 'order-1:{"x":1}' | kcat -b localhost:9092 -t orders -P -K:
```
