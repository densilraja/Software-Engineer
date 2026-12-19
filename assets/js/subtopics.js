// Subtopics per topic, ordered easy -> hard (Beginner, Intermediate, Advanced).
// Each has notes (notes/<category>/<topic>/<id>.md) and animation (assets/js/flows/<topic>/<id>.js).
window.SUBTOPICS = {
  "java": [
    {
      "id": "classes-objects",
      "title": "Classes & Objects",
      "summary": "Blueprints, instances, references and the heap",
      "level": "Beginner"
    },
    {
      "id": "constructors",
      "title": "Constructors",
      "summary": "Default, parameterised, chaining, initialisation order",
      "level": "Beginner"
    },
    {
      "id": "encapsulation",
      "title": "Encapsulation & Access Modifiers",
      "summary": "private, default, protected, public; getters and invariants",
      "level": "Beginner"
    },
    {
      "id": "inheritance",
      "title": "Inheritance",
      "summary": "extends, types of inheritance, IS-A, constructor chaining",
      "level": "Beginner"
    },
    {
      "id": "polymorphism",
      "title": "Polymorphism",
      "summary": "Compile-time vs runtime polymorphism, upcasting, dynamic dispatch",
      "level": "Beginner"
    },
    {
      "id": "overloading",
      "title": "Method Overloading",
      "summary": "Same name, different parameters; how the compiler picks",
      "level": "Beginner"
    },
    {
      "id": "overriding",
      "title": "Method Overriding",
      "summary": "Runtime dispatch, rules, @Override, covariant returns",
      "level": "Beginner"
    },
    {
      "id": "abstraction",
      "title": "Abstraction: Abstract Classes & Interfaces",
      "summary": "What vs how; default methods; when to use which",
      "level": "Beginner"
    },
    {
      "id": "composition",
      "title": "Association, Aggregation & Composition",
      "summary": "HAS-A relationships and composition over inheritance",
      "level": "Beginner"
    },
    {
      "id": "static-final",
      "title": "static & final",
      "summary": "Class-level members, static blocks, constants, immutability",
      "level": "Beginner"
    },
    {
      "id": "this-super",
      "title": "this & super",
      "summary": "Current object, parent access, constructor calls",
      "level": "Beginner"
    },
    {
      "id": "strings",
      "title": "Strings & the String Pool",
      "summary": "Immutability, interning, StringBuilder",
      "level": "Beginner"
    },
    {
      "id": "wrappers",
      "title": "Wrapper Classes & Autoboxing",
      "summary": "Integer cache, unboxing NPEs, == pitfalls",
      "level": "Beginner"
    },
    {
      "id": "exceptions",
      "title": "Exception Handling",
      "summary": "Checked vs unchecked, try-with-resources, custom exceptions",
      "level": "Beginner"
    },
    {
      "id": "collections",
      "title": "Collections Framework",
      "summary": "List, Set, Queue, Map and choosing the right one",
      "level": "Beginner"
    },
    {
      "id": "shallow-deep-copy",
      "title": "Shallow Copy vs Deep Copy",
      "summary": "clone(), copy constructors and shared references",
      "level": "Intermediate"
    },
    {
      "id": "equals-hashcode",
      "title": "equals() & hashCode()",
      "summary": "The contract and why HashMap depends on it",
      "level": "Intermediate"
    },
    {
      "id": "generics",
      "title": "Generics",
      "summary": "Type safety, bounded types, wildcards, type erasure",
      "level": "Intermediate"
    },
    {
      "id": "hashmap-internals",
      "title": "HashMap Internals",
      "summary": "Hashing, buckets, collisions, treeify, resize",
      "level": "Intermediate"
    },
    {
      "id": "lambdas-streams",
      "title": "Lambdas & Streams",
      "summary": "Functional interfaces, stream pipeline, collectors",
      "level": "Intermediate"
    },
    {
      "id": "multithreading",
      "title": "Threads & Multithreading",
      "summary": "Creating threads, life cycle, join, sleep",
      "level": "Intermediate"
    },
    {
      "id": "synchronization",
      "title": "Synchronization, volatile & Locks",
      "summary": "Race conditions, monitors, visibility, deadlock",
      "level": "Intermediate"
    },
    {
      "id": "executors",
      "title": "Executors & CompletableFuture",
      "summary": "Thread pools, futures, async pipelines, virtual threads",
      "level": "Intermediate"
    },
    {
      "id": "modern-java",
      "title": "Java 8 → 21 Features",
      "summary": "Records, sealed types, pattern matching, virtual threads",
      "level": "Intermediate"
    },
    {
      "id": "concurrent-collections",
      "title": "Concurrent Collections",
      "summary": "ConcurrentHashMap, CopyOnWriteArrayList and BlockingQueue for producer-consumer.",
      "level": "Advanced"
    },
    {
      "id": "coordination-utilities",
      "title": "CountDownLatch, CyclicBarrier, Semaphore & ThreadLocal",
      "summary": "Coordinate threads: wait for N tasks, meet at a barrier, limit concurrency, per-thread state.",
      "level": "Advanced"
    },
    {
      "id": "java-memory-model",
      "title": "Java Memory Model, volatile & happens-before",
      "summary": "Why one thread doesn't see another's write, and the rules that fix it",
      "level": "Advanced"
    },
    {
      "id": "atomics-cas",
      "title": "Atomics, CAS & LongAdder",
      "summary": "Lock-free counters and updates, the ABA problem, and when to use LongAdder",
      "level": "Advanced"
    },
    {
      "id": "locks",
      "title": "ReentrantLock, ReadWriteLock & StampedLock",
      "summary": "tryLock with timeouts, fairness, conditions and read-heavy locking",
      "level": "Advanced"
    },
    {
      "id": "completablefuture",
      "title": "CompletableFuture in Depth",
      "summary": "Chaining, combining, error handling, timeouts and which thread runs what",
      "level": "Advanced"
    },
    {
      "id": "virtual-threads",
      "title": "Virtual Threads (Java 21)",
      "summary": "Millions of cheap threads for blocking I/O: how they mount on carriers and when they pin.",
      "level": "Advanced"
    },
    {
      "id": "jvm-architecture",
      "title": "JVM Architecture & Class Loading",
      "summary": "Class loaders, runtime areas, execution engine, JIT",
      "level": "Advanced"
    },
    {
      "id": "garbage-collection",
      "title": "Memory & Garbage Collection",
      "summary": "Heap generations, GC roots, collectors, leaks",
      "level": "Advanced"
    },
    {
      "id": "commands",
      "title": "Java Commands & JDK Tools",
      "summary": "javac, java, jar, jshell, javap and the troubleshooting tools jps, jcmd, jstack, jmap, jstat, JFR.",
      "level": "Beginner"
    }
  ],
  "aws": [
    {
      "id": "cloud-computing-basics",
      "title": "Cloud Computing Basics",
      "summary": "Deployment models and IaaS, PaaS, SaaS",
      "level": "Beginner"
    },
    {
      "id": "global-infra",
      "title": "Regions, AZs & Shared Responsibility",
      "summary": "Global infrastructure and who secures what",
      "level": "Beginner"
    },
    {
      "id": "iam",
      "title": "IAM",
      "summary": "Users, groups, roles, policies and least privilege",
      "level": "Beginner"
    },
    {
      "id": "ec2",
      "title": "EC2",
      "summary": "Instances, AMIs, types, pricing, user data, key pairs",
      "level": "Beginner"
    },
    {
      "id": "s3",
      "title": "S3",
      "summary": "Buckets, objects, storage classes, versioning, security",
      "level": "Beginner"
    },
    {
      "id": "vpc",
      "title": "VPC, Subnets, IGW & NAT",
      "summary": "Your private network in AWS",
      "level": "Beginner"
    },
    {
      "id": "rds-aurora",
      "title": "RDS & Aurora",
      "summary": "Managed SQL, Multi-AZ, read replicas, backups",
      "level": "Beginner"
    },
    {
      "id": "ebs-efs",
      "title": "EBS, EFS & Instance Store",
      "summary": "Block, file and ephemeral storage for EC2",
      "level": "Intermediate"
    },
    {
      "id": "elb",
      "title": "Elastic Load Balancing (ALB / NLB)",
      "summary": "Listeners, target groups, health checks, routing",
      "level": "Intermediate"
    },
    {
      "id": "auto-scaling",
      "title": "Auto Scaling Groups",
      "summary": "Launch templates, scaling policies, self-healing",
      "level": "Intermediate"
    },
    {
      "id": "dynamodb",
      "title": "DynamoDB",
      "summary": "Serverless NoSQL: keys, capacity, GSIs, streams",
      "level": "Intermediate"
    },
    {
      "id": "route53",
      "title": "Route 53",
      "summary": "DNS, record types, routing policies, health checks",
      "level": "Intermediate"
    },
    {
      "id": "cloudfront",
      "title": "CloudFront",
      "summary": "CDN, edge caching, origins, OAC, invalidations",
      "level": "Intermediate"
    },
    {
      "id": "lambda",
      "title": "Lambda",
      "summary": "Serverless functions, triggers, cold starts, limits",
      "level": "Intermediate"
    },
    {
      "id": "api-gateway",
      "title": "API Gateway",
      "summary": "Managed APIs: REST/HTTP, auth, throttling, stages",
      "level": "Intermediate"
    },
    {
      "id": "sqs-sns",
      "title": "SQS, SNS & EventBridge",
      "summary": "Queues, pub/sub fan-out and event buses",
      "level": "Intermediate"
    },
    {
      "id": "containers",
      "title": "ECS, EKS, Fargate & ECR",
      "summary": "Running containers on AWS",
      "level": "Intermediate"
    },
    {
      "id": "cloudwatch",
      "title": "CloudWatch & CloudTrail",
      "summary": "Metrics, logs, alarms and API auditing",
      "level": "Intermediate"
    },
    {
      "id": "ec2-s3-backup",
      "title": "EC2 to S3 Backups with an IAM Role",
      "summary": "Back up server files to S3 with no keys on the box",
      "level": "Intermediate"
    },
    {
      "id": "finops-cost",
      "title": "FinOps & AWS Cost Optimization",
      "summary": "Spot, Savings Plans, S3 lifecycle tiers and avoiding NAT Gateway and cross-AZ bill traps.",
      "level": "Intermediate"
    },
    {
      "id": "security-groups-nacl",
      "title": "Security Groups vs NACLs",
      "summary": "Stateful vs stateless firewalls",
      "level": "Advanced"
    },
    {
      "id": "advanced-networking",
      "title": "VPC Peering, Transit Gateway & PrivateLink",
      "summary": "Connect multiple VPCs privately and hit AWS services without paying NAT Gateway egress.",
      "level": "Advanced"
    },
    {
      "id": "commands",
      "title": "AWS CLI Cheat Sheet",
      "summary": "Profiles, output/query, and the most used commands for EC2, S3, IAM, RDS, ECS, Lambda, CloudWatch and SSM.",
      "level": "Beginner"
    }
  ],
  "maven": [
    {
      "id": "pom-basics",
      "title": "POM & Project Structure",
      "summary": "Coordinates (groupId, artifactId, version), standard folders, packaging and the effective POM.",
      "level": "Beginner"
    },
    {
      "id": "lifecycle",
      "title": "Build Lifecycle, Phases & Goals",
      "summary": "validate → compile → test → package → verify → install → deploy, and how plugins bind to phases.",
      "level": "Beginner"
    },
    {
      "id": "dependencies",
      "title": "Dependencies & Scopes",
      "summary": "compile/provided/runtime/test scopes, transitive deps, conflicts, exclusions and BOMs.",
      "level": "Beginner"
    },
    {
      "id": "profiles-properties",
      "title": "Profiles & Properties",
      "summary": "Per-environment builds with profiles, properties, resource filtering and settings.xml.",
      "level": "Intermediate"
    },
    {
      "id": "repositories",
      "title": "Repositories & Publishing",
      "summary": "Local ~/.m2, Maven Central, Nexus/Artifactory/GitHub Packages, SNAPSHOT vs release, deploy.",
      "level": "Intermediate"
    },
    {
      "id": "plugins",
      "title": "Plugins",
      "summary": "Compiler, Surefire/Failsafe, Spring Boot, Shade, JaCoCo and how to configure them.",
      "level": "Advanced"
    },
    {
      "id": "multi-module",
      "title": "Multi-Module Projects",
      "summary": "Parent POM, modules, dependencyManagement and building one module with -pl -am.",
      "level": "Advanced"
    },
    {
      "id": "nexus-deploy",
      "title": "Deploying to Nexus",
      "summary": "distributionManagement, settings.xml servers, mvn deploy",
      "level": "Intermediate"
    },
    {
      "id": "commands",
      "title": "Maven Commands Cheat Sheet",
      "summary": "Every everyday mvn command: build, test, run, skip, debug dependencies, release and the wrapper.",
      "level": "Beginner"
    }
  ],
  "spring-boot": [
    {
      "id": "ioc-di",
      "title": "IoC & Dependency Injection",
      "summary": "Beans, the container and constructor injection",
      "level": "Beginner"
    },
    {
      "id": "rest-controllers",
      "title": "REST Controllers",
      "summary": "DispatcherServlet, @RestController, request mapping",
      "level": "Beginner"
    },
    {
      "id": "validation-exceptions",
      "title": "Validation & Error Handling",
      "summary": "@Valid, @ControllerAdvice, ProblemDetail",
      "level": "Beginner"
    },
    {
      "id": "profiles-config",
      "title": "Profiles & Configuration",
      "summary": "application.yml, @ConfigurationProperties, profiles",
      "level": "Beginner"
    },
    {
      "id": "actuator",
      "title": "Actuator & Observability",
      "summary": "Health, metrics and Micrometer",
      "level": "Beginner"
    },
    {
      "id": "bean-lifecycle",
      "title": "Bean Scopes & Lifecycle",
      "summary": "Singleton vs prototype, @PostConstruct, BeanPostProcessor",
      "level": "Intermediate"
    },
    {
      "id": "auto-configuration",
      "title": "Auto-configuration & Starters",
      "summary": "How @SpringBootApplication wires everything",
      "level": "Intermediate"
    },
    {
      "id": "spring-data-jpa",
      "title": "Spring Data JPA",
      "summary": "Repositories, entities, N+1 and fetch strategies",
      "level": "Intermediate"
    },
    {
      "id": "hikaricp",
      "title": "Connection Pooling & HikariCP",
      "summary": "Why pools exist, how HikariCP lends connections, pool sizing and timeouts.",
      "level": "Intermediate"
    },
    {
      "id": "transactions",
      "title": "@Transactional",
      "summary": "Proxies, propagation, isolation and rollback rules",
      "level": "Intermediate"
    },
    {
      "id": "security-jwt",
      "title": "Spring Security & JWT",
      "summary": "Filter chain, authentication and stateless tokens",
      "level": "Intermediate"
    },
    {
      "id": "testing",
      "title": "Testing Spring Boot",
      "summary": "@WebMvcTest, @DataJpaTest, Testcontainers",
      "level": "Intermediate"
    },
    {
      "id": "optimistic-pessimistic-locking",
      "title": "Optimistic vs Pessimistic Locking",
      "summary": "@Version for lost-update detection vs SELECT … FOR UPDATE with @Lock.",
      "level": "Advanced"
    },
    {
      "id": "aop",
      "title": "Spring AOP",
      "summary": "Aspects, pointcuts and proxies",
      "level": "Advanced"
    },
    {
      "id": "caching-redis",
      "title": "Caching with @Cacheable and Redis",
      "summary": "Cache-aside in one annotation: TTLs, keys, eviction and pitfalls",
      "level": "Intermediate"
    },
    {
      "id": "async-scheduling",
      "title": "@Async and @Scheduled",
      "summary": "Background work and cron jobs with proper thread pools",
      "level": "Intermediate"
    },
    {
      "id": "spring-batch",
      "title": "Spring Batch",
      "summary": "Chunked reader, processor, writer jobs with restart and skip",
      "level": "Advanced"
    },
    {
      "id": "commands",
      "title": "Spring Boot Commands Cheat Sheet",
      "summary": "Create, run, configure, package, containerize and inspect a Spring Boot app from the command line.",
      "level": "Beginner"
    }
  ],
  "os": [
    {
      "id": "processes-threads",
      "title": "Processes & Threads",
      "summary": "PCB, process states, fork/exec, user vs kernel threads",
      "level": "Beginner"
    },
    {
      "id": "cpu-scheduling",
      "title": "CPU Scheduling",
      "summary": "FCFS, SJF, Round Robin, priority and MLFQ",
      "level": "Beginner"
    },
    {
      "id": "memory-management",
      "title": "Memory Management",
      "summary": "Address spaces, contiguous allocation, fragmentation",
      "level": "Beginner"
    },
    {
      "id": "context-switching",
      "title": "Context Switching",
      "summary": "Saving and restoring CPU state, and its cost",
      "level": "Intermediate"
    },
    {
      "id": "system-calls",
      "title": "System Calls & Kernel Mode",
      "summary": "User mode, kernel mode and the syscall path",
      "level": "Intermediate"
    },
    {
      "id": "synchronization",
      "title": "Synchronization",
      "summary": "Race conditions, mutexes, semaphores, monitors",
      "level": "Intermediate"
    },
    {
      "id": "paging-virtual-memory",
      "title": "Paging & Virtual Memory",
      "summary": "Page tables, TLB, page faults and demand paging",
      "level": "Intermediate"
    },
    {
      "id": "file-systems",
      "title": "File Systems",
      "summary": "Inodes, directories, allocation and journaling",
      "level": "Intermediate"
    },
    {
      "id": "io-interrupts",
      "title": "I/O, Interrupts & DMA",
      "summary": "Polling vs interrupts, DMA and I/O models",
      "level": "Intermediate"
    },
    {
      "id": "deadlocks",
      "title": "Deadlocks",
      "summary": "Coffman conditions, prevention, avoidance (Banker's), detection",
      "level": "Advanced"
    },
    {
      "id": "page-replacement",
      "title": "Page Replacement",
      "summary": "FIFO, LRU, Optimal, Clock and thrashing",
      "level": "Advanced"
    },
    {
      "id": "commands",
      "title": "Linux Commands for Engineers",
      "summary": "Processes, memory, CPU, disk, files, permissions, services, logs and the tools that map to OS concepts.",
      "level": "Beginner"
    }
  ],
  "cn": [
    {
      "id": "network-types",
      "title": "Network Types: PAN, LAN, MAN, WAN",
      "summary": "How networks are grouped by the area they cover",
      "level": "Beginner"
    },
    {
      "id": "osi-tcpip",
      "title": "OSI & TCP/IP Models",
      "summary": "Layers, encapsulation and what each layer does",
      "level": "Beginner"
    },
    {
      "id": "ip-classes",
      "title": "IP Address Classes and Types",
      "summary": "Classes A to E, public vs private, static vs dynamic",
      "level": "Beginner"
    },
    {
      "id": "ip-subnetting",
      "title": "IP Addressing & Subnetting",
      "summary": "IPv4, CIDR, private ranges, subnet math, IPv6",
      "level": "Beginner"
    },
    {
      "id": "ports-protocols",
      "title": "Common Ports and Protocols",
      "summary": "The port numbers every DevOps engineer should know",
      "level": "Beginner"
    },
    {
      "id": "tcp-vs-udp",
      "title": "TCP vs UDP",
      "summary": "Reliability, ordering, and when to use each",
      "level": "Beginner"
    },
    {
      "id": "dns",
      "title": "DNS",
      "summary": "Recursive resolution, record types and caching",
      "level": "Beginner"
    },
    {
      "id": "http",
      "title": "HTTP/1.1, HTTP/2 & HTTP/3",
      "summary": "Methods, status codes, multiplexing, QUIC",
      "level": "Beginner"
    },
    {
      "id": "https-tls",
      "title": "HTTPS & TLS",
      "summary": "TLS 1.3 handshake, certificates and the chain of trust",
      "level": "Beginner"
    },
    {
      "id": "arp-dhcp-nat",
      "title": "ARP, DHCP & NAT",
      "summary": "How a machine gets an IP, finds MACs and reaches the internet",
      "level": "Intermediate"
    },
    {
      "id": "tcp-handshake",
      "title": "TCP Handshake & Teardown",
      "summary": "3-way handshake, sequence numbers, 4-way close, TIME_WAIT",
      "level": "Intermediate"
    },
    {
      "id": "websockets-polling",
      "title": "WebSockets, SSE & Polling",
      "summary": "Real-time communication options",
      "level": "Intermediate"
    },
    {
      "id": "proxies-load-balancers",
      "title": "Proxies & Load Balancers",
      "summary": "Forward vs reverse proxy, L4 vs L7, algorithms",
      "level": "Intermediate"
    },
    {
      "id": "flow-congestion",
      "title": "Flow & Congestion Control",
      "summary": "Sliding window, slow start, AIMD, retransmission",
      "level": "Advanced"
    },
    {
      "id": "commands",
      "title": "Networking Commands",
      "summary": "ping, traceroute, dig, curl, ss/netstat, nc, tcpdump, openssl and how to debug a connection step by step.",
      "level": "Beginner"
    }
  ],
  "dbms": [
    {
      "id": "er-modelling",
      "title": "ER Modelling & Keys",
      "summary": "Entities, relationships, cardinality, primary/foreign keys",
      "level": "Beginner"
    },
    {
      "id": "sql-commands",
      "title": "SQL Commands: DDL, DML, DCL, TCL",
      "summary": "CREATE/ALTER, INSERT/UPDATE/DELETE, GRANT, COMMIT/ROLLBACK and logical query order.",
      "level": "Beginner"
    },
    {
      "id": "keys-constraints",
      "title": "Keys & Constraints",
      "summary": "Primary, foreign, unique, composite and surrogate keys; NOT NULL, CHECK, ON DELETE CASCADE.",
      "level": "Beginner"
    },
    {
      "id": "normalization",
      "title": "Normalization",
      "summary": "1NF, 2NF, 3NF, BCNF and when to denormalize",
      "level": "Beginner"
    },
    {
      "id": "sql-joins",
      "title": "SQL & Joins",
      "summary": "SELECT anatomy, inner/outer joins, GROUP BY, window functions",
      "level": "Beginner"
    },
    {
      "id": "db-migrations-flyway",
      "title": "Database Migrations (Flyway & Liquibase)",
      "summary": "Version-control every schema change in Git so dev, staging and prod stay identical.",
      "level": "Beginner"
    },
    {
      "id": "group-by-subqueries-ctes",
      "title": "GROUP BY, Subqueries & CTEs",
      "summary": "Aggregates, HAVING, correlated subqueries, EXISTS vs IN and recursive CTEs.",
      "level": "Intermediate"
    },
    {
      "id": "views",
      "title": "Views & Materialized Views",
      "summary": "Saved queries, updatable views, security views and refreshed materialized results.",
      "level": "Intermediate"
    },
    {
      "id": "sequences-identity",
      "title": "Sequences & Identity Columns",
      "summary": "Generating IDs: sequences, IDENTITY/AUTO_INCREMENT, caching gaps and JPA strategies.",
      "level": "Intermediate"
    },
    {
      "id": "indexing",
      "title": "Indexing & B+ Trees",
      "summary": "How indexes work, composite indexes, covering indexes",
      "level": "Intermediate"
    },
    {
      "id": "transactions-acid",
      "title": "Transactions & ACID",
      "summary": "Atomicity, consistency, isolation, durability and WAL",
      "level": "Intermediate"
    },
    {
      "id": "replication",
      "title": "Replication",
      "summary": "Primary-replica, sync vs async, replication lag",
      "level": "Intermediate"
    },
    {
      "id": "nosql-cap",
      "title": "NoSQL & CAP",
      "summary": "Document, key-value, column, graph stores; CAP and PACELC",
      "level": "Intermediate"
    },
    {
      "id": "window-functions",
      "title": "Window Functions",
      "summary": "ROW_NUMBER, RANK, DENSE_RANK, LAG/LEAD and running totals with OVER (PARTITION BY …).",
      "level": "Advanced"
    },
    {
      "id": "sql-interview-queries",
      "title": "SQL Interview Queries & Client Commands",
      "summary": "30 classic queries (Nth salary, duplicates, top-N per group, gaps, pivots…) plus psql and mysql client commands.",
      "level": "Advanced"
    },
    {
      "id": "stored-procedures-plsql",
      "title": "Stored Procedures, Functions & PL/SQL",
      "summary": "Server-side logic with variables, IF/LOOP, exceptions; procedures vs functions.",
      "level": "Advanced"
    },
    {
      "id": "triggers-cursors",
      "title": "Triggers & Cursors",
      "summary": "Row/statement triggers for audit and validation; cursors to loop over result sets.",
      "level": "Advanced"
    },
    {
      "id": "isolation-levels",
      "title": "Isolation Levels",
      "summary": "Dirty reads, non-repeatable reads, phantoms, anomalies",
      "level": "Advanced"
    },
    {
      "id": "concurrency-control",
      "title": "Locking & MVCC",
      "summary": "2PL, row locks, optimistic locking and MVCC snapshots",
      "level": "Advanced"
    },
    {
      "id": "query-optimization",
      "title": "Query Optimization",
      "summary": "EXPLAIN plans, scans vs seeks, join algorithms",
      "level": "Advanced"
    },
    {
      "id": "sharding-partitioning",
      "title": "Partitioning & Sharding",
      "summary": "Range/hash partitioning, shard keys, resharding",
      "level": "Advanced"
    },
    {
      "id": "zero-downtime-ddl",
      "title": "Zero-Downtime Schema Changes",
      "summary": "Expand-and-contract migrations, concurrent indexes and safe NOT NULL changes on live tables.",
      "level": "Advanced"
    },
    {
      "id": "postgres-prod-ops",
      "title": "PostgreSQL in Production",
      "summary": "VACUUM and bloat, PgBouncer pooling, pg_stat_statements and reading EXPLAIN (ANALYZE, BUFFERS).",
      "level": "Advanced"
    }
  ],
  "lld": [
    {
      "id": "srp",
      "title": "Single Responsibility (S)",
      "summary": "One reason to change per class",
      "level": "Beginner"
    },
    {
      "id": "ocp",
      "title": "Open/Closed (O)",
      "summary": "Extend behaviour without editing existing code",
      "level": "Beginner"
    },
    {
      "id": "lsp",
      "title": "Liskov Substitution (L)",
      "summary": "Subtypes must honour the parent's contract",
      "level": "Beginner"
    },
    {
      "id": "isp",
      "title": "Interface Segregation (I)",
      "summary": "Small, focused interfaces",
      "level": "Beginner"
    },
    {
      "id": "dip",
      "title": "Dependency Inversion (D)",
      "summary": "Depend on abstractions, not concretions",
      "level": "Beginner"
    },
    {
      "id": "design-patterns-catalog",
      "title": "GoF Patterns Catalog (all 23)",
      "summary": "Every Gang of Four pattern on one page, grouped, with links and look-alike comparisons",
      "level": "Beginner"
    },
    {
      "id": "singleton",
      "title": "Singleton",
      "summary": "One instance, thread-safe creation",
      "level": "Beginner"
    },
    {
      "id": "factory",
      "title": "Factory & Abstract Factory",
      "summary": "Centralise object creation",
      "level": "Beginner"
    },
    {
      "id": "builder",
      "title": "Builder",
      "summary": "Readable construction of complex objects",
      "level": "Beginner"
    },
    {
      "id": "facade",
      "title": "Facade",
      "summary": "One simple entry point in front of many subsystems",
      "level": "Beginner"
    },
    {
      "id": "iterator",
      "title": "Iterator",
      "summary": "Walk any collection with hasNext/next, lazy paging, fail-fast vs fail-safe",
      "level": "Beginner"
    },
    {
      "id": "template-method",
      "title": "Template Method",
      "summary": "Fixed algorithm skeleton, subclasses fill in steps, hooks, JdbcTemplate",
      "level": "Beginner"
    },
    {
      "id": "adapter",
      "title": "Adapter",
      "summary": "Make incompatible interfaces work together",
      "level": "Intermediate"
    },
    {
      "id": "decorator",
      "title": "Decorator",
      "summary": "Add behaviour by wrapping",
      "level": "Intermediate"
    },
    {
      "id": "proxy",
      "title": "Proxy",
      "summary": "Control access: lazy, caching, remote, security",
      "level": "Intermediate"
    },
    {
      "id": "observer",
      "title": "Observer",
      "summary": "Publish changes to subscribers",
      "level": "Intermediate"
    },
    {
      "id": "strategy",
      "title": "Strategy",
      "summary": "Swap algorithms at runtime",
      "level": "Intermediate"
    },
    {
      "id": "command",
      "title": "Command",
      "summary": "Requests as objects: queue, log, undo",
      "level": "Intermediate"
    },
    {
      "id": "state",
      "title": "State",
      "summary": "Behaviour changes with internal state",
      "level": "Intermediate"
    },
    {
      "id": "chain-of-responsibility",
      "title": "Chain of Responsibility",
      "summary": "Pass a request along handlers",
      "level": "Intermediate"
    },
    {
      "id": "abstract-factory",
      "title": "Abstract Factory",
      "summary": "Create matching families of objects, e.g. one payment provider kit",
      "level": "Intermediate"
    },
    {
      "id": "prototype",
      "title": "Prototype",
      "summary": "Copy a configured template, shallow vs deep copy, why not Cloneable",
      "level": "Intermediate"
    },
    {
      "id": "bridge",
      "title": "Bridge",
      "summary": "Separate what from how: notification type x channel, JDBC drivers",
      "level": "Intermediate"
    },
    {
      "id": "composite",
      "title": "Composite",
      "summary": "Treat one item and a group the same: combos, file trees, menus",
      "level": "Intermediate"
    },
    {
      "id": "mediator",
      "title": "Mediator",
      "summary": "Objects talk through one hub: chat rooms, form logic, orchestrators",
      "level": "Intermediate"
    },
    {
      "id": "memento",
      "title": "Memento",
      "summary": "Snapshots for undo and redo without exposing private state",
      "level": "Intermediate"
    },
    {
      "id": "flyweight",
      "title": "Flyweight",
      "summary": "Share heavy immutable state across thousands of objects, Integer cache",
      "level": "Advanced"
    },
    {
      "id": "visitor",
      "title": "Visitor",
      "summary": "Add operations without touching classes, double dispatch, sealed + switch",
      "level": "Advanced"
    },
    {
      "id": "interpreter",
      "title": "Interpreter",
      "summary": "Evaluate rule text as an expression tree, SpEL in practice",
      "level": "Advanced"
    },
    {
      "id": "parking-lot",
      "title": "Case Study: Parking Lot",
      "summary": "Putting SOLID and patterns together",
      "level": "Advanced"
    }
  ],
  "hld": [
    {
      "id": "scalability",
      "title": "Scalability Basics",
      "summary": "Vertical vs horizontal scaling, stateless services, latency numbers",
      "level": "Beginner"
    },
    {
      "id": "load-balancing",
      "title": "Load Balancing",
      "summary": "Where LBs sit, algorithms, health checks, global balancing",
      "level": "Beginner"
    },
    {
      "id": "caching",
      "title": "Caching Strategies",
      "summary": "Cache-aside, write-through, write-back, invalidation, stampedes",
      "level": "Intermediate"
    },
    {
      "id": "db-scaling",
      "title": "Database Scaling",
      "summary": "Replicas, partitioning, sharding, choosing SQL vs NoSQL",
      "level": "Intermediate"
    },
    {
      "id": "message-queues",
      "title": "Message Queues & Async",
      "summary": "Decoupling, buffering, delivery guarantees, idempotency",
      "level": "Intermediate"
    },
    {
      "id": "id-generation",
      "title": "Unique ID Generation",
      "summary": "UUID, Snowflake, database sequences, ULID",
      "level": "Intermediate"
    },
    {
      "id": "consistent-hashing",
      "title": "Consistent Hashing",
      "summary": "Hash ring, virtual nodes, minimal remapping",
      "level": "Advanced"
    },
    {
      "id": "consistency-models",
      "title": "CAP & Consistency Models",
      "summary": "Strong, eventual, causal; quorums in practice",
      "level": "Advanced"
    },
    {
      "id": "back-of-envelope",
      "title": "Back-of-Envelope Estimation",
      "summary": "QPS, storage and bandwidth in two minutes, before you draw a box",
      "level": "Intermediate"
    },
    {
      "id": "url-shortener",
      "title": "Design: URL Shortener",
      "summary": "Estimates, base62 ids, 302 redirects, caching, click analytics",
      "level": "Advanced"
    },
    {
      "id": "chat-system",
      "title": "Design: WhatsApp (Chat System)",
      "summary": "WebSockets, ordering, ticks, offline sync, groups, presence",
      "level": "Advanced"
    },
    {
      "id": "news-feed",
      "title": "Design: News Feed",
      "summary": "Fan-out on write vs read, ranking, celebrities",
      "level": "Advanced"
    },
    {
      "id": "uber",
      "title": "Design: Uber (Ride Hailing)",
      "summary": "Live locations, geo cells, matching, trip state machine, surge",
      "level": "Advanced"
    },
    {
      "id": "bookmyshow",
      "title": "Design: BookMyShow (Ticket Booking)",
      "summary": "Seat holds with TTL, no double booking, payments, flash sales",
      "level": "Advanced"
    },
    {
      "id": "payment-system",
      "title": "Design: Payment System",
      "summary": "Idempotency, state machine, double-entry ledger, reconciliation",
      "level": "Advanced"
    },
    {
      "id": "notification-system",
      "title": "Design: Notification System",
      "summary": "Push, SMS and email for millions, with priorities, retries and user preferences",
      "level": "Advanced"
    },
    {
      "id": "typeahead",
      "title": "Design: Search Autocomplete",
      "summary": "Top suggestions in under 50 ms as the user types",
      "level": "Advanced"
    },
    {
      "id": "video-streaming",
      "title": "Design: Video Streaming (YouTube/Netflix)",
      "summary": "Upload, transcode, adaptive bitrate and a CDN",
      "level": "Advanced"
    },
    {
      "id": "file-storage",
      "title": "Design: File Storage (Google Drive/Dropbox)",
      "summary": "Chunked upload, dedup, sync across devices and sharing",
      "level": "Advanced"
    },
    {
      "id": "web-crawler",
      "title": "Design: Web Crawler",
      "summary": "URL frontier, politeness, dedup and recrawl at scale",
      "level": "Advanced"
    },
    {
      "id": "flash-sale",
      "title": "Design: Flash Sale (E-commerce)",
      "summary": "1,000 phones, 2 lakh buyers at 12:00 sharp, no overselling",
      "level": "Advanced"
    },
    {
      "id": "leaderboard",
      "title": "Design: Real-time Leaderboard",
      "summary": "Top 100 and \"my rank\" for millions of players with Redis sorted sets",
      "level": "Intermediate"
    }
  ],
  "microservices": [
    {
      "id": "decomposition",
      "title": "Decomposition & Bounded Contexts",
      "summary": "Splitting a monolith by business capability",
      "level": "Beginner"
    },
    {
      "id": "communication",
      "title": "Sync vs Async Communication",
      "summary": "REST, gRPC and events between services",
      "level": "Intermediate"
    },
    {
      "id": "api-gateway",
      "title": "API Gateway & BFF",
      "summary": "Single entry point, routing, auth, aggregation",
      "level": "Intermediate"
    },
    {
      "id": "service-discovery",
      "title": "Service Discovery",
      "summary": "Registries, client vs server-side discovery, DNS",
      "level": "Intermediate"
    },
    {
      "id": "resilience",
      "title": "Circuit Breaker, Retry & Timeout",
      "summary": "Resilience4j patterns to stop cascading failures",
      "level": "Intermediate"
    },
    {
      "id": "config-secrets",
      "title": "Configuration & Secrets",
      "summary": "Externalized config, Config Server, Vault",
      "level": "Intermediate"
    },
    {
      "id": "saga",
      "title": "Saga Pattern",
      "summary": "Distributed transactions with compensations",
      "level": "Advanced"
    },
    {
      "id": "outbox-cdc",
      "title": "Transactional Outbox & CDC",
      "summary": "Reliable event publishing without dual writes",
      "level": "Advanced"
    },
    {
      "id": "cqrs-event-sourcing",
      "title": "CQRS & Event Sourcing",
      "summary": "Separate read models and events as the source of truth",
      "level": "Advanced"
    },
    {
      "id": "distributed-tracing",
      "title": "Distributed Tracing",
      "summary": "Trace ids, spans and OpenTelemetry",
      "level": "Advanced"
    },
    {
      "id": "service-mesh",
      "title": "Service Mesh",
      "summary": "Sidecars, mTLS, traffic shifting with Istio/Linkerd",
      "level": "Advanced"
    }
  ],
  "sdlc": [
    {
      "id": "phases",
      "title": "SDLC Phases",
      "summary": "Requirements, design, build, test, deploy, maintain",
      "level": "Beginner"
    },
    {
      "id": "waterfall-vmodel",
      "title": "Waterfall & V-Model",
      "summary": "Sequential models and when they still fit",
      "level": "Beginner"
    },
    {
      "id": "agile-scrum",
      "title": "Agile & Scrum",
      "summary": "Sprints, roles, ceremonies and artifacts",
      "level": "Beginner"
    },
    {
      "id": "sprint-ceremonies",
      "title": "Sprint Ceremonies in Practice",
      "summary": "Planning, standup, refinement, review and retro with agendas and time boxes",
      "level": "Beginner"
    },
    {
      "id": "kanban",
      "title": "Kanban",
      "summary": "Flow, WIP limits, lead and cycle time",
      "level": "Beginner"
    },
    {
      "id": "requirements-estimation",
      "title": "Requirements & Estimation",
      "summary": "User stories, acceptance criteria, story points",
      "level": "Beginner"
    },
    {
      "id": "story-points-velocity",
      "title": "Story Points, Planning Poker and Velocity",
      "summary": "Fibonacci sizing, planning poker, velocity, burndown and burnup",
      "level": "Beginner"
    },
    {
      "id": "jira-workflow",
      "title": "Jira Workflow for Developers",
      "summary": "Epics, stories, boards, workflow states, DoD, JQL and Git linking",
      "level": "Beginner"
    },
    {
      "id": "testing-pyramid",
      "title": "Testing Levels & Pyramid",
      "summary": "Unit, integration, E2E, and the testing pyramid",
      "level": "Beginner"
    },
    {
      "id": "code-review",
      "title": "Code Review & Quality",
      "summary": "Pull request reviews, static analysis, definition of done",
      "level": "Beginner"
    },
    {
      "id": "release-management",
      "title": "Release & Incident Management",
      "summary": "Versioning, release trains, incidents and postmortems",
      "level": "Intermediate"
    }
  ],
  "git": [
    {
      "id": "branching",
      "title": "Branches & HEAD",
      "summary": "Creating, switching and what a branch really is",
      "level": "Beginner"
    },
    {
      "id": "merge-vs-rebase",
      "title": "Merge vs Rebase",
      "summary": "Fast-forward, merge commits, rebasing and the golden rule",
      "level": "Beginner"
    },
    {
      "id": "conflicts",
      "title": "Resolving Conflicts",
      "summary": "Why conflicts happen and how to fix them",
      "level": "Beginner"
    },
    {
      "id": "undoing",
      "title": "Undoing Changes",
      "summary": "restore, reset, revert, reflog",
      "level": "Beginner"
    },
    {
      "id": "remotes",
      "title": "Remotes: fetch, pull, push",
      "summary": "origin, tracking branches and force-push safety",
      "level": "Beginner"
    },
    {
      "id": "workflows",
      "title": "Branching Strategies",
      "summary": "GitHub Flow, Git Flow, trunk-based development",
      "level": "Beginner"
    },
    {
      "id": "github",
      "title": "GitHub & GitHub CLI",
      "summary": "Fork, clone, PRs, reviews, issues, releases, Actions and secrets with the gh CLI.",
      "level": "Beginner"
    },
    {
      "id": "internals",
      "title": "How Git Works Inside",
      "summary": "Blobs, trees, commits, refs and the three areas",
      "level": "Intermediate"
    },
    {
      "id": "stash-cherry-pick",
      "title": "Stash, Cherry-pick & Bisect",
      "summary": "Handy tools for everyday problems",
      "level": "Intermediate"
    },
    {
      "id": "pull-requests",
      "title": "Pull Requests & Hooks",
      "summary": "PR flow, branch protection, hooks, tags and releases",
      "level": "Intermediate"
    },
    {
      "id": "commands",
      "title": "Git Commands Cheat Sheet",
      "summary": "Setup, daily workflow, branching, history, undo, stash, tags and remotes in one page.",
      "level": "Beginner"
    }
  ],
  "cicd": [
    {
      "id": "pipeline-stages",
      "title": "Pipeline Stages",
      "summary": "CI vs continuous delivery vs deployment, stage by stage",
      "level": "Beginner"
    },
    {
      "id": "github-actions",
      "title": "GitHub Actions",
      "summary": "Workflows, jobs, runners, secrets, caching, matrices",
      "level": "Beginner"
    },
    {
      "id": "jenkins",
      "title": "Jenkins",
      "summary": "Controller/agents, Jenkinsfile, shared libraries",
      "level": "Intermediate"
    },
    {
      "id": "jenkins-hands-on",
      "title": "Jenkins Hands-on: Plugins, Credentials, Freestyle Jobs",
      "summary": "From a fresh Jenkins to a job that builds and deploys a WAR",
      "level": "Intermediate"
    },
    {
      "id": "artifacts",
      "title": "Artifacts & Versioning",
      "summary": "Build once, registries, immutable tags, promotion",
      "level": "Intermediate"
    },
    {
      "id": "quality-gates",
      "title": "Quality & Security Gates",
      "summary": "Tests, coverage, SAST, dependency and image scanning",
      "level": "Intermediate"
    },
    {
      "id": "sonarqube",
      "title": "SonarQube in the Pipeline",
      "summary": "sonar-maven-plugin, tokens, webhooks, waitForQualityGate",
      "level": "Intermediate"
    },
    {
      "id": "rolling-recreate",
      "title": "Rolling & Recreate Deploys",
      "summary": "Replacing instances gradually, maxSurge/maxUnavailable",
      "level": "Intermediate"
    },
    {
      "id": "gitlab-ci",
      "title": "GitLab CI/CD Pipelines",
      "summary": "Write .gitlab-ci.yml stages, runners, cache, artifacts, rules and protected environments.",
      "level": "Intermediate"
    },
    {
      "id": "blue-green",
      "title": "Blue-Green Deployment",
      "summary": "Two environments, instant switch and rollback",
      "level": "Advanced"
    },
    {
      "id": "canary",
      "title": "Canary Releases & Feature Flags",
      "summary": "Gradual exposure with automated analysis",
      "level": "Advanced"
    },
    {
      "id": "gitops",
      "title": "GitOps with Argo CD",
      "summary": "Git as the source of truth, pull-based deploys",
      "level": "Advanced"
    },
    {
      "id": "commands",
      "title": "CI/CD Commands & Config",
      "summary": "GitHub Actions workflows and gh run, Jenkins pipeline and CLI, act for local runs, Argo CD CLI.",
      "level": "Beginner"
    }
  ],
  "docker": [
    {
      "id": "containers-vs-vms",
      "title": "Containers vs VMs",
      "summary": "Namespaces, cgroups and why containers are light",
      "level": "Beginner"
    },
    {
      "id": "images-layers",
      "title": "Images & Layers",
      "summary": "Union filesystem, layer caching, tags and digests",
      "level": "Beginner"
    },
    {
      "id": "dockerfile",
      "title": "Writing a Dockerfile",
      "summary": "Instructions, build context, best practices",
      "level": "Beginner"
    },
    {
      "id": "container-lifecycle",
      "title": "Container Lifecycle",
      "summary": "run, stop, exec, logs, restart policies, signals",
      "level": "Beginner"
    },
    {
      "id": "compose",
      "title": "Docker Compose",
      "summary": "Multi-container apps for local development",
      "level": "Beginner"
    },
    {
      "id": "networking",
      "title": "Docker Networking",
      "summary": "bridge, host, overlay, port publishing, DNS",
      "level": "Intermediate"
    },
    {
      "id": "volumes",
      "title": "Volumes & Storage",
      "summary": "Bind mounts, named volumes, tmpfs",
      "level": "Intermediate"
    },
    {
      "id": "multi-stage",
      "title": "Multi-stage Builds",
      "summary": "Small, secure images for Java apps",
      "level": "Advanced"
    },
    {
      "id": "security",
      "title": "Container Security",
      "summary": "Non-root users, scanning, secrets, minimal images",
      "level": "Advanced"
    },
    {
      "id": "private-registry",
      "title": "Private Docker Registry",
      "summary": "Run registry:2 with TLS and login",
      "level": "Intermediate"
    },
    {
      "id": "commands",
      "title": "Docker Commands Cheat Sheet",
      "summary": "Every everyday Docker and Compose command in one place: images, containers, logs, exec, networks, volumes, cleanup.",
      "level": "Beginner"
    }
  ],
  "kubernetes": [
    {
      "id": "architecture",
      "title": "Cluster Architecture",
      "summary": "Control plane (API server, etcd, scheduler, controllers) and worker nodes (kubelet, kube-proxy, runtime).",
      "level": "Beginner"
    },
    {
      "id": "pods",
      "title": "Pods",
      "summary": "Smallest deployable unit: one or more containers sharing network and storage; init and sidecar containers.",
      "level": "Beginner"
    },
    {
      "id": "deployments",
      "title": "Deployments & ReplicaSets",
      "summary": "Declarative replicas, rolling updates, rollbacks and the reconciliation loop.",
      "level": "Beginner"
    },
    {
      "id": "services",
      "title": "Services",
      "summary": "Stable virtual IP and DNS for a changing set of pods: ClusterIP, NodePort, LoadBalancer, headless.",
      "level": "Beginner"
    },
    {
      "id": "ingress",
      "title": "Ingress & Gateway API",
      "summary": "HTTP routing by host and path into services, TLS termination, ingress controllers.",
      "level": "Intermediate"
    },
    {
      "id": "configmaps-secrets",
      "title": "ConfigMaps & Secrets",
      "summary": "Inject configuration and credentials as env vars or mounted files.",
      "level": "Intermediate"
    },
    {
      "id": "storage",
      "title": "Volumes, PV & PVC",
      "summary": "PersistentVolumeClaims, StorageClasses and dynamic provisioning.",
      "level": "Intermediate"
    },
    {
      "id": "scheduling",
      "title": "Scheduling",
      "summary": "Requests/limits, node selectors, affinity, taints and tolerations.",
      "level": "Intermediate"
    },
    {
      "id": "probes",
      "title": "Health Probes",
      "summary": "Liveness, readiness and startup probes and how they affect traffic and restarts.",
      "level": "Intermediate"
    },
    {
      "id": "helm",
      "title": "Helm",
      "summary": "Package manager for Kubernetes: charts, values, releases, upgrades and rollbacks.",
      "level": "Intermediate"
    },
    {
      "id": "troubleshooting",
      "title": "Troubleshooting Pods & Clusters",
      "summary": "Fix CrashLoopBackOff, OOMKilled, ImagePullBackOff, Pending pods and DNS issues step by step.",
      "level": "Intermediate"
    },
    {
      "id": "zero-downtime-pdb",
      "title": "Zero-Downtime Deploys & PDB",
      "summary": "Combine PodDisruptionBudget, preStop hooks, SIGTERM and Spring Boot graceful shutdown.",
      "level": "Intermediate"
    },
    {
      "id": "kustomize",
      "title": "Kustomize Overlays (vs Helm)",
      "summary": "Patch base YAML for dev, staging and prod without copy-pasting or templates.",
      "level": "Intermediate"
    },
    {
      "id": "autoscaling",
      "title": "Autoscaling (HPA, VPA, Cluster Autoscaler)",
      "summary": "Scale pods on metrics and nodes on pending pods.",
      "level": "Advanced"
    },
    {
      "id": "statefulsets",
      "title": "StatefulSets, DaemonSets & Jobs",
      "summary": "Stable identity workloads, per-node agents, batch and cron jobs.",
      "level": "Advanced"
    },
    {
      "id": "rbac",
      "title": "RBAC & Security",
      "summary": "ServiceAccounts, Roles, RoleBindings, NetworkPolicies and pod security.",
      "level": "Advanced"
    },
    {
      "id": "cluster-setup",
      "title": "Cluster Setup: kubeadm, minikube, kind",
      "summary": "Build a real multi node cluster or a local one",
      "level": "Advanced"
    },
    {
      "id": "prod-addons",
      "title": "Production Add-ons (cert-manager, IRSA, Karpenter)",
      "summary": "Auto TLS with cert-manager, External Secrets, AWS IRSA / Pod Identity and Karpenter nodes.",
      "level": "Advanced"
    },
    {
      "id": "cni-ebpf-cilium",
      "title": "CNI, NetworkPolicies & Cilium/eBPF",
      "summary": "How pod-to-pod networking works, zero-trust NetworkPolicies and eBPF acceleration.",
      "level": "Advanced"
    },
    {
      "id": "etcd-upgrades",
      "title": "etcd Backups & Cluster Upgrades",
      "summary": "Snapshot and restore etcd safely and upgrade control plane and worker nodes with zero outage.",
      "level": "Advanced"
    },
    {
      "id": "commands",
      "title": "kubectl Commands Cheat Sheet",
      "summary": "Contexts, get/describe, apply, logs, exec, port-forward, rollout, scale, debug and Helm commands.",
      "level": "Beginner"
    }
  ],
  "terraform": [
    {
      "id": "workflow",
      "title": "Core Workflow",
      "summary": "init → fmt/validate → plan → apply → destroy, and what each step really does.",
      "level": "Beginner"
    },
    {
      "id": "providers-resources",
      "title": "Providers & Resources",
      "summary": "HCL blocks, providers, resources, data sources and the dependency graph.",
      "level": "Beginner"
    },
    {
      "id": "variables-outputs",
      "title": "Variables, Locals & Outputs",
      "summary": "Inputs, tfvars, validation, locals, outputs, count and for_each.",
      "level": "Beginner"
    },
    {
      "id": "state",
      "title": "State & Remote Backends",
      "summary": "What state is, S3 + DynamoDB locking, and why you never edit it by hand.",
      "level": "Intermediate"
    },
    {
      "id": "modules",
      "title": "Modules",
      "summary": "Reusable building blocks, module sources, versioning and composition.",
      "level": "Intermediate"
    },
    {
      "id": "environments",
      "title": "Workspaces & Environments",
      "summary": "Managing dev/stage/prod: workspaces vs separate directories and state.",
      "level": "Intermediate"
    },
    {
      "id": "import-drift",
      "title": "Import, Drift & Refactoring",
      "summary": "Bring existing infra under Terraform, detect drift, moved/removed blocks.",
      "level": "Advanced"
    },
    {
      "id": "terraform-cicd",
      "title": "Terraform in CI/CD",
      "summary": "Plan on PR, apply on merge, policy checks and OIDC credentials.",
      "level": "Advanced"
    },
    {
      "id": "terraform-cloud",
      "title": "Terraform Cloud and Remote State",
      "summary": "HCP Terraform workspaces, remote runs, S3 backend option",
      "level": "Advanced"
    },
    {
      "id": "commands",
      "title": "Terraform Commands Cheat Sheet",
      "summary": "init, plan, apply, destroy, state, import, workspace, output, fmt, validate and debugging.",
      "level": "Beginner"
    }
  ],
  "ansible": [
    {
      "id": "architecture-inventory",
      "title": "Architecture & Inventory",
      "summary": "Agentless push over SSH, control node, managed hosts, static and dynamic inventory, groups.",
      "level": "Beginner"
    },
    {
      "id": "ad-hoc-modules",
      "title": "Ad-hoc Commands & Modules",
      "summary": "One-off commands and core modules; idempotency and changed/ok results.",
      "level": "Beginner"
    },
    {
      "id": "playbooks",
      "title": "Playbooks",
      "summary": "Plays, tasks, become, check mode and how a playbook runs host by host.",
      "level": "Beginner"
    },
    {
      "id": "variables-facts",
      "title": "Variables & Facts",
      "summary": "Variable precedence, group_vars/host_vars, gathered facts, register and conditionals.",
      "level": "Intermediate"
    },
    {
      "id": "handlers",
      "title": "Handlers & Loops",
      "summary": "Notify handlers only on change, loops, and error handling with block/rescue.",
      "level": "Intermediate"
    },
    {
      "id": "templates",
      "title": "Jinja2 Templates",
      "summary": "Render config files from variables and facts.",
      "level": "Intermediate"
    },
    {
      "id": "roles",
      "title": "Roles & Galaxy",
      "summary": "Reusable role structure, dependencies, collections and Galaxy.",
      "level": "Intermediate"
    },
    {
      "id": "vault",
      "title": "Ansible Vault & Secrets",
      "summary": "Encrypting secrets in Git and integrating external secret stores.",
      "level": "Advanced"
    },
    {
      "id": "deploy-docker-tomcat",
      "title": "Deploying Tomcat and Docker Apps with Ansible",
      "summary": "Playbooks that install Docker, run containers and deploy WARs",
      "level": "Advanced"
    },
    {
      "id": "commands",
      "title": "Ansible Commands Cheat Sheet",
      "summary": "ansible ad-hoc, ansible-playbook flags, inventory, galaxy, vault, lint and debugging.",
      "level": "Beginner"
    }
  ],
  "redis": [
    {
      "id": "data-structures",
      "title": "Data Structures",
      "summary": "Strings, lists, hashes, sets, sorted sets, bitmaps, HyperLogLog, streams and when to use each.",
      "level": "Beginner"
    },
    {
      "id": "caching-patterns",
      "title": "Caching Patterns",
      "summary": "Cache-aside, read/write-through, write-behind, TTLs, stampede and invalidation.",
      "level": "Beginner"
    },
    {
      "id": "eviction",
      "title": "Expiry & Eviction",
      "summary": "How keys expire, maxmemory policies (LRU/LFU) and memory sizing.",
      "level": "Intermediate"
    },
    {
      "id": "persistence",
      "title": "Persistence (RDB & AOF)",
      "summary": "Snapshots vs append-only file, fsync trade-offs and recovery.",
      "level": "Intermediate"
    },
    {
      "id": "pub-sub-streams",
      "title": "Pub/Sub & Streams",
      "summary": "Fire-and-forget messaging vs durable streams with consumer groups.",
      "level": "Intermediate"
    },
    {
      "id": "replication-sentinel",
      "title": "Replication & Sentinel",
      "summary": "Primary/replica async replication and automatic failover with Sentinel.",
      "level": "Intermediate"
    },
    {
      "id": "distributed-locks",
      "title": "Distributed Locks",
      "summary": "SET NX PX locks, safe release with Lua, Redlock and fencing tokens.",
      "level": "Advanced"
    },
    {
      "id": "cluster",
      "title": "Redis Cluster",
      "summary": "16384 hash slots, sharding, MOVED redirects and hash tags.",
      "level": "Advanced"
    },
    {
      "id": "transactions-lua",
      "title": "Transactions, Pipelining & Lua",
      "summary": "MULTI/EXEC, WATCH optimistic locking, pipelining and atomic Lua scripts.",
      "level": "Advanced"
    },
    {
      "id": "memcached-vs-redis",
      "title": "Memcached vs Redis",
      "summary": "Two in-memory caches and when to pick each",
      "level": "Intermediate"
    },
    {
      "id": "commands",
      "title": "redis-cli Commands Cheat Sheet",
      "summary": "Connect, keys, strings, hashes, lists, sets, sorted sets, TTL, monitoring and admin commands.",
      "level": "Beginner"
    }
  ],
  "kafka": [
    {
      "id": "architecture",
      "title": "Architecture",
      "summary": "Brokers, topics, partitions, KRaft controllers and how clients find leaders.",
      "level": "Beginner"
    },
    {
      "id": "topics-partitions",
      "title": "Topics & Partitions",
      "summary": "Partitioning by key, ordering guarantees and choosing partition counts.",
      "level": "Beginner"
    },
    {
      "id": "producers",
      "title": "Producers",
      "summary": "Batching, acks, retries, idempotence and the partitioner.",
      "level": "Beginner"
    },
    {
      "id": "consumer-groups",
      "title": "Consumer Groups & Rebalancing",
      "summary": "How partitions are shared among consumers and what a rebalance does.",
      "level": "Intermediate"
    },
    {
      "id": "offsets",
      "title": "Offsets & Commits",
      "summary": "Committed offsets, auto vs manual commit, lag and replay.",
      "level": "Intermediate"
    },
    {
      "id": "retention-compaction",
      "title": "Retention & Log Compaction",
      "summary": "Segments, time/size retention and keeping the latest value per key.",
      "level": "Intermediate"
    },
    {
      "id": "replication-isr",
      "title": "Replication & ISR",
      "summary": "Leaders, followers, in-sync replicas, min.insync.replicas and failover.",
      "level": "Advanced"
    },
    {
      "id": "delivery-semantics",
      "title": "Delivery Semantics",
      "summary": "At-most-once, at-least-once, exactly-once with idempotence and transactions.",
      "level": "Advanced"
    },
    {
      "id": "kafka-streams",
      "title": "Kafka Streams",
      "summary": "Stream processing: KStream, KTable, joins, windows and state stores.",
      "level": "Advanced"
    },
    {
      "id": "kafka-connect",
      "title": "Kafka Connect & CDC",
      "summary": "Source/sink connectors, Debezium change data capture and schema registry.",
      "level": "Advanced"
    },
    {
      "id": "spring-kafka",
      "title": "Spring for Apache Kafka",
      "summary": "KafkaTemplate, @KafkaListener, retries, DLT and exactly-once in Spring Boot",
      "level": "Intermediate"
    },
    {
      "id": "commands",
      "title": "Kafka CLI Commands Cheat Sheet",
      "summary": "Topics, console producer/consumer, consumer groups and offset resets, configs and a local Docker setup.",
      "level": "Beginner"
    }
  ],
  "rate-limiting": [
    {
      "id": "token-bucket",
      "title": "Token Bucket",
      "summary": "Tokens refill at a fixed rate; requests spend tokens. Allows bursts up to bucket size.",
      "level": "Beginner"
    },
    {
      "id": "leaky-bucket",
      "title": "Leaky Bucket",
      "summary": "Requests queue and drain at a constant rate, smoothing bursts.",
      "level": "Beginner"
    },
    {
      "id": "fixed-window",
      "title": "Fixed Window Counter",
      "summary": "Count requests per clock window; simple but bursty at window edges.",
      "level": "Beginner"
    },
    {
      "id": "sliding-window-log",
      "title": "Sliding Window Log",
      "summary": "Store timestamps of each request for an exact rolling limit.",
      "level": "Intermediate"
    },
    {
      "id": "sliding-window-counter",
      "title": "Sliding Window Counter",
      "summary": "Weighted blend of current and previous window: accurate and cheap.",
      "level": "Intermediate"
    },
    {
      "id": "client-handling",
      "title": "Responses, Headers & Client Handling",
      "summary": "HTTP 429, Retry-After, RateLimit headers, backoff with jitter and quotas.",
      "level": "Intermediate"
    },
    {
      "id": "distributed",
      "title": "Distributed Rate Limiting",
      "summary": "Shared limits across many servers with Redis and Lua, gateways and trade-offs.",
      "level": "Advanced"
    },
    {
      "id": "commands",
      "title": "Testing Rate Limits",
      "summary": "Commands to hit, measure and verify a rate limiter: curl loops, hey, k6, and checking Redis keys.",
      "level": "Beginner"
    }
  ],
  "prometheus": [
    {
      "id": "architecture",
      "title": "Architecture & Pull Model",
      "summary": "Scraping /metrics, TSDB, service discovery and why Prometheus pulls.",
      "level": "Beginner"
    },
    {
      "id": "metric-types",
      "title": "Metric Types & Labels",
      "summary": "Counters, gauges, histograms, summaries, label design and cardinality.",
      "level": "Beginner"
    },
    {
      "id": "promql",
      "title": "PromQL",
      "summary": "Selectors, rate(), aggregation, histogram_quantile and common queries.",
      "level": "Intermediate"
    },
    {
      "id": "exporters",
      "title": "Exporters & Instrumentation",
      "summary": "node_exporter, blackbox, app client libraries and the Pushgateway.",
      "level": "Intermediate"
    },
    {
      "id": "service-discovery",
      "title": "Service Discovery & Relabeling",
      "summary": "Finding targets in Kubernetes and the cloud; relabel_configs.",
      "level": "Intermediate"
    },
    {
      "id": "alerting",
      "title": "Alerting & Alertmanager",
      "summary": "Alert rules, pending/firing, grouping, inhibition, silences and routing.",
      "level": "Intermediate"
    },
    {
      "id": "spring-micrometer",
      "title": "Spring Boot + Micrometer",
      "summary": "Expose JVM and HTTP metrics, custom metrics and SLO dashboards.",
      "level": "Intermediate"
    },
    {
      "id": "recording-rules",
      "title": "Recording Rules & Scaling",
      "summary": "Precomputed queries, federation, remote write, Thanos/Mimir.",
      "level": "Advanced"
    },
    {
      "id": "commands",
      "title": "Prometheus Commands & API Cheat Sheet",
      "summary": "Run Prometheus, promtool checks, HTTP API queries, reload, TSDB and amtool.",
      "level": "Beginner"
    }
  ],
  "grafana": [
    {
      "id": "data-sources",
      "title": "Data Sources & Architecture",
      "summary": "How Grafana queries Prometheus, Loki, Tempo, CloudWatch and SQL without storing data.",
      "level": "Beginner"
    },
    {
      "id": "dashboards-panels",
      "title": "Dashboards & Panels",
      "summary": "Panel types, queries, transformations, thresholds and dashboard design (RED/USE).",
      "level": "Beginner"
    },
    {
      "id": "variables",
      "title": "Variables & Templating",
      "summary": "Dropdowns for environment, service and pod that make one dashboard serve all.",
      "level": "Intermediate"
    },
    {
      "id": "alerting",
      "title": "Grafana Alerting",
      "summary": "Alert rules, contact points, notification policies and silences in Grafana.",
      "level": "Intermediate"
    },
    {
      "id": "loki-logs",
      "title": "Logs with Loki",
      "summary": "Label-indexed log aggregation, Promtail/Alloy and LogQL.",
      "level": "Intermediate"
    },
    {
      "id": "provisioning",
      "title": "Provisioning & Dashboards as Code",
      "summary": "Data sources and dashboards from files, Terraform and Git workflows.",
      "level": "Intermediate"
    },
    {
      "id": "tempo-traces",
      "title": "Traces with Tempo",
      "summary": "Distributed traces, OpenTelemetry, and jumping between metrics, logs and traces.",
      "level": "Advanced"
    },
    {
      "id": "commands",
      "title": "Grafana Commands & API Cheat Sheet",
      "summary": "Run Grafana, grafana-cli plugins, HTTP API for dashboards and data sources, logcli for Loki.",
      "level": "Beginner"
    }
  ],
  "testing": [
    {
      "id": "test-pyramid",
      "title": "Test Pyramid",
      "summary": "Balancing fast unit tests, focused integration tests and sparse E2E suites.",
      "level": "Beginner"
    },
    {
      "id": "unit-integration-e2e",
      "title": "Unit vs Integration vs E2E",
      "summary": "Scope, speed, flakiness, dependencies and when to write each type.",
      "level": "Beginner"
    },
    {
      "id": "junit5",
      "title": "JUnit 5 (Annotations & Parameterized)",
      "summary": "Lifecycle hooks, assertions, nested tests, @DisplayName and @ParameterizedTest.",
      "level": "Beginner"
    },
    {
      "id": "tdd",
      "title": "Test-Driven Development (TDD)",
      "summary": "Red-Green-Refactor loop, writing minimal code and designing testable APIs.",
      "level": "Beginner"
    },
    {
      "id": "mockito",
      "title": "Mockito (Mock, Spy & Verify)",
      "summary": "Stubbing dependencies, @Mock vs @Spy, verify(), ArgumentCaptor and BDDMockito.",
      "level": "Intermediate"
    },
    {
      "id": "spring-boot-testing",
      "title": "Spring Boot Testing & MockMvc",
      "summary": "@SpringBootTest, @WebMvcTest, @DataJpaTest, @MockitoBean and MockMvc slices.",
      "level": "Intermediate"
    },
    {
      "id": "testcontainers",
      "title": "Testcontainers",
      "summary": "Throwaway real Docker containers (Postgres, Redis, Kafka) in integration tests.",
      "level": "Intermediate"
    },
    {
      "id": "jacoco-coverage",
      "title": "Code Coverage with JaCoCo",
      "summary": "Line vs branch coverage, Maven plugin setup, HTML reports and CI gates.",
      "level": "Intermediate"
    },
    {
      "id": "contract-chaos-testing",
      "title": "Contract Testing (Pact) & Chaos Testing",
      "summary": "Verify API contracts between microservices without fragile E2E environments, plus fault injection.",
      "level": "Advanced"
    },
    {
      "id": "commands",
      "title": "Testing Commands Cheat Sheet",
      "summary": "mvn test, single test/method filters, Surefire vs Failsafe, debug and coverage flags.",
      "level": "Beginner"
    }
  ],
  "security": [
    {
      "id": "authn-vs-authz",
      "title": "Authentication vs Authorization",
      "summary": "Verifying identity (401) vs checking permissions (403); RBAC and ABAC.",
      "level": "Beginner"
    },
    {
      "id": "sessions-vs-tokens",
      "title": "Sessions vs Tokens",
      "summary": "Stateful server-side sessions in Redis vs stateless signed bearer tokens.",
      "level": "Beginner"
    },
    {
      "id": "hashing-vs-encryption",
      "title": "Hashing vs Encryption",
      "summary": "One-way salted hashing (BCrypt/Argon2) vs symmetric (AES) and asymmetric (RSA) encryption.",
      "level": "Beginner"
    },
    {
      "id": "https-tls",
      "title": "HTTPS & TLS Handshake",
      "summary": "Certificates, chain of trust, TLS 1.3 1-RTT handshake and symmetric session keys.",
      "level": "Beginner"
    },
    {
      "id": "cors",
      "title": "CORS",
      "summary": "Same-Origin Policy, Access-Control-Allow-* headers, preflight OPTIONS and credentials.",
      "level": "Beginner"
    },
    {
      "id": "jwt",
      "title": "JWT (Structure, Signing & Refresh)",
      "summary": "Header, payload, signature, HS256 vs RS256, short-lived access tokens and refresh rotation.",
      "level": "Intermediate"
    },
    {
      "id": "spring-security",
      "title": "Spring Security & JWT Setup",
      "summary": "SecurityFilterChain, UserDetailsService, BCrypt, @PreAuthorize and JWT filter.",
      "level": "Intermediate"
    },
    {
      "id": "oauth2-oidc",
      "title": "OAuth2 & OpenID Connect",
      "summary": "Authorization Code + PKCE, Client Credentials, ID tokens vs access tokens.",
      "level": "Advanced"
    },
    {
      "id": "owasp-top-10",
      "title": "OWASP Top 10 & Fixes",
      "summary": "SQL injection, XSS, CSRF, broken access control, SSRF and concrete defenses.",
      "level": "Advanced"
    },
    {
      "id": "secrets-management",
      "title": "Secrets Management",
      "summary": "Environment variables, Vault, AWS Secrets Manager, rotation and keeping secrets out of Git.",
      "level": "Advanced"
    },
    {
      "id": "burp-suite",
      "title": "Burp Suite Basics",
      "summary": "Intercept, inspect and replay web traffic to find security bugs",
      "level": "Intermediate"
    }
  ],
  "api-design": [
    {
      "id": "rest-principles",
      "title": "REST Principles & Naming",
      "summary": "Resources as plural nouns, statelessness, uniform interface, nesting and HATEOAS.",
      "level": "Beginner"
    },
    {
      "id": "http-methods-status",
      "title": "HTTP Methods & Status Codes",
      "summary": "GET, POST, PUT, PATCH, DELETE; safe vs idempotent; 2xx, 3xx, 4xx and 5xx semantics.",
      "level": "Beginner"
    },
    {
      "id": "pagination",
      "title": "Pagination (Offset vs Cursor)",
      "summary": "LIMIT/OFFSET drift vs fast, consistent keyset/cursor pagination.",
      "level": "Beginner"
    },
    {
      "id": "filtering-sorting",
      "title": "Filtering & Sorting",
      "summary": "Query parameters, operators, multi-field sorting, sparse fieldsets and indexing.",
      "level": "Beginner"
    },
    {
      "id": "versioning",
      "title": "API Versioning",
      "summary": "URI (/v1), header, query param and content negotiation; backward compatibility.",
      "level": "Beginner"
    },
    {
      "id": "error-responses",
      "title": "Error Response Format",
      "summary": "Consistent RFC 9457 / 7807 ProblemDetail payloads with correlation IDs and field errors.",
      "level": "Beginner"
    },
    {
      "id": "openapi-swagger",
      "title": "OpenAPI & Swagger",
      "summary": "Contract-first specs, springdoc-openapi, interactive docs and client SDK generation.",
      "level": "Beginner"
    },
    {
      "id": "idempotency",
      "title": "Idempotency & Keys",
      "summary": "Preventing duplicate payments/orders on retries with Idempotency-Key headers.",
      "level": "Intermediate"
    },
    {
      "id": "graphql",
      "title": "GraphQL Basics",
      "summary": "Schema, queries, mutations, resolvers, over/under-fetching and the N+1 DataLoader fix.",
      "level": "Intermediate"
    },
    {
      "id": "api-gateway",
      "title": "API Gateway",
      "summary": "Single entry point for routing, auth, rate limiting, TLS termination and BFFs.",
      "level": "Intermediate"
    },
    {
      "id": "grpc-protobuf",
      "title": "gRPC & Protobuf Basics",
      "summary": "Binary framing over HTTP/2, .proto schemas, unary/streaming RPCs and deadlines.",
      "level": "Advanced"
    },
    {
      "id": "rest-graphql-grpc",
      "title": "REST vs GraphQL vs gRPC",
      "summary": "Comparing payload size, caching, typing, browser support and ideal use cases.",
      "level": "Advanced"
    }
  ],
  "nosql": [
    {
      "id": "sql-vs-nosql-cap",
      "title": "SQL vs NoSQL & CAP Theorem",
      "summary": "Schema, joins, ACID vs BASE, CAP during partitions and PACELC.",
      "level": "Beginner"
    },
    {
      "id": "store-types",
      "title": "NoSQL Store Types",
      "summary": "Key-value, document, wide-column and graph stores side by side.",
      "level": "Beginner"
    },
    {
      "id": "when-to-pick",
      "title": "Choosing the Right Database",
      "summary": "Decision framework matching access patterns, scale, consistency and team familiarity.",
      "level": "Beginner"
    },
    {
      "id": "mongodb",
      "title": "MongoDB & Spring Data",
      "summary": "BSON documents, CRUD, compound indexes, aggregation pipelines and embedding vs referencing.",
      "level": "Intermediate"
    },
    {
      "id": "cassandra",
      "title": "Cassandra & Data Modeling",
      "summary": "Partition keys, clustering columns, query-first modeling, LSM trees and tunable consistency.",
      "level": "Advanced"
    }
  ],
  "linux": [
    {
      "id": "filesystem-navigation",
      "title": "File System & Navigation",
      "summary": "FHS layout (/, /etc, /var, /opt, /proc), pwd, ls, cd, cp, mv, rm and symlinks.",
      "level": "Beginner"
    },
    {
      "id": "text-commands",
      "title": "File & Text Commands",
      "summary": "Piping grep, find, awk, sed, sort, uniq, cut, head, tail and xargs.",
      "level": "Beginner"
    },
    {
      "id": "permissions-ownership",
      "title": "Permissions & Ownership",
      "summary": "rwx bits, octal chmod (755/644/600), chown, umask, sudo and SUID.",
      "level": "Beginner"
    },
    {
      "id": "processes-signals",
      "title": "Processes & Signals",
      "summary": "ps, top/htop, lsof, SIGTERM vs SIGKILL, kill, jobs, bg/fg and nohup.",
      "level": "Beginner"
    },
    {
      "id": "networking-commands",
      "title": "Networking Commands",
      "summary": "curl, ss/netstat, ping, dig, traceroute, nc, ip addr and testing ports.",
      "level": "Beginner"
    },
    {
      "id": "package-management",
      "title": "Package Management",
      "summary": "apt, dnf/yum, apk, updating repos, installing pinned versions and cleanup.",
      "level": "Beginner"
    },
    {
      "id": "reading-logs",
      "title": "Reading & Inspecting Logs",
      "summary": "/var/log, tail -f, less, zgrep, journalctl filters and logrotate.",
      "level": "Beginner"
    },
    {
      "id": "systemd-services",
      "title": "systemd Services",
      "summary": "Writing unit files, systemctl start/enable/status/restart and journalctl.",
      "level": "Intermediate"
    },
    {
      "id": "cron-jobs",
      "title": "Cron Jobs & Scheduling",
      "summary": "Crontab syntax (min hour dom mon dow), crontab -e, logging output and pitfalls.",
      "level": "Intermediate"
    },
    {
      "id": "ssh-scp",
      "title": "SSH & SCP",
      "summary": "Key-based login, ssh-keygen, ~/.ssh/config, scp, rsync and port forwarding.",
      "level": "Intermediate"
    },
    {
      "id": "bash-scripting",
      "title": "Bash Scripting Basics",
      "summary": "Shebang, set -euo pipefail, variables, quoting, conditionals, loops and functions.",
      "level": "Intermediate"
    },
    {
      "id": "storage-lvm-inodes",
      "title": "Disk, Mounts, LVM & Inodes",
      "summary": "Grow a full EBS volume live with LVM, check mounts in /etc/fstab and spot inode exhaustion.",
      "level": "Intermediate"
    },
    {
      "id": "firewalls-hardening",
      "title": "Firewalls (ufw/nftables) & SSH Hardening",
      "summary": "Lock down ports with ufw/iptables, stop brute force with fail2ban and harden sshd.",
      "level": "Intermediate"
    },
    {
      "id": "perf-triage-use",
      "title": "Linux Performance Triage (USE Method)",
      "summary": "Diagnose CPU, RAM, disk and network stalls in 60 seconds with vmstat, iostat, strace and dmesg.",
      "level": "Advanced"
    }
  ],
  "logging": [
    {
      "id": "three-pillars",
      "title": "Three Pillars of Observability",
      "summary": "How logs, metrics and distributed traces complement each other during incidents.",
      "level": "Beginner"
    },
    {
      "id": "log-levels",
      "title": "Log Levels & Best Practices",
      "summary": "TRACE, DEBUG, INFO, WARN, ERROR; what to log, PII scrubbing and sampling.",
      "level": "Beginner"
    },
    {
      "id": "structured-logging",
      "title": "Structured Logging (SLF4J & MDC)",
      "summary": "JSON logs with Logback/Logstash encoder and propagating traceId via MDC.",
      "level": "Intermediate"
    },
    {
      "id": "elk-efk",
      "title": "ELK / EFK Stack",
      "summary": "Elasticsearch, Logstash/Fluentd/Fluent Bit, Kibana and indexing lifecycle.",
      "level": "Intermediate"
    },
    {
      "id": "actuator-micrometer",
      "title": "Spring Boot Actuator & Micrometer",
      "summary": "/actuator/health, /prometheus, counters/timers/gauges and linking to Prometheus.",
      "level": "Intermediate"
    },
    {
      "id": "distributed-tracing",
      "title": "Distributed Tracing (OTel)",
      "summary": "OpenTelemetry SDK/Collector, trace & span IDs, W3C traceparent, Jaeger and Zipkin.",
      "level": "Advanced"
    },
    {
      "id": "alerting-sli-slo-sla",
      "title": "Alerting & SLI / SLO / SLA",
      "summary": "SLI vs SLO vs SLA, error budgets, burn-rate alerts and avoiding alert fatigue.",
      "level": "Advanced"
    }
  ],
  "interview-prep": [
    {
      "id": "behavioral-star",
      "title": "Behavioral Questions & STAR",
      "summary": "Situation, Task, Action, Result framework with concrete engineering sample answers.",
      "level": "Beginner"
    },
    {
      "id": "intro-project-templates",
      "title": "Intro & Project Templates",
      "summary": "60-second 'Tell me about yourself' script and deep-dive project walkthroughs.",
      "level": "Beginner"
    },
    {
      "id": "java-spring-questions",
      "title": "Java & Spring Top Questions",
      "summary": "The 30 questions asked most in backend rounds, with short answers",
      "level": "Intermediate"
    },
    {
      "id": "resume-project-pitch",
      "title": "Resume & Project Pitch",
      "summary": "One-page resume that gets calls, and a 2-minute project story that holds up to deep questions",
      "level": "Beginner"
    },
    {
      "id": "hr-salary-rounds",
      "title": "HR & Salary Rounds",
      "summary": "Notice period, expected CTC, counter offers and the questions that trip people up",
      "level": "Beginner"
    },
    {
      "id": "revision-cheatsheets",
      "title": "One-Page Revision Cheatsheets",
      "summary": "Compact one-screen revision summary for every single topic in this site.",
      "level": "Beginner"
    },
    {
      "id": "revision-checklist",
      "title": "Revision Checklist Tracker",
      "summary": "Interactive checklist tracking every revised topic and lesson, saved in localStorage.",
      "level": "Beginner"
    },
    {
      "id": "lld-hld-approach",
      "title": "Approaching LLD & HLD Rounds",
      "summary": "Time-boxed 45-minute checklists for object-oriented and distributed system rounds.",
      "level": "Advanced"
    }
  ],
  "jpa-hibernate": [
    {
      "id": "entity-lifecycle",
      "title": "Entity Lifecycle & Persistence Context",
      "summary": "Transient, managed, detached, removed; persist vs merge",
      "level": "Beginner"
    },
    {
      "id": "mappings-relationships",
      "title": "Entity Mappings & Relationships",
      "summary": "OneToMany, ManyToOne, ManyToMany, owning side, cascade",
      "level": "Beginner"
    },
    {
      "id": "dirty-checking-flush",
      "title": "Dirty Checking & Flush",
      "summary": "Why no save() is needed and when SQL is really sent",
      "level": "Intermediate"
    },
    {
      "id": "lazy-vs-eager",
      "title": "Lazy vs Eager Loading",
      "summary": "Proxies, defaults, LazyInitializationException and fetch plans",
      "level": "Intermediate"
    },
    {
      "id": "n-plus-one",
      "title": "The N+1 Problem",
      "summary": "Spot it in the SQL log and fix it with JOIN FETCH, entity graphs, batching",
      "level": "Intermediate"
    },
    {
      "id": "caching-levels",
      "title": "First-Level, Second-Level & Query Cache",
      "summary": "Per-session cache, shared Ehcache cache, query cache and staleness",
      "level": "Intermediate"
    },
    {
      "id": "transaction-propagation",
      "title": "@Transactional Propagation & Isolation",
      "summary": "REQUIRED vs REQUIRES_NEW, NESTED, rollback rules, self-invocation",
      "level": "Advanced"
    }
  ],
  "spring-cloud": [
    {
      "id": "eureka",
      "title": "Service Discovery with Eureka",
      "summary": "Register, heartbeat, discover and load balance by service name",
      "level": "Beginner"
    },
    {
      "id": "openfeign",
      "title": "OpenFeign Declarative Clients",
      "summary": "Interfaces become HTTP clients with timeouts, error decoders, fallbacks",
      "level": "Beginner"
    },
    {
      "id": "config-server",
      "title": "Spring Cloud Config Server",
      "summary": "Git-backed config per app and profile, refresh and Cloud Bus",
      "level": "Intermediate"
    },
    {
      "id": "gateway",
      "title": "Spring Cloud Gateway",
      "summary": "Routes, predicates, filters, JWT at the edge and Redis rate limiting",
      "level": "Intermediate"
    },
    {
      "id": "circuit-breaker",
      "title": "Resilience4j Circuit Breaker",
      "summary": "Closed, open, half-open, thresholds, fallbacks and monitoring",
      "level": "Intermediate"
    },
    {
      "id": "retry-ratelimiter-bulkhead",
      "title": "Resilience4j Retry, Rate Limiter, Bulkhead & TimeLimiter",
      "summary": "Handle blips, slow calls, partner limits and thread isolation",
      "level": "Advanced"
    }
  ],
  "rabbitmq": [
    {
      "id": "architecture-exchanges",
      "title": "Architecture and Exchanges",
      "summary": "Producer, exchange, binding, queue, consumer; direct, fanout, topic and headers exchanges",
      "level": "Beginner"
    },
    {
      "id": "queues-acks-prefetch",
      "title": "Queues, Acks and Prefetch",
      "summary": "Durable queues, persistent messages, manual acks, nack, requeue and prefetch",
      "level": "Intermediate"
    },
    {
      "id": "dead-letter-retry",
      "title": "Dead Letters and Retries",
      "summary": "DLX, TTL retry queues, poison messages and parking lots",
      "level": "Intermediate"
    },
    {
      "id": "spring-amqp",
      "title": "Spring AMQP",
      "summary": "RabbitTemplate, @RabbitListener, JSON converters, retry and publisher confirms",
      "level": "Intermediate"
    },
    {
      "id": "rabbitmq-vs-kafka",
      "title": "RabbitMQ vs Kafka",
      "summary": "Smart broker vs log, ordering, replay, throughput and when to pick each",
      "level": "Intermediate"
    },
    {
      "id": "commands",
      "title": "RabbitMQ Commands",
      "summary": "Docker setup, rabbitmqctl, rabbitmqadmin and management API",
      "level": "Beginner"
    }
  ],
  "elasticsearch": [
    {
      "id": "inverted-index",
      "title": "Inverted Index and Relevance",
      "summary": "Terms to documents, BM25 scoring and why search beats LIKE",
      "level": "Beginner"
    },
    {
      "id": "mappings-analyzers",
      "title": "Mappings and Analyzers",
      "summary": "text vs keyword, tokenizers, filters, english analyzer and explicit mappings",
      "level": "Intermediate"
    },
    {
      "id": "query-dsl",
      "title": "Query DSL",
      "summary": "match, term, bool, range, filters vs queries, aggregations and pagination",
      "level": "Intermediate"
    },
    {
      "id": "spring-data-elasticsearch",
      "title": "Spring Data Elasticsearch",
      "summary": "@Document entities, repositories, native queries and syncing from the database",
      "level": "Intermediate"
    },
    {
      "id": "shards-replicas",
      "title": "Shards and Replicas",
      "summary": "Primary and replica shards, routing, cluster health and sizing",
      "level": "Advanced"
    },
    {
      "id": "commands",
      "title": "Elasticsearch Commands",
      "summary": "Docker setup, index, search, _cat APIs, reindex and aliases",
      "level": "Beginner"
    }
  ],
  "lld-problems": [
    {
      "id": "stack-overflow",
      "title": "Design Stack Overflow",
      "summary": "Questions, answers, one vote per user, accepted answers, reputation",
      "level": "Beginner"
    },
    {
      "id": "vending-machine",
      "title": "Design a Vending Machine",
      "summary": "State pattern, sold out, change with fewest coins",
      "level": "Beginner"
    },
    {
      "id": "logging-framework",
      "title": "Design a Logging Framework",
      "summary": "Levels, appenders, formatters, async writing, lazy messages",
      "level": "Beginner"
    },
    {
      "id": "traffic-signal",
      "title": "Design a Traffic Signal Control System",
      "summary": "Signal states, no conflicting greens, adaptive timing, emergency",
      "level": "Beginner"
    },
    {
      "id": "coffee-vending-machine",
      "title": "Design a Coffee Vending Machine",
      "summary": "Recipes, Decorator add-ons, all-or-nothing ingredients, alerts",
      "level": "Beginner"
    },
    {
      "id": "task-management",
      "title": "Design a Task Management System",
      "summary": "Workflow rules, assignment, notifications, search, history",
      "level": "Beginner"
    },
    {
      "id": "atm",
      "title": "Design an ATM",
      "summary": "Card and PIN states, note dispensing chain, debit then dispense",
      "level": "Intermediate"
    },
    {
      "id": "linkedin",
      "title": "Design LinkedIn",
      "summary": "Connection graph, degrees, mutuals, suggestions, jobs",
      "level": "Intermediate"
    },
    {
      "id": "lru-cache",
      "title": "Design an LRU Cache",
      "summary": "HashMap + doubly linked list, O(1), LinkedHashMap, thread safety",
      "level": "Intermediate"
    },
    {
      "id": "tic-tac-toe",
      "title": "Design Tic Tac Toe",
      "summary": "n x n board, O(1) win check, undo, bot strategy",
      "level": "Intermediate"
    },
    {
      "id": "pub-sub",
      "title": "Design a Pub Sub System",
      "summary": "Topics, offsets, per-subscriber threads, at-least-once",
      "level": "Intermediate"
    },
    {
      "id": "elevator",
      "title": "Design an Elevator System",
      "summary": "Dispatcher cost, LOOK scheduling, states, a thread per car",
      "level": "Intermediate"
    },
    {
      "id": "car-rental",
      "title": "Design a Car Rental System",
      "summary": "Date overlap, reservations under lock, pricing strategy",
      "level": "Intermediate"
    },
    {
      "id": "online-auction",
      "title": "Design an Online Auction System",
      "summary": "Atomic highest bid, outbid alerts, auto-close, anti-sniping",
      "level": "Intermediate"
    },
    {
      "id": "hotel-management",
      "title": "Design a Hotel Management System",
      "summary": "Per-night availability, check-in/out, charges and invoice",
      "level": "Intermediate"
    },
    {
      "id": "digital-wallet",
      "title": "Design a Digital Wallet Service",
      "summary": "Transfers with lock ordering, BigDecimal, idempotent requests",
      "level": "Intermediate"
    },
    {
      "id": "airline-management",
      "title": "Design an Airline Management System",
      "summary": "Flight vs instance, seat holds with expiry, PNR, dynamic fares",
      "level": "Intermediate"
    },
    {
      "id": "library-management",
      "title": "Design a Library Management System",
      "summary": "Book vs copy, loans, fines, reservation queue",
      "level": "Intermediate"
    },
    {
      "id": "facebook",
      "title": "Design a Social Network like Facebook",
      "summary": "Friends, privacy rule, reactions, feed merge, notifications",
      "level": "Intermediate"
    },
    {
      "id": "restaurant-management",
      "title": "Design a Restaurant Management System",
      "summary": "Tables, kitchen commands, item status, GST bill, split",
      "level": "Intermediate"
    },
    {
      "id": "concert-ticket-booking",
      "title": "Design a Concert Ticket Booking System",
      "summary": "CAS seat holds, expiry sweeper, multi-seat, general admission",
      "level": "Intermediate"
    },
    {
      "id": "cricinfo",
      "title": "Design CricInfo",
      "summary": "Match, innings, overs, balls, extras, live scorecard observers",
      "level": "Advanced"
    },
    {
      "id": "splitwise",
      "title": "Design Splitwise",
      "summary": "Split strategies, net balances, simplify debts greedily",
      "level": "Advanced"
    },
    {
      "id": "chess",
      "title": "Design a Chess Game",
      "summary": "Piece polymorphism, path checks, king safety, checkmate",
      "level": "Advanced"
    },
    {
      "id": "snake-and-ladder",
      "title": "Design a Snake and Ladder Game",
      "summary": "Jumps map, turn queue, injectable dice, exact finish",
      "level": "Advanced"
    },
    {
      "id": "ride-sharing",
      "title": "Design a Ride-Sharing Service like Uber (LLD)",
      "summary": "Matching and fare strategies, atomic driver reserve, ride states",
      "level": "Advanced"
    },
    {
      "id": "course-registration",
      "title": "Design a Course Registration System",
      "summary": "Prerequisites, clashes, credit limit, capacity, waitlist",
      "level": "Advanced"
    },
    {
      "id": "movie-ticket-booking",
      "title": "Design a Movie Ticket Booking System (LLD)",
      "summary": "Show-level seats, lock provider with TTL, booking states",
      "level": "Advanced"
    }
  ],
  "dsa-arrays-hashing": [
    {
      "id": "two-sum",
      "title": "Two Sum",
      "summary": "Find two indices whose values add up to a target, in one pass with a HashMap",
      "level": "Beginner",
      "blind75": true,
      "lc": 1
    },
    {
      "id": "contains-duplicate",
      "title": "Contains Duplicate",
      "summary": "Detect any repeated value with a HashSet in one pass",
      "level": "Beginner",
      "blind75": true,
      "lc": 217
    },
    {
      "id": "valid-anagram",
      "title": "Valid Anagram",
      "summary": "Check two strings have the same letter counts with an int[26]",
      "level": "Beginner",
      "blind75": true,
      "lc": 242
    },
    {
      "id": "majority-element",
      "title": "Majority Element",
      "summary": "Find the element appearing more than n/2 times with Boyer-Moore voting",
      "level": "Beginner",
      "lc": 169
    },
    {
      "id": "good-pairs-i",
      "title": "Find the Number of Good Pairs I",
      "summary": "Small input: check every pair (i, j) for nums1[i] % (nums2[j] * k) == 0",
      "level": "Beginner",
      "lc": 3162
    },
    {
      "id": "group-anagrams",
      "title": "Group Anagrams",
      "summary": "Group words by a canonical key (sorted letters or letter counts)",
      "level": "Intermediate",
      "blind75": true,
      "lc": 49
    },
    {
      "id": "top-k-frequent",
      "title": "Top K Frequent Elements",
      "summary": "Count with a HashMap, then bucket sort by frequency for O(n)",
      "level": "Intermediate",
      "blind75": true,
      "lc": 347
    },
    {
      "id": "product-except-self",
      "title": "Product of Array Except Self",
      "summary": "Prefix and suffix products without division, O(1) extra space",
      "level": "Intermediate",
      "blind75": true,
      "lc": 238
    },
    {
      "id": "valid-sudoku",
      "title": "Valid Sudoku",
      "summary": "Check rows, columns and 3×3 boxes for repeats with HashSets",
      "level": "Intermediate",
      "lc": 36
    },
    {
      "id": "longest-consecutive",
      "title": "Longest Consecutive Sequence",
      "summary": "Use a HashSet and only start counting at sequence starts, O(n)",
      "level": "Intermediate",
      "blind75": true,
      "lc": 128
    },
    {
      "id": "encode-decode-strings",
      "title": "Encode and Decode Strings",
      "summary": "Length-prefix each string so any characters, even the delimiter, survive",
      "level": "Intermediate",
      "blind75": true,
      "lc": 271
    },
    {
      "id": "sort-colors",
      "title": "Sort Colors (Dutch National Flag)",
      "summary": "Three pointers partition 0s, 1s and 2s in one pass",
      "level": "Intermediate",
      "lc": 75
    },
    {
      "id": "next-permutation",
      "title": "Next Permutation",
      "summary": "Find the pivot, swap with the next larger from the right, reverse the suffix",
      "level": "Intermediate",
      "lc": 31
    },
    {
      "id": "good-pairs-ii",
      "title": "Find the Number of Good Pairs II",
      "summary": "Count nums1[i]/k values, then for each distinct nums2 value walk its multiples",
      "level": "Intermediate",
      "lc": 3164
    },
    {
      "id": "min-array-changes",
      "title": "Minimum Array Changes to Make Differences Equal",
      "summary": "Per mirror pair, X costs 0, 1 or 2 changes; count with a frequency array and prefix sums",
      "level": "Intermediate",
      "lc": 3224
    }
  ],
  "dsa-two-pointers": [
    {
      "id": "valid-palindrome",
      "title": "Valid Palindrome",
      "summary": "Compare characters from both ends, skipping non-alphanumerics",
      "level": "Beginner",
      "blind75": true,
      "lc": 125
    },
    {
      "id": "remove-duplicates-sorted",
      "title": "Remove Duplicates from Sorted Array",
      "summary": "Slow writer and fast reader keep one copy of each value in place",
      "level": "Beginner",
      "lc": 26
    },
    {
      "id": "move-zeroes",
      "title": "Move Zeroes",
      "summary": "Shift non-zeros forward with a write pointer, keeping their order",
      "level": "Beginner",
      "lc": 283
    },
    {
      "id": "merge-sorted-array",
      "title": "Merge Sorted Array",
      "summary": "Fill nums1 from the back, taking the larger tail each time",
      "level": "Beginner",
      "lc": 88
    },
    {
      "id": "squares-sorted-array",
      "title": "Squares of a Sorted Array",
      "summary": "The largest square is at one of the two ends; fill the result from the back",
      "level": "Beginner",
      "lc": 977
    },
    {
      "id": "two-sum-ii",
      "title": "Two Sum II (Sorted Input)",
      "summary": "Opposite-end pointers find the pair in O(n) with O(1) space",
      "level": "Intermediate",
      "lc": 167
    },
    {
      "id": "three-sum",
      "title": "3Sum",
      "summary": "Sort, fix one number, two-pointer the rest, skip duplicates",
      "level": "Intermediate",
      "blind75": true,
      "lc": 15
    },
    {
      "id": "container-most-water",
      "title": "Container With Most Water",
      "summary": "Start wide and always move the shorter wall inwards",
      "level": "Intermediate",
      "blind75": true,
      "lc": 11
    },
    {
      "id": "trapping-rain-water",
      "title": "Trapping Rain Water",
      "summary": "Two pointers with running left and right maximums",
      "level": "Advanced",
      "lc": 42
    }
  ],
  "dsa-sliding-window": [
    {
      "id": "best-time-stock",
      "title": "Best Time to Buy and Sell Stock",
      "summary": "Track the cheapest day so far and the best profit selling today",
      "level": "Beginner",
      "blind75": true,
      "lc": 121
    },
    {
      "id": "max-average-subarray",
      "title": "Maximum Average Subarray I",
      "summary": "Fixed window of size k: add the new element, drop the old one",
      "level": "Beginner",
      "lc": 643
    },
    {
      "id": "longest-substring-no-repeat",
      "title": "Longest Substring Without Repeating Characters",
      "summary": "Grow right; when a char repeats, jump left past its last index",
      "level": "Intermediate",
      "blind75": true,
      "lc": 3
    },
    {
      "id": "longest-repeating-replacement",
      "title": "Longest Repeating Character Replacement",
      "summary": "Window is valid while length - maxCount <= k",
      "level": "Intermediate",
      "blind75": true,
      "lc": 424
    },
    {
      "id": "permutation-in-string",
      "title": "Permutation in String",
      "summary": "Fixed window of size |s1| with matching letter counts",
      "level": "Intermediate",
      "lc": 567
    },
    {
      "id": "max-consecutive-ones-iii",
      "title": "Max Consecutive Ones III",
      "summary": "Longest window with at most k zeros",
      "level": "Intermediate",
      "lc": 1004
    },
    {
      "id": "max-vowels-substring",
      "title": "Maximum Number of Vowels in a Substring of Given Length",
      "summary": "Fixed window of size k: count vowels entering and leaving",
      "level": "Intermediate",
      "lc": 1456
    },
    {
      "id": "min-size-subarray-sum",
      "title": "Minimum Size Subarray Sum",
      "summary": "Grow the right edge until sum ≥ target, then shrink from the left",
      "level": "Intermediate",
      "lc": 209
    },
    {
      "id": "find-all-anagrams",
      "title": "Find All Anagrams in a String",
      "summary": "Fixed window of len(p) with letter counts; record every start where counts match",
      "level": "Intermediate",
      "lc": 438
    },
    {
      "id": "minimum-window-substring",
      "title": "Minimum Window Substring",
      "summary": "Grow until all needed chars are covered, then shrink to the smallest valid window",
      "level": "Advanced",
      "blind75": true,
      "lc": 76
    },
    {
      "id": "sliding-window-maximum",
      "title": "Sliding Window Maximum",
      "summary": "Monotonic deque keeps candidate maximums in decreasing order",
      "level": "Advanced",
      "lc": 239
    }
  ],
  "dsa-prefix-kadane": [
    {
      "id": "range-sum-query",
      "title": "Range Sum Query - Immutable",
      "summary": "Build prefix sums once, answer each query in O(1)",
      "level": "Beginner",
      "lc": 303
    },
    {
      "id": "running-sum",
      "title": "Running Sum of 1D Array",
      "summary": "Each value becomes itself plus the running total before it",
      "level": "Beginner",
      "lc": 1480
    },
    {
      "id": "find-pivot-index",
      "title": "Find Pivot Index",
      "summary": "left sum == total - left sum - nums[i] at the pivot",
      "level": "Beginner",
      "lc": 724
    },
    {
      "id": "maximum-subarray",
      "title": "Maximum Subarray",
      "summary": "Kadane: extend the running sum or restart at the current element",
      "level": "Intermediate",
      "blind75": true,
      "lc": 53
    },
    {
      "id": "maximum-product-subarray",
      "title": "Maximum Product Subarray",
      "summary": "Track both max and min product ending here, because a negative flips them",
      "level": "Intermediate",
      "blind75": true,
      "lc": 152
    },
    {
      "id": "subarray-sum-equals-k",
      "title": "Subarray Sum Equals K",
      "summary": "Count earlier prefix sums equal to current - k with a HashMap",
      "level": "Intermediate",
      "lc": 560
    },
    {
      "id": "contiguous-array",
      "title": "Contiguous Array",
      "summary": "Turn 0 into -1, then find the longest subarray with sum 0",
      "level": "Intermediate",
      "lc": 525
    }
  ],
  "dsa-stack": [
    {
      "id": "valid-parentheses",
      "title": "Valid Parentheses",
      "summary": "Push openers, pop and match on each closer",
      "level": "Beginner",
      "blind75": true,
      "lc": 20
    },
    {
      "id": "next-greater-element",
      "title": "Next Greater Element I",
      "summary": "Monotonic stack over nums2, then look up each nums1 value in a map",
      "level": "Beginner",
      "lc": 496
    },
    {
      "id": "queue-using-stacks",
      "title": "Implement Queue using Stacks",
      "summary": "Push into an in-stack; pop from an out-stack, refilling it only when empty",
      "level": "Beginner",
      "lc": 232
    },
    {
      "id": "stack-using-queues",
      "title": "Implement Stack using Queues",
      "summary": "After each push, rotate the queue so the newest element is at the front",
      "level": "Beginner",
      "lc": 225
    },
    {
      "id": "min-stack",
      "title": "Min Stack",
      "summary": "Store the minimum so far alongside each value",
      "level": "Intermediate",
      "lc": 155
    },
    {
      "id": "evaluate-rpn",
      "title": "Evaluate Reverse Polish Notation",
      "summary": "Push numbers, pop two on each operator",
      "level": "Intermediate",
      "lc": 150
    },
    {
      "id": "generate-parentheses",
      "title": "Generate Parentheses",
      "summary": "Backtrack: add '(' while open < n, add ')' while close < open",
      "level": "Intermediate",
      "lc": 22
    },
    {
      "id": "daily-temperatures",
      "title": "Daily Temperatures",
      "summary": "Monotonic decreasing stack of indices waiting for a warmer day",
      "level": "Intermediate",
      "lc": 739
    },
    {
      "id": "car-fleet",
      "title": "Car Fleet",
      "summary": "Sort by position, compare arrival times from the front",
      "level": "Intermediate",
      "lc": 853
    },
    {
      "id": "largest-rectangle-histogram",
      "title": "Largest Rectangle in Histogram",
      "summary": "Increasing stack; a shorter bar closes rectangles of taller bars",
      "level": "Advanced",
      "lc": 84
    }
  ],
  "dsa-binary-search": [
    {
      "id": "binary-search",
      "title": "Binary Search",
      "summary": "Classic lo/hi/mid search on a sorted array",
      "level": "Beginner",
      "lc": 704
    },
    {
      "id": "search-insert-position",
      "title": "Search Insert Position",
      "summary": "Lower bound: the first index whose value is >= target",
      "level": "Beginner",
      "lc": 35
    },
    {
      "id": "first-bad-version",
      "title": "First Bad Version",
      "summary": "Binary search for the first true in a false...false true...true sequence",
      "level": "Beginner",
      "lc": 278
    },
    {
      "id": "search-2d-matrix",
      "title": "Search a 2D Matrix",
      "summary": "Treat the matrix as one sorted array of m·n elements",
      "level": "Intermediate",
      "lc": 74
    },
    {
      "id": "koko-eating-bananas",
      "title": "Koko Eating Bananas",
      "summary": "Binary search the eating speed with an hours check",
      "level": "Intermediate",
      "lc": 875
    },
    {
      "id": "find-min-rotated",
      "title": "Find Minimum in Rotated Sorted Array",
      "summary": "Compare mid with hi to find which half holds the drop",
      "level": "Intermediate",
      "blind75": true,
      "lc": 153
    },
    {
      "id": "search-rotated",
      "title": "Search in Rotated Sorted Array",
      "summary": "One half is always sorted; check if target is inside it",
      "level": "Intermediate",
      "blind75": true,
      "lc": 33
    },
    {
      "id": "time-based-key-value",
      "title": "Time Based Key-Value Store",
      "summary": "Per key, binary search the latest timestamp <= t (or use TreeMap.floorEntry)",
      "level": "Intermediate",
      "lc": 981
    },
    {
      "id": "first-last-position",
      "title": "Find First and Last Position of Element",
      "summary": "Two lower-bound searches: for target and for target + 1",
      "level": "Intermediate",
      "lc": 34
    },
    {
      "id": "median-two-sorted",
      "title": "Median of Two Sorted Arrays",
      "summary": "Binary search a partition of the smaller array",
      "level": "Advanced",
      "lc": 4
    }
  ],
  "dsa-linked-list": [
    {
      "id": "reverse-linked-list",
      "title": "Reverse Linked List",
      "summary": "prev / cur / next pointer swap in one pass",
      "level": "Beginner",
      "blind75": true,
      "lc": 206
    },
    {
      "id": "merge-two-sorted-lists",
      "title": "Merge Two Sorted Lists",
      "summary": "Dummy head, attach the smaller node each step",
      "level": "Beginner",
      "blind75": true,
      "lc": 21
    },
    {
      "id": "linked-list-cycle",
      "title": "Linked List Cycle",
      "summary": "Floyd's tortoise and hare: they meet only if there is a cycle",
      "level": "Beginner",
      "blind75": true,
      "lc": 141
    },
    {
      "id": "middle-of-linked-list",
      "title": "Middle of the Linked List",
      "summary": "Slow moves 1 step, fast moves 2; when fast ends, slow is in the middle",
      "level": "Beginner",
      "lc": 876
    },
    {
      "id": "reorder-list",
      "title": "Reorder List",
      "summary": "Find middle, reverse second half, weave the halves",
      "level": "Intermediate",
      "blind75": true,
      "lc": 143
    },
    {
      "id": "remove-nth-from-end",
      "title": "Remove Nth Node From End of List",
      "summary": "Move fast n+1 ahead from a dummy, then move both",
      "level": "Intermediate",
      "blind75": true,
      "lc": 19
    },
    {
      "id": "copy-list-random-pointer",
      "title": "Copy List with Random Pointer",
      "summary": "HashMap old → new, then wire next and random",
      "level": "Intermediate",
      "lc": 138
    },
    {
      "id": "add-two-numbers",
      "title": "Add Two Numbers",
      "summary": "Digit-by-digit addition with a carry",
      "level": "Intermediate",
      "lc": 2
    },
    {
      "id": "find-duplicate-number",
      "title": "Find the Duplicate Number",
      "summary": "Treat values as next pointers and run Floyd's cycle detection",
      "level": "Intermediate",
      "lc": 287
    },
    {
      "id": "lru-cache",
      "title": "LRU Cache",
      "summary": "HashMap + doubly linked list: O(1) get, put and evict",
      "level": "Intermediate",
      "lc": 146
    },
    {
      "id": "merge-k-sorted-lists",
      "title": "Merge K Sorted Lists",
      "summary": "Min-heap of list heads, pop smallest and push its next",
      "level": "Advanced",
      "blind75": true,
      "lc": 23
    },
    {
      "id": "reverse-nodes-k-group",
      "title": "Reverse Nodes in k-Group",
      "summary": "Check k nodes exist, reverse them, reconnect, repeat",
      "level": "Advanced",
      "lc": 25
    }
  ],
  "dsa-trees": [
    {
      "id": "invert-binary-tree",
      "title": "Invert Binary Tree",
      "summary": "Swap left and right at every node",
      "level": "Beginner",
      "blind75": true,
      "lc": 226
    },
    {
      "id": "max-depth-binary-tree",
      "title": "Maximum Depth of Binary Tree",
      "summary": "1 + max(depth(left), depth(right))",
      "level": "Beginner",
      "blind75": true,
      "lc": 104
    },
    {
      "id": "diameter-binary-tree",
      "title": "Diameter of Binary Tree",
      "summary": "At each node, left height + right height; return height to parent",
      "level": "Beginner",
      "lc": 543
    },
    {
      "id": "balanced-binary-tree",
      "title": "Balanced Binary Tree",
      "summary": "Return -1 as soon as any subtree is unbalanced",
      "level": "Beginner",
      "lc": 110
    },
    {
      "id": "same-tree",
      "title": "Same Tree",
      "summary": "Both null, or same value and same subtrees",
      "level": "Beginner",
      "blind75": true,
      "lc": 100
    },
    {
      "id": "subtree-of-another-tree",
      "title": "Subtree of Another Tree",
      "summary": "At every node of root, check sameTree with subRoot",
      "level": "Beginner",
      "blind75": true,
      "lc": 572
    },
    {
      "id": "lca-bst",
      "title": "Lowest Common Ancestor of a BST",
      "summary": "Walk down: both smaller go left, both bigger go right, else here",
      "level": "Intermediate",
      "blind75": true,
      "lc": 235
    },
    {
      "id": "level-order-traversal",
      "title": "Binary Tree Level Order Traversal",
      "summary": "BFS with a queue, process one level size at a time",
      "level": "Intermediate",
      "blind75": true,
      "lc": 102
    },
    {
      "id": "right-side-view",
      "title": "Binary Tree Right Side View",
      "summary": "Last node of each BFS level",
      "level": "Intermediate",
      "lc": 199
    },
    {
      "id": "count-good-nodes",
      "title": "Count Good Nodes in Binary Tree",
      "summary": "DFS carrying the max value on the path so far",
      "level": "Intermediate",
      "lc": 1448
    },
    {
      "id": "validate-bst",
      "title": "Validate Binary Search Tree",
      "summary": "Pass (low, high) bounds down the recursion",
      "level": "Intermediate",
      "blind75": true,
      "lc": 98
    },
    {
      "id": "kth-smallest-bst",
      "title": "Kth Smallest Element in a BST",
      "summary": "In-order traversal, stop at the k-th node",
      "level": "Intermediate",
      "blind75": true,
      "lc": 230
    },
    {
      "id": "build-tree-preorder-inorder",
      "title": "Construct Binary Tree from Preorder and Inorder",
      "summary": "Preorder gives the root, inorder splits left and right",
      "level": "Intermediate",
      "blind75": true,
      "lc": 105
    },
    {
      "id": "binary-tree-max-path-sum",
      "title": "Binary Tree Maximum Path Sum",
      "summary": "Return best one-sided gain; record best two-sided path",
      "level": "Advanced",
      "blind75": true,
      "lc": 124
    },
    {
      "id": "serialize-deserialize-tree",
      "title": "Serialize and Deserialize Binary Tree",
      "summary": "Preorder with null markers, rebuild by reading tokens in the same order",
      "level": "Advanced",
      "blind75": true,
      "lc": 297
    },
    {
      "id": "zigzag-level-order",
      "title": "Binary Tree Zigzag Level Order Traversal",
      "summary": "BFS, reverse every other level",
      "level": "Intermediate",
      "lc": 103
    }
  ],
  "dsa-tries": [
    {
      "id": "implement-trie",
      "title": "Implement Trie (Prefix Tree)",
      "summary": "Children array plus end flag; insert, search, startsWith in O(L)",
      "level": "Intermediate",
      "blind75": true,
      "lc": 208
    },
    {
      "id": "add-search-words",
      "title": "Design Add and Search Words",
      "summary": "Trie search with DFS branching on '.'",
      "level": "Intermediate",
      "blind75": true,
      "lc": 211
    },
    {
      "id": "word-search-ii",
      "title": "Word Search II",
      "summary": "Build a trie of words, DFS the grid following trie edges",
      "level": "Advanced",
      "blind75": true,
      "lc": 212
    }
  ],
  "dsa-heap": [
    {
      "id": "kth-largest-stream",
      "title": "Kth Largest Element in a Stream",
      "summary": "Min-heap of size k; its top is the answer",
      "level": "Beginner",
      "lc": 703
    },
    {
      "id": "last-stone-weight",
      "title": "Last Stone Weight",
      "summary": "Max-heap: smash the two heaviest, push back the difference",
      "level": "Beginner",
      "lc": 1046
    },
    {
      "id": "k-closest-points",
      "title": "K Closest Points to Origin",
      "summary": "Max-heap of size k by squared distance",
      "level": "Intermediate",
      "lc": 973
    },
    {
      "id": "kth-largest-element",
      "title": "Kth Largest Element in an Array",
      "summary": "Size-k min-heap, or quickselect for O(n) average",
      "level": "Intermediate",
      "lc": 215
    },
    {
      "id": "task-scheduler",
      "title": "Task Scheduler",
      "summary": "Formula from the most frequent task, or a max-heap with a cooldown queue",
      "level": "Intermediate",
      "lc": 621
    },
    {
      "id": "design-twitter",
      "title": "Design Twitter",
      "summary": "Per-user tweet lists merged with a heap for the 10 most recent",
      "level": "Intermediate",
      "lc": 355
    },
    {
      "id": "median-data-stream",
      "title": "Find Median from Data Stream",
      "summary": "Max-heap for the lower half, min-heap for the upper half",
      "level": "Advanced",
      "blind75": true,
      "lc": 295
    }
  ],
  "dsa-backtracking": [
    {
      "id": "subsets",
      "title": "Subsets",
      "summary": "Record every node of the include/exclude tree",
      "level": "Intermediate",
      "lc": 78
    },
    {
      "id": "combination-sum",
      "title": "Combination Sum",
      "summary": "Reuse allowed: recurse with i (not i + 1), prune when sum > target",
      "level": "Intermediate",
      "blind75": true,
      "lc": 39
    },
    {
      "id": "permutations",
      "title": "Permutations",
      "summary": "Track used[]; every position tries every unused number",
      "level": "Intermediate",
      "lc": 46
    },
    {
      "id": "subsets-ii",
      "title": "Subsets II",
      "summary": "Sort, then skip equal neighbours at the same depth",
      "level": "Intermediate",
      "lc": 90
    },
    {
      "id": "combination-sum-ii",
      "title": "Combination Sum II",
      "summary": "Each number once (i + 1), skip duplicates at the same depth",
      "level": "Intermediate",
      "lc": 40
    },
    {
      "id": "word-search",
      "title": "Word Search",
      "summary": "DFS from each cell, mark visited, undo on return",
      "level": "Intermediate",
      "blind75": true,
      "lc": 79
    },
    {
      "id": "palindrome-partitioning",
      "title": "Palindrome Partitioning",
      "summary": "Cut a palindromic prefix, recurse on the rest",
      "level": "Intermediate",
      "lc": 131
    },
    {
      "id": "letter-combinations-phone",
      "title": "Letter Combinations of a Phone Number",
      "summary": "One recursion level per digit, try each of its letters",
      "level": "Intermediate",
      "lc": 17
    },
    {
      "id": "n-queens",
      "title": "N-Queens",
      "summary": "Row by row; sets for columns and both diagonals",
      "level": "Advanced",
      "lc": 51
    }
  ],
  "dsa-graphs": [
    {
      "id": "number-of-islands",
      "title": "Number of Islands",
      "summary": "For each unvisited land cell, flood fill it and count one island",
      "level": "Intermediate",
      "blind75": true,
      "lc": 200
    },
    {
      "id": "clone-graph",
      "title": "Clone Graph",
      "summary": "DFS with a map from original to copy",
      "level": "Intermediate",
      "blind75": true,
      "lc": 133
    },
    {
      "id": "max-area-of-island",
      "title": "Max Area of Island",
      "summary": "Flood fill returning the size of each island",
      "level": "Intermediate",
      "lc": 695
    },
    {
      "id": "pacific-atlantic",
      "title": "Pacific Atlantic Water Flow",
      "summary": "Flood uphill from each ocean's border; answer is the overlap",
      "level": "Intermediate",
      "blind75": true,
      "lc": 417
    },
    {
      "id": "surrounded-regions",
      "title": "Surrounded Regions",
      "summary": "Mark border-connected O's as safe, flip the rest",
      "level": "Intermediate",
      "lc": 130
    },
    {
      "id": "rotting-oranges",
      "title": "Rotting Oranges",
      "summary": "Multi-source BFS from all rotten oranges, count minutes by level",
      "level": "Intermediate",
      "lc": 994
    },
    {
      "id": "walls-and-gates",
      "title": "Walls and Gates",
      "summary": "Multi-source BFS from every gate fills distances",
      "level": "Intermediate",
      "lc": 286
    },
    {
      "id": "course-schedule",
      "title": "Course Schedule",
      "summary": "Kahn's topological sort: can every course be taken? (no cycle)",
      "level": "Intermediate",
      "blind75": true,
      "lc": 207
    },
    {
      "id": "course-schedule-ii",
      "title": "Course Schedule II",
      "summary": "Kahn's algorithm, recording the pop order",
      "level": "Intermediate",
      "lc": 210
    },
    {
      "id": "graph-valid-tree",
      "title": "Graph Valid Tree",
      "summary": "Exactly n - 1 edges and Union-Find finds no cycle",
      "level": "Intermediate",
      "blind75": true,
      "lc": 261
    },
    {
      "id": "connected-components",
      "title": "Number of Connected Components",
      "summary": "Start with n components, each successful union removes one",
      "level": "Intermediate",
      "blind75": true,
      "lc": 323
    },
    {
      "id": "redundant-connection",
      "title": "Redundant Connection",
      "summary": "The first edge whose endpoints already share a root",
      "level": "Intermediate",
      "lc": 684
    },
    {
      "id": "number-of-provinces",
      "title": "Number of Provinces",
      "summary": "Count connected components in an adjacency matrix with DFS or Union-Find",
      "level": "Intermediate",
      "lc": 547
    },
    {
      "id": "shortest-path-binary-matrix",
      "title": "Shortest Path in Binary Matrix",
      "summary": "BFS from the top-left over 8 directions; the first time you reach the corner is the shortest",
      "level": "Intermediate",
      "lc": 1091
    },
    {
      "id": "word-ladder",
      "title": "Word Ladder",
      "summary": "BFS over words; neighbours differ by one letter",
      "level": "Advanced",
      "lc": 127
    }
  ],
  "dsa-advanced-graphs": [
    {
      "id": "network-delay-time",
      "title": "Network Delay Time",
      "summary": "Dijkstra from k; answer is the largest shortest distance",
      "level": "Intermediate",
      "lc": 743
    },
    {
      "id": "cheapest-flights-k-stops",
      "title": "Cheapest Flights Within K Stops",
      "summary": "Bellman-Ford for k + 1 rounds using a copy of the previous round",
      "level": "Intermediate",
      "lc": 787
    },
    {
      "id": "min-cost-connect-points",
      "title": "Min Cost to Connect All Points",
      "summary": "Prim's MST on the complete graph with Manhattan distances",
      "level": "Intermediate",
      "lc": 1584
    },
    {
      "id": "swim-in-rising-water",
      "title": "Swim in Rising Water",
      "summary": "Dijkstra where path cost is the maximum height so far",
      "level": "Advanced",
      "lc": 778
    },
    {
      "id": "alien-dictionary",
      "title": "Alien Dictionary",
      "summary": "First differing letters of adjacent words give edges; topological sort",
      "level": "Advanced",
      "blind75": true,
      "lc": 269
    },
    {
      "id": "reconstruct-itinerary",
      "title": "Reconstruct Itinerary",
      "summary": "Hierholzer's algorithm with min-heaps; add airports on the way back",
      "level": "Advanced",
      "lc": 332
    }
  ],
  "dsa-dp-1d": [
    {
      "id": "climbing-stairs",
      "title": "Climbing Stairs",
      "summary": "ways(i) = ways(i-1) + ways(i-2)",
      "level": "Beginner",
      "blind75": true,
      "lc": 70
    },
    {
      "id": "min-cost-climbing-stairs",
      "title": "Min Cost Climbing Stairs",
      "summary": "dp[i] = cost[i] + min(dp[i-1], dp[i-2])",
      "level": "Beginner",
      "lc": 746
    },
    {
      "id": "house-robber",
      "title": "House Robber",
      "summary": "dp[i] = max(dp[i-1], dp[i-2] + nums[i])",
      "level": "Intermediate",
      "blind75": true,
      "lc": 198
    },
    {
      "id": "house-robber-ii",
      "title": "House Robber II",
      "summary": "Circle: max(rob without first, rob without last)",
      "level": "Intermediate",
      "blind75": true,
      "lc": 213
    },
    {
      "id": "longest-palindromic-substring",
      "title": "Longest Palindromic Substring",
      "summary": "Expand around each centre (odd and even)",
      "level": "Intermediate",
      "blind75": true,
      "lc": 5
    },
    {
      "id": "palindromic-substrings",
      "title": "Palindromic Substrings",
      "summary": "Count expansions around every centre",
      "level": "Intermediate",
      "blind75": true,
      "lc": 647
    },
    {
      "id": "decode-ways",
      "title": "Decode Ways",
      "summary": "dp[i] += dp[i-1] if one digit valid, += dp[i-2] if two digits in 10..26",
      "level": "Intermediate",
      "blind75": true,
      "lc": 91
    },
    {
      "id": "coin-change",
      "title": "Coin Change",
      "summary": "dp[a] = 1 + min(dp[a - coin]) over coins",
      "level": "Intermediate",
      "blind75": true,
      "lc": 322
    },
    {
      "id": "word-break",
      "title": "Word Break",
      "summary": "dp[i] = some j < i with dp[j] and s[j..i) in dict",
      "level": "Intermediate",
      "blind75": true,
      "lc": 139
    },
    {
      "id": "longest-increasing-subsequence",
      "title": "Longest Increasing Subsequence",
      "summary": "O(n²) dp, or O(n log n) with tails + binary search",
      "level": "Intermediate",
      "blind75": true,
      "lc": 300
    },
    {
      "id": "partition-equal-subset-sum",
      "title": "Partition Equal Subset Sum",
      "summary": "Subset sum to total/2 with a boolean dp, iterate sums downwards",
      "level": "Intermediate",
      "lc": 416
    },
    {
      "id": "max-product-subarray-dp",
      "title": "Maximum Product Subarray (DP view)",
      "summary": "Two DP states per index: max and min product ending here",
      "level": "Intermediate",
      "lc": 152
    }
  ],
  "dsa-dp-2d": [
    {
      "id": "unique-paths",
      "title": "Unique Paths",
      "summary": "dp[i][j] = dp[i-1][j] + dp[i][j-1], one row is enough",
      "level": "Intermediate",
      "blind75": true,
      "lc": 62
    },
    {
      "id": "longest-common-subsequence",
      "title": "Longest Common Subsequence",
      "summary": "Match → diagonal + 1, else max(up, left)",
      "level": "Intermediate",
      "blind75": true,
      "lc": 1143
    },
    {
      "id": "stock-with-cooldown",
      "title": "Best Time to Buy and Sell Stock with Cooldown",
      "summary": "Three states per day: hold, sold, rest",
      "level": "Intermediate",
      "lc": 309
    },
    {
      "id": "coin-change-ii",
      "title": "Coin Change II",
      "summary": "Count combinations: coins in the outer loop, amounts inner",
      "level": "Intermediate",
      "lc": 518
    },
    {
      "id": "target-sum",
      "title": "Target Sum",
      "summary": "Reduce to counting subsets with sum (total + target) / 2",
      "level": "Intermediate",
      "lc": 494
    },
    {
      "id": "interleaving-string",
      "title": "Interleaving String",
      "summary": "dp[i][j]: can s1[0..i) and s2[0..j) form s3[0..i+j)?",
      "level": "Intermediate",
      "lc": 97
    },
    {
      "id": "longest-increasing-path-matrix",
      "title": "Longest Increasing Path in a Matrix",
      "summary": "DFS with memo: each cell's answer is 1 + max of bigger neighbours",
      "level": "Advanced",
      "lc": 329
    },
    {
      "id": "edit-distance",
      "title": "Edit Distance",
      "summary": "Match → diagonal; else 1 + min(insert, delete, replace)",
      "level": "Intermediate",
      "lc": 72
    },
    {
      "id": "distinct-subsequences",
      "title": "Distinct Subsequences",
      "summary": "dp[i][j] = dp[i-1][j] + (match ? dp[i-1][j-1] : 0)",
      "level": "Advanced",
      "lc": 115
    },
    {
      "id": "burst-balloons",
      "title": "Burst Balloons",
      "summary": "Interval DP: choose the LAST balloon to burst in (l, r)",
      "level": "Advanced",
      "lc": 312
    },
    {
      "id": "knapsack-01",
      "title": "0/1 Knapsack",
      "summary": "dp[w] = max(dp[w], dp[w - weight] + value), capacity going down",
      "level": "Intermediate"
    }
  ],
  "dsa-greedy": [
    {
      "id": "jump-game",
      "title": "Jump Game",
      "summary": "Track the farthest reachable index",
      "level": "Intermediate",
      "blind75": true,
      "lc": 55
    },
    {
      "id": "jump-game-ii",
      "title": "Jump Game II",
      "summary": "BFS by ranges: each jump covers [start, end], next end = farthest",
      "level": "Intermediate",
      "lc": 45
    },
    {
      "id": "gas-station",
      "title": "Gas Station",
      "summary": "If total gas >= total cost, start after the last point where the tank went negative",
      "level": "Intermediate",
      "lc": 134
    },
    {
      "id": "hand-of-straights",
      "title": "Hand of Straights",
      "summary": "Always start a group at the smallest remaining card",
      "level": "Intermediate",
      "lc": 846
    },
    {
      "id": "merge-triplets",
      "title": "Merge Triplets to Form Target Triplet",
      "summary": "Keep only triplets that don't exceed target anywhere; check they cover each value",
      "level": "Intermediate",
      "lc": 1899
    },
    {
      "id": "partition-labels",
      "title": "Partition Labels",
      "summary": "Extend the current part to the last occurrence of each char",
      "level": "Intermediate",
      "lc": 763
    },
    {
      "id": "valid-parenthesis-string",
      "title": "Valid Parenthesis String",
      "summary": "Track the range [lo, hi] of possible open counts",
      "level": "Intermediate",
      "lc": 678
    },
    {
      "id": "max-subarray-greedy",
      "title": "Maximum Subarray (greedy view)",
      "summary": "Drop the running sum whenever it goes negative",
      "level": "Intermediate",
      "lc": 53
    }
  ],
  "dsa-intervals": [
    {
      "id": "insert-interval",
      "title": "Insert Interval",
      "summary": "Copy those before, merge the overlapping ones, copy those after",
      "level": "Intermediate",
      "blind75": true,
      "lc": 57
    },
    {
      "id": "merge-intervals",
      "title": "Merge Intervals",
      "summary": "Sort by start, extend the last merged interval while it overlaps",
      "level": "Intermediate",
      "blind75": true,
      "lc": 56
    },
    {
      "id": "non-overlapping-intervals",
      "title": "Non-overlapping Intervals",
      "summary": "Sort by end, keep each interval that starts after the last kept end",
      "level": "Intermediate",
      "blind75": true,
      "lc": 435
    },
    {
      "id": "meeting-rooms",
      "title": "Meeting Rooms",
      "summary": "Sort by start; any start < previous end is a clash",
      "level": "Beginner",
      "blind75": true,
      "lc": 252
    },
    {
      "id": "meeting-rooms-ii",
      "title": "Meeting Rooms II",
      "summary": "Min-heap of end times; its size is the number of rooms",
      "level": "Intermediate",
      "blind75": true,
      "lc": 253
    },
    {
      "id": "min-interval-each-query",
      "title": "Minimum Interval to Include Each Query",
      "summary": "Sort queries; push intervals by start into a heap keyed by size; pop those that ended",
      "level": "Advanced",
      "lc": 1851
    }
  ],
  "dsa-math-matrix": [
    {
      "id": "rotate-image",
      "title": "Rotate Image",
      "summary": "Transpose, then reverse each row",
      "level": "Intermediate",
      "blind75": true,
      "lc": 48
    },
    {
      "id": "spiral-matrix",
      "title": "Spiral Matrix",
      "summary": "Walk the four boundaries and shrink them",
      "level": "Intermediate",
      "blind75": true,
      "lc": 54
    },
    {
      "id": "set-matrix-zeroes",
      "title": "Set Matrix Zeroes",
      "summary": "Use row 0 and column 0 as flags, plus one variable for column 0",
      "level": "Intermediate",
      "blind75": true,
      "lc": 73
    },
    {
      "id": "happy-number",
      "title": "Happy Number",
      "summary": "Sum of squared digits until 1, detecting a cycle with fast/slow",
      "level": "Beginner",
      "lc": 202
    },
    {
      "id": "plus-one",
      "title": "Plus One",
      "summary": "Add from the last digit; 9 becomes 0 and carries",
      "level": "Beginner",
      "lc": 66
    },
    {
      "id": "pow-x-n",
      "title": "Pow(x, n)",
      "summary": "Binary exponentiation: square the base, halve n",
      "level": "Intermediate",
      "lc": 50
    },
    {
      "id": "multiply-strings",
      "title": "Multiply Strings",
      "summary": "Grade-school multiplication into an array of m + n digits",
      "level": "Intermediate",
      "lc": 43
    },
    {
      "id": "detect-squares",
      "title": "Detect Squares",
      "summary": "Count points; for each diagonal partner, multiply counts of the other two corners",
      "level": "Intermediate",
      "lc": 2013
    }
  ],
  "dsa-bit-manipulation": [
    {
      "id": "single-number",
      "title": "Single Number",
      "summary": "XOR everything; pairs cancel",
      "level": "Beginner",
      "lc": 136
    },
    {
      "id": "number-of-1-bits",
      "title": "Number of 1 Bits",
      "summary": "n &= n - 1 removes one set bit per loop",
      "level": "Beginner",
      "blind75": true,
      "lc": 191
    },
    {
      "id": "counting-bits",
      "title": "Counting Bits",
      "summary": "bits[i] = bits[i >> 1] + (i & 1)",
      "level": "Beginner",
      "blind75": true,
      "lc": 338
    },
    {
      "id": "reverse-bits",
      "title": "Reverse Bits",
      "summary": "Shift result left, add n's lowest bit, shift n right (unsigned), 32 times",
      "level": "Beginner",
      "blind75": true,
      "lc": 190
    },
    {
      "id": "missing-number",
      "title": "Missing Number",
      "summary": "XOR indices 0..n with all values, or n(n+1)/2 - sum",
      "level": "Beginner",
      "blind75": true,
      "lc": 268
    },
    {
      "id": "sum-of-two-integers",
      "title": "Sum of Two Integers",
      "summary": "XOR is sum without carry, AND << 1 is the carry; repeat",
      "level": "Intermediate",
      "blind75": true,
      "lc": 371
    },
    {
      "id": "reverse-integer",
      "title": "Reverse Integer",
      "summary": "Pop digits with % 10, check for overflow before each push",
      "level": "Intermediate",
      "lc": 7
    }
  ],
  "dsa-sorting": [
    {
      "id": "merge-sort",
      "title": "Merge Sort",
      "summary": "Divide in half, sort both, merge with one buffer",
      "level": "Intermediate"
    },
    {
      "id": "quick-sort",
      "title": "Quick Sort",
      "summary": "Random pivot, Lomuto or Hoare partition, recurse on both sides",
      "level": "Intermediate"
    },
    {
      "id": "quickselect",
      "title": "Quickselect (k-th smallest)",
      "summary": "Partition once, recurse only into the side holding index k",
      "level": "Intermediate",
      "lc": 215
    },
    {
      "id": "sort-an-array",
      "title": "Sort an Array",
      "summary": "Write an O(n log n) sort without built-ins: heap sort shown here",
      "level": "Intermediate",
      "lc": 912
    },
    {
      "id": "big-o-cheatsheet",
      "title": "Big-O Cheatsheet",
      "summary": "Read the constraints, pick the complexity, pick the pattern",
      "level": "Beginner"
    }
  ],
  "dsa-roadmap": [
    {
      "id": "pattern-cheatsheet",
      "title": "Pattern Cheatsheet: If You See X, Think Y",
      "summary": "Problem signals mapped to the pattern, template and complexity to reach for",
      "level": "Beginner"
    },
    {
      "id": "interview-approach",
      "title": "How to Approach Any Interview Problem",
      "summary": "Clarify, brute force, optimise, code, dry run, test: with what to say at each step",
      "level": "Beginner"
    }
  ],
  "zepto-architecture": [
    {
      "id": "tech-stack",
      "title": "Tech Stack and Why Each Piece",
      "summary": "Every library in the project and the reason it was picked",
      "level": "Beginner"
    },
    {
      "id": "system-architecture",
      "title": "System Architecture",
      "summary": "Containers, the same-origin proxy and how requests travel",
      "level": "Intermediate"
    },
    {
      "id": "code-structure",
      "title": "Code Structure: Package by Feature",
      "summary": "How the backend code is organised and the rules every feature follows",
      "level": "Intermediate"
    },
    {
      "id": "request-lifecycle",
      "title": "Request Lifecycle: Filters to Database",
      "summary": "Every layer a request passes through, in order",
      "level": "Intermediate"
    },
    {
      "id": "database-schema",
      "title": "Database Schema and ER Diagram",
      "summary": "Every table, key relationships, indexes and the Flyway migration history",
      "level": "Intermediate"
    },
    {
      "id": "api-reference",
      "title": "API Reference",
      "summary": "All REST endpoints grouped by role, with conventions",
      "level": "Intermediate"
    }
  ],
  "zepto-flows": [
    {
      "id": "auth-login-refresh",
      "title": "Login, JWT and Refresh Tokens",
      "summary": "Short access tokens, rotating refresh cookies, reuse detection and lockout",
      "level": "Intermediate"
    },
    {
      "id": "password-reset-otp",
      "title": "Password Reset with Email OTP",
      "summary": "6-digit codes, hashing, attempts and why we never reveal if an email exists",
      "level": "Intermediate"
    },
    {
      "id": "cart-and-coupons",
      "title": "Cart and Coupons",
      "summary": "One line per product, stock checks, and coupon rules evaluated vs redeemed",
      "level": "Intermediate"
    },
    {
      "id": "order-placement",
      "title": "Order Placement (Idempotent Checkout)",
      "summary": "The single transaction that turns a cart into an order",
      "level": "Advanced"
    },
    {
      "id": "inventory-locking",
      "title": "Stock Locking Under Concurrency",
      "summary": "Pessimistic row locks in a fixed order, reserve, commit, release and restock",
      "level": "Advanced"
    },
    {
      "id": "payment-razorpay",
      "title": "Razorpay Payment, Verification and Webhooks",
      "summary": "Create, verify the HMAC signature, handle webhooks once, refund on cancel",
      "level": "Advanced"
    },
    {
      "id": "order-status-machine",
      "title": "Order Status Machine, Expiry and Cancellation",
      "summary": "Allowed transitions, who may move what, the expiry job and refunds",
      "level": "Intermediate"
    },
    {
      "id": "delivery-tracking-sse",
      "title": "Delivery Assignment and Live Tracking (SSE)",
      "summary": "Riders, assignment rules, the tracking timeline and Server-Sent Events",
      "level": "Intermediate"
    },
    {
      "id": "events-and-notifications",
      "title": "Domain Events, Async Emails and Retries",
      "summary": "After-commit listeners, the async pool, email templates and retry",
      "level": "Intermediate"
    },
    {
      "id": "vendor-onboarding",
      "title": "Vendor Onboarding and Product Management",
      "summary": "Apply, approve, manage products, upload images, suspend",
      "level": "Intermediate"
    }
  ],
  "zepto-platform": [
    {
      "id": "redis-caching",
      "title": "Redis Caching with Spring Cache",
      "summary": "What is cached, keys and TTLs, eviction, serialisation and fallback",
      "level": "Intermediate"
    },
    {
      "id": "rate-limiting",
      "title": "Rate Limiting with Redis and Bucket4j",
      "summary": "Per-IP limits per endpoint, an atomic Lua script, 429 with Retry-After, and fallback",
      "level": "Advanced"
    },
    {
      "id": "security-hardening",
      "title": "Security Hardening",
      "summary": "Roles, ownership, headers, CSP, CORS, secrets, uploads and logs",
      "level": "Advanced"
    },
    {
      "id": "payload-encryption",
      "title": "AES-GCM Payload Encryption",
      "summary": "Encrypted JSON envelopes, key ids for rotation, and what it does and does not protect",
      "level": "Advanced"
    },
    {
      "id": "idempotency",
      "title": "Idempotency Keys",
      "summary": "Safe retries for order placement, and where else idempotency hides in the project",
      "level": "Intermediate"
    },
    {
      "id": "outbox-pattern",
      "title": "Transactional Outbox and Retries",
      "summary": "Why after-commit events can be lost and how an outbox table guarantees delivery",
      "level": "Advanced"
    },
    {
      "id": "error-handling",
      "title": "Error Handling and Error Codes",
      "summary": "RFC 9457 problem details, stable error codes and one global handler",
      "level": "Intermediate"
    },
    {
      "id": "observability",
      "title": "Logging, Metrics and Grafana",
      "summary": "Trace ids in every log line, business metrics, Prometheus and the Grafana dashboard",
      "level": "Intermediate"
    },
    {
      "id": "db-performance",
      "title": "Database Performance: Hikari, Transactions and Queries",
      "summary": "Connection pool settings, transaction boundaries, fetch strategies and indexes",
      "level": "Advanced"
    }
  ],
  "zepto-devops": [
    {
      "id": "docker-compose",
      "title": "Docker Compose Stack",
      "summary": "Every service, health checks, volumes, ports and profiles",
      "level": "Intermediate"
    },
    {
      "id": "dockerfiles",
      "title": "Dockerfiles: Multi-stage, Layered, Non-root",
      "summary": "How both images are built small, cacheable and safe",
      "level": "Intermediate"
    },
    {
      "id": "nginx-proxy",
      "title": "nginx: SPA Hosting and Reverse Proxy",
      "summary": "Same-origin proxy, SPA routing, caching and security headers",
      "level": "Intermediate"
    },
    {
      "id": "ci-cd-pipelines",
      "title": "CI/CD with GitHub Actions",
      "summary": "Backend, frontend, sanity, CodeQL and release workflows",
      "level": "Intermediate"
    },
    {
      "id": "testing-strategy",
      "title": "Testing Strategy",
      "summary": "Unit, controller slice, Testcontainers integration and concurrency tests, plus coverage gates",
      "level": "Intermediate"
    },
    {
      "id": "aws-deployment",
      "title": "Deploying to AWS (EC2 Guide)",
      "summary": "A step-by-step plan to run the stack on EC2 and how to grow it to managed services",
      "level": "Intermediate"
    },
    {
      "id": "commands",
      "title": "Commands Cheatsheet",
      "summary": "Every command to run, debug and test the project",
      "level": "Beginner"
    }
  ],
  "zepto-interview": [
    {
      "id": "elevator-pitch",
      "title": "Elevator Pitch: 30 Seconds and 2 Minutes",
      "summary": "Word-for-word scripts you can adapt and practise",
      "level": "All Levels"
    },
    {
      "id": "whiteboard-walkthrough",
      "title": "Whiteboard Walkthrough",
      "summary": "What to draw, in what order, and what to say at each box",
      "level": "Intermediate"
    },
    {
      "id": "deep-dive-stories",
      "title": "Deep-dive Stories (STAR)",
      "summary": "Five ready stories: stock race, double orders, token theft, rate limiting, payment webhooks",
      "level": "Intermediate"
    },
    {
      "id": "design-decisions",
      "title": "Design Decisions and Trade-offs",
      "summary": "Why each major choice was made and what the alternative would cost",
      "level": "Advanced"
    },
    {
      "id": "interview-questions",
      "title": "Interview Questions and Answers",
      "summary": "40+ questions interviewers ask about this project, grouped by topic",
      "level": "Intermediate"
    },
    {
      "id": "challenges-and-learnings",
      "title": "Challenges and Learnings",
      "summary": "Real problems hit while building it and what they taught",
      "level": "Intermediate"
    },
    {
      "id": "scaling-and-improvements",
      "title": "Scaling and Future Improvements",
      "summary": "What breaks first at 10x and 100x, and the next changes to make",
      "level": "Advanced"
    },
    {
      "id": "resume-bullets",
      "title": "Resume Bullets",
      "summary": "Copy-ready resume lines with numbers, and how to back each one up",
      "level": "Beginner"
    }
  ],
  "tomcat": [
    {
      "id": "install",
      "title": "Install Tomcat on Ubuntu",
      "summary": "Java, a tomcat user, the tarball and a systemd service",
      "level": "Beginner"
    },
    {
      "id": "users-manager",
      "title": "Users, Roles and the Manager App",
      "summary": "tomcat-users.xml roles and remote access to /manager",
      "level": "Beginner"
    },
    {
      "id": "deploy-war",
      "title": "Deploying WAR Files",
      "summary": "Manual copy, the manager UI, curl, Maven and Jenkins",
      "level": "Intermediate"
    },
    {
      "id": "config-tuning",
      "title": "Ports, HTTPS and Tuning",
      "summary": "server.xml connectors, threads, heap, logs",
      "level": "Intermediate"
    },
    {
      "id": "commands",
      "title": "Tomcat Commands Cheat Sheet",
      "summary": "Start, stop, logs, deploy and check",
      "level": "Beginner"
    }
  ],
  "nginx": [
    {
      "id": "install-basics",
      "title": "Install and Config Basics",
      "summary": "apt install, folders, nginx.conf, workers and logs",
      "level": "Beginner"
    },
    {
      "id": "server-blocks",
      "title": "Server Blocks and Locations",
      "summary": "Hosting several sites, location matching, try_files",
      "level": "Intermediate"
    },
    {
      "id": "reverse-proxy",
      "title": "Reverse Proxy",
      "summary": "proxy_pass, headers, timeouts, WebSockets",
      "level": "Intermediate"
    },
    {
      "id": "load-balancing",
      "title": "Load Balancing with Upstreams",
      "summary": "round robin, least_conn, ip_hash, weights, health",
      "level": "Intermediate"
    },
    {
      "id": "ssl-certbot",
      "title": "HTTPS with Let's Encrypt",
      "summary": "Certbot, redirects, TLS settings",
      "level": "Intermediate"
    },
    {
      "id": "performance-security",
      "title": "Caching, Gzip, Rate Limits and Headers",
      "summary": "Make it faster and harder to abuse",
      "level": "Advanced"
    },
    {
      "id": "commands",
      "title": "nginx Commands Cheat Sheet",
      "summary": "Test, reload, logs and debugging",
      "level": "Beginner"
    }
  ],
  "azure": [
    {
      "id": "virtual-machines",
      "title": "Virtual Machines and Scale Sets",
      "summary": "Sizes, images, disks, VMSS",
      "level": "Beginner"
    },
    {
      "id": "storage",
      "title": "Storage Accounts",
      "summary": "Blob, files, queues, tables, tiers",
      "level": "Beginner"
    },
    {
      "id": "vnet-nsg",
      "title": "VNets, Subnets and NSGs",
      "summary": "Private networking and firewall rules",
      "level": "Intermediate"
    },
    {
      "id": "app-service",
      "title": "App Service",
      "summary": "Run web apps without managing servers",
      "level": "Intermediate"
    },
    {
      "id": "aks-acr",
      "title": "AKS and Container Registry",
      "summary": "Managed Kubernetes and private images",
      "level": "Advanced"
    },
    {
      "id": "entra-rbac",
      "title": "Entra ID, RBAC and Key Vault",
      "summary": "Who can do what, and where secrets live",
      "level": "Intermediate"
    },
    {
      "id": "aws-vs-azure",
      "title": "AWS vs Azure Service Map",
      "summary": "The same ideas under different names",
      "level": "Beginner"
    },
    {
      "id": "commands",
      "title": "Azure CLI Commands Cheat Sheet",
      "summary": "az commands for daily work",
      "level": "Beginner"
    }
  ],
  "python": [
    {
      "id": "basics",
      "title": "Syntax, Types and Control Flow",
      "summary": "Variables, strings, if, loops",
      "level": "Beginner"
    },
    {
      "id": "data-structures",
      "title": "Lists, Dicts, Sets and Tuples",
      "summary": "The four built in collections",
      "level": "Beginner"
    },
    {
      "id": "functions-modules",
      "title": "Functions, Modules and Packages",
      "summary": "def, arguments, imports, __main__",
      "level": "Beginner"
    },
    {
      "id": "files-errors",
      "title": "Files, JSON, YAML and Errors",
      "summary": "Read and write files, handle exceptions",
      "level": "Intermediate"
    },
    {
      "id": "oop",
      "title": "Classes and Objects",
      "summary": "class, __init__, methods, dataclasses",
      "level": "Intermediate"
    },
    {
      "id": "venv-pip",
      "title": "Virtual Environments and pip",
      "summary": "Isolate packages per project",
      "level": "Beginner"
    },
    {
      "id": "devops-scripting",
      "title": "DevOps Scripting: subprocess, requests, boto3",
      "summary": "Real automation scripts",
      "level": "Advanced"
    }
  ],
  "devops-setup": [
    {
      "id": "mysql",
      "title": "MySQL with Remote Access",
      "summary": "Install, secure, bind-address and a remote user",
      "level": "Beginner"
    },
    {
      "id": "docker",
      "title": "Docker Engine and Compose",
      "summary": "Official repo install, non root use",
      "level": "Beginner"
    },
    {
      "id": "maven",
      "title": "Maven from the Tarball",
      "summary": "Install a chosen version and set PATH",
      "level": "Beginner"
    },
    {
      "id": "jenkins",
      "title": "Jenkins LTS",
      "summary": "Java 21, the Jenkins apt repo, first unlock",
      "level": "Beginner"
    },
    {
      "id": "prometheus-node-exporter",
      "title": "Prometheus and Node Exporter",
      "summary": "Release tarballs and systemd units",
      "level": "Intermediate"
    },
    {
      "id": "grafana",
      "title": "Grafana",
      "summary": "apt repo install, data source and a dashboard",
      "level": "Beginner"
    },
    {
      "id": "ansible",
      "title": "Ansible Control Node and Workers",
      "summary": "Install, SSH keys, inventory, first ping",
      "level": "Beginner"
    },
    {
      "id": "aws-cli",
      "title": "AWS CLI v2",
      "summary": "Installer, configure, profiles, roles",
      "level": "Beginner"
    },
    {
      "id": "nexus",
      "title": "Nexus Repository",
      "summary": "Install as a service in /opt",
      "level": "Intermediate"
    },
    {
      "id": "sonarqube",
      "title": "SonarQube Server",
      "summary": "Kernel limits, PostgreSQL and the service",
      "level": "Intermediate"
    }
  ],
  "devops-projects": [
    {
      "id": "p01-jenkins-tomcat",
      "title": "1. GitHub, Maven, Jenkins, Tomcat on EC2",
      "summary": "The first pipeline: push code and see the WAR go live",
      "level": "Beginner"
    },
    {
      "id": "p02-ansible-deploy",
      "title": "2. Jenkins Builds, Ansible Deploys",
      "summary": "Hand the deploy step to Ansible",
      "level": "Beginner"
    },
    {
      "id": "p03-ansible-docker-tomcat",
      "title": "3. Ansible Builds a Tomcat Container",
      "summary": "Package the WAR in a Docker image and run it",
      "level": "Intermediate"
    },
    {
      "id": "p04-dockerhub-ansible",
      "title": "4. Docker Hub and Ansible",
      "summary": "Build once, push to a registry, pull anywhere",
      "level": "Intermediate"
    },
    {
      "id": "p05-alb-asg",
      "title": "5. Multi Server with ALB and Auto Scaling",
      "summary": "Golden AMI, launch template, target group, scaling policy",
      "level": "Intermediate"
    },
    {
      "id": "p06-spring-rds",
      "title": "6. Spring Boot with Amazon RDS",
      "summary": "Managed MySQL, private subnet, secrets",
      "level": "Intermediate"
    },
    {
      "id": "p07-compose-mysql",
      "title": "7. Spring Boot and MySQL with Docker Compose",
      "summary": "One command runs app and database",
      "level": "Intermediate"
    },
    {
      "id": "p08-k8s-kubeadm",
      "title": "8. Spring Boot on a kubeadm Cluster",
      "summary": "Deployment, Service, Secret and a rolling update",
      "level": "Advanced"
    },
    {
      "id": "p09-nexus-tomcat",
      "title": "9. Nexus and Tomcat",
      "summary": "Upload the WAR to Nexus, deploy that exact version",
      "level": "Intermediate"
    },
    {
      "id": "p10-sonarqube",
      "title": "10. Code Quality Gate with SonarQube",
      "summary": "Fail the build when quality drops",
      "level": "Intermediate"
    },
    {
      "id": "p11-devsecops",
      "title": "11. Full DevSecOps Pipeline",
      "summary": "Secrets scan, Sonar, dependency and image scans, Nexus, Kubernetes",
      "level": "Advanced"
    }
  ],
  "devsecops": [
    {
      "id": "image-iac-scanning",
      "title": "Container & IaC Scanning (Trivy, Checkov)",
      "summary": "Catch vulnerable OS packages and open S3 buckets automatically in pull requests.",
      "level": "Beginner"
    },
    {
      "id": "secrets-scanning-gitleaks",
      "title": "Secret Scanning (Gitleaks & Pre-Commit)",
      "summary": "Block AWS keys and DB passwords before they ever leave your laptop.",
      "level": "Beginner"
    },
    {
      "id": "oidc-keyless-cicd",
      "title": "Keyless CI/CD with OIDC",
      "summary": "Let GitHub Actions deploy to AWS/Azure with short-lived tokens and zero static keys.",
      "level": "Intermediate"
    },
    {
      "id": "sbom-signing",
      "title": "SBOM, Image Signing (Cosign) & Distroless",
      "summary": "Generate software bills of materials, sign container digests and ship minimal distroless images.",
      "level": "Intermediate"
    },
    {
      "id": "hashicorp-vault",
      "title": "HashiCorp Vault in Production",
      "summary": "Dynamic short-lived database passwords, automatic rotation and Kubernetes secret injection.",
      "level": "Advanced"
    }
  ],
  "sre": [
    {
      "id": "rpo-rto-dr",
      "title": "Disaster Recovery (RPO, RTO & Strategies)",
      "summary": "Measure data loss and downtime tolerance, and pick Backup, Pilot Light, Warm Standby or Active-Active.",
      "level": "Beginner"
    },
    {
      "id": "incident-response",
      "title": "Incident Response & Runbooks",
      "summary": "Sev1-Sev4 severity levels, Incident Commander roles, status comms and actionable runbooks.",
      "level": "Beginner"
    },
    {
      "id": "postmortems-dora",
      "title": "Blameless Postmortems & DORA Metrics",
      "summary": "Fix systems not people using 5 Whys, and track Deploy Frequency, Lead Time, MTTR and CFR.",
      "level": "Intermediate"
    },
    {
      "id": "backup-restore-drills",
      "title": "Backups, Restore Drills & GameDays",
      "summary": "An untested backup is not a backup: automate point-in-time recovery tests and team GameDays.",
      "level": "Intermediate"
    },
    {
      "id": "chaos-engineering",
      "title": "Chaos Engineering in Practice",
      "summary": "Inject controlled latency, pod kills and AZ failures to prove resilience before dinner rush.",
      "level": "Advanced"
    }
  ],
  "performance": [
    {
      "id": "load-testing-k6",
      "title": "Load Testing with k6 & JMeter",
      "summary": "Ramp virtual users, find the saturation knee and assert p95 latency budgets in CI.",
      "level": "Beginner"
    },
    {
      "id": "thread-dumps",
      "title": "Thread Dumps (jstack & Starvation)",
      "summary": "Capture and read JVM thread dumps to spot deadlocks, blocked DB pools and runaway loops.",
      "level": "Intermediate"
    },
    {
      "id": "heap-dumps-leaks",
      "title": "Heap Dumps & Memory Leaks (jmap / MAT)",
      "summary": "Capture OutOfMemoryError heap dumps and find the exact object holding gigabytes of RAM.",
      "level": "Intermediate"
    },
    {
      "id": "flamegraphs-jfr",
      "title": "CPU Flamegraphs (async-profiler & JFR)",
      "summary": "Profile production Java apps at <1% overhead and spot hot methods in one glance.",
      "level": "Advanced"
    },
    {
      "id": "gc-tuning",
      "title": "GC Logs & Tuning (G1GC vs ZGC)",
      "summary": "Read GC pause logs, right-size heap flags and pick between G1GC and low-latency ZGC.",
      "level": "Advanced"
    }
  ],
  "backend-patterns": [
    {
      "id": "distributed-cron-shedlock",
      "title": "Multi-Pod Cron (ShedLock & Spring Batch)",
      "summary": "Stop @Scheduled jobs from firing 5 times across 5 pods using distributed locks.",
      "level": "Beginner"
    },
    {
      "id": "file-uploads-presigned",
      "title": "Large File Uploads (S3 Presigned URLs)",
      "summary": "Upload images and videos straight from browser to S3 so your API servers never OOM.",
      "level": "Beginner"
    },
    {
      "id": "webhooks",
      "title": "Webhooks (HMAC, Replay & Retries)",
      "summary": "Verify Razorpay/Stripe webhook signatures, stop replay attacks and handle duplicate deliveries.",
      "level": "Intermediate"
    },
    {
      "id": "feature-flags",
      "title": "Feature Flags & Gradual Rollouts",
      "summary": "Ship dark code, enable features for 5% of users and flip a kill switch in 1 second.",
      "level": "Intermediate"
    },
    {
      "id": "multi-tenancy",
      "title": "Multi-Tenancy & Data Isolation",
      "summary": "Shared DB with Postgres Row-Level Security vs schema-per-tenant vs database-per-tenant.",
      "level": "Advanced"
    },
    {
      "id": "webflux-vs-virtual-threads",
      "title": "Spring WebFlux vs Java 21 Virtual Threads",
      "summary": "Compare reactive non-blocking code against simple blocking code on virtual threads.",
      "level": "Advanced"
    }
  ],
  "gradle": [
    {
      "id": "groovy-kotlin-dsl",
      "title": "build.gradle.kts & Dependencies",
      "summary": "Understand plugins, repositories, implementation vs api scopes and the Gradle wrapper.",
      "level": "Beginner"
    },
    {
      "id": "maven-vs-gradle",
      "title": "Maven vs Gradle",
      "summary": "Compare XML convention vs incremental build graph, speed, caching and when to pick each.",
      "level": "Beginner"
    },
    {
      "id": "tasks-caching",
      "title": "Tasks, Build Cache & Multi-Project Builds",
      "summary": "Why Gradle skips up-to-date tasks and how remote build cache cuts CI time in half.",
      "level": "Intermediate"
    },
    {
      "id": "dependencies-catalogs",
      "title": "Dependencies, Configurations & Version Catalogs",
      "summary": "implementation vs api, BOMs with platform(), and libs.versions.toml",
      "level": "Intermediate"
    },
    {
      "id": "multi-project",
      "title": "Multi-Project Builds & Convention Plugins",
      "summary": "settings.gradle.kts, project dependencies and shared build logic in build-logic",
      "level": "Intermediate"
    },
    {
      "id": "commands",
      "title": "Gradle Commands",
      "summary": "The wrapper, tasks, tests, dependencies, caches and troubleshooting",
      "level": "Beginner"
    }
  ],
  "gcp": [
    {
      "id": "compute-gke-run",
      "title": "Compute Engine, Cloud Run & GKE",
      "summary": "Run VMs, scale-to-zero containers on Cloud Run, and managed Kubernetes on GKE.",
      "level": "Beginner"
    },
    {
      "id": "storage-sql-iam",
      "title": "Cloud Storage, Cloud SQL & IAM",
      "summary": "Buckets, managed Postgres, service accounts and Workload Identity for pods.",
      "level": "Beginner"
    },
    {
      "id": "aws-azure-gcp-map",
      "title": "AWS vs Azure vs GCP Cheat Sheet",
      "summary": "One-screen mapping of compute, storage, DB, networking, IAM and K8s across all 3 clouds.",
      "level": "Beginner"
    },
    {
      "id": "vpc-networking",
      "title": "GCP VPC, Firewall & Load Balancing",
      "summary": "Global VPCs, regional subnets, firewall rules with tags, Cloud NAT and the global HTTPS load balancer",
      "level": "Intermediate"
    },
    {
      "id": "pubsub-functions",
      "title": "Pub/Sub, Cloud Functions & Scheduler",
      "summary": "Event-driven GCP: topics and subscriptions, push vs pull, DLQ, and functions triggered by events",
      "level": "Intermediate"
    },
    {
      "id": "commands",
      "title": "GCP Commands (gcloud)",
      "summary": "Auth, projects, compute, GKE, Cloud Run, storage, SQL, IAM and logs",
      "level": "Beginner"
    }
  ],
  "dsa-strings": [
    {
      "id": "reverse-string",
      "title": "Reverse String",
      "summary": "Swap characters from both ends of the char array in place",
      "level": "Beginner",
      "lc": 344
    },
    {
      "id": "first-unique-character",
      "title": "First Unique Character in a String",
      "summary": "Count letters in one pass, then return the first index whose count is 1",
      "level": "Beginner",
      "lc": 387
    },
    {
      "id": "longest-common-prefix",
      "title": "Longest Common Prefix",
      "summary": "Shrink the first word until every other word starts with it",
      "level": "Beginner",
      "lc": 14
    },
    {
      "id": "reverse-words",
      "title": "Reverse Words in a String",
      "summary": "Split on whitespace, then join the words back to front",
      "level": "Intermediate",
      "lc": 151
    },
    {
      "id": "string-compression",
      "title": "String Compression",
      "summary": "Read runs of equal characters and write char plus count in place",
      "level": "Intermediate",
      "lc": 443
    },
    {
      "id": "compare-version-numbers",
      "title": "Compare Version Numbers",
      "summary": "Compare revision numbers one by one, treating missing parts as 0",
      "level": "Intermediate",
      "lc": 165
    }
  ]
};
