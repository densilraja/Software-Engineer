#!/usr/bin/env node
/**
 * Converts all existing notes (notes/**\/*.md) and flows (assets/js/flows/**\/*.js)
 * into static, self-registering lesson JS files under assets/js/lessons/, plus:
 *   - assets/js/course-data.js   (module/lesson catalog & search metadata)
 *   - assets/js/practice-data.js (interview Q&A extracted from <details> blocks)
 *
 * Hand-crafted lessons (marked `handcrafted: true`) are preserved on re-run.
 * No build step is needed at deploy/runtime: all generated files are committed static JS.
 */
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
global.window = {};
global.FLOWS = window.FLOWS = {};
eval(fs.readFileSync(path.join(root, "assets/js/topics.js"), "utf8"));
eval(fs.readFileSync(path.join(root, "assets/js/subtopics.js"), "utf8"));

const lessonsDir = path.join(root, "assets/js/lessons");
fs.mkdirSync(lessonsDir, { recursive: true });

// Ordered course modules with pastel folder colors (matching the warm paper aesthetic)
const MODULE_ORDER = [
  { id: "java",           color: "#d9822b", accent: "peach",    level: "Beginner" },
  { id: "spring-boot",    color: "#5b9a3c", accent: "sage",     level: "Intermediate" },
  { id: "jpa-hibernate",  color: "#8c6d3f", accent: "peach",    level: "Intermediate" },
  { id: "spring-cloud",   color: "#4f8a5b", accent: "sage",     level: "Intermediate" },
  { id: "maven",          color: "#c06c84", accent: "rose",     level: "Beginner" },
  { id: "gradle",         color: "#2b9348", accent: "mint",     level: "Beginner" },
  { id: "testing",        color: "#4d9078", accent: "mint",     level: "Intermediate" },
  { id: "python",         color: "#3776ab", accent: "sky",      level: "Beginner" },
  { id: "dbms",           color: "#7c5cbf", accent: "lavender", level: "Beginner" },
  { id: "nosql",          color: "#9b5de5", accent: "lavender", level: "Intermediate" },
  { id: "os",             color: "#3b82b8", accent: "sky",      level: "Intermediate" },
  { id: "cn",             color: "#2a9d8f", accent: "mint",     level: "Intermediate" },
  { id: "lld",            color: "#d96b94", accent: "rose",     level: "Intermediate" },
  { id: "lld-problems",   color: "#b5527a", accent: "rose",     level: "Intermediate" },
  { id: "hld",            color: "#5b9a3c", accent: "sage",     level: "Intermediate" },
  { id: "api-design",     color: "#2b8cbe", accent: "sky",      level: "Intermediate" },
  { id: "microservices",  color: "#6c757d", accent: "sky",      level: "Advanced" },
  { id: "sdlc",           color: "#d49b35", accent: "peach",    level: "Beginner" },
  { id: "git",            color: "#e06d53", accent: "peach",    level: "Beginner" },
  { id: "cicd",           color: "#4a8fe7", accent: "sky",      level: "Intermediate" },
  { id: "linux",          color: "#525252", accent: "sage",     level: "Beginner" },
  { id: "tomcat",         color: "#b8860b", accent: "peach",    level: "Beginner" },
  { id: "nginx",          color: "#2f9e44", accent: "mint",     level: "Intermediate" },
  { id: "devops-setup",   color: "#6b6b6b", accent: "sage",     level: "Beginner" },
  { id: "aws",            color: "#e59028", accent: "peach",    level: "Intermediate" },
  { id: "azure",          color: "#0078d4", accent: "sky",      level: "Intermediate" },
  { id: "gcp",            color: "#4285f4", accent: "sky",      level: "Beginner" },
  { id: "devsecops",      color: "#b03a2e", accent: "rose",     level: "Intermediate" },
  { id: "docker",         color: "#2b95d6", accent: "sky",      level: "Beginner" },
  { id: "kubernetes",     color: "#6b5ce7", accent: "lavender", level: "Advanced" },
  { id: "terraform",      color: "#8a5cf6", accent: "lavender", level: "Intermediate" },
  { id: "ansible",        color: "#c94a5a", accent: "rose",     level: "Intermediate" },
  { id: "redis",          color: "#d1495b", accent: "rose",     level: "Intermediate" },
  { id: "kafka",          color: "#3d7ea6", accent: "sky",      level: "Advanced" },
  { id: "rabbitmq",       color: "#c2603d", accent: "peach",    level: "Intermediate" },
  { id: "elasticsearch",  color: "#2f8f8a", accent: "mint",     level: "Intermediate" },
  { id: "rate-limiting",  color: "#5b9a3c", accent: "sage",     level: "Intermediate" },
  { id: "security",       color: "#c0392b", accent: "rose",     level: "Intermediate" },
  { id: "performance",    color: "#d35400", accent: "peach",    level: "Intermediate" },
  { id: "backend-patterns", color: "#2e86ab", accent: "sky",    level: "Intermediate" },
  { id: "logging",        color: "#e67e22", accent: "peach",    level: "Intermediate" },
  { id: "prometheus",     color: "#d97736", accent: "peach",    level: "Intermediate" },
  { id: "grafana",        color: "#3aa17e", accent: "mint",     level: "Intermediate" },
  { id: "sre",            color: "#8e44ad", accent: "lavender", level: "Intermediate" },
  { id: "interview-prep", color: "#2e7d32", accent: "sage",     level: "All Levels" },
  { id: "dsa-roadmap",    color: "#3a5a8a", accent: "sky",     level: "Beginner" },
  { id: "dsa-arrays-hashing", color: "#c0703a", accent: "mint",    level: "Beginner" },
  { id: "dsa-strings",    color: "#9a5fb0", accent: "lavender", level: "Beginner" },
  { id: "dsa-two-pointers", color: "#3f7fb0", accent: "lavender",level: "Beginner" },
  { id: "dsa-sliding-window", color: "#2f8f7a", accent: "peach",   level: "Intermediate" },
  { id: "dsa-prefix-kadane", color: "#9a6b2f", accent: "rose",    level: "Intermediate" },
  { id: "dsa-stack",      color: "#7a4fa0", accent: "sage",    level: "Intermediate" },
  { id: "dsa-binary-search", color: "#b0513f", accent: "sky",     level: "Intermediate" },
  { id: "dsa-linked-list", color: "#3f8f4f", accent: "mint",    level: "Intermediate" },
  { id: "dsa-trees",      color: "#4f8a2f", accent: "lavender",level: "Intermediate" },
  { id: "dsa-tries",      color: "#8a3f6f", accent: "peach",   level: "Intermediate" },
  { id: "dsa-heap",       color: "#a0602f", accent: "rose",    level: "Intermediate" },
  { id: "dsa-backtracking", color: "#6f4fa0", accent: "sage",    level: "Advanced" },
  { id: "dsa-graphs",     color: "#2f6f9a", accent: "sky",     level: "Advanced" },
  { id: "dsa-advanced-graphs", color: "#2f4f9a", accent: "mint",    level: "Advanced" },
  { id: "dsa-dp-1d",      color: "#9a2f5f", accent: "lavender",level: "Advanced" },
  { id: "dsa-dp-2d",      color: "#7a2f9a", accent: "peach",   level: "Advanced" },
  { id: "dsa-greedy",     color: "#5f7a2f", accent: "rose",    level: "Intermediate" },
  { id: "dsa-intervals",  color: "#2f8a8a", accent: "sage",    level: "Intermediate" },
  { id: "dsa-math-matrix", color: "#6f6f2f", accent: "sky",     level: "Intermediate" },
  { id: "dsa-bit-manipulation", color: "#4f4f6f", accent: "mint",    level: "Intermediate" },
  { id: "dsa-sorting",    color: "#5f5f5f", accent: "lavender",level: "Beginner" },
  { id: "zepto-architecture", color: "#7b3fa0", accent: "lavender", level: "Intermediate" },
  { id: "zepto-flows",    color: "#b04a7a", accent: "rose",    level: "Intermediate" },
  { id: "zepto-platform", color: "#c0392b", accent: "peach",   level: "Advanced" },
  { id: "zepto-devops",   color: "#2b7fb8", accent: "sky",     level: "Intermediate" },
  { id: "zepto-interview", color: "#2e7d32", accent: "sage",   level: "All Levels" },
  { id: "devops-projects", color: "#e8590c", accent: "peach",  level: "All Levels" },
];

