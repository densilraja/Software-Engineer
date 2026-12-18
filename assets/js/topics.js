// Catalog of every topic in the site. Add a topic here, a note in /notes and a flow in /assets/js/flows.
window.CATEGORIES = [
  { id: "programming", title: "Core Programming", icon: "☕", blurb: "The language and framework you ship with every day." },
  { id: "fundamentals", title: "CS Fundamentals", icon: "🧠", blurb: "Operating systems, networking and databases: the questions every interview opens with." },
  { id: "design", title: "System Design", icon: "🏗️", blurb: "From classes and patterns (LLD) to distributed systems at scale (HLD)." },
  { id: "process", title: "Engineering Process", icon: "🔁", blurb: "How software moves from an idea to production." },
  { id: "cloud", title: "Cloud & DevOps", icon: "☁️", blurb: "Run, package, provision and configure infrastructure." },
  { id: "backend", title: "Advanced Backend", icon: "⚡", blurb: "Caching, streaming and protecting your services." },
  { id: "observability", title: "Observability", icon: "📈", blurb: "Know what your system is doing in production." }
];

window.TOPICS = [
  { id: "java", title: "Java", category: "programming", note: "notes/programming/java.md", tags: ["JVM", "OOP", "Collections", "Concurrency"], summary: "JVM internals, OOP, collections, streams, concurrency and memory management." },
  { id: "spring-boot", title: "Spring Boot", category: "programming", note: "notes/programming/spring-boot.md", tags: ["IoC", "REST", "JPA", "Security"], summary: "IoC container, auto-configuration, REST APIs, JPA, security and testing." },
  { id: "maven", title: "Maven", category: "programming", note: "notes/programming/maven.md", tags: ["Build", "Dependencies", "Plugins"], summary: "Build Java projects: POM, lifecycle, dependencies, plugins, multi-module builds and every command you need.", extra: true },

  { id: "os", title: "Operating Systems", category: "fundamentals", note: "notes/fundamentals/os.md", tags: ["Processes", "Scheduling", "Memory", "Deadlock"], summary: "Processes, threads, scheduling, synchronization, deadlocks and virtual memory." },
  { id: "cn", title: "Computer Networks", category: "fundamentals", note: "notes/fundamentals/cn.md", tags: ["OSI", "TCP/IP", "HTTP", "DNS"], summary: "OSI and TCP/IP models, TCP vs UDP, HTTP/HTTPS, DNS and what happens when you type a URL." },
  { id: "dbms", title: "DBMS & SQL", category: "fundamentals", note: "notes/fundamentals/dbms.md", tags: ["ACID", "Indexes", "Isolation", "SQL"], summary: "ACID, normalization, indexes, transactions, isolation levels and SQL you must know.", extra: true },

  { id: "lld", title: "Low-Level Design", category: "design", note: "notes/design/lld.md", tags: ["SOLID", "Patterns", "UML"], summary: "SOLID, design patterns and how to attack an LLD interview round." },
  { id: "hld", title: "High-Level Design", category: "design", note: "notes/design/hld.md", tags: ["Scaling", "CAP", "Sharding"], summary: "Scaling, load balancing, caching, sharding, CAP and a repeatable design framework." },
  { id: "microservices", title: "Microservices", category: "design", note: "notes/design/microservices.md", tags: ["Gateway", "Saga", "Circuit breaker"], summary: "Service boundaries, API gateway, service discovery, saga and resilience patterns.", extra: true },

  { id: "sdlc", title: "SDLC", category: "process", note: "notes/process/sdlc.md", tags: ["Agile", "Scrum", "Waterfall"], summary: "Phases of the life cycle, Waterfall vs Agile, Scrum ceremonies and artifacts." },
  { id: "git", title: "Git", category: "process", note: "notes/process/git.md", tags: ["Branching", "Rebase", "PR flow"], summary: "How Git stores data, branching strategies, merge vs rebase and fixing mistakes.", extra: true },
  { id: "cicd", title: "CI/CD", category: "process", note: "notes/process/cicd.md", tags: ["Pipelines", "GitHub Actions", "Deployments"], summary: "Continuous integration, delivery and deployment, pipeline stages and release strategies." },

  { id: "aws", title: "AWS", category: "cloud", note: "notes/cloud/aws.md", tags: ["EC2", "S3", "VPC", "IAM"], summary: "Core AWS services, networking, IAM and a reference three-tier architecture." },
  { id: "docker", title: "Docker", category: "cloud", note: "notes/cloud/docker.md", tags: ["Images", "Containers", "Compose"], summary: "Images, layers, containers, Dockerfiles, networking and Compose.", extra: true },
  { id: "kubernetes", title: "Kubernetes", category: "cloud", note: "notes/cloud/kubernetes.md", tags: ["Pods", "Deployments", "Services"], summary: "Architecture, core objects, scheduling, scaling and rollouts." },
  { id: "terraform", title: "Terraform", category: "cloud", note: "notes/cloud/terraform.md", tags: ["IaC", "State", "Modules"], summary: "Infrastructure as code, the plan/apply workflow, state, modules and best practices." },
  { id: "ansible", title: "Ansible", category: "cloud", note: "notes/cloud/ansible.md", tags: ["Playbooks", "Roles", "Inventory"], summary: "Agentless configuration management: inventory, playbooks, modules and roles." },

  { id: "redis", title: "Redis", category: "backend", note: "notes/backend/redis.md", tags: ["Cache", "Data types", "Persistence"], summary: "Data structures, caching patterns, eviction, persistence, replication and cluster." },
  { id: "kafka", title: "Apache Kafka", category: "backend", note: "notes/backend/kafka.md", tags: ["Topics", "Partitions", "Consumer groups"], summary: "Brokers, topics, partitions, consumer groups, delivery guarantees and replication." },
  { id: "rate-limiting", title: "Rate Limiting", category: "backend", note: "notes/backend/rate-limiting.md", tags: ["Token bucket", "Sliding window"], summary: "Algorithms, distributed rate limiting with Redis and where to enforce limits." },

  { id: "prometheus", title: "Prometheus", category: "observability", note: "notes/observability/prometheus.md", tags: ["Metrics", "PromQL", "Alerting"], summary: "Pull-based metrics, metric types, PromQL and Alertmanager." },
  { id: "grafana", title: "Grafana", category: "observability", note: "notes/observability/grafana.md", tags: ["Dashboards", "Alerts", "Loki"], summary: "Data sources, dashboards, variables, alerting and the LGTM stack." }
];
