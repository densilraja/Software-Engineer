# Java & Spring Top Questions

> **Level:** Intermediate · Short, spoken-style answers. Each one links back to a full lesson on this site for depth.

## In one line

Most backend rounds for 1 to 5 years of experience circle around the same 30 questions on core Java, collections, concurrency, Spring Boot, JPA and REST; answer each in 30 to 60 seconds, then give one real example.

## Real-life analogy

A driving test always checks the same manoeuvres: parking, reversing, a hill start. Practise those until they're automatic and the test feels easy.

## Why it exists

You can know a topic well and still ramble under pressure. Having a crisp first answer ready leaves your energy for the follow-up questions, which is where the interviewer actually decides.

## How it works

Answer shape (about 45 seconds):

1. One-line definition.
2. How it works, two or three points.
3. One trade-off or pitfall.
4. Where you used it ("In my order service, ...").

Use the questions below with the Review tab's interview mode: say the answer out loud, then open the card.

## Small example

"What is the N+1 problem?"

"Loading a list with one query, then firing one more query per row for a lazy relation, so 100 orders become 101 queries. It works with 5 rows on a laptop and is slow in production. I fix it with a JOIN FETCH or an entity graph, and I check the SQL count in tests. In my Zepto clone the order history page had it until I added a fetch join."

## Hands-on: more code and commands

All 28 questions are in the Interview corner below and in the Practice tab. Practise with a 45 second timer:

```bash
# simple timer in a terminal
for i in $(seq 45 -1 1); do printf "\r%2d s" $i; sleep 1; done; echo " stop"
```

## Real project use

- Before each interview, run 10 random questions out loud with a timer.
- After each interview, add the questions you were asked to this list.

## Common mistakes

- Reciting definitions with no example from your own work.
- Answering for 3 minutes; stop at about 45 seconds and let them ask.
- Saying "I don't know" without reasoning out loud from what you do know.

## Interview corner

Core Java:

<details><summary>Why is String immutable?</summary>

