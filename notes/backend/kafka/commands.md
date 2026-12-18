# Kafka CLI Commands Cheat Sheet

> Run Kafka locally and practise the CLI tools for topics, producing, consuming, consumer groups and configs. Scripts live in Kafka's `bin/` (inside the container: `/opt/kafka/bin`).

## Local Kafka (KRaft, single node)
```bash
docker run -d --name kafka -p 9092:9092 apache/kafka:3.9.0
docker exec -it kafka bash
cd /opt/kafka/bin
BS=localhost:9092
```

## Topics
```bash
./kafka-topics.sh --bootstrap-server $BS --list
./kafka-topics.sh --bootstrap-server $BS --create --topic orders --partitions 6 --replication-factor 1
./kafka-topics.sh --bootstrap-server $BS --describe --topic orders      # leaders, ISR per partition
./kafka-topics.sh --bootstrap-server $BS --alter --topic orders --partitions 12   # can only increase
./kafka-topics.sh --bootstrap-server $BS --delete --topic orders
./kafka-topics.sh --bootstrap-server $BS --describe --under-replicated-partitions
```

## Produce & consume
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

## Consumer groups & offsets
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

## Configs
```bash
./kafka-configs.sh --bootstrap-server $BS --entity-type topics --entity-name orders --describe
./kafka-configs.sh --bootstrap-server $BS --entity-type topics --entity-name orders \
  --alter --add-config retention.ms=259200000,min.insync.replicas=2
./kafka-configs.sh --bootstrap-server $BS --entity-type topics --entity-name customers \
  --alter --add-config cleanup.policy=compact
./kafka-configs.sh --bootstrap-server $BS --entity-type brokers --entity-default --describe
```

## Inspect data & performance
```bash
./kafka-get-offsets.sh --bootstrap-server $BS --topic orders           # latest offset per partition
./kafka-dump-log.sh --files /var/lib/kafka/data/orders-0/00000000000000000000.log --print-data-log | head
./kafka-producer-perf-test.sh --topic perf --num-records 1000000 --record-size 200 --throughput -1 \
  --producer-props bootstrap.servers=$BS acks=all
./kafka-consumer-perf-test.sh --bootstrap-server $BS --topic perf --messages 1000000
./kafka-metadata-quorum.sh --bootstrap-server $BS describe --status    # KRaft controllers
```

## kcat (handy third-party tool)
```bash
kcat -b localhost:9092 -L                        # metadata
kcat -b localhost:9092 -t orders -C -o beginning -f '%k => %s (p%p @%o)\n'
echo 'order-1:{"x":1}' | kcat -b localhost:9092 -t orders -P -K:
```

## Interview questions
<details><summary>How do you check consumer lag?</summary>kafka-consumer-groups.sh --describe --group &lt;group&gt; shows current offset, log-end offset and lag per partition (or use Burrow / kafka-exporter metrics).</details>
<details><summary>How do you replay a topic for a consumer group?</summary>Stop the group's consumers, run kafka-consumer-groups.sh --reset-offsets with --to-earliest / --to-datetime (dry run first, then --execute), and restart them.</details>

## Quick recap
kafka-topics (create/describe/alter), console producer/consumer (keys, partitions, offsets), kafka-consumer-groups (lag, reset), kafka-configs (retention, compaction), perf-test tools, kcat.
