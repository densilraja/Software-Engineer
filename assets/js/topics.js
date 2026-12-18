// Catalog of every topic in the site. Add a topic here, a note in /notes and a flow in /assets/js/flows.
window.CATEGORIES = [
  { id: "programming", title: "Core Programming", icon: "☕", blurb: "The language and framework you ship with every day." },
  { id: "fundamentals", title: "CS Fundamentals", icon: "🧠", blurb: "Operating systems, networking and databases: the questions every interview opens with." },
  { id: "dsa", title: "DSA & Problem Solving", icon: "🧩", blurb: "Data structures and algorithms by pattern: ~170 interview problems with brute force, optimal Java and animated dry runs." },
  { id: "design", title: "System Design", icon: "🏗️", blurb: "From classes and patterns (LLD) to distributed systems at scale (HLD)." },
  { id: "process", title: "Engineering Process", icon: "🔁", blurb: "How software moves from an idea to production." },
  { id: "cloud", title: "Cloud & DevOps", icon: "☁️", blurb: "Run, package, provision and configure infrastructure." },
  { id: "backend", title: "Advanced Backend", icon: "⚡", blurb: "Caching, streaming and protecting your services." },
  { id: "observability", title: "Observability", icon: "📈", blurb: "Know what your system is doing in production." },
  { id: "interview", title: "Interview Prep", icon: "🎯", blurb: "Behavioral frameworks, round strategies, one-page cheatsheets and a revision checklist." }
];

