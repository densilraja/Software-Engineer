FLOWS["java/virtual-threads"] = {
  "title": "Virtual threads unmount on blocking I/O, so 2 carriers serve thousands",
  "nodes": [
    {
      "id": "v1",
      "label": "VT #1",
      "sub": "GET /orders",
      "icon": "🪶",
      "x": 110,
      "y": 80,
      "w": 130
    },
    {
      "id": "v2",
      "label": "VT #2",
      "sub": "GET /users",
      "icon": "🪶",
      "x": 110,
      "y": 220,
      "w": 130
    },
    {
      "id": "v3",
      "label": "VT #3…#10000",
      "sub": "waiting to run",
      "icon": "🪶",
      "w": 160,
      "x": 110,
      "y": 380
    },
    {
      "id": "k1",
      "label": "carrier-1",
      "icon": "🖥️",
      "x": 480,
      "y": 110,
      "w": 140
    },
    {
      "id": "k2",
      "label": "carrier-2",
      "icon": "🖥️",
      "x": 480,
      "y": 230,
      "w": 140
    },
    {
      "id": "heap",
      "label": "Heap",
      "sub": "parked VT stacks",
      "icon": "🧠",
      "x": 480,
      "y": 420,
      "w": 140
    },
    {
      "id": "db",
      "label": "DB / HTTP",
      "sub": "I/O 50 ms",
      "icon": "🌐",
      "x": 840,
      "y": 170
    },
    {
      "id": "pin",
      "label": "synchronized + I/O",
      "sub": "pinned carrier",
      "icon": "📌",
      "w": 180,
      "x": 840,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "Mount / unmount",
      "steps": [
        {
          "from": "v1",
          "to": "k1",
          "label": "mount",
          "note": "A virtual thread runs on a carrier platform thread.",
          "vars": {
            "Carrier_1": "VT 1"
          }
        },
        {
          "from": "k1",
          "to": "db",
          "label": "JDBC query (blocking)",
          "note": "Code looks blocking and sequential…"
        },
        {
          "from": "k1",
          "to": "heap",
          "label": "unmount VT #1, save stack",
          "kind": "ok",
          "note": "…but the JVM parks the virtual thread on the heap and frees the carrier.",
          "vars": {
            "VT_1": "parked on heap"
          }
        },
        {
          "from": "v3",
          "to": "k1",
          "label": "mount VT #3",
          "kind": "ok",
          "note": "The carrier immediately runs another virtual thread.",
          "vars": {
            "Carrier_1": "VT 3"
          }
        },
        {
          "from": "db",
          "to": "heap",
          "label": "result ready",
          "note": "When I/O completes, VT #1 becomes runnable."
        },
        {
          "from": "heap",
          "to": "k2",
          "label": "resume VT #1 on any carrier",
          "kind": "ok",
          "note": "It continues where it left off, possibly on a different carrier.",
          "vars": {
            "VT_1": "resumed on carrier 2"
          }
        }
      ]
    },
    {
      "name": "Pinning",
      "steps": [
        {
          "from": "v2",
          "to": "k2",
          "label": "enters synchronized block",
          "note": "On Java 21, holding a monitor prevents unmounting."
        },
        {
          "from": "k2",
          "to": "pin",
          "label": "blocking I/O while pinned",
          "kind": "err",
          "note": "The carrier is stuck for the whole I/O.",
          "vars": {
            "Carrier_2": "stuck (pinned)"
          }
        },
        {
          "at": "pin",
          "label": "use ReentrantLock (or Java 24+)",
          "kind": "ok",
          "note": "ReentrantLock lets the VT unmount."
        }
      ]
    }
  ]
};
