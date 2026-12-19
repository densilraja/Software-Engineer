FLOWS["zepto-architecture/database-schema"] = {
  "title": "What one checkout writes to the database",
  "nodes": [
    {
      "id": "cart",
      "label": "cart_items",
      "sub": "2 lines",
      "icon": "🛒",
      "x": 120,
      "y": 100
    },
    {
      "id": "inv",
      "label": "inventory",
      "sub": "reserved += q",
      "icon": "📦",
      "x": 380,
      "y": 100
    },
    {
      "id": "cpn",
      "label": "coupons",
      "sub": "times_used + 1",
      "icon": "🏷️",
      "x": 640,
      "y": 100
    },
    {
      "id": "red",
      "label": "coupon_redemptions",
      "sub": "order_id unique",
      "icon": "🧾",
      "x": 880,
      "y": 100,
      "w": 170
    },
    {
      "id": "ord",
      "label": "orders",
      "sub": "PENDING_PAYMENT",
      "icon": "📋",
      "x": 380,
      "y": 280
    },
    {
      "id": "items",
      "label": "order_items",
      "sub": "price snapshot",
      "icon": "📄",
      "x": 640,
      "y": 280
    },
    {
      "id": "idem",
      "label": "idempotency_records",
      "sub": "key -> order",
      "icon": "🔑",
      "x": 880,
      "y": 280,
      "w": 170
    },
    {
      "id": "pay",
      "label": "payments",
      "sub": "CREATED",
      "icon": "💳",
      "x": 380,
      "y": 440
    },
    {
      "id": "hook",
      "label": "payment_webhook_events",
      "sub": "event_id unique",
      "icon": "🪝",
      "x": 700,
      "y": 440,
      "w": 190
    }
  ],
  "scenarios": [
    {
      "name": "Place order",
      "steps": [
        {
          "from": "cart",
          "to": "inv",
          "label": "read lines",
          "note": "The cart lines tell us which inventory rows to lock, in product id order."
        },
        {
          "at": "inv",
          "label": "SELECT ... FOR UPDATE",
          "note": "The rows are locked, available is checked, reserved_quantity goes up."
        },
        {
          "from": "inv",
          "to": "ord",
          "label": "insert order",
          "note": "Order with status PENDING_PAYMENT and payment_due_at = now + 15 min."
        },
        {
          "from": "ord",
          "to": "items",
          "label": "insert items",
          "note": "Each line copies product name, vendor id and effective price."
        },
        {
          "from": "ord",
          "to": "cpn",
          "label": "lock coupon row",
          "note": "The coupon is locked, checked and its usage incremented."
        },
        {
          "from": "cpn",
          "to": "red",
          "label": "insert redemption",
          "note": "One redemption row per order keeps per-user limits countable."
        },
        {
          "from": "ord",
          "to": "idem",
          "label": "save key",
          "note": "The Idempotency-Key now points at this order id.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Pay",
      "steps": [
        {
          "from": "ord",
          "to": "pay",
          "label": "insert payment",
          "note": "A payment row with the Razorpay order id, status CREATED."
        },
        {
          "from": "hook",
          "to": "pay",
          "label": "payment.captured",
          "note": "The webhook event id is stored first, then the payment flips to SUCCESS and the reservation becomes a sale.",
          "kind": "ok"
        }
      ]
    }
  ]
};
