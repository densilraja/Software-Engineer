# One-Page Revision Cheatsheets

> **Level:** Beginner · Every single topic in the Software Engineer study site distilled into one crisp, skimmable revision sheet — click any topic name to open its full interactive lesson.

## In one line

Every single topic in the Software Engineer study site distilled into one crisp, skimmable revision sheet — click any topic name to open its full interactive lesson.

## Real-life analogy

Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone—you do not memorize every number, you glance and dial in two seconds.

## Why it exists

- **Without it:** Without **One-Page Revision Cheatsheets**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Every single topic in the Software Engineer study site distilled into one crisp, skimmable revision sheet — click any topic name to open its full interactive lesson.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Cheatsheet** → **Recall** (`pick topic`): Cover the screen and explain the concept out loud.
2. **Recall** → **Full Lesson** (`gap found`): Click the topic link to replay its interactive lesson.
3. **Recall** → **Checklist** (`confident!`): Tick it off in your Revision Checklist.

## Small example

```bash
# Quick check command for One-Page Revision Cheatsheets
echo "Testing One-Page Revision Cheatsheets" # runs cleanly in your shell
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

Use this directly in your **actual technical, design, and hiring-manager rounds** to sound calm, structured, and crisp.

## Common mistakes

- **[Terraform](#lesson=terraform):** `init → fmt/validate → plan → apply → destroy`. Remote state (S3 + locking). Modules for reuse. Detect drift with `plan`; never edit state by hand.
- **[Grafana](#lesson=grafana):** Queries without storing data. Dashboards + variables + RED/USE panels. LGTM stack: Loki (logs), Grafana (UI), Tempo (traces), Mimir/Prometheus (metrics).
- Skipping the basics of **One-Page Revision Cheatsheets** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>Explain One-Page Revision Cheatsheets in simple words.</summary>
Every single topic in the Software Engineer study site distilled into one crisp, skimmable revision sheet — click any topic name to open its full interactive lesson.
</details>

<details><summary>When would you use One-Page Revision Cheatsheets in a real backend project?</summary>
Use this directly in your actual technical, design, and hiring-manager rounds to sound calm, structured, and crisp. Use it when the trade-off clearly beats a simpler approach.
</details>

<details><summary>What is one common mistake teams make with One-Page Revision Cheatsheets?</summary>
Terraform: init → fmt/validate → plan → apply → destroy. Remote state (S3 + locking). Modules for reuse. Detect drift with plan; never edit state by hand. Always test the happy path and the failure path before shipping.
</details>

## Quick revision

- **What it is:** Every single topic in the Software Engineer study site distilled into one crisp, skimmable revision sheet — click any topic name to open its full interactive lesson.
- Skim each bullet and try to recall 1 concrete example or code snippet from memory.
- Track your progress in the interactive Revision Checklist.
- **[SDLC](#lesson=sdlc):** Requirements → Design → Build → Test → Deploy → Maintain. Waterfall vs Agile/Scrum (sprints, standup, retro) vs Kanban (WIP limits). Testing pyramid, code review, blameless postmortems.
- **[Terraform](#lesson=terraform):** `init → fmt/validate → plan → apply → destroy`. Remote state (S3 + locking). Modules for reuse. Detect drift with `plan`; never edit state by hand.

## All 28 topics at a glance

## Core Programming
- **[Java](#lesson=java):** JVM = class loader + heap (young/old) + stack + metaspace + JIT. `String` is immutable (pool). `HashMap` = power-of-2 buckets, load factor 0.75, treeifies at >8 (table ≥64). Override both `equals` & `hashCode`. Concurrency: `synchronized`, `volatile`, `ReentrantLock`, `ConcurrentHashMap`, `CompletableFuture`, Java 21 virtual threads.
- **[Spring Boot](#lesson=spring-boot):** IoC container + constructor DI. Auto-config via `@Conditional*`. Request → FilterChain → `DispatcherServlet` → `@RestController` → Service → JPA Repo. Watch out for N+1 (`JOIN FETCH`), `@Transactional` self-invocation bypass, and HikariCP sizing.
- **[Maven](#lesson=maven):** Lifecycle: `validate → compile → test → package → verify → install → deploy`. Scopes: `compile`, `provided`, `runtime`, `test`. BOMs via `<dependencyManagement>`. Debug conflicts: `mvn dependency:tree`.
- **[Testing](#lesson=testing):** Pyramid: 70% unit (JUnit 5 + Mockito) / 20% integration (`@WebMvcTest`, `@DataJpaTest`, Testcontainers) / 10% E2E. `@Mock` vs `@Spy`. Branch coverage via JaCoCo. `mvn test -Dtest=Class#method`.