Safe to share between threads and as HashMap keys (hash cached), enables the string pool, and security (paths and URLs can't be changed after checks).
</details>

<details><summary>equals and hashCode contract?</summary>

Equal objects must have equal hash codes. Override both or neither; otherwise HashMap/HashSet look in the wrong bucket and miss or duplicate entries.
</details>

<details><summary>How does HashMap work internally?</summary>

Array of buckets; index from the spread hash; collisions chained in a list that becomes a red-black tree after 8 entries (table at least 64); resize doubles at 0.75 load factor.
</details>

<details><summary>ArrayList vs LinkedList?</summary>

ArrayList: contiguous array, O(1) get, fast iteration, amortised O(1) add at end. LinkedList: O(n) get, O(1) insert only when you already hold the node. Use ArrayList almost always.
</details>

<details><summary>Checked vs unchecked exceptions?</summary>

Checked (IOException) must be declared or caught; for recoverable conditions. Unchecked (RuntimeException) for programming errors and most business errors in Spring apps; @Transactional rolls back on unchecked by default.
</details>

<details><summary>What changed in Java 8, 17 and 21 that you use?</summary>

8: lambdas, streams, Optional, java.time. 17: records, sealed classes, text blocks, pattern matching for instanceof. 21: virtual threads, record patterns, pattern matching for switch, sequenced collections.
</details>

Concurrency:

<details><summary>synchronized vs volatile vs Atomic?</summary>

synchronized: mutual exclusion plus visibility. volatile: visibility and ordering for one variable, no atomic compound actions. Atomic classes: lock-free atomic updates with CAS.
</details>

<details><summary>How do you size a thread pool?</summary>

CPU-bound: about the number of cores. I/O-bound: cores × (1 + wait time / compute time), then measure. Always bound the queue and pick a rejection policy.
</details>

<details><summary>What is a deadlock and how do you prevent it?</summary>

Two threads each hold a lock the other needs. Prevent with a fixed lock order, tryLock with timeout, or fewer locks. Find it with a thread dump (jstack shows "Found one Java-level deadlock").
</details>

<details><summary>Virtual threads: when do they help?</summary>

Many concurrent blocking I/O tasks (HTTP, JDBC). They don't make CPU work faster. Watch for pinning inside synchronized blocks on Java 21 and for connection pool limits.
</details>

Spring Boot:

<details><summary>What does @SpringBootApplication do?</summary>

@Configuration + @EnableAutoConfiguration + @ComponentScan from that package. Auto-configuration adds beans based on the classpath and properties, backing off when you define your own.
</details>

<details><summary>Constructor vs field injection?</summary>

Constructor: dependencies are final, required, visible and easy to test with plain new. Field injection hides dependencies and needs reflection in tests.
</details>

<details><summary>How does @Transactional work, and when does it not?</summary>

A proxy opens a transaction before the method and commits or rolls back after. It is skipped on self-invocation, on non-public methods (older versions), and it rolls back only on unchecked exceptions unless rollbackFor is set.
</details>

<details><summary>Bean scopes?</summary>

singleton (default, one per context), prototype (new each time), request, session, application. Injecting a prototype into a singleton gives one instance unless you use a provider.
</details>

<details><summary>How do you handle errors globally?</summary>

@RestControllerAdvice with @ExceptionHandler methods returning ProblemDetail (RFC 7807) with a proper status, so controllers have no try/catch.
</details>

<details><summary>How do you secure a REST API?</summary>

Spring Security filter chain, stateless JWT (or OAuth2 resource server), method security with @PreAuthorize, HTTPS, CORS rules, input validation and rate limiting.
</details>

<details><summary>How do profiles and configuration work?</summary>

application.yml plus application-{profile}.yml; env vars and command-line args override files; @ConfigurationProperties binds typed config; secrets come from a vault or env, not the repo.
</details>

JPA and databases:

<details><summary>What is the N+1 problem?</summary>

One query for parents, then one per parent for a lazy relation. Fix with JOIN FETCH, @EntityGraph or batch fetching; detect with SQL logs or statistics in tests.
</details>

<details><summary>Optimistic vs pessimistic locking?</summary>

Optimistic: @Version column, no locks, conflict detected at update (retry). Pessimistic: SELECT FOR UPDATE, others wait. Optimistic for low contention, pessimistic for hot rows like the last seat.
</details>

<details><summary>Explain isolation levels.</summary>

Read uncommitted, read committed (no dirty reads), repeatable read (no non-repeatable reads; MySQL default), serializable. Higher levels prevent more anomalies but reduce concurrency.
</details>

<details><summary>How do you speed up a slow query?</summary>

EXPLAIN ANALYZE, add the right (composite) index, avoid functions on indexed columns, select only needed columns, paginate with keyset, and check the plan again.
</details>

<details><summary>What does HikariCP do and how do you size it?</summary>

Keeps open DB connections to reuse. Start small (around 10 per instance), multiply by pods and check the DB's max connections; a huge pool just moves the queue into the database.
</details>

APIs and microservices:

<details><summary>PUT vs PATCH vs POST?</summary>

POST creates (not idempotent), PUT replaces the whole resource (idempotent), PATCH changes part of it.
</details>

<details><summary>How do you make an API idempotent?</summary>

Client sends an Idempotency-Key; the server stores key plus response in a table with a unique constraint and returns the stored response for repeats.
</details>

<details><summary>How do services talk to each other?</summary>

Sync REST or gRPC with timeouts, retries and circuit breakers for queries; async events through Kafka or RabbitMQ for side effects, using the outbox pattern.
</details>

<details><summary>How do you handle a distributed transaction?</summary>

Avoid 2PC; use a saga (orchestrated or choreographed) with compensating actions, idempotent steps and an outbox for reliable events.
</details>

<details><summary>Circuit breaker states?</summary>

Closed (calls pass), Open (fail fast after the failure rate crosses a threshold), Half-open (a few trial calls decide whether to close again). Resilience4j in Spring.
</details>

<details><summary>How do you debug a slow production endpoint?</summary>

Check dashboards (latency, errors, saturation), find the slow trace, look at its spans and logs by traceId, then DB slow log or thread dumps. Fix, add a test or alert, write it down.
</details>

Meta:

<details><summary>How should you answer a question you don't know?</summary>

Say so briefly, then reason from related knowledge out loud, and say how you would find out in a real job. Interviewers reward clear thinking over bluffing.
</details>

<details><summary>How do you link answers to experience?</summary>

End each answer with one sentence starting "In my project, ..." with a concrete number or situation.
</details>

## Quick revision

- Shape: definition, how, trade-off, your example.
- 45 seconds, then stop.
- Core Java, concurrency, Spring, JPA, APIs: the 30 above.
