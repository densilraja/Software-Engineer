FLOWS["microservices/saga"] = {
  "title": "An orchestrated order saga with compensation",
  "nodes": [
    {
      "id": "orch",
      "label": "Order saga orchestrator",
      "sub": "state machine",
      "icon": "🎼",
      "w": 220,
      "x": 170,
      "y": 250
    },
    {
      "id": "order",
      "label": "Order service",
      "sub": "PENDING → …",
      "icon": "🧾",
      "w": 160,
      "x": 600,
      "y": 60
    },
    {
      "id": "pay",
      "label": "Payment service",
      "sub": "charge / refund",
      "icon": "💳",
      "w": 170,
      "x": 600,
      "y": 190
    },
    {
      "id": "inv",
      "label": "Inventory service",
      "sub": "reserve / release",
      "icon": "📦",
      "w": 180,
      "x": 600,
      "y": 320
    },
    {
      "id": "ship",
      "label": "Shipping service",
      "sub": "schedule",
      "icon": "🚚",
      "w": 170,
      "x": 600,
      "y": 450
    },
    {
      "id": "user",
      "label": "Customer",
      "sub": "sees status",
      "icon": "🧑",
      "x": 900,
      "y": 250
    }
  ],
  "scenarios": [
    {
      "name": "Success",
      "steps": [
        {
          "from": "orch",
          "to": "order",
          "label": "create order (PENDING)",
          "note": "Each step is a local transaction in one service."
        },
        {
          "from": "orch",
          "to": "pay",
          "label": "ChargePayment",
          "kind": "ok",
          "note": "Payment succeeds."
        },
        {
          "from": "orch",
          "to": "inv",
          "label": "ReserveStock",
          "kind": "ok",
          "note": "Stock reserved."
        },
        {
          "from": "orch",
          "to": "ship",
          "label": "ScheduleDelivery",
          "kind": "ok",
          "note": "Delivery booked."
        },
        {
          "from": "orch",
          "to": "order",
          "label": "mark CONFIRMED",
          "kind": "ok",
          "note": "The saga completes."
        },
        {
          "from": "order",
          "to": "user",
          "label": "Order confirmed",
          "kind": "ok",
          "note": "Eventually consistent: the user saw PENDING briefly."
        }
      ]
    },
    {
      "name": "Failure & compensation",
      "steps": [
        {
          "from": "orch",
          "to": "order",
          "label": "create order (PENDING)",
          "note": "Step 1 done."
        },
        {
          "from": "orch",
          "to": "pay",
          "label": "ChargePayment ₹2,499",
          "kind": "ok",
          "note": "Step 2 done."
        },
        {
          "from": "orch",
          "to": "inv",
          "label": "ReserveStock",
          "note": "Step 3…"
        },
        {
          "from": "inv",
          "to": "orch",
          "label": "OutOfStock",
          "kind": "err",
          "note": "The step fails; no distributed rollback exists."
        },
        {
          "from": "orch",
          "to": "pay",
          "label": "RefundPayment (compensate)",
          "kind": "warn",
          "note": "Completed steps are undone in reverse order."
        },
        {
          "from": "orch",
          "to": "order",
          "label": "CancelOrder (compensate)",
          "kind": "warn",
          "note": "The order is marked CANCELLED."
        },
        {
          "from": "order",
          "to": "user",
          "label": "Sorry, out of stock. Refunded.",
          "kind": "ok",
          "note": "The system ends in a consistent state."
        }
      ]
    }
  ]
};
