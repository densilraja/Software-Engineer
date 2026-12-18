FLOWS["lld/facade"] = {
  "title": "One call to place an order, many subsystems behind it",
  "nodes": [
    {
      "id": "ctrl",
      "label": "OrderController",
      "sub": "client",
      "icon": "🧑‍💻",
      "x": 110,
      "y": 260,
      "w": 170
    },
    {
      "id": "facade",
      "label": "CheckoutFacade",
      "sub": "placeOrder()",
      "icon": "🚪",
      "x": 380,
      "y": 260,
      "w": 170
    },
    {
      "id": "inv",
      "label": "InventoryService",
      "sub": "reserve()",
      "icon": "📦",
      "x": 760,
      "y": 70,
      "w": 170
    },
    {
      "id": "pay",
      "label": "PaymentService",
      "sub": "charge()",
      "icon": "💳",
      "x": 760,
      "y": 200,
      "w": 170
    },
    {
      "id": "ship",
      "label": "ShippingService",
      "sub": "book()",
      "icon": "🚚",
      "x": 760,
      "y": 330,
      "w": 170
    },
    {
      "id": "mail",
      "label": "NotificationService",
      "sub": "send()",
      "icon": "📧",
      "x": 760,
      "y": 460,
      "w": 180
    }
  ],
  "scenarios": [
    {
      "name": "Place order",
      "steps": [
        {
          "from": "ctrl",
          "to": "facade",
          "label": "placeOrder(cart)",
          "note": "The controller makes one simple call. It doesn't know which services exist or in what order to call them."
        },
        {
          "from": "facade",
          "to": "inv",
          "label": "reserve items",
          "kind": "ok",
          "note": "The facade reserves stock first."
        },
        {
          "from": "facade",
          "to": "pay",
          "label": "charge ₹1,499",
          "kind": "ok",
          "note": "Then it charges the customer."
        },
        {
          "from": "facade",
          "to": "ship",
          "label": "book courier",
          "kind": "ok",
          "note": "Then it books shipping."
        },
        {
          "from": "facade",
          "to": "mail",
          "label": "send confirmation",
          "kind": "ok",
          "note": "Then it sends the email."
        },
        {
          "from": "facade",
          "to": "ctrl",
          "label": "OrderResult",
          "kind": "ok",
          "note": "The client gets one result. If the order of steps changes, only the facade changes."
        }
      ]
    },
    {
      "name": "Payment fails",
      "steps": [
        {
          "from": "facade",
          "to": "inv",
          "label": "reserve",
          "kind": "ok",
          "note": "Stock is reserved."
        },
        {
          "from": "facade",
          "to": "pay",
          "label": "charge",
          "kind": "err",
          "note": "The card is declined."
        },
        {
          "from": "facade",
          "to": "inv",
          "label": "release()",
          "kind": "warn",
          "note": "The facade undoes the reservation. The controller never has to know about this cleanup."
        }
      ]
    }
  ]
};
