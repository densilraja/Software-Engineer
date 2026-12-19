FLOWS["zepto-flows/order-placement"] = {
  "title": "Inside placeOrder()",
  "nodes": [
    {
      "id": "client",
      "label": "SPA",
      "sub": "Idempotency-Key",
      "icon": "🧑",
      "x": 100,
      "y": 260
    },
    {
      "id": "idem",
      "label": "idempotency_records",
      "sub": "unique key",
      "icon": "🔑",
      "x": 330,
      "y": 80,
      "w": 180
    },
    {
      "id": "cart",
      "label": "Cart + address",
      "sub": "owned by user",
      "icon": "🛒",
      "x": 330,
      "y": 260,
      "w": 170
    },
    {
      "id": "inv",
      "label": "Inventory",
      "sub": "FOR UPDATE",
      "icon": "📦",
      "x": 580,
      "y": 80
    },
    {
      "id": "order",
      "label": "orders",
      "sub": "PENDING_PAYMENT",
      "icon": "📋",
      "x": 580,
      "y": 260
    },
    {
      "id": "coupon",
      "label": "Coupon",
      "sub": "FOR UPDATE",
      "icon": "🏷️",
      "x": 580,
      "y": 440
    },
    {
      "id": "ev",
      "label": "OrderPlacedEvent",
      "sub": "after commit",
      "icon": "📣",
      "x": 850,
      "y": 260
    },
    {
      "id": "mail",
      "label": "Email",
      "sub": "async",
      "icon": "✉️",
      "x": 850,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "First request",
      "steps": [
        {
          "from": "client",
          "to": "idem",
          "label": "key seen before?",
          "note": "No record for this user, operation and key, so this is a new checkout."
        },
        {
          "from": "client",
          "to": "cart",
          "label": "load cart + address",
          "note": "The cart must not be empty and the address must belong to this user."
        },
        {
          "from": "cart",
          "to": "inv",
          "label": "reserve lines",
          "note": "Inventory rows are locked in product id order and reserved_quantity increases."
        },
        {
          "from": "inv",
          "to": "order",
          "label": "create order",
          "note": "Order number ZPT-20261219-01J..., payment due in 15 minutes, item prices copied from products."
        },
        {
          "from": "order",
          "to": "coupon",
          "label": "redeem WELCOME50",
          "note": "The coupon row is locked, checked and used once for this order.",
          "code": "var applied = couponService.redeem(couponCode, customerId, order.getId(), subtotal);\ndiscount = applied.discount();\norder.setCouponCode(applied.code());\norder.applyTotals(MoneyUtils.normalize(subtotal), discount);"
        },
        {
          "from": "order",
          "to": "idem",
          "label": "record key -> order 42",
          "note": "The key is saved in the same transaction.",
          "kind": "ok"
        },
        {
          "from": "order",
          "to": "ev",
          "label": "publish event",
          "note": "The event is held until commit."
        },
        {
          "from": "ev",
          "to": "mail",
          "label": "order placed email",
          "note": "After commit the async listener sends the email.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Same key again (double click)",
      "steps": [
        {
          "from": "client",
          "to": "idem",
          "label": "same key",
          "note": "The second click arrives with the same Idempotency-Key."
        },
        {
          "from": "idem",
          "to": "client",
          "label": "201 order 42",
          "note": "The stored order id is found; no new order, no second reservation.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Out of stock",
      "steps": [
        {
          "from": "cart",
          "to": "inv",
          "label": "3 wanted, 2 left",
          "note": "available < quantity.",
          "kind": "err"
        },
        {
          "from": "inv",
          "to": "client",
          "label": "422 INSUFFICIENT_STOCK",
          "note": "The exception rolls back everything; no order is created.",
          "kind": "warn"
        }
      ]
    }
  ]
};
