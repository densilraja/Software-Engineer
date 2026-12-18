FLOWS["api-design/api-gateway"] = {
  "title": "API Gateway edge flow",
  "nodes": [
    {
      "id": "c",
      "label": "Clients",
      "sub": "web / mobile",
      "icon": "👥",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 155
    },
    {
      "id": "gw",
      "label": "API Gateway",
      "sub": "JWT + limit",
      "icon": "🔀",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "o",
      "label": "Orders Svc",
      "sub": "/v1/orders",
      "icon": "🖥️",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 155
    },
    {
      "id": "p",
      "label": "Payments Svc",
      "sub": "/v1/pay",
      "icon": "🖥️",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 355
    }
  ],
  "scenarios": [
    {
      "name": "Route & protect",
      "steps": [
        {
          "from": "c",
          "to": "gw",
          "label": "HTTPS + JWT",
          "note": "All external traffic enters through the gateway."
        },
        {
          "at": "gw",
          "label": "auth + rate limit OK",
          "kind": "ok",
          "note": "Invalid tokens and abusive traffic are blocked at the edge."
        },
        {
          "from": "gw",
          "to": [
            "o",
            "p"
          ],
          "label": "route by path",
          "kind": "ok",
          "note": "Forwarded to the matching internal microservice."
        }
      ]
    }
  ]
};
