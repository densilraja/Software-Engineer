FLOWS["security/burp-suite"] = {
  "title": "Finding an IDOR",
  "nodes": [
    {
      "id": "br",
      "label": "Browser",
      "sub": "user A",
      "icon": "🧑",
      "x": 140,
      "y": 260
    },
    {
      "id": "burp",
      "label": "Burp Proxy",
      "sub": ":8080",
      "icon": "🕵️",
      "x": 400,
      "y": 260
    },
    {
      "id": "rep",
      "label": "Repeater",
      "sub": "edit id",
      "icon": "🔁",
      "x": 400,
      "y": 440
    },
    {
      "id": "app",
      "label": "Your app",
      "sub": "/api/orders/{id}",
      "icon": "🍃",
      "x": 680,
      "y": 260
    },
    {
      "id": "leak",
      "label": "Order 102",
      "sub": "user B data",
      "icon": "⚠️",
      "x": 880,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Change one number",
      "steps": [
        {
          "from": "br",
          "to": "burp",
          "label": "GET /orders/101",
          "note": "The request passes through Burp and is recorded."
        },
        {
          "from": "burp",
          "to": "app",
          "label": "forwarded",
          "note": "The app returns A's own order.",
          "kind": "ok"
        },
        {
          "from": "burp",
          "to": "rep",
          "label": "send to Repeater",
          "note": "Copy the request to edit it."
        },
        {
          "from": "rep",
          "to": "app",
          "label": "GET /orders/102",
          "note": "Same token, different id."
        },
        {
          "from": "app",
          "to": "leak",
          "label": "200 OK",
          "note": "The app returned another user's order: broken access control.",
          "kind": "err",
          "code": "curl -x http://127.0.0.1:8080 -k -H \"Authorization: Bearer $TOKEN_A\" https://localhost:8443/api/orders/102",
          "lang": "bash"
        }
      ]
    }
  ]
};
