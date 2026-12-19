FLOWS["tomcat/config-tuning"] = {
  "title": "8 PM dinner rush hits the Tomcat running the shop app",
  "nodes": [
    {
      "id": "clients",
      "label": "Clients",
      "sub": "many requests",
      "icon": "👥",
      "x": 120,
      "y": 260
    },
    {
      "id": "queue",
      "label": "acceptCount",
      "sub": "waiting queue",
      "icon": "🧾",
      "x": 360,
      "y": 260
    },
    {
      "id": "pool",
      "label": "maxThreads",
      "sub": "200 workers",
      "icon": "🧵",
      "x": 600,
      "y": 260
    },
    {
      "id": "jvm",
      "label": "JVM heap",
      "sub": "-Xmx1g",
      "icon": "🧠",
      "x": 840,
      "y": 260
    },
    {
      "id": "reject",
      "label": "Refused",
      "sub": "queue full",
      "icon": "⛔",
      "x": 360,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Traffic spike",
      "steps": [
        {
          "from": "clients",
          "to": "pool",
          "label": "free threads",
          "note": "Normal traffic: each request gets a worker thread at once.",
          "kind": "ok",
          "vars": {
            "Busy_threads": "120 of 200"
          }
        },
        {
          "from": "clients",
          "to": "queue",
          "label": "all busy",
          "note": "When all 200 threads are busy, new connections wait in the accept queue.",
          "kind": "warn",
          "vars": {
            "Busy_threads": "200",
            "Queue": "60 of 100"
          }
        },
        {
          "from": "queue",
          "to": "reject",
          "label": "queue full",
          "note": "Past acceptCount, the OS refuses connections.",
          "kind": "err",
          "vars": {
            "Queue": "100 (full)",
            "Refused": "new connections"
          }
        },
        {
          "from": "pool",
          "to": "jvm",
          "label": "memory",
          "note": "Every busy thread uses heap; too small a heap means long GC pauses.",
          "kind": "warn",
          "code": "grep -n 'Connector' /opt/tomcat/conf/server.xml\ncat /opt/tomcat/bin/setenv.sh",
          "lang": "bash",
          "vars": {
            "Heap": "1.8 of 2 GB, long GC"
          }
        }
      ]
    }
  ]
};
