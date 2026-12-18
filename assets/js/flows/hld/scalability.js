FLOWS["hld/scalability"] = {
  "title": "From one big server to stateless servers behind a load balancer",
  "nodes": [
    {
      "id": "users",
      "label": "Users",
      "sub": "10k req/s at peak",
      "icon": "👥",
      "w": 170,
      "x": 100,
      "y": 250
    },
    {
      "id": "big",
      "label": "One big server",
      "sub": "app + sessions",
      "icon": "🏢",
      "w": 170,
      "x": 380,
      "y": 80
    },
    {
      "id": "lb",
      "label": "Load balancer",
      "sub": "",
      "icon": "⚖️",
      "w": 160,
      "x": 380,
      "y": 340
    },
    {
      "id": "a1",
      "label": "App 1",
      "sub": "stateless",
      "icon": "🖥️",
      "x": 640,
      "y": 230
    },
    {
      "id": "a2",
      "label": "App 2",
      "sub": "stateless",
      "icon": "🖥️",
      "x": 640,
      "y": 340
    },
    {
      "id": "a3",
      "label": "App 3",
      "sub": "added at peak",
      "icon": "🆕",
      "x": 640,
      "y": 450
    },
    {
      "id": "redis",
      "label": "Redis",
      "sub": "sessions",
      "icon": "🧠",
      "x": 900,
      "y": 230
    },
    {
      "id": "db",
      "label": "Database",
      "sub": "+ replicas",
      "icon": "🗄️",
      "x": 900,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "Scale up",
      "steps": [
        {
          "from": "users",
          "to": "big",
          "label": "all traffic",
          "note": "Simple: one machine does everything."
        },
        {
          "at": "big",
          "label": "CPU 95%, max instance size",
          "kind": "err",
          "note": "There's a hardware ceiling, and if this box dies, everything is down."
        }
      ]
    },
    {
      "name": "Scale out",
      "steps": [
        {
          "from": "users",
          "to": "lb",
          "label": "traffic",
          "note": "A load balancer becomes the entry point."
        },
        {
          "from": "lb",
          "to": [
            "a1",
            "a2"
          ],
          "label": "spread requests",
          "note": "Any instance can serve any request."
        },
        {
          "from": "a1",
          "to": "redis",
          "label": "session lookup",
          "note": "State moved out of the app servers."
        },
        {
          "from": "a2",
          "to": "db",
          "label": "queries",
          "note": "The database is now the shared bottleneck to watch."
        },
        {
          "from": "lb",
          "to": "a3",
          "label": "autoscaled instance joins",
          "kind": "ok",
          "note": "Adding capacity is just adding instances."
        }
      ]
    }
  ]
};
