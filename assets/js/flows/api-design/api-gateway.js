FLOWS["api-design/api-gateway"] = {
  "title": "One front door for the food app's services",
  "nodes": [
    {
      "id": "c",
      "label": "Food app clients",
      "sub": "phones + web",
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
      "label": "order-service",
      "sub": "/v1/orders",
      "icon": "🖥️",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 155
    },
    {
      "id": "p",
      "label": "payment-service",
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
      "name": "Route and protect",
      "steps": [
        {
          "from": "c",
          "to": "gw",
          "label": "HTTPS + JWT",
          "note": "All outside traffic enters at api.foodapp.in.",
          "vars": {
            "Rejected_today": "0"
          }
        },
        {
          "at": "gw",
          "label": "auth + rate limit",
          "note": "Bad tokens and bots are stopped here. Today it blocked 41,000 scraper requests.",
          "vars": {
            "Rejected_today": "41,000"
          }
        },
        {
          "from": "gw",
          "to": [
            "o",
            "p"
          ],
          "label": "route by path",
          "note": "/orders/** goes to order-service, /payments/** to payment-service. Apps never know internal addresses.",
          "kind": "ok"
        }
      ]
    }
  ]
};