## CS Fundamentals
- **[DBMS & SQL](#lesson=dbms):** ACID (Atomicity, Consistency, Isolation, Durability via WAL). Normalization (1NF–3NF). B+ tree indexes (leftmost prefix, covering). Isolation: Read Committed (PG default), Repeatable Read (MySQL default), Serializable. MVCC avoids reader/writer locks. Window functions: `ROW_NUMBER`, `RANK`, `LAG/LEAD`.
- **[NoSQL](#lesson=nosql):** CAP: during Partition, pick CP or AP. PACELC adds Latency vs Consistency. Quorum `W + R > N`. Families: KV (Redis), Document (MongoDB, 16 MB limit, ESR index rule), Wide-Column (Cassandra, query-first, partition+clustering key, LSM tree), Graph (Neo4j).
- **[Operating Systems](#lesson=os):** Process (own address space) vs Thread (shared heap, own stack). Deadlock Coffman conditions (mutual exclusion, hold & wait, no preemption, circular wait). Virtual memory: paging + TLB + page faults (LRU/Clock). User mode → syscall → kernel mode.
- **[Computer Networks](#lesson=cn):** TCP 3-way handshake (SYN, SYN-ACK, ACK) vs UDP (fast, unreliable). DNS recursive lookup. HTTP/1.1 → HTTP/2 (multiplexing) → HTTP/3 (QUIC/UDP). TLS 1.3 (1-RTT). L4 (TCP) vs L7 (HTTP) load balancing.

## System Design & APIs
- **[Low-Level Design](#lesson=lld):** SOLID (SRP, OCP, LSP, ISP, DIP). Patterns: Strategy (swap algo), Factory (create), Builder (complex obj), Observer (pub/sub), Decorator (wrap), Proxy, Adapter, Singleton, State. Always clarify requirements → entities → interfaces → class diagram → edge cases.
- **[High-Level Design](#lesson=hld):** 45 min: Requirements → Estimation → API → Data Model → Diagram → Deep Dive → Bottlenecks. Vertical vs horizontal scaling (stateless + LB). Cache-aside + TTL jitter. Read replicas, sharding, consistent hashing. Queues (SQS) vs logs (Kafka).
- **[API Design](#lesson=api-design):** Plural kebab-case nouns, proper HTTP codes (401 vs 403, 409, 422, 429). `Idempotency-Key` for POST retries. Cursor pagination beats offset. RFC 9457 ProblemDetail errors. REST (public) vs GraphQL (flexible UI) vs gRPC (fast internal HTTP/2).
- **[Microservices](#lesson=microservices):** Bounded contexts, DB-per-service, API Gateway. Sync (REST/gRPC) vs Async (events). Resilience: timeouts, retries + backoff + jitter, circuit breaker, bulkhead. Distributed tx: Saga (compensations) + Transactional Outbox + CDC.

## Engineering Process
- **[SDLC](#lesson=sdlc):** Requirements → Design → Build → Test → Deploy → Maintain. Waterfall vs Agile/Scrum (sprints, standup, retro) vs Kanban (WIP limits). Testing pyramid, code review, blameless postmortems.
- **[Git](#lesson=git):** Working tree → staging (index) → local repo → remote. Merge (preserves history) vs Rebase (linear; never rebase shared `main`). Undo: `restore`, `revert` (safe on shared), `reset`, `reflog` (lifesaver).
- **[CI/CD](#lesson=cicd):** Build once, promote immutable artifacts. Quality gates (tests, lint, SAST, Trivy). Deploys: rolling, blue-green (instant rollback), canary (gradual traffic). GitOps (Argo CD) pulls desired state from Git.

## Cloud, Linux & DevOps
- **[Linux & Shell](#lesson=linux):** `grep`, `find -print0 | xargs -0`, `awk`, `sed`, `sort | uniq -c`. Permissions: r=4 w=2 x=1 (`600` SSH keys, `755` dirs). `ss -tulpn`, `curl -v`, `dig`, `nc -zv`. `kill -15` before `-9`. `systemctl` + `journalctl`. Bash: `set -euo pipefail`.
- **[AWS](#lesson=aws):** VPC (public/private subnets, IGW, NAT, SG stateful vs NACL stateless). IAM least privilege + roles. Compute: EC2, ECS/EKS, Lambda. Storage: S3, EBS, EFS. DB: RDS/Aurora, DynamoDB. Edge: Route 53, CloudFront, ALB. Messaging: SQS, SNS.
- **[Docker](#lesson=docker):** Namespaces (isolation) + cgroups (limits). UnionFS image layers (order least-changing first for cache). Multi-stage builds (tiny JRE/distroless runtime). Run as non-root. Volumes persist data beyond container lifetime.
- **[Kubernetes](#lesson=kubernetes):** Control plane (API server, etcd, scheduler, controllers) + worker (kubelet, kube-proxy). Pod → Deployment → Service (ClusterIP/NodePort/LB) → Ingress. Readiness vs liveness probes. HPA scales pods; StatefulSet for stateful workloads.
- **[Terraform](#lesson=terraform):** `init → fmt/validate → plan → apply → destroy`. Remote state (S3 + locking). Modules for reuse. Detect drift with `plan`; never edit state by hand.
- **[Ansible](#lesson=ansible):** Agentless push over SSH. Inventory + Playbooks (YAML) + idempotent modules + Roles + Handlers (run on change) + Vault for secrets.

## Advanced Backend & Security
- **[Redis](#lesson=redis):** In-memory single-threaded event loop. Types: String, Hash, List, Set, ZSet, Stream. Cache-aside, LRU/LFU eviction. Persistence: RDB (snapshots) + AOF (log). Sentinel (HA failover), Cluster (16,384 hash slots). `SET NX PX` + Lua for locks.
- **[Apache Kafka](#lesson=kafka):** Brokers, topics, partitions (ordering is **per partition**). Consumer groups (1 partition → 1 consumer in group). Offsets (replayable). `acks=all` + `min.insync.replicas=2`. Idempotent producers + consumer dedupe.
- **[Rate Limiting](#lesson=rate-limiting):** Token bucket (bursts OK), Leaky bucket (smooth rate), Fixed window (edge burst), Sliding window log (exact), Sliding window counter (cheap & accurate). Distributed via Redis + Lua. Return `429` + `Retry-After`.
- **[Security](#lesson=security):** AuthN (401) vs AuthZ (403). Sessions (Redis, easy revoke) vs JWT (signed ≠ encrypted, short access + rotated refresh). OAuth2 (AuthZ) + OIDC (AuthN, Code+PKCE). OWASP: SQLi (PreparedStatement), XSS (escape+CSP), CSRF (SameSite+token), IDOR (ownership check). BCrypt/Argon2 for passwords. TLS 1.3. CORS. Secrets in Vault/Secrets Manager.

## Observability
- **[Logging & Observability](#lesson=logging):** 3 pillars: metrics (alert), traces (where), logs (what). Correlate via `traceId` + MDC (`MDC.clear()` in `finally`). Structured JSON logs → ELK/EFK or Loki. OpenTelemetry + W3C `traceparent`. SLI (measured) / SLO (target) / SLA (contract) + error budget.
- **[Prometheus](#lesson=prometheus):** Pull-based scraping of `/metrics` (e.g. `/actuator/prometheus`). Types: Counter, Gauge, Histogram, Summary. PromQL: `rate()`, `histogram_quantile()`. Avoid high-cardinality labels. Alertmanager dedupes & routes.
- **[Grafana](#lesson=grafana):** Queries without storing data. Dashboards + variables + RED/USE panels. LGTM stack: Loki (logs), Grafana (UI), Tempo (traces), Mimir/Prometheus (metrics).
