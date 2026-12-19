# 🧑‍💻 Software Engineer: Study Materials

Notes, interview questions and **animated real-time workflows** for the topics every backend / software engineer needs, organised by category and published as a website with GitHub Pages.

**🌐 Live site:** https://densilraja.github.io/Software-Engineer/

Every topic page has two parts:
1. **An animated workflow**: press ▶ Play and watch requests, messages, packets and deployments move through the system step by step, with a narration of what is happening and why. Many topics have several scenarios (happy path, failure, scaling…).
2. **Notes**: concepts, tables, code, a real-world walkthrough that matches the animation, interview questions with answers, and resources.

Progress ("mark as done"), search across all notes and a light/dark theme are built in.

**719 subtopic pages (791 lessons total across 72 topics), including a full DSA section with 169 problems and a Projects section with a real project explained end to end plus 11 DevOps lab projects.** Every topic is split into focused subtopics, and **each subtopic has its own notes, animated workflow, runnable code/commands, interview Q&As and revision cheatsheet**. Open a topic in the interactive 3-column course UI (`index.html#lesson=java/overriding`) or via legacy links (`topic.html?t=java&s=overriding`).

**Hands-on everywhere:** runnable Java and Spring Boot code, Docker/Git/GitHub/Maven commands, SQL practice queries (plus 30 interview queries), AWS console + CLI creation steps for every service, and a `commands` cheat-sheet page for every tool topic (kubectl/helm, terraform, ansible, redis-cli, kafka CLI, promtool, Grafana API, AWS CLI, Linux, networking, CI/CD).

## 📚 Topics

| Category | Topics |
|---|---|
| ☕ Core Programming | [Java](notes/programming/java.md) · [Spring Boot](notes/programming/spring-boot.md) · [Hibernate & JPA](notes/programming/jpa-hibernate.md) · [Spring Cloud](notes/programming/spring-cloud.md) · [Maven](notes/programming/maven.md) ⭐ · [Gradle](notes/programming/gradle.md) ⭐ · [Testing](notes/programming/testing.md) · [Python for DevOps](notes/programming/python.md) |
| 🧠 CS Fundamentals | [DBMS & SQL](notes/fundamentals/dbms.md) ⭐ · [NoSQL](notes/fundamentals/nosql.md) · [Operating Systems](notes/fundamentals/os.md) · [Computer Networks](notes/fundamentals/cn.md) |
| 🧩 DSA & Problem Solving | [Start Here: roadmap and pattern cheatsheet](notes/dsa/dsa-roadmap.md) · 20 patterns, from [Arrays & Hashing](notes/dsa/dsa-arrays-hashing.md) and [Two Pointers](notes/dsa/dsa-two-pointers.md) through [Trees](notes/dsa/dsa-trees.md), [Graphs](notes/dsa/dsa-graphs.md) and [Dynamic Programming](notes/dsa/dsa-dp-1d.md) to [Bit Manipulation](notes/dsa/dsa-bit-manipulation.md) and [Sorting](notes/dsa/dsa-sorting.md). Every problem has brute force vs optimal, Java that compiles and runs, complexity and an animated dry run. All Blind 75 problems are included and tracked. |
| 🚀 Projects | **Zepto Clone** (quick commerce, Spring Boot + MySQL + Redis): [Architecture](notes/projects/zepto-architecture.md) (stack, code structure, schema, API) · [Backend Flows](notes/projects/zepto-flows.md) (JWT refresh rotation, OTP reset, idempotent checkout, stock locking, Razorpay, SSE tracking) · [Redis, Security & Reliability](notes/projects/zepto-platform.md) (caching, rate limiting, outbox, observability, Hikari) · [Docker, CI/CD & Testing](notes/projects/zepto-devops.md) · [Interview Explanation](notes/projects/zepto-interview.md) (pitch, whiteboard, STAR stories, 40+ Q&A, resume bullets). **[DevOps Projects](notes/projects/devops-projects.md)**: 11 end to end labs, from GitHub, Jenkins and Tomcat on EC2 through Ansible, Docker, ALB + Auto Scaling, RDS, Compose and kubeadm to Nexus, SonarQube and a full DevSecOps pipeline |
| 🏗️ System Design | [Low-Level Design](notes/design/lld.md) · [LLD Problems (Machine Coding)](notes/design/lld-problems.md) · [High-Level Design](notes/design/hld.md) · [API Design](notes/design/api-design.md) · [Microservices](notes/design/microservices.md) ⭐ |
| 🔁 Engineering Process | [SDLC](notes/process/sdlc.md) · [Git](notes/process/git.md) ⭐ · [CI/CD](notes/process/cicd.md) |
| ☁️ Cloud & DevOps | [Linux & Shell](notes/cloud/linux.md) · [AWS](notes/cloud/aws.md) · [Azure](notes/cloud/azure.md) · [GCP](notes/cloud/gcp.md) ⭐ · [Docker](notes/cloud/docker.md) ⭐ · [Kubernetes](notes/cloud/kubernetes.md) · [Terraform](notes/cloud/terraform.md) · [Ansible](notes/cloud/ansible.md) · [DevSecOps](notes/cloud/devsecops.md) · [Tomcat](notes/cloud/tomcat.md) · [nginx](notes/cloud/nginx.md) · [Tool Install Guides (Ubuntu)](notes/cloud/devops-setup.md) |
| ⚡ Advanced Backend | [Redis](notes/backend/redis.md) · [Apache Kafka](notes/backend/kafka.md) · [RabbitMQ](notes/backend/rabbitmq.md) · [Elasticsearch](notes/backend/elasticsearch.md) · [Rate Limiting](notes/backend/rate-limiting.md) · [Security](notes/backend/security.md) · [Performance & Profiling](notes/backend/performance.md) · [Production Backend Patterns](notes/backend/backend-patterns.md) |
| 📈 Observability | [Logging & Observability](notes/observability/logging.md) · [Prometheus](notes/observability/prometheus.md) · [Grafana](notes/observability/grafana.md) · [SRE, Incidents & DR](notes/observability/sre.md) |
| 🎯 Interview Prep | [Interview Prep](notes/interview/interview-prep.md) (STAR, templates, LLD/HLD guide, one-page cheatsheets, revision checklist) |

