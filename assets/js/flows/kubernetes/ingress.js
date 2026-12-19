FLOWS["kubernetes/ingress"] = {
  "title": "One load balancer for the food app: web, API and admin",
  "nodes": [
    {
      "id": "user",
      "label": "Browser",
      "sub": "https://shop.example.com",
      "icon": "🌍",
      "w": 190,
      "x": 110,
      "y": 250
    },
    {
      "id": "lb",
      "label": "Cloud LB",
      "sub": "one public IP",
      "icon": "🌐",
      "x": 320,
      "y": 250
    },
    {
      "id": "ic",
      "label": "Ingress controller",
      "sub": "nginx pods",
      "icon": "🚦",
      "w": 170,
      "x": 530,
      "y": 250
    },
    {
      "id": "cert",
      "label": "Secret shop-tls",
      "sub": "by cert-manager",
      "icon": "🔐",
      "x": 530,
      "y": 430
    },
    {
      "id": "ing",
      "label": "Ingress rules",
      "sub": "host + path",
      "icon": "📜",
      "x": 530,
      "y": 80
    },
    {
      "id": "orders",
      "label": "Service orders",
      "sub": "/api/orders",
      "icon": "📦",
      "x": 850,
      "y": 110,
      "w": 160
    },
    {
      "id": "web",
      "label": "Service web",
      "sub": "/",
      "icon": "🖥️",
      "x": 850,
      "y": 250,
      "w": 160
    },
    {
      "id": "admin",
      "label": "Service admin",
      "sub": "admin.example.com",
      "icon": "🛠️",
      "x": 850,
      "y": 390,
      "w": 170
    }
  ],
  "scenarios": [
    {
      "name": "Route by path",
      "steps": [
        {
          "from": "ing",
          "to": "ic",
          "label": "watch Ingress objects",
          "note": "The controller turns Ingress objects into proxy config."
        },
        {
          "from": "user",
          "to": "lb",
          "label": "GET /api/orders/42",
          "note": "DNS points shop.example.com at the cloud LB.",
          "vars": {
            "Host": "foodapp.in",
            "Path": "/api/orders/48213"
          }
        },
        {
          "from": "lb",
          "to": "ic",
          "label": "forward :443",
          "note": "The LB sends traffic to the ingress controller pods."
        },
        {
          "from": "cert",
          "to": "ic",
          "label": "TLS cert",
          "note": "TLS terminates here using the certificate Secret."
        },
        {
          "from": "ic",
          "to": "orders",
          "label": "prefix /api/orders",
          "kind": "ok",
          "note": "Path matches → orders Service → a Ready pod.",
          "vars": {
            "Routed_to": "order-service"
          }
        },
        {
          "from": "ic",
          "to": "web",
          "label": "everything else /",
          "kind": "ok",
          "note": "Other paths fall through to the web frontend.",
          "vars": {
            "Routed_to": "web frontend"
          }
        }
      ]
    },
    {
      "name": "Route by host",
      "steps": [
        {
          "from": "user",
          "to": "lb",
          "label": "GET admin.example.com",
          "note": "Same LB, different Host header.",
          "vars": {
            "Host": "admin.foodapp.in"
          }
        },
        {
          "from": "lb",
          "to": "ic",
          "label": "forward",
          "note": "Forward"
        },
        {
          "from": "ic",
          "to": "admin",
          "label": "host rule match",
          "kind": "ok",
          "note": "Host-based rules send it to the admin Service.",
          "vars": {
            "Routed_to": "admin service"
          }
        },
        {
          "at": "ic",
          "label": "no rule? → 404 default backend",
          "kind": "warn",
          "note": "Unknown hosts/paths get the default backend.",
          "vars": {
            "Routed_to": "404 default backend"
          }
        }
      ]
    }
  ]
};