// Blueprint lessons (real-world architecture & end-to-end designs)
const BLUEPRINT_KEYS = new Set([
  "hld",
  "hld/scalability",
  "hld/load-balancing",
  "hld/caching",
  "hld/db-scaling",
  "hld/url-shortener",
  "hld/chat-system",
  "hld/news-feed",
  "lld/parking-lot",
  "aws",
  "aws/vpc",
  "microservices",
  "microservices/saga",
  "microservices/outbox-cdc",
  "microservices/cqrs-event-sourcing",
  "kubernetes/architecture",
  "kafka/architecture",
  "redis/cluster",
  "rate-limiting/distributed",
  "cicd/blue-green",
  "cicd/canary",
  "prometheus/architecture",
  "grafana/data-sources",
  "security/oauth2-oidc",
  "security/jwt",
  "api-design/api-gateway",
  "api-design/idempotency",
  "logging/elk-efk",
  "logging/distributed-tracing",
  "testing/testcontainers",
  "devsecops/oidc-keyless-cicd",
  "devsecops/hashicorp-vault",
  "sre/rpo-rto-dr",
  "backend-patterns/file-uploads-presigned",
  "backend-patterns/webhooks",
  "kubernetes/zero-downtime-pdb",
  "dbms/zero-downtime-ddl"
]);

