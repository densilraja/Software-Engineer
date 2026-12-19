FLOWS["microservices/resilience"] = {
  "title": "Menu page stays up while the stock service struggles",
  "nodes": [
    {
      "id": "client",
      "label": "Menu page",
      "sub": "Biryani House",
      "icon": "📱",
      "x": 120,
      "y": 260
    },
    {
      "id": "order",
      "label": "menu-service",
      "sub": "builds the page",
      "icon": "🧾",
      "x": 360,
      "y": 260
    },
    {
      "id": "cb",
      "label": "Circuit breaker",
      "sub": "Resilience4j",
      "icon": "🔌",
      "x": 600,
      "y": 260
    },
    {
      "id": "fallback",
      "label": "Fallback",
      "sub": "cached stock",
      "icon": "🗂️",
      "x": 600,
      "y": 440
    },
    {
      "id": "inv",
      "label": "stock-service",
      "sub": "live counts",
      "icon": "📦",
      "x": 860,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Breaker opens",
      "steps": [
        {
          "from": "client",
          "to": "order",
          "label": "GET menu",
          "note": "Thousands of people open restaurant menus at 8 PM.",
          "vars": {
            "Breaker": "CLOSED",
            "Failure_rate": "0%"
          }
        },
        {
          "from": "order",
          "to": "cb",
          "label": "call through breaker",
          "note": "The breaker is CLOSED, so calls pass straight through."
        },
        {
          "from": "cb",
          "to": "inv",
          "label": "live stock?",
          "note": "stock-service has a slow database query after a bad deploy."
        },
        {
          "from": "inv",
          "to": "cb",
          "label": "timeout after 800 ms",
          "note": "The time limiter gives up after 800 ms so threads do not pile up.",
          "kind": "warn",
          "vars": {
            "Failure_rate": "35%"
          }
        },
        {
          "at": "cb",
          "label": "60% of last 50 calls failed: OPEN",
          "note": "Over the 50 percent threshold, so the breaker opens.",
          "kind": "err",
          "vars": {
            "Breaker": "OPEN",
            "Failure_rate": "60%"
          }
        },
        {
          "from": "order",
          "to": "cb",
          "label": "next menu request",
          "note": "Another user opens the menu."
        },
        {
          "from": "cb",
          "to": "fallback",
          "label": "skip the call, use cached stock",
          "note": "No call is made. The menu loads in 40 ms with stock from 2 minutes ago and a small \"availability may vary\" note.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Recovers",
      "steps": [
        {
          "at": "cb",
          "label": "after 30 s: HALF_OPEN",
          "note": "The breaker lets a few trial calls through.",
          "vars": {
            "Breaker": "HALF_OPEN"
          }
        },
        {
          "from": "cb",
          "to": "inv",
          "label": "3 trial calls",
          "note": "Is stock-service healthy again? The team rolled back the bad deploy."
        },
        {
          "from": "inv",
          "to": "cb",
          "label": "200 OK x3",
          "note": "Yes."
        },
        {
          "at": "cb",
          "label": "CLOSED",
          "note": "Live stock is back on every menu.",
          "kind": "ok",
          "vars": {
            "Breaker": "CLOSED",
            "Failure_rate": "0%"
          }
        }
      ]
    }
  ]
};