⭐ = bonus topics added because they connect the rest together.

### Subtopics per topic
| Topic | Pages | Topic | Pages | Topic | Pages |
|---|---|---|---|---|---|
| Java | 30 | AWS | 23 | LLD (all 23 GoF patterns) | 30 |
| Kubernetes | 21 | Spring Boot | 15 | OS | 12 |
| CN | 15 | DBMS & SQL | 23 | HLD (6 full case studies) | 14 |
| Microservices | 11 | Kafka | 11 | Git | 11 |
| CI/CD | 13 | Docker | 11 | Redis | 11 |
| SDLC | 11 | Terraform | 10 | Ansible | 10 |
| Prometheus | 9 | Rate Limiting | 8 | Grafana | 8 |
| Maven | 9 | API Design | 12 | Linux & Shell | 14 |
| Security | 11 | Testing | 10 | Logging & Obs. | 7 |
| NoSQL | 5 | Interview Prep | 5 | Hibernate & JPA | 7 |
| Spring Cloud | 6 | RabbitMQ | 6 | Elasticsearch | 6 |
| LLD Problems (Easy/Medium/Hard) | 28 | Azure | 8 | Tomcat | 5 |
| nginx | 7 | Python for DevOps | 7 | Tool Install Guides | 10 |
| DevOps Projects | 11 | DevSecOps | 5 | SRE, Incidents & DR | 5 |
| Performance & Profiling | 5 | Production Backend Patterns | 6 | Gradle | 3 |
| Google Cloud (GCP) | 3 | | | | |

The full list with one-line summaries lives in [`assets/js/subtopics.js`](assets/js/subtopics.js); every subtopic's notes are readable on GitHub under `notes/<category>/<topic>/`.

### What the topic-overview animations show
| Topic | Workflow |
|---|---|
| Java | Source → bytecode → class loading → stack/heap → JIT; generational garbage collection |
| Spring Boot | Startup (component scan, auto-config, beans); POST request through filters, DispatcherServlet, service, JPA; validation error |
| OS | Process state transitions with scheduling and I/O; page fault handling with MMU/TLB |
| CN | Recursive DNS lookup; TCP handshake + TLS 1.3 + HTTP |
| DBMS | Query parse → optimise → B+ tree index → buffer pool; UPDATE with WAL and checkpoint |
| LLD | Parking lot with Singleton, Strategy, Factory, Observer, DIP |
| HLD | Cache-aside reads with replicas; writes with queue; server failure |
| Microservices | Saga orchestration happy path; circuit breaker + compensation |
| SDLC | Waterfall phases; Scrum sprint loop |
| Git | Feature branch → PR → review → merge; rebase on main |
| CI/CD | Green pipeline with canary; failing tests and automatic rollback |
| AWS | Three-tier request path; auto scaling and Multi-AZ failover |
| Docker | Build & push layers; run containers with network and volume |
| Kubernetes | `kubectl apply` reconciliation; Service traffic; self-healing, HPA, rolling update |
| Terraform | init → plan → apply with remote state and locking; change + drift |
| Ansible | Playbook over SSH, idempotent tasks, handlers |
| Redis | Cache-aside hit/miss; AOF, replication and Sentinel failover |
| Kafka | Keyed produce with replication and acks; consumer groups, offsets, rebalance |
| Rate Limiting | Distributed token bucket in Redis; burst → 429 |
| Prometheus | Scrape, store, query; alert pending → firing → Alertmanager |
| Grafana | Debugging a latency spike across metrics → logs → traces; alerting |

