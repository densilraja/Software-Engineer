FLOWS["microservices"] = {
  "title": "Order placement across microservices (Saga + circuit breaker)",
  "nodes": [
    {
      "id": "client",
      "label": "Mobile app",
      "icon": "📱",
      "x": 90,
      "y": 260,
      "w": 130
    },
    {
      "id": "gw",
      "label": "API Gateway",
      "sub": "auth · rate limit",
      "icon": "🚪",
      "x": 270,
      "y": 260
    },
    {
      "id": "registry",
      "label": "Service registry",
      "sub": "Eureka / K8s DNS",
      "icon": "📇",
      "x": 270,
      "y": 80,
      "w": 165
    },
    {
      "id": "order",
      "label": "Order service",
      "sub": "saga orchestrator",
      "icon": "🧾",
      "x": 500,
      "y": 260,
      "w": 160
    },
    {
      "id": "odb",
      "label": "Orders DB",
      "icon": "🗄️",
      "kind": "db",
      "x": 500,
      "y": 440,
      "w": 130
    },
    {
      "id": "bus",
      "label": "Kafka",
      "sub": "events",
      "icon": "📬",
      "x": 700,
      "y": 440,
      "w": 130
    },
    {
      "id": "inventory",
      "label": "Inventory",
      "sub": "reserve stock",
      "icon": "📦",
      "x": 760,
      "y": 120
    },
    {
      "id": "payment",
      "label": "Payment",
      "sub": "circuit breaker",
      "icon": "💳",
      "x": 760,
      "y": 280
    },
    {
      "id": "notify",
      "label": "Notification",
      "sub": "email / SMS",
      "icon": "🔔",
      "x": 910,
      "y": 440,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Happy path",
      "steps": [
        {
          "from": "client",
          "to": "gw",
          "label": "POST /orders",
          "note": "One public entry point."
        },
        {
          "from": "gw",
          "to": "registry",
          "label": "where is order-svc?",
          "note": "Service discovery returns healthy instances (in Kubernetes this is just the Service DNS name)."
        },
        {
          "from": "gw",
          "to": "order",
          "label": "route",
          "note": "Request goes to an Order service instance."
        },
        {
          "from": "order",
          "to": "odb",
          "label": "INSERT status=PENDING",
          "note": "Each service owns its database."
        },
        {
          "from": "order",
          "to": "inventory",
          "label": "reserve(items)",
          "note": "Saga step 1."
        },
        {
          "from": "inventory",
          "to": "order",
          "label": "reserved",
          "kind": "ok",
          "note": "Stock is held."
        },
        {
          "from": "order",
          "to": "payment",
          "label": "charge(₹499)",
          "note": "Saga step 2, called with a timeout, retry with backoff, and an idempotency key so a retry never charges twice."
        },
        {
          "from": "payment",
          "to": "order",
          "label": "paid",
          "kind": "ok",
          "note": "Payment succeeds."
        },
        {
          "from": "order",
          "to": "bus",
          "label": "OrderConfirmed",
          "note": "Outbox pattern: the event is written in the same DB transaction and relayed to Kafka, so DB and events never disagree."
        },
        {
          "from": "bus",
          "to": "notify",
          "label": "consume",
          "note": "Notification reacts asynchronously."
        },
        {
          "from": "order",
          "to": "client",
          "label": "201 CONFIRMED",
          "kind": "ok",
          "note": "Done."
        }
      ]
    },
    {
      "name": "Failure + compensation",
      "steps": [
        {
          "from": "client",
          "to": "gw",
          "label": "POST /orders",
          "note": "Another order."
        },
        {
          "from": "gw",
          "to": "order",
          "label": "route",
          "note": "Routed as before."
        },
        {
          "from": "order",
          "to": "inventory",
          "label": "reserve(items)",
          "note": "Saga step 1."
        },
        {
          "from": "inventory",
          "to": "order",
          "label": "reserved",
          "kind": "ok",
          "note": "Stock held."
        },
        {
          "from": "order",
          "to": "payment",
          "label": "charge()",
          "kind": "err",
          "note": "Payment is slow and times out repeatedly."
        },
        {
          "at": "payment",
          "label": "circuit OPEN",
          "kind": "err",
          "note": "After the failure threshold the circuit breaker opens: calls fail fast instead of piling up threads (cascading failure)."
        },
        {
          "from": "order",
          "to": "inventory",
          "label": "release(items)",
          "kind": "warn",
          "note": "Compensating transaction: undo step 1 because step 2 failed."
        },
        {
          "from": "order",
          "to": "odb",
          "label": "status=CANCELLED",
          "note": "Local state reflects the outcome."
        },
        {
          "from": "order",
          "to": "client",
          "label": "503 try later",
          "kind": "err",
          "note": "Graceful degradation with a clear error instead of a hung request."
        }
      ]
    }
  ]
};
