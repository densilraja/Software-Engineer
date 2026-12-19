FLOWS["hld/bookmyshow"] = {
  "title": "Two friends booking the last 2 seats for a Friday night show",
  "nodes": [
    {
      "id": "user",
      "label": "User",
      "sub": "picks seats",
      "icon": "🎟️",
      "x": 90,
      "y": 260
    },
    {
      "id": "gw",
      "label": "API gateway",
      "sub": "auth, waiting room",
      "icon": "🚪",
      "x": 270,
      "y": 260,
      "w": 160
    },
    {
      "id": "catalog",
      "label": "Catalog / search",
      "sub": "movies, shows",
      "icon": "🎬",
      "x": 520,
      "y": 70,
      "w": 160
    },
    {
      "id": "booking",
      "label": "Booking service",
      "sub": "holds + bookings",
      "icon": "🪑",
      "x": 520,
      "y": 260,
      "w": 160
    },
    {
      "id": "redis",
      "label": "Seat locks",
      "sub": "Redis, TTL 10 min",
      "icon": "🔒",
      "x": 820,
      "y": 130,
      "w": 160
    },
    {
      "id": "db",
      "label": "Bookings DB",
      "sub": "Postgres",
      "icon": "🗄️",
      "x": 820,
      "y": 300,
      "w": 150
    },
    {
      "id": "pay",
      "label": "Payment gateway",
      "sub": "Razorpay / Stripe",
      "icon": "💳",
      "x": 520,
      "y": 450,
      "w": 170
    },
    {
      "id": "notify",
      "label": "Notifications",
      "sub": "ticket, QR",
      "icon": "📧",
      "x": 820,
      "y": 450,
      "w": 150
    }
  ],
  "scenarios": [
    {
      "name": "Happy path",
      "steps": [
        {
          "from": "user",
          "to": "gw",
          "label": "GET seat map",
          "note": "Ravi opens the 9:30 PM show of a new release at PVR Phoenix.",
          "vars": {
            "Seats_A7_A8": "free",
            "Booking": "-"
          }
        },
        {
          "from": "gw",
          "to": "catalog",
          "label": "show details",
          "note": "Movie, theatre and timings come from a read heavy catalog cache."
        },
        {
          "from": "user",
          "to": "booking",
          "label": "hold A7, A8",
          "note": "Ravi picks two seats."
        },
        {
          "from": "booking",
          "to": "redis",
          "label": "SET NX seat:show:A7 EX 600",
          "note": "Each seat is locked only if nobody else holds it, for 10 minutes.",
          "vars": {
            "Seats_A7_A8": "held by Ravi (10 min)"
          }
        },
        {
          "from": "booking",
          "to": "pay",
          "label": "create payment ₹640",
          "note": "A payment is created with an idempotency key tied to this hold."
        },
        {
          "from": "pay",
          "to": "booking",
          "label": "webhook: success",
          "note": "The gateway confirms payment with a signed webhook."
        },
        {
          "from": "booking",
          "to": "db",
          "label": "INSERT booking (unique show, seat)",
          "note": "A unique constraint is the final guard against double booking.",
          "vars": {
            "Seats_A7_A8": "booked",
            "Booking": "BMS-77812"
          }
        },
        {
          "from": "booking",
          "to": "notify",
          "label": "send ticket",
          "note": "The QR ticket arrives by SMS and in the app.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Two users, same seat",
      "steps": [
        {
          "from": "user",
          "to": "booking",
          "label": "hold A7 (Ravi)",
          "note": "Ravi and Priya tap A7 within the same second.",
          "vars": {
            "Seats_A7_A8": "free"
          }
        },
        {
          "from": "booking",
          "to": "redis",
          "label": "SET NX, OK",
          "note": "Ravi's request wins.",
          "vars": {
            "Seats_A7_A8": "held by Ravi"
          }
        },
        {
          "from": "booking",
          "to": "redis",
          "label": "SET NX, nil (Priya)",
          "note": "Priya's fails the NX check and she is asked to pick another seat.",
          "kind": "warn"
        }
      ]
    },
    {
      "name": "Payment never finishes",
      "steps": [
        {
          "from": "booking",
          "to": "pay",
          "label": "payment pending",
          "note": "Ravi closes the app on the payment page.",
          "vars": {
            "Seats_A7_A8": "held"
          }
        },
        {
          "at": "redis",
          "label": "TTL expires after 10 min",
          "note": "The lock disappears and the seats are free again.",
          "kind": "warn",
          "vars": {
            "Seats_A7_A8": "free"
          }
        },
        {
          "from": "pay",
          "to": "booking",
          "label": "late success webhook",
          "note": "If money arrives after the seats were sold to someone else, it is refunded automatically.",
          "kind": "ok"
        }
      ]
    }
  ]
};
