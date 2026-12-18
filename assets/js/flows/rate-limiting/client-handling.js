FLOWS["rate-limiting/client-handling"] = {
  "title": "429 + Retry-After, then backoff with jitter",
  "nodes": [
    {
      "id": "client",
      "label": "API client",
      "sub": "Resilience4j Retry",
      "icon": "📱",
      "w": 170,
      "x": 130,
      "y": 250
    },
    {
      "id": "api",
      "label": "API",
      "sub": "limit 100/min",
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
          "label": "GET /search",
          "note": "GET /search"
        },
        {
          "from": "api",
          "to": "hdr",
          "label": "429 Too Many Requests",
          "kind": "err",
          "note": "Quota exhausted for this minute."
        },
        {
          "from": "hdr",
          "to": "client",
          "label": "Retry-After: 12, remaining=0",
          "note": "The server says exactly when to come back."
        },
        {
          "from": "client",
          "to": "wait",
          "label": "sleep 12s + random jitter",
          "kind": "warn",
          "note": "Jitter avoids all clients retrying at the same instant."
        },
        {
          "from": "client",
          "to": "api",
          "label": "retry",
          "note": "Retry"
        },
        {
          "from": "api",
          "to": "client",
          "label": "200 OK, remaining=99",
          "kind": "ok",
          "note": "Headers on success let the client pace itself."
        }
      ]
    },
    {
      "name": "Persistent limit",
      "steps": [
        {
          "from": "client",
          "to": "api",
          "label": "retry 0.5s, 1s, 2s, 4s…",
          "kind": "warn",
          "note": "Without Retry-After: exponential backoff."
        },
        {
          "from": "client",
          "to": "giveup",
          "label": "max attempts reached",
          "kind": "err",
          "note": "Cap retries and surface a clear error instead of hammering the API."
        }
      ]
    }
  ]
};
