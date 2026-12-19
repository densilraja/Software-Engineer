# Back-of-Envelope Estimation

> **Level:** Intermediate · The two minutes of maths at the start of every HLD round that decide whether you need one database or fifty.

## In one line

Turn users into requests per second, bytes per day and machines, using round numbers, so every later design choice has a reason.

## Real-life analogy

Before a wedding you estimate guests, plates and chairs. You don't count exactly, but you know whether you need one cook or ten.

## Why it exists

"Should we shard?" or "Do we need a cache?" have no answer without numbers. Interviewers watch whether you size the problem before drawing boxes.

## How it works

Numbers worth remembering:

| Thing | Rough value |
|---|---|
| Seconds in a day | 86,400, call it 100,000 (10^5) |
| 1 million requests per day | about 12 per second |
| Read from RAM | 100 ns |
| Redis GET in the same data centre | under 1 ms |
| SSD random read | 100 µs |
| Round trip inside a region | 0.5 to 1 ms |
| Round trip India to US | about 200 ms |
| One app server (Spring Boot, simple API) | 1,000 to 3,000 requests per second |
| One MySQL/Postgres primary | a few thousand writes per second |
| One Redis node | about 100,000 operations per second |

Steps:

1. Daily active users (DAU) and actions per user per day.
2. Average QPS = DAU × actions / 100,000. Peak QPS = 2 to 10 × average.
3. Read to write ratio.
4. Storage per day = writes per day × size of one record. Multiply by retention (5 years is about 1,800 days).
5. Bandwidth = QPS × response size.
6. Machines = peak QPS / what one machine handles, plus headroom.

## Small example

Food delivery app, 10 million DAU, each opens the menu 5 times and places 0.3 orders a day.

- Menu reads: 10M × 5 / 10^5 = 500 per second average, about 2,500 at the 8 PM peak.
- Orders: 10M × 0.3 / 10^5 = 30 per second, about 150 at peak.
- Order row about 1 KB: 3M orders a day = 3 GB a day, about 5.5 TB in 5 years.
- Menu response 20 KB × 2,500 per second = 50 MB/s out at peak.

Conclusion: one primary database handles 150 writes per second easily; the menu needs a cache and a CDN for images; storage needs partitioning by month after a few years.

## Hands-on: more code and commands

```java
// A tiny estimator you can paste into jshell
long dau = 10_000_000L;
double readsPerUser = 5, writesPerUser = 0.3;
double avgReadQps = dau * readsPerUser / 86_400;
double avgWriteQps = dau * writesPerUser / 86_400;
double peak = 5;                      // dinner rush factor
long rowBytes = 1_024;
double gbPerDay = dau * writesPerUser * rowBytes / 1e9;
System.out.printf("reads %.0f/s (peak %.0f), writes %.0f/s (peak %.0f), %.1f GB/day%n",
    avgReadQps, avgReadQps * peak, avgWriteQps, avgWriteQps * peak, gbPerDay);
```

## Real project use

- Capacity planning before a sale or festival.
- Choosing instance sizes and the number of Kafka partitions.
- Explaining a cloud bill: storage and egress grow from these same numbers.

## Common mistakes

- Doing exact arithmetic instead of powers of ten.
- Forgetting peak versus average.
- Forgetting replication: 3 copies triple the storage.
- Spending ten minutes on maths; two is enough.

## Interview corner

<details><summary>How do you turn DAU into QPS quickly?</summary>

Multiply DAU by actions per user per day and divide by 10^5 (seconds in a day, rounded). Then multiply by 2 to 10 for peak.
</details>

<details><summary>Why estimate at all if the numbers are rough?</summary>

The order of magnitude decides the design. 50 writes per second fits one database; 50,000 needs sharding or a queue.
</details>

## Quick revision

- 1M per day is about 12 per second.
- Peak is 2 to 10 times average.
- Storage = writes per day × record size × retention × replicas.
- State the conclusion: what the numbers force you to build.
