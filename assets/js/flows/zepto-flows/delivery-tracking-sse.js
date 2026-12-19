FLOWS["zepto-flows/delivery-tracking-sse"] = {
  "title": "From packed to delivered, live",
  "nodes": [
    {
      "id": "admin",
      "label": "Admin",
      "sub": "assign",
      "icon": "👑",
      "x": 100,
      "y": 100
    },
    {
      "id": "rider",
      "label": "Rider",
      "sub": "app",
      "icon": "🛵",
      "x": 100,
      "y": 420
    },
    {
      "id": "dsvc",
      "label": "DeliveryService",
      "sub": "rules",
      "icon": "🚚",
      "x": 360,
      "y": 260
    },
    {
      "id": "order",
      "label": "Order",
      "sub": "status",
      "icon": "📋",
      "x": 600,
      "y": 260
    },
    {
      "id": "ev",
      "label": "Status event",
      "sub": "after commit",
      "icon": "📣",
      "x": 600,
      "y": 100
    },
    {
      "id": "sse",
      "label": "SSE registry",
      "sub": "emitters",
      "icon": "📡",
      "x": 850,
      "y": 100
    },
    {
      "id": "cust",
      "label": "Customer page",
      "sub": "EventSource",
      "icon": "🧑",
      "x": 850,
      "y": 300
    },
    {
      "id": "track",
      "label": "delivery_tracking",
      "sub": "timeline",
      "icon": "🗺️",
      "x": 600,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "Live tracking",
      "steps": [
        {
          "from": "cust",
          "to": "sse",
          "label": "GET /orders/42/events",
          "note": "The customer's page opens a stream. Ownership is checked, then a \"connected\" event is sent."
        },
        {
          "from": "admin",
          "to": "dsvc",
          "label": "assign order 42 to rider 7",
          "note": "Only PACKED orders and available riders; the rider becomes unavailable."
        },
        {
          "from": "rider",
          "to": "dsvc",
          "label": "PICKED_UP",
          "note": "The rider taps \"Picked up\"."
        },
        {
          "from": "dsvc",
          "to": "track",
          "label": "add timeline row",
          "note": "A tracking row records the time and note."
        },
        {
          "from": "dsvc",
          "to": "order",
          "label": "OUT_FOR_DELIVERY",
          "note": "The delivery service advances the order status."
        },
        {
          "from": "order",
          "to": "ev",
          "label": "OrderStatusChangedEvent",
          "note": "Published inside the transaction, delivered after commit."
        },
        {
          "from": "ev",
          "to": "sse",
          "label": "publish",
          "note": "The async listener finds the emitters for order 42."
        },
        {
          "from": "sse",
          "to": "cust",
          "label": "event: order.status",
          "note": "The customer's screen updates instantly, no polling.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Delivered",
      "steps": [
        {
          "from": "rider",
          "to": "dsvc",
          "label": "DELIVERED",
          "note": "The rider confirms delivery."
        },
        {
          "from": "dsvc",
          "to": "order",
          "label": "DELIVERED",
          "note": "Final status; the rider is available again.",
          "kind": "ok"
        }
      ]
    }
  ]
};
