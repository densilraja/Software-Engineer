FLOWS["microservices"] = {
  "title": "Friday 8 PM: Ravi orders biryani on a food delivery app (like Swiggy)",
  "nodes": [
    {
      "id": "client",
      "label": "Ravi's phone",
      "sub": "food app",
      "icon": "📱",
      "x": 110,
      "y": 260
    },
    {
      "id": "gw",
      "label": "API Gateway",
      "sub": "api.foodapp.in",
      "icon": "🚪",
      "x": 310,
      "y": 260
    },
    {
      "id": "registry",
      "label": "Service registry",
      "sub": "who is alive?",
      "icon": "📇",
      "x": 310,
      "y": 450
    },
    {
      "id": "order",
      "label": "order-service",
      "sub": "creates order",
      "icon": "🧾",
      "x": 530,
      "y": 260
    },
    {
      "id": "odb",
      "label": "orders DB",
      "sub": "MySQL",
      "icon": "🗄️",
      "x": 530,
      "y": 450
    },
    {
      "id": "bus",
      "label": "Kafka",
      "sub": "events",
      "icon": "📨",
      "x": 750,
      "y": 450
    },
    {
      "id": "inventory",
      "label": "restaurant-service",
      "sub": "Biryani House",
      "icon": "🍛",
      "x": 750,
      "y": 80
    },
    {
      "id": "payment",
      "label": "payment-service",
      "sub": "UPI / card",
      "icon": "💳",
      "x": 750,
      "y": 260
    },
    {
      "id": "notify",
      "label": "notification-service",
      "sub": "push + SMS",
      "icon": "🔔",
      "x": 910,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Happy path",
      "steps": [
        {
          "from": "client",
          "to": "gw",
          "label": "POST /orders (2 x Chicken Biryani)",
          "note": "Ravi taps \"Place order\" for 2 Chicken Biryani from Biryani House. The app sends one request to the single public entry point.",
          "vars": {
            "Order": "#48213",
            "Status": "CREATING",
            "Amount": "₹598"
          }
        },
        {
          "from": "gw",
          "to": "registry",
          "label": "where is order-service?",
          "note": "The gateway asks the registry which order-service instances are healthy right now. At 8 PM on a Friday there are 12 of them because autoscaling added more."
        },
        {
          "from": "gw",
          "to": "order",
          "label": "route to instance 7 of 12",
          "note": "The gateway forwards Ravi's request to one healthy instance."
        },
        {
          "from": "order",
          "to": "odb",
          "label": "INSERT order PENDING",
          "note": "order-service saves the order in its own database. No other service can touch this table.",
          "vars": {
            "Status": "PENDING"
          }
        },
        {
          "from": "order",
          "to": "inventory",
          "label": "can you make 2 biryanis?",
          "note": "Saga step 1: the restaurant service checks the kitchen is open and holds 2 portions."
        },
        {
          "from": "inventory",
          "to": "order",
          "label": "accepted, ready in 25 min",
          "note": "The restaurant accepts. Portions left tonight drop from 40 to 38.",
          "vars": {
            "Status": "RESTAURANT_ACCEPTED",
            "Portions_left": "38"
          }
        },
        {
          "from": "order",
          "to": "payment",
          "label": "charge ₹598 via UPI",
          "note": "Saga step 2: payment is called with a timeout and an idempotency key, so a retry after a network blip never charges Ravi twice."
        },
        {
          "from": "payment",
          "to": "order",
          "label": "paid, UPI ref 4172",
          "note": "Ravi approves the UPI request and the payment succeeds.",
          "vars": {
            "Status": "PAID"
          }
        },
        {
          "from": "order",
          "to": "bus",
          "label": "OrderConfirmed #48213",
          "note": "The event is saved in an outbox table in the same transaction and relayed to Kafka, so it is never lost.",
          "vars": {
            "Status": "CONFIRMED"
          }
        },
        {
          "from": "bus",
          "to": "notify",
          "label": "consume",
          "note": "notification-service sends \"Your order is confirmed\" without slowing down the order request."
        },
        {
          "from": "order",
          "to": "client",
          "label": "201 CONFIRMED, ETA 35 min",
          "note": "Ravi sees the confirmation screen about 1.2 seconds after tapping the button.",
          "kind": "ok",
          "vars": {
            "ETA": "35 min"
          }
        }
      ]
    },
    {
      "name": "Payment provider is down",
      "steps": [
        {
          "from": "client",
          "to": "gw",
          "label": "POST /orders",
          "note": "Priya orders a pizza at the same time, while the UPI provider is having an outage.",
          "vars": {
            "Order": "#48214",
            "Status": "CREATING",
            "Amount": "₹449"
          }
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
          "label": "hold 1 pizza",
          "note": "Saga step 1 succeeds: the restaurant holds one pizza.",
          "vars": {
            "Status": "RESTAURANT_ACCEPTED"
          }
        },
        {
          "from": "order",
          "to": "payment",
          "label": "charge ₹449",
          "note": "The payment call times out three times in a row.",
          "kind": "warn"
        },
        {
          "at": "payment",
          "label": "circuit breaker OPEN",
          "note": "So many payment calls are failing that the circuit breaker opens. New orders fail fast in milliseconds instead of hanging for 30 seconds each.",
          "kind": "err",
          "vars": {
            "Status": "PAYMENT_FAILED"
          }
        },
        {
          "from": "order",
          "to": "inventory",
          "label": "release the pizza",
          "note": "Compensation: the restaurant hold is undone because the next step failed."
        },
        {
          "from": "order",
          "to": "odb",
          "label": "status = CANCELLED",
          "note": "The order row records what happened.",
          "vars": {
            "Status": "CANCELLED"
          }
        },
        {
          "from": "order",
          "to": "client",
          "label": "\"Payment is down, nothing was charged\"",
          "note": "Priya gets a clear message in about a second and can try cash on delivery. No money is stuck.",
          "kind": "ok"
        }
      ]
    }
  ]
};
