FLOWS["hld/bookmyshow"] = {
  "title": "Booking movie seats without double booking",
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
          "note": "The user opens a show. The seat map is read from the bookings DB plus active holds."
        },
        {
          "from": "gw",
          "to": "catalog",
          "label": "show details",
          "note": "Movie, theatre and show times come from a read-heavy catalog with caching."
        },
        {
          "from": "user",
          "to": "booking",
          "label": "hold A7, A8",
          "note": "The user selects two seats."
        },
        {
          "from": "booking",
          "to": "redis",
          "label": "SET NX seat:show:A7 EX 600",
          "kind": "ok",
          "note": "Each seat is locked only if no one else holds it. The lock expires after 10 minutes by itself."
        },
        {
          "from": "booking",
          "to": "pay",
          "label": "create payment",
          "note": "A payment order is created with an idempotency key tied to the hold."
        },
        {
          "from": "pay",
          "to": "booking",
          "label": "webhook: success",
          "kind": "ok",
          "note": "The gateway confirms payment through a signed webhook."
        },
        {
          "from": "booking",
          "to": "db",
          "label": "INSERT booking (unique show, seat)",
          "kind": "ok",
          "note": "The booking is committed. A unique constraint on (show_id, seat_id) is the final guard against double booking."
        },
        {
          "from": "booking",
          "to": "notify",
          "label": "send ticket",
          "kind": "ok",
          "note": "The ticket and QR code go out by email, SMS and app."
        }
      ]
    },
    {
      "name": "Two users, same seat",
      "steps": [
        {
          "from": "user",
          "to": "booking",
          "label": "hold A7 (user 1)",
          "note": "Two people click A7 within the same second."
        },
        {
          "from": "booking",
          "to": "redis",
          "label": "SET NX → OK",
          "kind": "ok",
          "note": "The first request wins the lock."
        },
        {
          "from": "booking",
          "to": "redis",
          "label": "SET NX → nil (user 2)",
          "kind": "err",
          "note": "The second request fails the NX check and the user is asked to choose another seat. No one pays for a seat they can't get."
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
          "kind": "warn",
          "note": "The user closes the app during payment."
        },
        {
          "at": "redis",
          "label": "TTL expires",
          "kind": "warn",
          "note": "After 10 minutes the lock disappears and the seats become free again."
        },
        {
          "from": "pay",
          "to": "booking",
          "label": "late success webhook",
          "kind": "err",
          "note": "If money arrives after the hold expired and the seat was sold, the system refunds automatically. A reconciliation job catches anything missed."
        }
      ]
    }
  ]
};
