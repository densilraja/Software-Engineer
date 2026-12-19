FLOWS["lld/proxy"] = {
  "title": "A caching proxy in front of a slow exchange-rate service",
  "nodes": [
    {
      "id": "client",
      "label": "PricingService",
      "sub": "rate(USD, INR)",
      "icon": "💱",
      "w": 180,
      "x": 120,
      "y": 250
    },
    {
      "id": "proxy",
      "label": "CachingExchangeRates",
      "sub": "proxy",
      "icon": "🎭",
      "w": 210,
      "x": 430,
      "y": 250
    },
    {
      "id": "cache",
      "label": "Cache",
      "sub": "TTL 60 s",
      "icon": "🗃️",
      "x": 430,
      "y": 440
    },
    {
      "id": "real",
      "label": "HttpExchangeRates",
      "sub": "real subject (200 ms)",
      "icon": "🌐",
      "w": 200,
      "x": 820,
      "y": 250
    },
    {
      "id": "guard",
      "label": "Permission check",
      "sub": "protection proxy",
      "icon": "🛡️",
      "w": 180,
      "x": 430,
      "y": 70
    }
  ],
  "scenarios": [
    {
      "name": "Protection",
      "steps": [
        {
          "from": "client",
          "to": "guard",
          "label": "setRate() by non-admin",
          "note": "A protection proxy wraps the write method."
        },
        {
          "from": "guard",
          "to": "client",
          "label": "AccessDenied",
          "kind": "err",
          "note": "The real object is never reached: the same idea as @PreAuthorize.",
          "vars": {
            "Result": "AccessDenied"
          }
        }
      ]
    },
    {
      "name": "Cache miss then hit",
      "steps": [
        {
          "from": "client",
          "to": "proxy",
          "label": "rate(USD, INR)",
          "note": "The client can't tell it's talking to a proxy."
        },
        {
          "from": "proxy",
          "to": "cache",
          "label": "lookup USDINR → miss",
          "kind": "warn",
          "note": "Nothing cached yet.",
          "vars": {
            "Cache": "miss"
          }
        },
        {
          "from": "proxy",
          "to": "real",
          "label": "forward call",
          "note": "The proxy calls the real subject."
        },
        {
          "from": "real",
          "to": "proxy",
          "label": "83.12 (200 ms)",
          "note": "Slow remote result.",
          "vars": {
            "Rate": "83.12",
            "Took": "200 ms"
          }
        },
        {
          "from": "proxy",
          "to": "cache",
          "label": "store 60 s",
          "note": "Cached for later calls.",
          "vars": {
            "Cached_for": "60s"
          }
        },
        {
          "from": "client",
          "to": "proxy",
          "label": "rate(USD, INR) again",
          "note": "A second call within a minute."
        },
        {
          "from": "cache",
          "to": "client",
          "label": "83.12 (0.01 ms)",
          "kind": "ok",
          "note": "Served without touching the real service.",
          "vars": {
            "Took": "0.01 ms"
          }
        }
      ]
    }
  ]
};
