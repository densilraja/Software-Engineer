// Hand-crafted flagship interactive isometric lesson: Load Balancing
window.LESSONS = window.LESSONS || {};
window.LESSONS["hld/load-balancing"] = {
  id: "hld/load-balancing",
  handcrafted: true,
  topicId: "hld",
  subId: "load-balancing",
  title: "Load Balancing",
  hook: "One front door distributing millions of requests across a changing fleet of servers.",
  diagramTitle: "Load Balancing & Health Checks",
  duration: "9 min",
  level: "Beginner",
  tags: ["Load Balancer", "L4/L7", "Health Checks", "HLD"],
  notePath: "notes/design/hld/load-balancing.md",
  isBlueprint: true,
  isCheatsheet: false,
  sceneType: "isometric-stage",
  nodes: [
    { id: "lb",   label: "Load Balancer", kind: "lb",     x: 410, y: 270, tone: "sand" },
    { id: "app1", label: "App 1",         kind: "server", x: 560, y: 170, tone: "sage" },
    { id: "app2", label: "App 2",         kind: "server", x: 655, y: 225, tone: "sage" },
    { id: "app3", label: "App 3",         kind: "server", x: 750, y: 280, tone: "sage" }
  ],
  platform: {
    p1: { x: 185, y: 245 },
    p2: { x: 540, y: 445 },
    width: 54
  },
  objectives: [
    { text: "Understand how a load balancer decouples clients from server IPs", step: 0 },
    { text: "Compare Round Robin, Weighted, and Least Connections", step: 2 },
    { text: "See how health checks isolate a crashed node automatically", step: 4 },
    { text: "Distinguish L4 (TCP) vs L7 (HTTP) load balancing", step: 5 }
  ],
  steps: [
    {
      id: "s1",
      shortTitle: "Entry point",
      title: "Single stable entry point",
      tag: "CONCEPT",
      explanation: "DNS points `api.example.com` to the Load Balancer's public IP. Clients never know how many backend servers exist or when their IPs change.",
      watchOut: "Always terminate TLS at the L7 load balancer if you want path-based routing or simpler certificate rotation.",
      whatChanged: ["Clients connect to 1 stable endpoint (LB)", "3 stateless app servers registered in target group"],
      metrics: [
        { label: "REQUESTS / S", value: "9,000", status: "neutral", icon: "activity" },
        { label: "HEALTHY NODES", value: "3 / 3", status: "ok", icon: "server" },
        { label: "P95 LATENCY", value: "38 ms", status: "neutral", icon: "clock" },
        { label: "ERRORS", value: "0%", status: "ok", icon: "alert" }
      ],
      diagram: {
        users: 20,
        caption: "target group · 3 healthy",
        nodeStates: {
          lb:   { visible: true, state: "ok", label: "Load Balancer" },
          app1: { visible: true, state: "ok", load: 34, label: "App 1" },
          app2: { visible: true, state: "ok", load: 34, label: "App 2" },
          app3: { visible: true, state: "ok", load: 34, label: "App 3" }
        },
        streams: [
          { fromUser: 0.5, to: "lb", rate: 2, failRate: 0 },
          { from: "lb", to: "app1", rate: 0.9, failRate: 0 },
          { from: "lb", to: "app2", rate: 0.9, failRate: 0 },
          { from: "lb", to: "app3", rate: 0.9, failRate: 0 }
        ]
      }
    },
    {
      id: "s2",
      shortTitle: "Round robin",
      title: "Round Robin distribution",
      tag: "CONCEPT",
      explanation: "Requests are handed out in rotation: App 1 → App 2 → App 3 → App 1. Simple and effective when every server has identical hardware and requests take roughly the same time.",
      whatChanged: ["Each server gets exactly 1/3 of requests", "Zero per-request tracking overhead"],
      code: {
        lang: "nginx",
        text: "upstream api_pool {\n  server 10.0.1.10:8080;\n  server 10.0.1.11:8080;\n  server 10.0.1.12:8080;\n}"
      },
      metrics: [
        { label: "REQUESTS / S", value: "12,000", status: "neutral", icon: "activity" },
        { label: "ALGORITHM", value: "Round Robin", status: "neutral", icon: "layers" },
        { label: "P95 LATENCY", value: "44 ms", status: "ok", icon: "clock" },
        { label: "ERRORS", value: "0%", status: "ok", icon: "alert" }
      ],
      diagram: {
        users: 24,
        caption: "round robin · 4k each",
        nodeStates: {
          lb:   { visible: true, state: "ok", label: "Load Balancer" },
          app1: { visible: true, state: "ok", load: 45, label: "App 1" },
          app2: { visible: true, state: "ok", load: 46, label: "App 2" },
          app3: { visible: true, state: "ok", load: 44, label: "App 3" }
        },
        streams: [
          { fromUser: 0.48, to: "lb", rate: 2.2, failRate: 0 },
          { from: "lb", to: "app1", rate: 1, failRate: 0 },
          { from: "lb", to: "app2", rate: 1, failRate: 0 },
          { from: "lb", to: "app3", rate: 1, failRate: 0 }
        ]
      }
    },
    {
      id: "s3",
      shortTitle: "Uneven load",
      title: "When requests aren't equal",
      tag: "PROBLEM",
      explanation: "If App 1 happens to receive several slow report-export queries, Round Robin still keeps sending it more traffic blindly. App 1 climbs to 94% while App 2 and App 3 cruise at 30%.",
      watchOut: "Long-lived connections (WebSockets, gRPC streams, slow exports) break Round Robin's fairness assumption.",
      whatChanged: ["App 1 saturated at 94% CPU", "Tail latency (p95) climbed 44 ms → 890 ms"],
      metrics: [
        { label: "REQUESTS / S", value: "12,000", status: "neutral", icon: "activity" },
        { label: "APP 1 LOAD", value: "94%", status: "bad", icon: "cpu" },
        { label: "P95 LATENCY", value: "890 ms", status: "bad", icon: "clock" },
        { label: "ERRORS", value: "3%", status: "warn", icon: "alert" }
      ],
      diagram: {
        users: 26,
        caption: "skewed · App 1 overloaded",
        nodeStates: {
          lb:   { visible: true, state: "ok", label: "Load Balancer" },
          app1: { visible: true, state: "overloaded", load: 94, label: "App 1" },
          app2: { visible: true, state: "ok", load: 31, label: "App 2" },
          app3: { visible: true, state: "ok", load: 29, label: "App 3" }
        },
        streams: [
          { fromUser: 0.48, to: "lb", rate: 2.2, failRate: 0 },
          { from: "lb", to: "app1", rate: 1.4, failRate: 0.25 },
          { from: "lb", to: "app2", rate: 0.7, failRate: 0 },
          { from: "lb", to: "app3", rate: 0.7, failRate: 0 }
        ]
      }
    },
    {
      id: "s4",
      shortTitle: "Least conn",
      title: "Switch to Least Connections",
      tag: "FIX",
      explanation: "With Least Connections, the LB sends each new request to the server currently holding the fewest active connections. Busy App 1 gets a breather until its slow queries finish.",
      whatChanged: ["Algorithm: Round Robin → Least Connections", "Load rebalanced: 58% / 51% / 50%", "p95 latency dropped 890 ms → 62 ms"],
      code: {
        lang: "nginx",
        text: "upstream api_pool {\n  least_conn;\n  server 10.0.1.10:8080;\n  server 10.0.1.11:8080;\n  server 10.0.1.12:8080;\n}"
      },
      metrics: [
        { label: "REQUESTS / S", value: "12,000", status: "neutral", icon: "activity" },
        { label: "ALGORITHM", value: "Least Conn", status: "ok", icon: "layers" },
        { label: "P95 LATENCY", value: "62 ms", status: "ok", icon: "clock" },
        { label: "ERRORS", value: "0%", status: "ok", icon: "alert" }
      ],
      diagram: {
        users: 26,
        caption: "least conn · balanced",
        nodeStates: {
          lb:   { visible: true, state: "ok", label: "Load Balancer" },
          app1: { visible: true, state: "ok", load: 58, label: "App 1" },
          app2: { visible: true, state: "ok", load: 51, label: "App 2" },
          app3: { visible: true, state: "ok", load: 50, label: "App 3" }
        },
        streams: [
          { fromUser: 0.48, to: "lb", rate: 2.2, failRate: 0 },
          { from: "lb", to: "app1", rate: 0.5, failRate: 0 },
          { from: "lb", to: "app2", rate: 1.3, failRate: 0 },
          { from: "lb", to: "app3", rate: 1.3, failRate: 0 }
        ]
      }
    },
    {
      id: "s5",
      shortTitle: "Health check",
      title: "Automatic failover when a node dies",
      tag: "PROBLEM",
      explanation: "App 2 crashes with an OutOfMemoryError. The LB pings `GET /health` every 5 seconds. After 2 consecutive failures, App 2 is ejected from the pool and all traffic flows seamlessly to App 1 and App 3.",
      watchOut: "Make sure `/health` checks actual readiness (e.g. DB pool reachable), not just returning `200 OK` blindly — otherwise a broken node stays in rotation.",
      whatChanged: ["App 2 marked UNHEALTHY and removed from pool", "App 1 & App 3 absorb remaining load (74%)", "Zero user-visible errors after failover"],
      metrics: [
        { label: "REQUESTS / S", value: "12,000", status: "neutral", icon: "activity" },
        { label: "HEALTHY NODES", value: "2 / 3", status: "warn", icon: "server" },
        { label: "P95 LATENCY", value: "78 ms", status: "neutral", icon: "clock" },
        { label: "ERRORS", value: "0.0%", status: "ok", icon: "alert" }
      ],
      diagram: {
        users: 26,
        caption: "failover · App 2 ejected",
        nodeStates: {
          lb:   { visible: true, state: "ok", label: "Load Balancer" },
          app1: { visible: true, state: "ok", load: 74, label: "App 1" },
          app2: { visible: true, state: "down", label: "App 2" },
          app3: { visible: true, state: "ok", load: 73, label: "App 3" }
        },
        streams: [
          { fromUser: 0.48, to: "lb", rate: 2.2, failRate: 0 },
          { from: "lb", to: "app1", rate: 1.4, failRate: 0 },
          { from: "lb", to: "app2", rate: 0, failRate: 1, dashedOnly: true },
          { from: "lb", to: "app3", rate: 1.4, failRate: 0 }
        ]
      }
    },
    {
      id: "s6",
      shortTitle: "L4 vs L7",
      title: "Layer 4 (TCP) vs Layer 7 (HTTP)",
      tag: "RECAP",
      explanation: "**L4 (Network LB)** routes purely by IP and port — blazing fast, millions of packets/sec, doesn't inspect HTTP headers.\n\n**L7 (Application LB)** understands HTTP paths, headers, cookies and TLS — letting you route `/api/*` to App 1 and `/videos/*` to App 3.",
      watchOut: "Avoid sticky sessions whenever possible — they lock users to one server and break even load distribution during deploys.",
      whatChanged: ["L7 routes `/api` → App 1, `/auth` → App 2, `/static` → App 3", "Replacement App 2 rejoins once `/health` passes"],
      metrics: [
        { label: "REQUESTS / S", value: "12,000", status: "neutral", icon: "activity" },
        { label: "LAYER", value: "L7 (HTTP)", status: "ok", icon: "layers" },
        { label: "HEALTHY NODES", value: "3 / 3", status: "ok", icon: "server" },
        { label: "ERRORS", value: "0%", status: "ok", icon: "alert" }
      ],
      diagram: {
        users: 24,
        caption: "L7 routing · recovered",
        nodeStates: {
          lb:   { visible: true, state: "ok", label: "ALB (L7)" },
          app1: { visible: true, state: "ok", load: 42, label: "/api" },
          app2: { visible: true, state: "ok", load: 36, label: "/auth" },
          app3: { visible: true, state: "ok", load: 40, label: "/media" }
        },
        streams: [
          { fromUser: 0.48, to: "lb", rate: 2.2, failRate: 0 },
          { from: "lb", to: "app1", rate: 1, failRate: 0 },
          { from: "lb", to: "app2", rate: 1, failRate: 0 },
          { from: "lb", to: "app3", rate: 1, failRate: 0 }
        ]
      }
    }
  ]
};