window.TOPICS = [
  { id: "java", title: "Java", category: "programming", note: "notes/programming/java.md", tags: ["JVM", "OOP", "Collections", "Concurrency"], summary: "JVM internals, OOP, collections, streams, concurrency and memory management." },
  { id: "spring-boot", title: "Spring Boot", category: "programming", note: "notes/programming/spring-boot.md", tags: ["IoC", "REST", "JPA", "Security"], summary: "IoC container, auto-configuration, REST APIs, JPA, security and testing." },
  { id: "jpa-hibernate", title: "Hibernate & JPA", category: "programming", note: "notes/programming/jpa-hibernate.md", tags: ["ORM", "Lazy loading", "N+1", "Transactions"], summary: "Entity lifecycle, mappings, dirty checking, lazy vs eager, the N+1 problem, caching levels and @Transactional propagation." },
  { id: "spring-cloud", title: "Spring Cloud", category: "programming", note: "notes/programming/spring-cloud.md", tags: ["Eureka", "Config", "Feign", "Resilience4j"], summary: "Eureka discovery, Config Server, OpenFeign, Spring Cloud Gateway and Resilience4j circuit breaker, retry, rate limiter and bulkhead." },
  { id: "maven", title: "Maven", category: "programming", note: "notes/programming/maven.md", tags: ["Build", "Dependencies", "Plugins"], summary: "Build Java projects: POM, lifecycle, dependencies, plugins, multi-module builds and every command you need.", extra: true },
  { id: "testing", title: "Testing", category: "programming", note: "notes/programming/testing.md", tags: ["JUnit 5", "Mockito", "Testcontainers", "TDD"], summary: "Test pyramid, JUnit 5, Mockito, Spring Boot test slices, Testcontainers, TDD, JaCoCo and CLI commands." },

  { id: "os", title: "Operating Systems", category: "fundamentals", note: "notes/fundamentals/os.md", tags: ["Processes", "Scheduling", "Memory", "Deadlock"], summary: "Processes, threads, scheduling, synchronization, deadlocks and virtual memory." },
  { id: "cn", title: "Computer Networks", category: "fundamentals", note: "notes/fundamentals/cn.md", tags: ["OSI", "TCP/IP", "HTTP", "DNS"], summary: "OSI and TCP/IP models, TCP vs UDP, HTTP/HTTPS, DNS and what happens when you type a URL." },
  { id: "dbms", title: "DBMS & SQL", category: "fundamentals", note: "notes/fundamentals/dbms.md", tags: ["ACID", "Indexes", "Isolation", "SQL"], summary: "ACID, normalization, indexes, transactions, isolation levels and SQL you must know.", extra: true },
  { id: "nosql", title: "NoSQL", category: "fundamentals", note: "notes/fundamentals/nosql.md", tags: ["MongoDB", "Cassandra", "CAP", "Document"], summary: "SQL vs NoSQL, CAP theorem, MongoDB, Cassandra, store types and choosing the right database." },

  { id: "lld", title: "Low-Level Design", category: "design", note: "notes/design/lld.md", tags: ["SOLID", "Patterns", "UML"], summary: "SOLID, design patterns and how to attack an LLD interview round." },
  { id: "lld-problems", title: "LLD Problems (Machine Coding)", category: "design", note: "notes/design/lld-problems.md", tags: ["Machine coding", "Easy", "Medium", "Hard"], summary: "29 classic low-level design interview problems, Easy to Hard: vending machine, ATM, LRU cache, elevator, Splitwise, chess, Uber, BookMyShow and more, each with runnable Java." },
  { id: "hld", title: "High-Level Design", category: "design", note: "notes/design/hld.md", tags: ["Scaling", "CAP", "Sharding"], summary: "Scaling, load balancing, caching, sharding, CAP and a repeatable design framework." },
  { id: "microservices", title: "Microservices", category: "design", note: "notes/design/microservices.md", tags: ["Gateway", "Saga", "Circuit breaker"], summary: "Service boundaries, API gateway, service discovery, saga and resilience patterns.", extra: true },
  { id: "api-design", title: "API Design", category: "design", note: "notes/design/api-design.md", tags: ["REST", "GraphQL", "gRPC", "OpenAPI"], summary: "REST naming, HTTP semantics, idempotency, pagination, versioning, RFC 9457 errors, OpenAPI, GraphQL, gRPC and gateways." },

  { id: "sdlc", title: "SDLC", category: "process", note: "notes/process/sdlc.md", tags: ["Agile", "Scrum", "Waterfall"], summary: "Phases of the life cycle, Waterfall vs Agile, Scrum ceremonies and artifacts." },
  { id: "git", title: "Git", category: "process", note: "notes/process/git.md", tags: ["Branching", "Rebase", "PR flow"], summary: "How Git stores data, branching strategies, merge vs rebase and fixing mistakes.", extra: true },
  { id: "cicd", title: "CI/CD", category: "process", note: "notes/process/cicd.md", tags: ["Pipelines", "GitHub Actions", "Deployments"], summary: "Continuous integration, delivery and deployment, pipeline stages and release strategies." },

  { id: "aws", title: "AWS", category: "cloud", note: "notes/cloud/aws.md", tags: ["EC2", "S3", "VPC", "IAM"], summary: "Core AWS services, networking, IAM and a reference three-tier architecture." },
  { id: "docker", title: "Docker", category: "cloud", note: "notes/cloud/docker.md", tags: ["Images", "Containers", "Compose"], summary: "Images, layers, containers, Dockerfiles, networking and Compose.", extra: true },
  { id: "kubernetes", title: "Kubernetes", category: "cloud", note: "notes/cloud/kubernetes.md", tags: ["Pods", "Deployments", "Services"], summary: "Architecture, core objects, scheduling, scaling and rollouts." },
  { id: "terraform", title: "Terraform", category: "cloud", note: "notes/cloud/terraform.md", tags: ["IaC", "State", "Modules"], summary: "Infrastructure as code, the plan/apply workflow, state, modules and best practices." },
  { id: "ansible", title: "Ansible", category: "cloud", note: "notes/cloud/ansible.md", tags: ["Playbooks", "Roles", "Inventory"], summary: "Agentless configuration management: inventory, playbooks, modules and roles." },
  { id: "linux", title: "Linux & Shell", category: "cloud", note: "notes/cloud/linux.md", tags: ["Bash", "systemd", "SSH", "CLI"], summary: "File system, grep/awk/sed, permissions, processes, networking, packages, systemd, cron, SSH, bash scripting and logs." },

  { id: "redis", title: "Redis", category: "backend", note: "notes/backend/redis.md", tags: ["Cache", "Data types", "Persistence"], summary: "Data structures, caching patterns, eviction, persistence, replication and cluster." },
  { id: "kafka", title: "Apache Kafka", category: "backend", note: "notes/backend/kafka.md", tags: ["Topics", "Partitions", "Consumer groups"], summary: "Brokers, topics, partitions, consumer groups, delivery guarantees and replication." },
  { id: "rabbitmq", title: "RabbitMQ", category: "backend", note: "notes/backend/rabbitmq.md", tags: ["Exchanges", "Queues", "Acks", "DLQ"], summary: "Exchanges, bindings, queues, acks and prefetch, dead letters and retries, Spring AMQP, and when to pick RabbitMQ over Kafka." },
  { id: "elasticsearch", title: "Elasticsearch", category: "backend", note: "notes/backend/elasticsearch.md", tags: ["Inverted index", "Query DSL", "Shards"], summary: "Inverted index, mappings and analyzers, Query DSL, Spring Data Elasticsearch, and shards and replicas." },
  { id: "rate-limiting", title: "Rate Limiting", category: "backend", note: "notes/backend/rate-limiting.md", tags: ["Token bucket", "Sliding window"], summary: "Algorithms, distributed rate limiting with Redis and where to enforce limits." },
  { id: "security", title: "Security", category: "backend", note: "notes/backend/security.md", tags: ["JWT", "OAuth2", "OWASP", "Spring Security"], summary: "AuthN vs AuthZ, sessions vs tokens, JWT, OAuth2/OIDC, Spring Security, OWASP Top 10, TLS, CORS and secrets." },

  { id: "prometheus", title: "Prometheus", category: "observability", note: "notes/observability/prometheus.md", tags: ["Metrics", "PromQL", "Alerting"], summary: "Pull-based metrics, metric types, PromQL and Alertmanager." },
  { id: "grafana", title: "Grafana", category: "observability", note: "notes/observability/grafana.md", tags: ["Dashboards", "Alerts", "Loki"], summary: "Data sources, dashboards, variables, alerting and the LGTM stack." },
  { id: "logging", title: "Logging & Observability", category: "observability", note: "notes/observability/logging.md", tags: ["SLF4J", "ELK", "OpenTelemetry", "SLO"], summary: "Three pillars, structured logging & MDC, ELK/EFK, distributed tracing, Actuator/Micrometer and alerting with SLI/SLO/SLA." },

  { id: "interview-prep", title: "Interview Prep", category: "interview", note: "notes/interview/interview-prep.md", tags: ["STAR", "LLD", "HLD", "Cheatsheets"], summary: "Behavioral STAR answers, intro/project templates, LLD/HLD round guides, one-page cheatsheets and a saved revision checklist." },
  { id: "dsa-arrays-hashing", title: "DSA: Arrays & Hashing", category: "dsa", note: "notes/dsa/dsa-arrays-hashing.md", tags: ["HashMap", "HashSet", "Counting"], summary: "Use HashMaps, HashSets and counting arrays to turn O(n\u00b2) searches into O(n): Two Sum, anagrams, top K, product of array, longest consecutive and more." },
  { id: "dsa-two-pointers", title: "DSA: Two Pointers", category: "dsa", note: "notes/dsa/dsa-two-pointers.md", tags: ["Left/right", "Fast/slow", "Sorted arrays"], summary: "Move two indices towards each other or at different speeds to solve sorted-array, palindrome and partition problems in O(n) with O(1) space." },
  { id: "dsa-sliding-window", title: "DSA: Sliding Window", category: "dsa", note: "notes/dsa/dsa-sliding-window.md", tags: ["Fixed window", "Variable window", "Counts in a window"], summary: "Keep a contiguous window and grow or shrink it from the edges, so substring and subarray questions run in O(n) instead of O(n\u00b2)." },
  { id: "dsa-prefix-kadane", title: "DSA: Prefix Sum & Kadane", category: "dsa", note: "notes/dsa/dsa-prefix-kadane.md", tags: ["Prefix sums", "Kadane", "HashMap of sums"], summary: "Precompute running totals so any range sum is one subtraction, and use Kadane's running best to find the best subarray in one pass." },
  { id: "dsa-stack", title: "DSA: Stack", category: "dsa", note: "notes/dsa/dsa-stack.md", tags: ["LIFO", "Monotonic stack", "Matching pairs"], summary: "Use last-in-first-out order to match brackets, evaluate expressions and find the next greater or smaller element in O(n) with a monotonic stack." },
  { id: "dsa-binary-search", title: "DSA: Binary Search", category: "dsa", note: "notes/dsa/dsa-binary-search.md", tags: ["Sorted search", "Search on answer", "Rotated arrays"], summary: "Halve the search space every step: on sorted arrays, on rotated arrays, and on the answer itself when a yes/no check is monotonic." },
  { id: "dsa-linked-list", title: "DSA: Linked List", category: "dsa", note: "notes/dsa/dsa-linked-list.md", tags: ["Pointer rewiring", "Fast/slow", "Dummy head"], summary: "Rewire next pointers carefully, use a dummy head to avoid edge cases, and use fast/slow pointers to find middles, cycles and the k-th node from the end." },
  { id: "dsa-trees", title: "DSA: Trees", category: "dsa", note: "notes/dsa/dsa-trees.md", tags: ["DFS", "BFS", "BST", "Recursion"], summary: "Solve tree problems with DFS (recursion that combines answers from children) or BFS (level by level with a queue), and use the BST ordering rule to prune." },
  { id: "dsa-tries", title: "DSA: Tries", category: "dsa", note: "notes/dsa/dsa-tries.md", tags: ["Prefix tree", "Autocomplete", "Word search"], summary: "Store words character by character in a tree so prefix lookups cost O(length of word), no matter how many words you store." },
  { id: "dsa-heap", title: "DSA: Heap / Priority Queue", category: "dsa", note: "notes/dsa/dsa-heap.md", tags: ["Min-heap", "Max-heap", "Top K", "Two heaps"], summary: "Use a heap to always get the smallest (or largest) item in O(log n), for top-K, k-way merges, scheduling and running medians." },
];
