FLOWS["cn/websockets-polling"] = {
  "title": "Long polling vs a WebSocket chat across two servers",
  "nodes": [
    {
      "id": "alice",
      "label": "Alice",
      "sub": "browser",
      "icon": "👩",
      "x": 100,
      "y": 110
    },
    {
      "id": "bob",
      "label": "Bob",
      "sub": "browser",
      "icon": "👨",
      "x": 100,
      "y": 400
    },
    {
      "id": "lb",
      "label": "Load balancer",
      "sub": "upgrade-aware",
      "icon": "⚖️",
      "w": 160,
      "x": 340,
      "y": 250
    },
    {
      "id": "s1",
      "label": "Chat server 1",
      "sub": "Alice's socket",
      "icon": "🖥️",
      "w": 160,
      "x": 600,
      "y": 110
    },
    {
      "id": "s2",
      "label": "Chat server 2",
      "sub": "Bob's socket",
      "icon": "🖥️",
      "w": 160,
      "x": 600,
      "y": 400
    },
    {
      "id": "redis",
      "label": "Redis Pub/Sub",
      "sub": "room:java",
      "icon": "📣",
      "w": 160,
      "x": 870,
      "y": 250
    }
  ],
  "scenarios": [
    {
      "name": "Long polling",
      "steps": [
        {
          "from": "bob",
          "to": "s2",
          "label": "GET /messages?since=41",
          "note": "The request is held open until there's news (or 30 s timeout)."
        },
        {
          "at": "s2",
          "label": "waiting…",
          "kind": "warn",
          "note": "No data yet: the connection idles."
        },
        {
          "from": "s2",
          "to": "bob",
          "label": "200 [msg 42]",
          "kind": "ok",
          "note": "A message arrives; the response completes."
        },
        {
          "from": "bob",
          "to": "s2",
          "label": "GET /messages?since=42",
          "note": "The client immediately opens the next poll."
        }
      ]
    },
    {
      "name": "WebSocket",
      "steps": [
        {
          "from": "alice",
          "to": "lb",
          "label": "GET /chat Upgrade: websocket",
          "note": "Starts as HTTP."
        },
        {
          "from": "lb",
          "to": "s1",
          "label": "forward upgrade",
          "note": "The LB must allow Upgrade and long idle timeouts."
        },
        {
          "from": "s1",
          "to": "alice",
          "label": "101 Switching Protocols",
          "kind": "ok",
          "note": "The TCP connection now carries frames both ways."
        },
        {
          "from": "alice",
          "to": "s1",
          "label": "frame: \"hi\" to room java",
          "note": "Alice sends a message."
        },
        {
          "from": "s1",
          "to": "redis",
          "label": "PUBLISH room:java",
          "note": "Bob is connected to server 2, so server 1 publishes to the backplane."
        },
        {
          "from": "redis",
          "to": "s2",
          "label": "message",
          "note": "Every server subscribed to the room receives it."
        },
        {
          "from": "s2",
          "to": "bob",
          "label": "frame push",
          "kind": "ok",
          "note": "Bob gets the message in milliseconds; no polling."
        }
      ]
    }
  ]
};