function pad2(n) {
  return String(n).padStart(2, "0");
}

function stripMd(str) {
  return (str || "")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function truncate(str, max) {
  if (!str) return "";
  if (str.length <= max) return str;
  return str.slice(0, max - 1).trimEnd() + "…";
}

function shortLabel(text, fallback) {
  const clean = (text || fallback || "")
    .replace(/["'`]/g, "")
    .replace(/\(.*?\)/g, "")
    .replace(/→|->/g, " ")
    .replace(/[^a-zA-Z0-9\s\-_/:.+]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const words = clean.split(" ").filter(Boolean);
  if (words.length === 0) return fallback || "Step";
  const candidate = words.slice(0, 3).join(" ");
  return truncate(candidate, 18);
}

function inferNodeKind(n) {
  if (n.kind === "db") return "db";
  if (n.kind === "cache") return "cache";
  if (n.kind === "queue") return "queue";
  const s = `${n.id} ${n.label} ${n.sub || ""} ${n.icon || ""}`.toLowerCase();
  if (/\b(user|users|client|clients|browser|mobile|caller|dev|developer|author|team|engineer|customer)\b|👥|👤|🧑‍|💻|📱|⌨️/.test(s)) return "users";
  if (/\b(db|database|postgres|mysql|sql|oracle|rds|aurora|dynamo|mongo|table|store|storage|etcd|tsdb|loki|tempo|wal|index|replica|primary|shard|ledger|cassandra)\b|🗄️|🪞/.test(s)) return "db";
  if (/\b(cache|redis|memcached|cdn|edge|tlb|buffer|pool)\b|⚡|🧠/.test(s)) return "cache";
  if (/\b(queue|kafka|sqs|sns|rabbit|broker|topic|partition|stream|event|bus|log|inbox|outbox|dlq)\b|📬|📨|📩|📤/.test(s)) return "queue";
  if (/\b(lb|load balancer|elb|alb|nlb|proxy|gateway|nginx|ingress|router|route53|dns|service|svc|mesh|istio|envoy|firewall|nacl|waf|nat|igw)\b|⚖️|🔀|🌍|🛡️|🚪/.test(s)) return "lb";
  if (/\b(bucket|s3|blob|volume|ebs|efs|disk|fs|file|inode|folder|repo|registry|ecr|jar|artifact|image|layer)\b|🪣|📁|📦|💿/.test(s)) return "bucket";
  if (/\b(server|app|node|host|ec2|pod|container|worker|vm|instance|broker|kubelet|api|controller|jvm|cpu|core|kernel|process|thread|scheduler|master|leader|follower|agent|runner|spring|bean|service)\b|🖥️|🏢|🤖|☕|⚙️|📊|🆕/.test(s)) return "server";
  if (/\b(cloud|aws|vpc|region|az|internet|cluster|zone|subnet|k8s|kubernetes|github|git)\b|☁️|🌐/.test(s)) return "cloud";
  return "box";
}

function parseMarkdown(mdText) {
  const lines = mdText.split(/\r?\n/);
  let title = "";
  let hook = "";
  const headings = [];
  const codeBlocks = [];
  const questions = [];
  const warnings = [];
  const bullets = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!title && /^#\s+/.test(line)) {
      title = stripMd(line.replace(/^#\s+/, ""));
    } else if (!hook && /^>\s+/.test(line)) {
      hook = stripMd(line.replace(/^>\s+/, "").replace(/^\*\*Goal:\*\*\s*/i, "").replace(/^\*\*Level:\*\*\s*(Beginner|Intermediate|Advanced)\s*·\s*/i, ""));
    } else if (/^##\s+/.test(line)) {
      const h = stripMd(line.replace(/^##\s+/, "").replace(/^\d+\.\s*/, ""));
      if (h && !/^(interview questions|resources|quick recap|summary)$/i.test(h)) {
        headings.push(h);
      }
    } else if (/^[-*]\s+/.test(line)) {
      const b = stripMd(line.replace(/^[-*]\s+/, ""));
      if (b.length > 18 && b.length < 180) {
        bullets.push(b);
        if (/\b(careful|avoid|pitfall|never|warning|watch out|trap|mistake|gotcha|however|cost|risk|limit|ceiling|deadlock|stale|leak|slow|not thread-safe|danger|spof|single point|fail)\b/i.test(b)) {
          warnings.push(b);
        }
      }
    }
  }

  // Extract fenced code blocks
  const codeRe = /```([a-zA-Z0-9_-]*)\r?\n([\s\S]*?)```/g;
  let m;
  while ((m = codeRe.exec(mdText)) !== null) {
    const lang = (m[1] || "text").trim();
    const text = m[2].trim();
    if (text && text.length <= 1600 && text.split("\n").length <= 28) {
      codeBlocks.push({ lang, text });
    }
  }

  // Extract <details><summary>Q</summary>A</details>
  const detRe = /<details>\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/gi;
  while ((m = detRe.exec(mdText)) !== null) {
    const q = stripMd(m[1]);
    const a = m[2].trim();
    if (q && a) questions.push({ q, a });
  }

  // Extract Quick recap bullets if present
  const recapIdx = mdText.search(/^##\s+(Quick revision|Quick recap|Summary|Key takeaways)/im);
  const recapBullets = [];
  if (recapIdx !== -1) {
    const slice = mdText.slice(recapIdx).split(/\r?\n/).slice(1);
    for (const l of slice) {
      if (/^##\s+/.test(l)) break;
      if (/^[-*]\s+/.test(l)) {
        recapBullets.push(stripMd(l.replace(/^[-*]\s+/, "")));
      }
    }
  }

  return { title, hook, headings, codeBlocks, questions, warnings, bullets, recapBullets };
}

function domainMetrics(topicId, categoryId, stepIdx, totalSteps, step, nodesCount, activeCount) {
  const isErr = step.kind === "err";
  const isWarn = step.kind === "warn";
  const isOk = step.kind === "ok";
  const pct = Math.round(((stepIdx + 1) / Math.max(1, totalSteps)) * 100);
  const status = isErr ? "bad" : isWarn ? "warn" : isOk ? "ok" : "neutral";
  const statusText = isErr ? "Error / Alert" : isWarn ? "Degraded" : isOk ? "Healthy" : "Active";

  if (["hld", "aws", "microservices", "rate-limiting", "redis", "kafka", "rabbitmq", "elasticsearch", "spring-cloud", "cn", "api-design", "security"].includes(topicId)) {
    const rps = isErr ? "32,000" : isWarn ? "18,400" : isOk ? "12,000" : `${(stepIdx + 1) * 2},400`;
    const lat = isErr ? "2,400 ms" : isWarn ? "380 ms" : isOk ? "18 ms" : `${24 + stepIdx * 7} ms`;
    const err = isErr ? "34%" : isWarn ? "4.2%" : "0.0%";
    const load = isErr ? "99%" : isWarn ? "84%" : `${Math.min(68, 22 + stepIdx * 6)}%`;
    return [
      { label: "REQUESTS / S", value: rps, status: isErr ? "bad" : "neutral", icon: "activity" },
      { label: "P95 LATENCY", value: lat, status: isErr ? "bad" : isWarn ? "warn" : "neutral", icon: "clock" },
      { label: "ERRORS", value: err, status: isErr ? "bad" : isWarn ? "warn" : "neutral", icon: "alert" },
      { label: "NODE LOAD", value: load, status: isErr ? "bad" : isWarn ? "warn" : "neutral", icon: "cpu" },
      { label: "STATUS", value: statusText, status, icon: "check" }
    ];
  }
  if (["kubernetes", "docker", "terraform", "ansible", "cicd", "prometheus", "grafana", "linux", "logging", "testing"].includes(topicId)) {
    return [
      { label: "PHASE", value: `${stepIdx + 1} / ${totalSteps}`, status: "neutral", icon: "layers" },
      { label: "COMPONENTS", value: `${activeCount} / ${nodesCount}`, status: "neutral", icon: "server" },
      { label: "HEALTH", value: isErr ? "Crash / Fail" : isWarn ? "Pending" : "Ready", status, icon: "check" },
      { label: "ERRORS", value: isErr ? "1+" : "0", status: isErr ? "bad" : "neutral", icon: "alert" }
    ];
  }
  if (["dbms", "nosql"].includes(topicId)) {
    return [
      { label: "STAGE", value: `${stepIdx + 1} / ${totalSteps}`, status: "neutral", icon: "layers" },
      { label: "QUERY TIME", value: isErr ? "1,850 ms" : isWarn ? "140 ms" : "4 ms", status: isErr ? "bad" : isWarn ? "warn" : "neutral", icon: "clock" },
      { label: "LOCKS / WAIT", value: isErr ? "Blocked" : isWarn ? "Contention" : "None", status: isErr ? "bad" : isWarn ? "warn" : "neutral", icon: "alert" },
      { label: "STATE", value: statusText, status, icon: "check" }
    ];
  }
  // java, spring-boot, maven, os, lld, sdlc, git
  return [
    { label: "STEP", value: `${stepIdx + 1} / ${totalSteps}`, status: "neutral", icon: "layers" },
    { label: "PROGRESS", value: `${pct}%`, status: "neutral", icon: "activity" },
    { label: "ACTIVE NODES", value: `${activeCount} / ${nodesCount}`, status: "neutral", icon: "cpu" },
    { label: "STATE", value: statusText, status, icon: "check" }
  ];
}

function buildLessonFromLegacy(key, topic, sub, moduleMeta, notePath) {
  const flowFile = path.join(root, "assets/js/flows", key + ".js");
  eval(fs.readFileSync(flowFile, "utf8").replace(/\r\n/g, "\n"));
  const flow = FLOWS[key];
  const mdText = fs.readFileSync(path.join(root, notePath), "utf8").replace(/\r\n/g, "\n");
  const parsed = parseMarkdown(mdText);

  const isOverview = sub.id === "overview";
  const isCheatsheet = /commands|interview-queries|revision-cheatsheets/.test(sub.id);
  const title = isOverview ? topic.title : sub.title;
  const hook = parsed.hook && parsed.hook.length > 18
    ? parsed.hook
    : (sub.summary && !isOverview ? (sub.summary.endsWith(".") ? sub.summary : sub.summary + ".") : topic.summary);

  // Convert nodes to isometric format (preserving 1000x520 layout coords for auto-projection)
  const nodes = flow.nodes.map((n) => ({
    id: n.id,
    label: n.label,
    sub: n.sub || "",
    icon: n.icon || "",
    kind: inferNodeKind(n),
    x: n.x,
    y: n.y,
    w: n.w || 150,
    h: n.h || 62
  }));

  const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const groups = (flow.groups || []).map((g) => ({ ...g }));

  // Collect all unique edges across all scenarios for subtle background dashed lines
  const allEdges = [];
  const seenEdge = new Set();
  flow.scenarios.forEach((sc) => {
    sc.steps.forEach((st) => {
      if (!st.from || !st.to) return;
      const targets = Array.isArray(st.to) ? st.to : [st.to];
      targets.forEach((to) => {
        const ek = [st.from, to].sort().join("|");
        if (!seenEdge.has(ek)) {
          seenEdge.add(ek);
          allEdges.push({ from: st.from, to });
        }
      });
    });
  });

  // Flatten scenarios into a sequential scripted lesson
  const steps = [];
  const visited = new Set();
  let codeCursor = 0;

  flow.scenarios.forEach((sc, scIdx) => {
    sc.steps.forEach((st, stIdx) => {
      const idx = steps.length;
      const isErr = st.kind === "err";
      const isWarn = st.kind === "warn";
      const isOk = st.kind === "ok";

      const tag = isErr ? "PROBLEM" : isWarn ? "PROBLEM" : isOk ? "FIX" : "CONCEPT";
      const targets = st.to ? (Array.isArray(st.to) ? st.to : [st.to]) : [];
      const activeIds = [st.at, st.from, ...targets].filter(Boolean);
      activeIds.forEach((id) => visited.add(id));

      const nodeStates = {};
      nodes.forEach((n) => {
        if (st.at === n.id) {
          nodeStates[n.id] = {
            state: isErr ? "overloaded" : isWarn ? "warn" : isOk ? "ok" : "active",
            load: isErr ? 99 : isWarn ? 82 : undefined,
            badge: st.label || undefined
          };
        } else if (st.from === n.id) {
          nodeStates[n.id] = { state: "active" };
        } else if (targets.includes(n.id)) {
          nodeStates[n.id] = {
            state: isErr ? "overloaded" : isWarn ? "warn" : isOk ? "ok" : "active",
            load: isErr ? 98 : isWarn ? 78 : undefined
          };
        } else if (visited.has(n.id)) {
          nodeStates[n.id] = { state: "done" };
        } else {
          nodeStates[n.id] = { state: "idle" };
        }
      });

      const packets = [];
      if (st.from && targets.length) {
        targets.forEach((to) => {
          packets.push({
            from: st.from,
            to,
            label: st.label || "",
            kind: isErr ? "fail" : isOk ? "ok" : isWarn ? "warn" : "req"
          });
        });
      }

      // What changed bullets
      const whatChanged = [];
      if (st.at) {
        const nm = nodeMap[st.at]?.label || st.at;
        whatChanged.push(`${nm}: ${st.label || "processes event"}`);
      } else if (st.from && targets.length) {
        const fn = nodeMap[st.from]?.label || st.from;
        const tn = targets.map((t) => nodeMap[t]?.label || t).join(", ");
        whatChanged.push(`${fn} → ${tn}${st.label ? ` (${st.label})` : ""}`);
      }
      if (scIdx > 0 && stIdx === 0) {
        whatChanged.unshift(`Scenario switched to: ${sc.name}`);
      }
      if (st.vars) whatChanged.push(Object.entries(st.vars).map(([k, v]) => `${k} = ${v}`).join(", "));
      if (topic.category === "dsa") {
        if (isErr) whatChanged.push("This path is rejected.");
        else if (isOk) whatChanged.push("Progress towards the answer.");
      } else if (isErr) whatChanged.push("Failure or overload triggered: watch latency & errors.");
      else if (isOk) whatChanged.push("Operation completed successfully.");

      // Watch out callout (pick from parsed warnings on problem/warn steps or key intervals)
      let watchOut = "";
      if ((isErr || isWarn) && parsed.warnings.length > 0) {
        watchOut = parsed.warnings[idx % parsed.warnings.length];
      }

      // Attach code from flow step or relevant markdown snippet
      let code = null;
      if (st.code) {
        code = { lang: st.lang || (topic.category === "projects" ? "java" : null) || (topic.id === "java" || topic.id === "spring-boot" || topic.category === "dsa" ? "java" : topic.id === "dbms" ? "sql" : "bash"), text: st.code };
      } else if (codeCursor < parsed.codeBlocks.length && (stIdx === 0 || isOk || idx % 3 === 1)) {
        code = parsed.codeBlocks[codeCursor++];
      }

      const stepTitle = st.label
        ? `${sc.name !== "Happy path" && flow.scenarios.length > 1 && stIdx === 0 ? sc.name + ": " : ""}${st.label}`
        : (sc.name || `Step ${idx + 1}`);

      const caption = `${sc.name} · step ${stIdx + 1}/${sc.steps.length}`;

      steps.push({
        id: `s${idx + 1}`,
        shortTitle: shortLabel(st.label, `Step ${idx + 1}`),
        title: truncate(stepTitle, 56),
        tag,
        scenario: flow.scenarios.length > 1 ? sc.name : "",
        explanation: st.note || `Step ${idx + 1} in ${flow.title}.`,
        watchOut,
        whatChanged,
        code,
        metrics: [], // filled after totalSteps known
        vars: st.vars || null,
        diagram: {
          mode: "projected",
          caption,
          nodeStates,
          packets
        }
      });
    });
  });

  // Fill metrics now that we know totalSteps
  let runVars = null, runScenario = null;
  steps.forEach((s, i) => {
    if (s.vars || runVars) {
      // carry DSA variables forward within a scenario so the panel always shows the full state
      if (s.scenario !== runScenario) { runVars = {}; runScenario = s.scenario; }
      runVars = { ...(runVars || {}), ...(s.vars || {}) };
      s.vars = { ...runVars };
    }
    const activeCount = Object.values(s.diagram.nodeStates).filter((x) => x.state !== "idle").length;
    const rawKind = s.tag === "PROBLEM" ? (s.diagram.packets.some((p) => p.kind === "fail") ? "err" : "warn") : s.tag === "FIX" ? "ok" : "neutral";
    s.metrics = domainMetrics(topic.id, topic.category, i, steps.length, { kind: rawKind }, nodes.length, activeCount);
    if (s.vars) {
      // DSA dry runs: show the algorithm's variables instead of generic metrics
      s.metrics = [{ label: "STEP", value: `${i + 1} / ${steps.length}`, status: "neutral", icon: "layers" }]
        .concat(Object.entries(s.vars).slice(-4).map(([k, v]) => ({ label: k.toUpperCase(), value: String(v), status: "neutral", icon: "activity" })));
    }
    delete s.vars;
  });

  // Build "You'll learn" objectives (4-5 items distributed across steps)
  // Real learning goals: Quick revision bullets minus boilerplate, then interview questions.
  const boiler = /^(watch out: skipping the basics|in the animation:|remember the analogy:|practice .* once with a small snippet)/i;
  const rawObj = parsed.recapBullets
    .filter((b) => b && !boiler.test(b))
    .map((b) => b.replace(/^(what it is|in short|key idea):\s*/i, ""))
    .filter((b) => b.length > 8)
    .slice(0, 5);
  for (const qa of parsed.questions) {
    if (rawObj.length >= 4) break;
    rawObj.push(`Answer: ${qa.q}`);
  }
  if (rawObj.length === 0) {
    rawObj.push(`Trace ${title} end to end`, `Identify common failure modes and trade-offs`, `Apply ${title} in production and interviews`);
  }
  const objectives = rawObj.map((text, oi) => ({
    text: truncate(text, 88),
    step: Math.min(steps.length - 1, Math.round(((oi + 1) / rawObj.length) * (steps.length - 1)))
  }));

  // Estimate reading/study duration in minutes
  const wordCount = mdText.split(/\s+/).length;
  const durationMin = Math.max(4, Math.min(25, Math.round(wordCount / 160 + steps.length * 0.45)));

  const lesson = {
    id: key,
    topicId: topic.id,
    subId: sub.id,
    title,
    hook,
    diagramTitle: flow.title || title,
    duration: `${durationMin} min`,
    level: isOverview ? "Beginner" : (sub.level || moduleMeta.level),
    tags: topic.tags || [],
    notePath,
    isCheatsheet,
    isBlueprint: BLUEPRINT_KEYS.has(key),
    nodes,
    groups,
    edges: allEdges,
    objectives,
    steps
  };

  return { lesson, questions: parsed.questions, keywords: parsed.headings.slice(0, 12) };
}

// Run conversion
const modules = [];
const allLessonsMeta = [];
const allPractice = [];
let preservedCount = 0;
let generatedCount = 0;

MODULE_ORDER.forEach((modMeta, modIdx) => {
  const topic = window.TOPICS.find((t) => t.id === modMeta.id);
  if (!topic) return;
  const cat = window.CATEGORIES.find((c) => c.id === topic.category);
  const subs = [
    { id: "overview", title: "Overview", summary: topic.summary },
    ...((window.SUBTOPICS || {})[topic.id] || [])
  ];

  const modLessons = [];
  subs.forEach((sub, subIdx) => {
    const key = sub.id === "overview" ? topic.id : `${topic.id}/${sub.id}`;
    const notePath = sub.id === "overview" ? topic.note : topic.note.replace(/\.md$/, "") + "/" + sub.id + ".md";
    const outFile = path.join(lessonsDir, key + ".js");

    // Check if an existing handcrafted lesson should be preserved
    let existing = null;
    if (fs.existsSync(outFile)) {
      try {
        const tmpWin = { LESSONS: {} };
        const src = fs.readFileSync(outFile, "utf8");
        const fn = new Function("window", src);
        fn(tmpWin);
        if (tmpWin.LESSONS[key] && tmpWin.LESSONS[key].handcrafted) {
          existing = tmpWin.LESSONS[key];
        }
      } catch {}
    }

    const { lesson, questions, keywords } = buildLessonFromLegacy(key, topic, sub, modMeta, notePath);
    const finalLesson = existing || lesson;
    if (existing && !existing.level) existing.level = sub.level || lesson.level;
    if (existing && (!existing.objectives || existing.objectives.some((o) => /^Understand /.test(o.text)))) existing.objectives = lesson.objectives;

    if (existing) {
      preservedCount++;
      const src = fs.readFileSync(outFile, "utf8");
      const head = src.slice(0, src.indexOf("window.LESSONS[" + JSON.stringify(key) + "]"));
      fs.writeFileSync(outFile, head + "window.LESSONS[" + JSON.stringify(key) + "] = " + JSON.stringify(existing) + ";\n", "utf8");
    } else {
      fs.mkdirSync(path.dirname(outFile), { recursive: true });
      const banner = `// Auto-generated from ${notePath} and assets/js/flows/${key}.js\nwindow.LESSONS = window.LESSONS || {};\nwindow.LESSONS[${JSON.stringify(key)}] = `;
      fs.writeFileSync(outFile, banner + JSON.stringify(finalLesson) + ";\n", "utf8");
      generatedCount++;
    }

    const meta = {
      id: key,
      topicId: topic.id,
      moduleId: topic.id,
      moduleNum: pad2(modIdx + 1),
      moduleTitle: topic.title,
      lessonNum: subIdx + 1,
      lessonTotal: subs.length,
      title: finalLesson.title,
      hook: finalLesson.hook,
      duration: finalLesson.duration,
      level: finalLesson.level,
      stepCount: finalLesson.steps.length,
      category: topic.category,
      categoryTitle: cat ? cat.title : topic.category,
      accent: modMeta.accent,
      color: modMeta.color,
      notePath,
      isBlueprint: !!finalLesson.isBlueprint,
      isCheatsheet: !!finalLesson.isCheatsheet,
      ...(sub.blind75 ? { blind75: true } : {}),
      ...(sub.lc ? { lc: sub.lc } : {}),
      handcrafted: !!finalLesson.handcrafted,
      tags: finalLesson.tags || topic.tags || [],
      keywords
    };
    modLessons.push(meta);
    allLessonsMeta.push(meta);

    questions.forEach((qa, qi) => {
      allPractice.push({
        id: `${key}#q${qi + 1}`,
        lessonId: key,
        lessonTitle: finalLesson.title,
        topicId: topic.id,
        moduleTitle: topic.title,
        accent: modMeta.accent,
        q: qa.q,
        a: qa.a
      });
    });
  });

  modules.push({
    id: topic.id,
    num: pad2(modIdx + 1),
    title: topic.title,
    category: topic.category,
    categoryTitle: cat ? cat.title : topic.category,
    ...(topic.group ? { group: topic.group } : {}),
    color: modMeta.color,
    accent: modMeta.accent,
    lessonCount: modLessons.length,
    lessonIds: modLessons.map((l) => l.id)
  });
});

fs.writeFileSync(
  path.join(root, "assets/js/course-data.js"),
  `// Course catalog generated by scripts/build-lessons.js\nwindow.COURSE_DATA = ${JSON.stringify({ modules, lessons: allLessonsMeta })};\n`,
  "utf8"
);

fs.writeFileSync(
  path.join(root, "assets/js/practice-data.js"),
  `// Practice Q&A extracted from notes/**\/*.md by scripts/build-lessons.js\nwindow.PRACTICE_DATA = ${JSON.stringify(allPractice)};\n`,
  "utf8"
);

console.log(`✓ Generated ${generatedCount} lesson files (preserved ${preservedCount} handcrafted).`);
console.log(`✓ Wrote course-data.js (${modules.length} modules, ${allLessonsMeta.length} lessons).`);
console.log(`✓ Wrote practice-data.js (${allPractice.length} interview questions).`);

// Flashcards are built from the same notes
require("./build-flashcards.js");
