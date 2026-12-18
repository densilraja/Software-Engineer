// Hand-crafted flagship interactive isometric lesson: Caching Strategies
window.LESSONS = window.LESSONS || {};
window.LESSONS["hld/caching"] = {
  id: "hld/caching",
  handcrafted: true,
  topicId: "hld",
  subId: "caching",
  title: "Caching Strategies",
  hook: "Your database is drowning in identical reads. Put fast memory in front of it.",
  diagramTitle: "Cache-Aside, Misses & Stampedes",
  duration: "10 min",
  level: "Intermediate",
  tags: ["Caching", "Redis", "TTL", "Stampede", "HLD"],
  notePath: "notes/design/hld/caching.md",
  isBlueprint: true,
  isCheatsheet: false,
  sceneType: "isometric-stage",
  nodes: [
    { id: "app",   label: "App Server", kind: "server", x: 430, y: 270, tone: "sage" },
    { id: "cache", label: "Redis Cache", kind: "cache", x: 630, y: 165, tone: "peach" },
    { id: "db",    label: "Postgres DB", kind: "db",    x: 685, y: 340, tone: "blue" }
  ],
  platform: {
    p1: { x: 185, y: 245 },
    p2: { x: 510, y: 425 },
    width: 52
  },
  objectives: [
    { text: "Trace a cache-aside hit vs a cache miss", step: 2 },
    { text: "Understand why cache stampedes overwhelm databases", step: 3 },
    { text: "Prevent stampedes with TTL jitter and locking", step: 4 },
    { text: "Choose between cache-aside, write-through, and write-back", step: 5 }
  ],
  steps: [
    {
      id: "s1",
      shortTitle: "No cache",
      title: "Every read hits the database",
      tag: "PROBLEM",
      explanation: "10,000 users refresh the trending homepage every second. Without a cache, Postgres executes the exact same expensive SQL query 10,000 times per second and saturates at 97% CPU.",
      watchOut: "Disk-backed SQL databases are great at durability and joins, not serving identical hot reads at 50k req/s.",
      whatChanged: ["0% cache hit ratio", "Postgres DB pinned at 97% CPU"],
      metrics: [
        { label: "REQUESTS / S", value: "10,000", status: "neutral", icon: "activity" },
        { label: "CACHE HIT", value: "0%", status: "bad", icon: "layers" },
        { label: "DB LOAD", value: "97%", status: "bad", icon: "cpu" },
        { label: "P95 LATENCY", value: "620 ms", status: "bad", icon: "clock" }
      ],
      diagram: {
        users: 28,
        caption: "no cache · DB overloaded",
        nodeStates: {
          app: { visible: true, state: "ok", load: 38, label: "App Server" },
          db:  { visible: true, state: "overloaded", load: 97, label: "Postgres DB" }
        },
        streams: [
          { fromUser: 0.48, to: "app", rate: 2.2, failRate: 0 },
          { from: "app", to: "db", rate: 2.4, failRate: 0.2 }
        ]
      }
    },
    {
      id: "s2",
      shortTitle: "Cache miss",
      title: "Cache-aside: the first miss",
      tag: "CONCEPT",
      explanation: "You introduce Redis in front of Postgres. On the very first request for `trending:v1`, Redis returns a **miss** (`nil`). The app queries Postgres once, stores the result in Redis with a TTL of 5 minutes, and returns it.",
      whatChanged: ["Added Redis cache node (in-memory)", "1 DB query populates `trending:v1` (TTL 300s)"],
      code: {
        lang: "java",
        text: "String data = redis.get(\"trending:v1\");\nif (data == null) {\n  data = db.queryTrending();          // 1 DB read\n  redis.setex(\"trending:v1\", 300, data);\n}\nreturn data;"
      },
      metrics: [
        { label: "REQUESTS / S", value: "10,000", status: "neutral", icon: "activity" },
        { label: "CACHE HIT", value: "0% (cold)", status: "warn", icon: "layers" },
        { label: "DB LOAD", value: "42%", status: "neutral", icon: "cpu" },
        { label: "P95 LATENCY", value: "45 ms", status: "neutral", icon: "clock" }
      ],
      diagram: {
        users: 18,
        caption: "cold miss · populating",
        nodeStates: {
          app:   { visible: true, state: "ok", load: 32, label: "App Server" },
          cache: { visible: true, state: "warn", load: 12, label: "Redis (miss)" },
          db:    { visible: true, state: "ok", load: 42, label: "Postgres DB" }
        },
        streams: [
          { fromUser: 0.48, to: "app", rate: 1.5, failRate: 0 },
          { from: "app", to: "cache", rate: 1, failRate: 0.3 },
          { from: "app", to: "db", rate: 1, failRate: 0 }
        ]
      }
    },
    {
      id: "s3",
      shortTitle: "Cache hit",
      title: "99% served from memory",
      tag: "FIX",
      explanation: "Now 99% of reads hit Redis directly in under 1 millisecond. Postgres CPU drops from 97% down to a peaceful 6%, and p95 latency plunges to 4 ms.",
      watchOut: "In-memory caches trade freshness for speed. Until the TTL expires or you explicitly delete the key, users may read slightly stale data.",
      whatChanged: ["Cache hit ratio: 0% → 99%", "DB load dropped 97% → 6%", "p95 latency: 620 ms → 4 ms"],
      metrics: [
        { label: "REQUESTS / S", value: "10,000", status: "neutral", icon: "activity" },
        { label: "CACHE HIT", value: "99%", status: "ok", icon: "layers" },
        { label: "DB LOAD", value: "6%", status: "ok", icon: "cpu" },
        { label: "P95 LATENCY", value: "4 ms", status: "ok", icon: "clock" }
      ],
      diagram: {
        users: 28,
        caption: "warm cache · 99% hit",
        nodeStates: {
          app:   { visible: true, state: "ok", load: 24, label: "App Server" },
          cache: { visible: true, state: "ok", load: 28, label: "Redis Cache" },
          db:    { visible: true, state: "ok", load: 6, label: "Postgres DB" }
        },
        streams: [
          { fromUser: 0.48, to: "app", rate: 2.2, failRate: 0 },
          { from: "app", to: "cache", rate: 2.4, failRate: 0 },
          { from: "app", to: "db", rate: 0, failRate: 0, dashedOnly: true }
        ]
      }
    },
    {
      id: "s4",
      shortTitle: "Stampede",
      title: "The thundering herd (stampede)",
      tag: "PROBLEM",
      explanation: "At `t = 300s`, the hot key expires. Instantly, 5,000 concurrent requests miss Redis at the exact same millisecond and all 5,000 slam Postgres simultaneously to recompute the same value.",
      watchOut: "If you set identical TTLs on thousands of keys loaded at startup, they all expire together (cache avalanche).",
      whatChanged: ["Hot key `trending:v1` expired", "5,000 concurrent misses hit Postgres", "DB load spiked 6% → 99%"],
      metrics: [
        { label: "REQUESTS / S", value: "10,000", status: "neutral", icon: "activity" },
        { label: "CACHE HIT", value: "12%", status: "bad", icon: "layers" },
        { label: "DB LOAD", value: "99%", status: "bad", icon: "cpu" },
        { label: "P95 LATENCY", value: "2.1 s", status: "bad", icon: "clock" }
      ],
      diagram: {
        users: 34,
        caption: "stampede · key expired",
        nodeStates: {
          app:   { visible: true, state: "warn", load: 82, label: "App Server" },
          cache: { visible: true, state: "warn", load: 18, label: "Redis (expired)" },
          db:    { visible: true, state: "overloaded", load: 99, label: "Postgres DB" }
        },
        streams: [
          { fromUser: 0.48, to: "app", rate: 2.5, failRate: 0 },
          { from: "app", to: "cache", rate: 1.5, failRate: 0.8 },
          { from: "app", to: "db", rate: 2.8, failRate: 0.4 }
        ]
      }
    },
    {
      id: "s5",
      shortTitle: "Mitigate",
      title: "Jitter TTLs & single-flight locks",
      tag: "FIX",
      explanation: "Two small tricks stop stampedes cold:\n\n1. **Single-flight / mutex:** only one request queries the DB on a miss; the others wait briefly or read the stale value.\n2. **TTL jitter:** add random seconds (`300 + rand(0, 60)`) so keys never expire in lockstep.",
      whatChanged: ["Added per-key lock (1 DB query per miss)", "Randomized TTLs to prevent avalanches", "DB load back down to 8%"],
      code: {
        lang: "java",
        text: "int ttl = 300 + ThreadLocalRandom.current().nextInt(60);\nredis.setex(\"trending:v1\", ttl, data);"
      },
      metrics: [
        { label: "REQUESTS / S", value: "10,000", status: "neutral", icon: "activity" },
        { label: "CACHE HIT", value: "99.4%", status: "ok", icon: "layers" },
        { label: "DB LOAD", value: "8%", status: "ok", icon: "cpu" },
        { label: "P95 LATENCY", value: "5 ms", status: "ok", icon: "clock" }
      ],
      diagram: {
        users: 30,
        caption: "protected · single-flight",
        nodeStates: {
          app:   { visible: true, state: "ok", load: 26, label: "App Server" },
          cache: { visible: true, state: "ok", load: 30, label: "Redis Cache" },
          db:    { visible: true, state: "ok", load: 8, label: "Postgres DB" }
        },
        streams: [
          { fromUser: 0.48, to: "app", rate: 2.2, failRate: 0 },
          { from: "app", to: "cache", rate: 2.4, failRate: 0 },
          { from: "app", to: "db", rate: 0.3, failRate: 0 }
        ]
      }
    },
    {
      id: "s6",
      shortTitle: "Recap",
      title: "Pick the right caching pattern",
      tag: "RECAP",
      explanation: "**Cache-aside** is the default for most web apps (lazy fill, resilient to Redis downtime). **Write-through** keeps cache and DB consistent on writes. **Write-back** buffers writes in memory for extreme throughput, risking data loss on crash.",
      watchOut: "On updates, prefer **delete** the cache key rather than overwriting it — updating concurrently can leave stale values behind.",
      whatChanged: ["Cache-aside = best default", "Write-through = strong consistency", "Always bound memory with LRU/LFU eviction"],
      metrics: [
        { label: "CACHE HIT", value: "99.4%", status: "ok", icon: "layers" },
        { label: "DB LOAD", value: "8%", status: "ok", icon: "cpu" },
        { label: "EVICTION", value: "LRU + TTL", status: "neutral", icon: "check" },
        { label: "P95 LATENCY", value: "5 ms", status: "ok", icon: "clock" }
      ],
      diagram: {
        users: 26,
        caption: "summary · fast & resilient",
        nodeStates: {
          app:   { visible: true, state: "ok", load: 24, label: "App Server" },
          cache: { visible: true, state: "ok", load: 28, label: "Redis Cache" },
          db:    { visible: true, state: "ok", load: 8, label: "Postgres DB" }
        },
        streams: [
          { fromUser: 0.48, to: "app", rate: 2, failRate: 0 },
          { from: "app", to: "cache", rate: 2, failRate: 0 }
        ]
      }
    }
  ]
};
