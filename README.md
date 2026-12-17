# 🧑‍💻 Software Engineer: Study Materials

Notes, interview questions and **animated real-time workflows** for the topics every backend / software engineer needs, organised by category and published as a website with GitHub Pages.

**🌐 Live site:** https://densilraja.github.io/Software-Engineer/

Every topic page has two parts:
1. **An animated workflow**: press ▶ Play and watch requests, messages, packets and deployments move through the system step by step, with a narration of what is happening and why. Many topics have several scenarios (happy path, failure, scaling…).
2. **Notes**: concepts, tables, code, a real-world walkthrough that matches the animation, interview questions with answers, and resources.

Progress ("mark as done"), search across all notes and a light/dark theme are built in.

## 📚 Topics

| Category | Topics |
|---|---|
| ☕ Core Programming | [Java](notes/programming/java.md) · [Spring Boot](notes/programming/spring-boot.md) |
| 🧠 CS Fundamentals | [Operating Systems](notes/fundamentals/os.md) · [Computer Networks](notes/fundamentals/cn.md) · [DBMS & SQL](notes/fundamentals/dbms.md) ⭐ |
| 🏗️ System Design | [Low-Level Design](notes/design/lld.md) · [High-Level Design](notes/design/hld.md) · [Microservices](notes/design/microservices.md) ⭐ |
| 🔁 Engineering Process | [SDLC](notes/process/sdlc.md) · [Git](notes/process/git.md) ⭐ · [CI/CD](notes/process/cicd.md) |
| ☁️ Cloud & DevOps | [AWS](notes/cloud/aws.md) · [Docker](notes/cloud/docker.md) ⭐ · [Kubernetes](notes/cloud/kubernetes.md) · [Terraform](notes/cloud/terraform.md) · [Ansible](notes/cloud/ansible.md) |
| ⚡ Advanced Backend | [Redis](notes/backend/redis.md) · [Apache Kafka](notes/backend/kafka.md) · [Rate Limiting](notes/backend/rate-limiting.md) |
| 📈 Observability | [Prometheus](notes/observability/prometheus.md) · [Grafana](notes/observability/grafana.md) |

⭐ = bonus topics added because they connect the rest together.

### What the animations show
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

## 🗺️ Suggested study order
Java → OS → CN → DBMS → Git → Spring Boot → LLD → SDLC → Docker → CI/CD → AWS → Redis → Kafka → Rate Limiting → HLD → Microservices → Kubernetes → Terraform → Ansible → Prometheus → Grafana

## 🗂️ Repository layout
```text
index.html                 home page (catalog, search, progress)
topic.html                 topic page (animation + notes), e.g. topic.html?t=kafka
notes/<category>/<topic>.md   the notes, readable on GitHub too
assets/js/topics.js        catalog of categories and topics
assets/js/flow-engine.js   the animation engine (SVG, no dependencies)
assets/js/flows/<topic>.js one animated workflow per topic (plain data)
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
Nodes use a 1000 × 520 canvas. `to` can be an array to fan out to several nodes.
4. Run `node scripts/validate.js`, then push.

## 💻 Run locally
The pages load notes with `fetch`, so serve the folder rather than opening the file directly:
```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## 🚀 Deployment
Every push to `main` runs `.github/workflows/pages.yml`, which validates the content and publishes the site with GitHub Pages (Settings → Pages → Source: **GitHub Actions**).
