FLOWS["microservices/decomposition"] = {
  "title": "Strangling a monolith one capability at a time",
  "nodes": [
    {
      "id": "client",
      "label": "Clients",
      "sub": "web + mobile",
      "icon": "📱",
      "x": 100,
      "y": 250
    },
    {
      "id": "gw",
      "label": "Gateway / proxy",
      "sub": "routing rules",
      "icon": "🚪",
      "w": 170,
      "x": 330,
      "y": 250
    },
    {
      "id": "mono",
      "label": "Monolith",
      "sub": "orders, catalog, notify…",
      "icon": "🏯",
      "w": 200,
      "x": 640,
      "y": 120
    },
    {
      "id": "monodb",
      "label": "Shared DB",
      "sub": "all tables",
      "icon": "🗄️",
      "x": 900,
      "y": 120
    },
    {
      "id": "notify",
      "label": "notification-service",
      "sub": "new",
      "icon": "🔔",
      "w": 200,
      "x": 640,
      "y": 400
    },
    {
      "id": "notifydb",
      "label": "Notify DB",
      "sub": "own data",
      "icon": "🗃️",
      "x": 900,
      "y": 400
    },
    {
      "id": "events",
      "label": "Event stream",
      "sub": "OrderPlaced",
      "icon": "📬",
      "w": 160,
      "x": 640,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Before",
      "steps": [
        {
          "from": "client",
          "to": "gw",
          "label": "all requests",
          "note": "A gateway is placed in front of the monolith first."
        },
        {
          "from": "gw",
          "to": "mono",
          "label": "everything",
          "note": "All features live in one deployable."
        },
        {
          "from": "mono",
          "to": "monodb",
          "label": "shared tables",
          "kind": "warn",
          "note": "Every change touches the same codebase and database."
        }
      ]
    },
    {
      "name": "Strangle",
      "steps": [
        {
          "at": "notify",
          "label": "build notification-service",
          "note": "One bounded context extracted, with its own database."
        },
        {
          "from": "gw",
          "to": "notify",
          "label": "/notifications/* → new service",
          "kind": "ok",
          "note": "The gateway routes that capability to the new service."
        },
        {
          "from": "mono",
          "to": "events",
          "label": "publish OrderPlaced",
          "note": "The monolith emits events instead of sending emails itself."
        },
        {
          "from": "events",
          "to": "notify",
          "label": "consume",
          "kind": "ok",
          "note": "Loose coupling through events."
        },
        {
          "from": "notify",
          "to": "notifydb",
          "label": "own data",
          "kind": "ok",
          "note": "No shared tables."
        }
      ]
    }
  ]
};
