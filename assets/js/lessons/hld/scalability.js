// Hand-crafted flagship interactive isometric lesson: Vertical vs Horizontal Scaling
window.LESSONS = window.LESSONS || {};
window.LESSONS["hld/scalability"] = {
  id: "hld/scalability",
  handcrafted: true,
  topicId: "hld",
  subId: "scalability",
  title: "Vertical vs Horizontal Scaling",
  hook: "Your one server is melting. Do you buy a bigger one, or more of them?",
  diagramTitle: "Vertical vs Horizontal Scaling",
  duration: "11 min",
  level: "Beginner",
  tags: ["Scaling", "Stateless", "Autoscaling", "HLD"],
  notePath: "notes/design/hld/scalability.md",
  isBlueprint: true,
  isCheatsheet: false,
  sceneType: "isometric-stage",
  // Nodes positioned in 1000x540 isometric stage coordinates
  nodes: [
    { id: "boot0", label: "booting", kind: "server", x: 385, y: 155, tone: "blue" },
    { id: "srvA",  label: "Server A", kind: "server", x: 470, y: 205, tone: "mauve" },
    { id: "srvB",  label: "Server B", kind: "server", x: 555, y: 255, tone: "mauve" },
    { id: "boot1", label: "booting", kind: "server", x: 640, y: 305, tone: "blue" },
    { id: "boot2", label: "booting", kind: "server", x: 725, y: 355, tone: "blue" },
    { id: "boot3", label: "booting", kind: "server", x: 810, y: 405, tone: "blue" },
    { id: "big",   label: "Big Server", kind: "server", x: 515, y: 225, tone: "sage", scale: 1.32 },
    { id: "lb",    label: "Load Balancer", kind: "lb", x: 375, y: 295, tone: "sand" }
  ],
  platform: {
    // Diagonal isometric platform for the user crowd
    p1: { x: 205, y: 250 },
    p2: { x: 685, y: 500 },
    width: 58
  },
  objectives: [
    { text: "Spot the symptoms of an overloaded server", step: 1 },
    { text: "Scale up — and know its limits", step: 3 },
    { text: "Scale out with many smaller servers", step: 5 },
    { text: "Autoscale with the daily cycle — and pre-scale for spikes", step: 8 },
    { text: "See why scaling out needs a load balancer", step: 10 }
  ],
  steps: [
    {
      id: "s1",
      shortTitle: "One server",
      title: "Day one: a single server",
      tag: "CONCEPT",
      explanation: "Every product starts on one modest machine running your web server and app code. With 12,000 users and 480 requests per second, CPU sits calmly around 18% and p95 latency stays crisp at 35 ms.",
      watchOut: "Don't over-engineer on day one. One boring server is cheap, fast to debug, and easy to deploy.",
      whatChanged: [
        "1 active node: Server A (4 vCPU, 16 GB RAM)",
        "Steady traffic: 480 req/s · 0% errors"
      ],
      metrics: [
        { label: "USERS", value: "12,000", status: "neutral", icon: "users" },
        { label: "REQUESTS / S", value: "480", status: "neutral", icon: "activity" },
        { label: "P95 LATENCY", value: "35 ms", status: "neutral", icon: "clock" },
        { label: "ERRORS", value: "0%", status: "neutral", icon: "alert" },
        { label: "COST / MONTH", value: "$320", status: "neutral", icon: "dollar" }
      ],
      diagram: {
        users: 6,
        caption: "morning · 12,000 users",
        nodeStates: {
          srvA: { visible: true, state: "ok", load: 18 }
        },
        streams: [
          { fromUser: 0.45, to: "srvA", rate: 1, failRate: 0 }
        ]
      }
    },
    {
      id: "s2",
      shortTitle: "Viral spike",
      title: "Your launch goes viral",
      tag: "PROBLEM",
      explanation: "A post hits the front page. Traffic jumps 25× in minutes to 12,000 req/s. Server A's request queue overflows: CPU pins at 99%, p95 latency spikes to 3.4 seconds, and 41% of users see timeouts or 503 errors.",
      watchOut: "Latency rises exponentially past ~80% CPU utilization due to queueing theory (Little's Law), not linearly.",
      whatChanged: [
        "Users jumped 12,000 → 300,000",
        "Server A CPU: 18% → 99% (overloaded)",
        "Errors surged 0% → 41%"
      ],
      metrics: [
        { label: "USERS", value: "300,000", status: "neutral", icon: "users" },
        { label: "REQUESTS / S", value: "12,000", status: "neutral", icon: "activity" },
        { label: "P95 LATENCY", value: "3.4 s", status: "bad", icon: "clock" },
        { label: "ERRORS", value: "41%", status: "bad", icon: "alert" },
        { label: "COST / MONTH", value: "$320", status: "neutral", icon: "dollar" }
      ],
      diagram: {
        users: 28,
        caption: "spike · 300,000 users",
        nodeStates: {
          srvA: { visible: true, state: "overloaded", load: 99 }
        },
        streams: [
          { fromUser: 0.35, to: "srvA", rate: 2, failRate: 0.45 },
          { fromUser: 0.55, to: "srvA", rate: 2, failRate: 0.45 }
        ]
      }
    },
    {
      id: "s3",
      shortTitle: "Scale up",
      title: "Vertical scaling (scale up)",
      tag: "FIX",
      explanation: "The fastest fix is buying a bigger box: more CPU cores, more RAM, faster NVMe disks. You don't change a single line of application code. Latency drops back to 48 ms and errors vanish.",
      watchOut: "Upgrading an instance usually requires a reboot — meaning a brief outage while you swap machines.",
      whatChanged: [
        "Replaced 4-vCPU box with 64-vCPU Big Server",
        "CPU dropped 99% → 54%",
        "Monthly cost rose $320 → $4,800"
      ],
      code: {
        lang: "bash",
        text: "# AWS EC2 vertical resize requires stopping the instance first\naws ec2 stop-instances --instance-ids i-0a1b2c3d4e\naws ec2 modify-instance-attribute --instance-id i-0a1b2c3d4e --instance-type m6i.16xlarge\naws ec2 start-instances --instance-ids i-0a1b2c3d4e"
      },
      metrics: [
        { label: "USERS", value: "300,000", status: "neutral", icon: "users" },
        { label: "REQUESTS / S", value: "12,000", status: "neutral", icon: "activity" },
        { label: "P95 LATENCY", value: "48 ms", status: "ok", icon: "clock" },
        { label: "ERRORS", value: "0%", status: "ok", icon: "alert" },
        { label: "COST / MONTH", value: "$4,800", status: "neutral", icon: "dollar" }
      ],
      diagram: {
        users: 28,
        caption: "vertical · 300,000 users",
        nodeStates: {
          big: { visible: true, state: "ok", load: 54, label: "Big Server" }
        },
        streams: [
          { fromUser: 0.4, to: "big", rate: 2, failRate: 0 },
          { fromUser: 0.58, to: "big", rate: 1, failRate: 0 }
        ]
      }
    },
    {
      id: "s4",
      shortTitle: "The ceiling",
      title: "Hitting the hardware ceiling",
      tag: "PROBLEM",
      explanation: "Traffic keeps growing to 900,000 users. Even the largest machine your cloud vendor sells is pinned at 98%. Cost climbs steeply at the top end, and there is literally no bigger button left to click.",
      watchOut: "Vertical scaling hits both a physical hardware ceiling and a brutal price-performance cliff.",
      whatChanged: [
        "Traffic grew to 36,000 req/s",
        "Maxed-out Big Server at 98% load",
        "Cost jumped to $38,400 / month"
      ],
      metrics: [
        { label: "USERS", value: "900,000", status: "neutral", icon: "users" },
        { label: "REQUESTS / S", value: "36,000", status: "neutral", icon: "activity" },
        { label: "P95 LATENCY", value: "1.9 s", status: "bad", icon: "clock" },
        { label: "ERRORS", value: "24%", status: "bad", icon: "alert" },
        { label: "COST / MONTH", value: "$38,400", status: "bad", icon: "dollar" }
      ],
      diagram: {
        users: 46,
        caption: "ceiling · 900,000 users",
        nodeStates: {
          big: { visible: true, state: "overloaded", load: 98, label: "Max Server" }
        },
        streams: [
          { fromUser: 0.3, to: "big", rate: 2, failRate: 0.3 },
          { fromUser: 0.5, to: "big", rate: 2, failRate: 0.3 },
          { fromUser: 0.7, to: "big", rate: 2, failRate: 0.3 }
        ]
      }
    },
    {
      id: "s5",
      shortTitle: "One failure",
      title: "Single point of failure (SPOF)",
      tag: "PROBLEM",
      explanation: "Worse than the ceiling: if a RAM stick faults, a power supply dies, or a kernel update panics on that one giant server, 100% of your users go offline at once.",
      watchOut: "One server means zero redundancy. High availability requires at least two independent machines across failure domains.",
      whatChanged: [
        "Big Server crashed (DOWN)",
        "100% of incoming requests fail"
      ],
      metrics: [
        { label: "USERS", value: "900,000", status: "neutral", icon: "users" },
        { label: "REQUESTS / S", value: "0", status: "bad", icon: "activity" },
        { label: "P95 LATENCY", value: "timeout", status: "bad", icon: "clock" },
        { label: "ERRORS", value: "100%", status: "bad", icon: "alert" },
        { label: "COST / MONTH", value: "$38,400", status: "neutral", icon: "dollar" }
      ],
      diagram: {
        users: 42,
        caption: "outage · 0 healthy nodes",
        nodeStates: {
          big: { visible: true, state: "down", label: "Max Server" }
        },
        streams: [
          { fromUser: 0.4, to: "big", rate: 2, failRate: 1 },
          { fromUser: 0.6, to: "big", rate: 2, failRate: 1 }
        ]
      }
    },
    {
      id: "s6",
      shortTitle: "Scale out",
      title: "Horizontal scaling (scale out)",
      tag: "FIX",
      explanation: "Instead of one monster machine, run multiple smaller commodity servers side by side. Four mid-sized servers handle the same 300,000 users at ~38% load each — for a fraction of the cost, with no single point of failure.",
      watchOut: "Horizontal scaling requires stateless app servers. Move sessions out of local RAM into Redis or JWTs, and files to S3.",
      whatChanged: [
        "Replaced 1 giant box with 4 stateless servers",
        "Each node shares ~25% of traffic (38% load)",
        "Survives losing any individual server"
      ],
      metrics: [
        { label: "USERS", value: "300,000", status: "neutral", icon: "users" },
        { label: "REQUESTS / S", value: "12,000", status: "neutral", icon: "activity" },
        { label: "P95 LATENCY", value: "42 ms", status: "ok", icon: "clock" },
        { label: "ERRORS", value: "0%", status: "ok", icon: "alert" },
        { label: "COST / MONTH", value: "$1,920", status: "ok", icon: "dollar" }
      ],
      diagram: {
        users: 28,
        caption: "horizontal · 4 nodes",
        nodeStates: {
          srvA:  { visible: true, state: "ok", load: 38, label: "Server A" },
          srvB:  { visible: true, state: "ok", load: 39, label: "Server B" },
          boot1: { visible: true, state: "ok", load: 37, label: "Server C" },
          boot2: { visible: true, state: "ok", load: 38, label: "Server D" }
        },
        streams: [
          { fromUser: 0.28, to: "srvA", rate: 1, failRate: 0 },
          { fromUser: 0.44, to: "srvB", rate: 1, failRate: 0 },
          { fromUser: 0.60, to: "boot1", rate: 1, failRate: 0 },
          { fromUser: 0.74, to: "boot2", rate: 1, failRate: 0 }
        ]
      }
    },
    {
      id: "s7",
      shortTitle: "Night time",
      title: "Paying for idle servers at 3 AM",
      tag: "CONCEPT",
      explanation: "Real traffic moves in a daily wave. At 3 AM only 45,000 users are awake, yet all four servers are still sitting there at 9% CPU — burning cloud budget while doing almost nothing.",
      watchOut: "Static capacity forces a bad trade-off: overpay at night or crash at peak.",
      whatChanged: [
        "Traffic dropped to 1,800 req/s",
        "All 4 servers idling at ~9% CPU"
      ],
      metrics: [
        { label: "USERS", value: "45,000", status: "neutral", icon: "users" },
        { label: "REQUESTS / S", value: "1,800", status: "neutral", icon: "activity" },
        { label: "P95 LATENCY", value: "24 ms", status: "neutral", icon: "clock" },
        { label: "ERRORS", value: "0%", status: "neutral", icon: "alert" },
        { label: "COST / MONTH", value: "$1,920", status: "warn", icon: "dollar" }
      ],
      diagram: {
        users: 8,
        caption: "3:00 am · 45,000 users",
        nodeStates: {
          srvA:  { visible: true, state: "ok", load: 9, label: "Server A" },
          srvB:  { visible: true, state: "ok", load: 10, label: "Server B" },
          boot1: { visible: true, state: "ok", load: 8, label: "Server C" },
          boot2: { visible: true, state: "ok", load: 9, label: "Server D" }
        },
        streams: [
          { fromUser: 0.35, to: "srvA", rate: 0.6, failRate: 0 },
          { fromUser: 0.55, to: "srvB", rate: 0.6, failRate: 0 }
        ]
      }
    },
    {
      id: "s8",
      shortTitle: "Autoscale",
      title: "Elastic autoscaling",
      tag: "FIX",
      explanation: "Autoscaling watches a metric like average CPU (target: 60%) or requests per target. At night it scales in to 2 servers (keeping redundancy); as morning traffic climbs it smoothly adds machines before users feel slowness.",
      watchOut: "Always set a minimum of at least 2 instances in production for availability, and a cooldown period to prevent flapping.",
      whatChanged: [
        "Scaled in from 4 → 2 active servers",
        "Wait-list & cooldown guards configured",
        "Cost trimmed to match actual demand"
      ],
      code: {
        lang: "yaml",
        text: "# Kubernetes HPA target-tracking example\napiVersion: autoscaling/v2\nkind: HorizontalPodAutoscaler\nspec:\n  minReplicas: 2\n  maxReplicas: 12\n  metrics:\n    - type: Resource\n      resource:\n        name: cpu\n        target:\n          type: Utilization\n          averageUtilization: 60"
      },
      metrics: [
        { label: "USERS", value: "150,000", status: "neutral", icon: "users" },
        { label: "REQUESTS / S", value: "6,000", status: "neutral", icon: "activity" },
        { label: "P95 LATENCY", value: "44 ms", status: "ok", icon: "clock" },
        { label: "ERRORS", value: "0%", status: "ok", icon: "alert" },
        { label: "COST / MONTH", value: "$960", status: "ok", icon: "dollar" }
      ],
      diagram: {
        users: 16,
        caption: "11:00 am · 150,000 users",
        nodeStates: {
          srvA: { visible: true, state: "ok", load: 52, label: "Server A" },
          srvB: { visible: true, state: "ok", load: 54, label: "Server B" }
        },
        streams: [
          { fromUser: 0.36, to: "srvA", rate: 1, failRate: 0 },
          { fromUser: 0.56, to: "srvB", rate: 1, failRate: 0 }
        ]
      }
    },
    {
      id: "s9",
      shortTitle: "Flash sale",
      title: "Case: the flash sale",
      tag: "PROBLEM",
      explanation: "At noon two servers are comfortably serving 150,000 users. Then a flash sale starts and traffic jumps 5× in two minutes. The autoscaler reacts — but a new server takes about three minutes to boot and warm up.\n\nFor those minutes the two running servers can serve only about two-thirds of the traffic. The fix is to scale **before** the spike: scheduled scaling for known events, and spare headroom for unknown ones.",
      watchOut: "Autoscaling reacts; it can't predict. Pre-warm for launches, sales and big broadcasts.",
      whatChanged: [
        "Traffic surged 150,000 → 750,000 users (30k req/s)",
        "Server A & B pinned at 99% CPU (36% errors)",
        "+4 replacement servers booting (≈ 3 min warm-up)"
      ],
      metrics: [
        { label: "USERS", value: "750,000", status: "neutral", icon: "users" },
        { label: "REQUESTS / S", value: "30,000", status: "neutral", icon: "activity" },
        { label: "P95 LATENCY", value: "2.8 s", status: "bad", icon: "clock" },
        { label: "ERRORS", value: "36%", status: "bad", icon: "alert" },
        { label: "COST / MONTH", value: "$21,600", status: "neutral", icon: "dollar" }
      ],
      diagram: {
        users: 44,
        caption: "noon · 750,000 users",
        nodeStates: {
          boot0: { visible: true, state: "booting", label: "booting", bootTimer: "≈ 3 min" },
          srvA:  { visible: true, state: "overloaded", load: 99, label: "Server A" },
          srvB:  { visible: true, state: "overloaded", load: 99, label: "Server B" },
          boot1: { visible: true, state: "booting", label: "booting" },
          boot2: { visible: true, state: "booting", label: "booting" },
          boot3: { visible: true, state: "booting", label: "booting" }
        },
        streams: [
          { fromUser: 0.18, to: "boot0", rate: 0, failRate: 0, dashedOnly: true },
          { fromUser: 0.34, to: "srvA", rate: 2, failRate: 0.38 },
          { fromUser: 0.48, to: "srvB", rate: 2, failRate: 0.38 },
          { fromUser: 0.62, to: "boot1", rate: 0, failRate: 0, dashedOnly: true },
          { fromUser: 0.74, to: "boot2", rate: 0, failRate: 0, dashedOnly: true },
          { fromUser: 0.86, to: "boot3", rate: 0, failRate: 0, dashedOnly: true }
        ]
      }
    },
    {
      id: "s10",
      shortTitle: "Who routes?",
      title: "One address, many servers",
      tag: "CONCEPT",
      explanation: "With six servers coming and going dynamically, a user's browser can't guess which IP address to call. You place a **Load Balancer** in front: a single stable entry point that spreads incoming traffic across healthy servers and skips dead or booting ones.",
      watchOut: "Don't let the load balancer become your new single point of failure — run it in redundant pairs or use a managed cloud LB.",
      whatChanged: [
        "All 6 servers finished booting (56% avg load)",
        "Load Balancer sits between users and the fleet",
        "Errors dropped 36% → 0%"
      ],
      metrics: [
        { label: "USERS", value: "750,000", status: "neutral", icon: "users" },
        { label: "REQUESTS / S", value: "30,000", status: "neutral", icon: "activity" },
        { label: "P95 LATENCY", value: "58 ms", status: "ok", icon: "clock" },
        { label: "ERRORS", value: "0%", status: "ok", icon: "alert" },
        { label: "COST / MONTH", value: "$21,600", status: "neutral", icon: "dollar" }
      ],
      diagram: {
        users: 38,
        caption: "routed · 6 healthy nodes",
        nodeStates: {
          lb:    { visible: true, state: "ok", label: "Load Balancer" },
          boot0: { visible: true, state: "ok", load: 55, label: "Server A" },
          srvA:  { visible: true, state: "ok", load: 58, label: "Server B" },
          srvB:  { visible: true, state: "ok", load: 56, label: "Server C" },
          boot1: { visible: true, state: "ok", load: 54, label: "Server D" }
        },
        streams: [
          { fromUser: 0.45, to: "lb", rate: 2.5, failRate: 0 },
          { from: "lb", to: "boot0", rate: 1, failRate: 0 },
          { from: "lb", to: "srvA", rate: 1, failRate: 0 },
          { from: "lb", to: "srvB", rate: 1, failRate: 0 },
          { from: "lb", to: "boot1", rate: 1, failRate: 0 }
        ]
      }
    },
    {
      id: "s11",
      shortTitle: "Recap",
      title: "Choosing the right scaling strategy",
      tag: "RECAP",
      explanation: "Start simple with vertical scaling — it buys time without distributed-systems complexity. Once you hit cost/hardware ceilings or need zero-downtime high availability, make your app tier stateless and scale horizontally behind a load balancer with pre-warmed autoscaling.",
      watchOut: "Scaling the app tier is easy; your database usually becomes the next bottleneck. Next up: Load Balancing, Caching, and Database Scaling.",
      whatChanged: [
        "Vertical = fast & simple, hits ceiling & SPOF",
        "Horizontal = resilient & elastic, needs statelessness + LB",
        "Pre-scale before known spikes"
      ],
      metrics: [
        { label: "USERS", value: "750,000", status: "neutral", icon: "users" },
        { label: "REQUESTS / S", value: "30,000", status: "neutral", icon: "activity" },
        { label: "P95 LATENCY", value: "58 ms", status: "ok", icon: "clock" },
        { label: "ERRORS", value: "0%", status: "ok", icon: "alert" },
        { label: "UPTIME SLA", value: "99.99%", status: "ok", icon: "check" }
      ],
      diagram: {
        users: 30,
        caption: "summary · ready for peak",
        nodeStates: {
          lb:    { visible: true, state: "ok", label: "Load Balancer" },
          srvA:  { visible: true, state: "ok", load: 48, label: "Server A" },
          srvB:  { visible: true, state: "ok", load: 50, label: "Server B" },
          boot1: { visible: true, state: "ok", load: 47, label: "Server C" }
        },
        streams: [
          { fromUser: 0.45, to: "lb", rate: 2, failRate: 0 },
          { from: "lb", to: "srvA", rate: 1, failRate: 0 },
          { from: "lb", to: "srvB", rate: 1, failRate: 0 },
          { from: "lb", to: "boot1", rate: 1, failRate: 0 }
        ]
      }
    }
  ]
};