## 🎮 Learning features
- **What if?** on any animation: raise the users slider, turn the cache off, or click a box to kill it, and watch latency, errors and load react.
- **Speed and scrubber**: 0.5x to 2x playback, drag through steps, or auto-play them.
- **Request tracing**: click a moving dot to see its path, per-hop latency and which component handled it.
- **Code synced to the animation**: the line that matches the current step is highlighted.
- **Predict the next step** prompts mid-lesson and a **quiz** after each lesson.
- **Review tab**: flashcards with spaced repetition (built from each lesson's quick revision) and a timed **interview mode**.
- **Progress tab**: streak, 365-day activity heatmap, topics done and weak areas from your quiz, card and interview results.
- **DSA tracker** (Progress tab): Blind 75 checklist, all 169 DSA problems by pattern, and an Easy / Medium / Hard split. A problem counts as solved when you finish its dry run.

Progress is stored in the browser (localStorage). Rebuild lesson data and flashcards after editing notes with `node scripts/build-lessons.js`.

## 🗺️ Suggested study order
Java → Spring Boot → Maven → Testing → DBMS & SQL → NoSQL → OS → CN → Git → Linux & Shell → LLD → API Design → HLD → Microservices → Security → SDLC → Docker → CI/CD → AWS → Redis → Kafka → Rate Limiting → Kubernetes → Terraform → Ansible → Logging & Observability → Prometheus → Grafana → Interview Prep

DSA runs alongside the rest: start with **DSA: Start Here**, then follow the 20 patterns in order (Arrays & Hashing → Two Pointers → Sliding Window → ... → Sorting & Basics).

## 🗂️ Repository layout
```text
index.html                 home page (catalog, search, progress)
topic.html                 topic overview or subtopic page, e.g. topic.html?t=kafka or topic.html?t=kafka&s=offsets
notes/<category>/<topic>.md           topic overview notes
notes/<category>/<topic>/<sub>.md     subtopic notes (readable on GitHub too)
assets/js/topics.js        catalog of categories and topics
assets/js/subtopics.js     subtopic lists per topic (id, title, summary)
assets/js/flow-engine.js   the animation engine (SVG, no dependencies)
assets/js/flows/<topic>.js         topic overview animation (plain data)
assets/js/flows/<topic>/<sub>.js   subtopic animation, registers FLOWS["<topic>/<sub>"]
assets/vendor/             marked (Markdown) and highlight.js, vendored so the site has no CDN dependency
scripts/validate.js        checks every topic has notes and a valid workflow (runs in CI)
.github/workflows/pages.yml   validates and deploys to GitHub Pages on every push to main
```

## ➕ Adding a topic
1. Add an entry to `assets/js/topics.js` (`id`, `title`, `category`, `note`, `tags`, `summary`).
2. Write `notes/<category>/<id>.md`.
3. Create `assets/js/flows/<id>.js`:
```js
FLOWS["my-topic"] = {
  title: "What this workflow shows",
  nodes: [
    { id: "client", label: "Client", sub: "browser", icon: "💻", x: 120, y: 260 },
    { id: "api", label: "API", icon: "🖥️", x: 500, y: 260 }
  ],
  scenarios: [{
    name: "Happy path",
    steps: [
      { from: "client", to: "api", label: "GET /items", note: "Explain what happens and why." },
      { at: "api", label: "validate", note: "A step inside one node." },
      { from: "api", to: "client", label: "200 OK", kind: "ok", note: "kind can be ok, err or warn." }
    ]
  }]
};
```
Nodes use a 1000 × 520 canvas; `x`, `y` are the node's **centre** (default size 150 × 62, override with `w`/`h`). `to` can be an array to fan out to several nodes; `from` is always a single node id. Optional `code` on a step shows a snippet beside the animation, and `groups` draw labelled boxes (`x`, `y` = top-left).
4. Run `node scripts/validate.js`, then push.

## ➕ Adding a subtopic
1. Add `{ id, title, summary }` to the topic's list in `assets/js/subtopics.js`.
2. Write `notes/<category>/<topic>/<id>.md` (title, `>` summary, sections, interview questions in `<details>`, quick recap).
3. Create `assets/js/flows/<topic>/<id>.js` with `FLOWS["<topic>/<id>"] = { … }` in the same format as above.
4. `node scripts/validate.js` checks every subtopic has notes and a valid animation.

## 💻 Run locally
The pages load notes with `fetch`, so serve the folder rather than opening the file directly:
```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## 🚀 Deployment
Every push to `main` runs `.github/workflows/pages.yml`, which validates the content and publishes the site with GitHub Pages (Settings → Pages → Source: **GitHub Actions**).
