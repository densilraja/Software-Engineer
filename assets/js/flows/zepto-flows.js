FLOWS["zepto-flows"] = {
  "title": "One order from click to doorstep",
  "nodes": [
    {
      "id": "cust",
      "label": "Customer",
      "sub": "SPA",
      "icon": "🧑",
      "x": 100,
      "y": 260
    },
    {
      "id": "auth",
      "label": "Auth",
      "sub": "JWT",
      "icon": "🔑",
      "x": 300,
      "y": 90
    },
    {
      "id": "cart",
      "label": "Cart",
      "sub": "coupon",
      "icon": "🛒",
      "x": 300,
      "y": 260
    },
    {
      "id": "order",
      "label": "Order",
      "sub": "PENDING_PAYMENT",
      "icon": "📋",
      "x": 520,
      "y": 260,
      "w": 170
    },
    {
      "id": "inv",
      "label": "Inventory",
      "sub": "reserve",
      "icon": "📦",
      "x": 520,
      "y": 90
    },
    {
      "id": "pay",
      "label": "Payment",
      "sub": "Razorpay",
      "icon": "💳",
      "x": 520,
      "y": 430
    },
    {
      "id": "staff",
      "label": "Vendor",
      "sub": "confirm, pack",
      "icon": "🏪",
      "x": 760,
      "y": 260
    },
    {
      "id": "rider",
      "label": "Rider",
      "sub": "pick up, deliver",
      "icon": "🛵",
      "x": 760,
      "y": 430
    },
    {
      "id": "mail",
      "label": "Email + SSE",
      "sub": "after commit",
      "icon": "📨",
      "x": 760,
      "y": 90
    }
  ],
  "scenarios": [
    {
      "name": "Happy path",
      "steps": [
        {
          "from": "cust",
          "to": "auth",
          "label": "login",
          "note": "The user logs in and gets a 15 minute access token plus a refresh cookie."
        },
        {
          "from": "cust",
          "to": "cart",
          "label": "add + coupon",
          "note": "Items go into the cart; the coupon is evaluated but not used yet."
        },
        {
          "from": "cart",
          "to": "order",
          "label": "place order",
          "note": "One transaction creates the order from the cart."
        },
        {
          "from": "order",
          "to": "inv",
          "label": "reserve stock",
          "note": "Inventory rows are locked and reserved so nobody else can buy those units."
        },
        {
          "from": "order",
          "to": "pay",
          "label": "pay ₹449",
          "note": "Razorpay order for the server-computed amount; the customer pays in the Checkout widget."
        },
        {
          "from": "pay",
          "to": "order",
          "label": "PAYMENT_SUCCESS",
          "note": "Signature verified; reserved stock becomes sold.",
          "kind": "ok"
        },
        {
          "from": "order",
          "to": "mail",
          "label": "status events",
          "note": "Every status change publishes an event; emails and live updates go out after commit."
        },
        {
          "from": "staff",
          "to": "order",
          "label": "CONFIRMED, PACKED",
          "note": "The vendor moves the order through its allowed statuses."
        },
        {
          "from": "rider",
          "to": "order",
          "label": "OUT_FOR_DELIVERY, DELIVERED",
          "note": "The rider's updates move the order to its final status.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Customer never pays",
      "steps": [
        {
          "at": "order",
          "label": "15 min pass",
          "note": "payment_due_at passes without a payment.",
          "kind": "warn"
        },
        {
          "from": "order",
          "to": "inv",
          "label": "release",
          "note": "The expiry job marks it PAYMENT_FAILED and releases the reserved units back on sale.",
          "kind": "ok"
        }
      ]
    }
  ]
};
