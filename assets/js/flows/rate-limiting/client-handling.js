FLOWS["rate-limiting/client-handling"] = {
  "title": "The food app handling a 429 from the coupon API",
  "nodes": [
    {
      "id": "client",
      "label": "food app",
      "sub": "coupon screen",
      "icon": "📱",
      "w": 170,
      "x": 130,
      "y": 250
    },
    {
      "id": "api",
      "label": "coupon API",
      "sub": "100/min",
      "icon": "⚙️",
      "x": 500,
      "y": 250
    },
    {
      "id": "hdr",
      "label": "Headers",
      "sub": "RateLimit · Retry-After",
      "icon": "🏷️",
      "w": 190,
      "x": 500,
      "y": 430
    },
    {
      "id": "wait",
      "label": "Wait",
      "sub": "12s ± jitter",
      "icon": "⏳",
      "x": 130,
      "y": 440
    },
    {
      "id": "giveup",
      "label": "Give up",
      "sub": "after 5 tries",
      "icon": "🛑",
      "x": 840,
      "y": 250,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Throttled",
      "steps": [
        {
          "from": "client",
          "to": "api",
          "label": "GET /coupons",
          "note": "During a sale everyone opens coupons at 9:00 PM.",
          "vars": {
            "Remaining": "0",
            "Attempt": "1"
          }
        },
        {
          "from": "api",
          "to": "hdr",
          "label": "429 Too Many Requests",
          "note": "This user's quota for the minute is used."
        },
        {
          "from": "hdr",
          "to": "client",
          "label": "Retry-After: 12",
          "note": "The server says exactly when to come back."
        },
        {
          "from": "client",
          "to": "wait",
          "label": "wait 12 s + random jitter",
          "note": "Jitter spreads out retries so a million phones do not all retry at 9:00:12.",
          "kind": "warn"
        },
        {
          "from": "client",
          "to": "api",
          "label": "retry",
          "note": "Try again.",
          "vars": {
            "Attempt": "2"
          }
        },
        {
          "from": "api",
          "to": "client",
          "label": "200, remaining 99",
          "note": "Coupons load.",
          "kind": "ok",
          "vars": {
            "Remaining": "99"
          }
        }
      ]
    },
    {
      "name": "Still failing",
      "steps": [
        {
          "from": "client",
          "to": "api",
          "label": "retry at 0.5, 1, 2, 4 s",
          "note": "No Retry-After header, so exponential backoff.",
          "vars": {
            "Attempt": "5"
          }
        },
        {
          "from": "client",
          "to": "giveup",
          "label": "stop after 5 tries",
          "note": "Show \"Coupons are busy, try in a minute\" instead of hammering the server.",
          "kind": "warn"
        }
      ]
    }
  ]
};
