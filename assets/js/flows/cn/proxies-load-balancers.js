FLOWS["cn/proxies-load-balancers"] = {
  "title": "A reverse proxy balancing with least connections",
  "nodes": [
    {
      "id": "client",
      "label": "Client",
      "sub": "203.0.113.7",
      "icon": "🧑",
      "x": 100,
      "y": 250
    },
    {
      "id": "fwd",
      "label": "Corporate proxy",
      "sub": "forward proxy",
      "icon": "🏢",
      "w": 170,
      "x": 100,
      "y": 440
    },
    {
      "id": "lb",
      "label": "Nginx (reverse proxy)",
      "sub": "TLS · least_conn",
      "icon": "⚖️",
      "w": 200,
      "x": 400,
      "y": 250
    },
    {
      "id": "s1",
      "label": "App 1",
      "sub": "12 active conns",
      "icon": "🖥️",
      "x": 750,
      "y": 70
    },
    {
      "id": "s2",
      "label": "App 2",
      "sub": "3 active conns",
      "icon": "🖥️",
      "x": 750,
      "y": 250
    },
    {
      "id": "s3",
      "label": "App 3",
      "sub": "health: failing",
      "icon": "🖥️",
      "x": 750,
      "y": 430
    },
    {
      "id": "static",
      "label": "Static files",
      "sub": "served by proxy",
      "icon": "🗂️",
      "w": 160,
      "x": 400,
      "y": 70
    }
  ],
  "scenarios": [
    {
      "name": "Balance",
      "steps": [
        {
          "from": "client",
          "to": "lb",
          "label": "GET /api/orders",
          "note": "The client only knows api.acme.com; the reverse proxy hides the servers.",
          "vars": {
            "Request": "GET /api/orders"
          }
        },
        {
          "at": "lb",
          "label": "terminate TLS, add X-Forwarded-For",
          "note": "The original client IP is passed in a header.",
          "vars": {
            "X-Forwarded-For": "Ravi's IP"
          }
        },
        {
          "from": "lb",
          "to": "s3",
          "label": "health check fails",
          "kind": "err",
          "note": "App 3 is out of rotation.",
          "vars": {
            "App_3": "out (unhealthy)"
          }
        },
        {
          "at": "lb",
          "label": "least_conn: App 2 (3) < App 1 (12)",
          "note": "Long-running requests on App 1 make round robin unfair.",
          "vars": {
            "Connections": "App 1: 12, App 2: 3"
          }
        },
        {
          "from": "lb",
          "to": "s2",
          "label": "proxy_pass",
          "kind": "ok",
          "note": "The least busy healthy server gets the request.",
          "vars": {
            "Sent_to": "App 2"
          }
        },
        {
          "from": "lb",
          "to": "static",
          "label": "/static/* served locally",
          "kind": "ok",
          "note": "Reverse proxies also cache and serve static content.",
          "vars": {
            "Static": "served by nginx"
          }
        }
      ]
    },
    {
      "name": "Forward proxy",
      "steps": [
        {
          "from": "fwd",
          "to": "client",
          "label": "employee browser configured",
          "note": "Inside a company, browsers send all outbound traffic to the forward proxy."
        },
        {
          "from": "fwd",
          "to": "lb",
          "label": "request on behalf of employee",
          "note": "The site sees the company's proxy IP, not the employee's machine.",
          "vars": {
            "Site_sees": "company proxy IP"
          }
        },
        {
          "at": "fwd",
          "label": "block / log / cache",
          "kind": "warn",
          "note": "Forward proxies enforce policies for clients; reverse proxies protect servers."
        }
      ]
    }
  ]
};
