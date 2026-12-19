FLOWS["zepto-flows/order-status-machine"] = {
  "title": "The life of an order",
  "nodes": [
    {
      "id": "pp",
      "label": "PENDING_PAYMENT",
      "sub": "15 min timer",
      "icon": "⏳",
      "x": 120,
      "y": 260,
      "w": 170
    },
    {
      "id": "ps",
      "label": "PAYMENT_SUCCESS",
      "sub": "paid",
      "icon": "💳",
      "x": 330,
      "y": 120
    },
    {
      "id": "pf",
      "label": "PAYMENT_FAILED",
      "sub": "final",
      "icon": "❌",
      "x": 330,
      "y": 420
    },
    {
      "id": "cf",
      "label": "CONFIRMED",
      "sub": "vendor",
      "icon": "✅",
      "x": 530,
      "y": 120
    },
    {
      "id": "pk",
      "label": "PACKED",
      "sub": "vendor",
      "icon": "📦",
      "x": 730,
      "y": 120
    },
    {
      "id": "ofd",
      "label": "OUT_FOR_DELIVERY",
      "sub": "rider",
      "icon": "🛵",
      "x": 880,
      "y": 260,
      "w": 170
    },
    {
      "id": "dl",
      "label": "DELIVERED",
      "sub": "final",
      "icon": "🏠",
      "x": 880,
      "y": 420
    },
    {
      "id": "cx",
      "label": "CANCELLED",
      "sub": "restock/release",
      "icon": "🚫",
      "x": 600,
      "y": 300
    },
    {
      "id": "rf",
      "label": "REFUNDED",
      "sub": "webhook",
      "icon": "💸",
      "x": 600,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Happy path",
      "steps": [
        {
          "from": "pp",
          "to": "ps",
          "label": "payment verified",
          "note": "Signature valid; reserved stock is committed."
        },
        {
          "from": "ps",
          "to": "cf",
          "label": "vendor confirms",
          "note": "Vendors may only move to CONFIRMED or PACKED."
        },
        {
          "from": "cf",
          "to": "pk",
          "label": "vendor packs",
          "note": "Now an admin can assign a rider."
        },
        {
          "from": "pk",
          "to": "ofd",
          "label": "rider picked up",
          "note": "The delivery service moves the order when the rider marks PICKED_UP."
        },
        {
          "from": "ofd",
          "to": "dl",
          "label": "rider delivered",
          "note": "deliveredAt is set. No more transitions.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Cancel after paying",
      "steps": [
        {
          "from": "ps",
          "to": "cx",
          "label": "customer cancels",
          "note": "Paid, so the units are restocked and a refund event is published."
        },
        {
          "from": "cx",
          "to": "rf",
          "label": "refund.processed",
          "note": "The Razorpay webhook confirms the refund.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Never paid",
      "steps": [
        {
          "from": "pp",
          "to": "pf",
          "label": "expiry job",
          "note": "payment_due_at passed; stock and coupon are released.",
          "kind": "warn"
        }
      ]
    },
    {
      "name": "Illegal move",
      "steps": [
        {
          "from": "ofd",
          "to": "cx",
          "label": "cancel?",
          "note": "Not in nextStatuses() of OUT_FOR_DELIVERY, so 422 INVALID_STATE_TRANSITION.",
          "kind": "err"
        }
      ]
    }
  ]
};
