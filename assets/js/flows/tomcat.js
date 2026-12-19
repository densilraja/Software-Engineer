FLOWS["tomcat"] = {
  "title": "A request inside Tomcat",
  "nodes": [
    {
      "id": "user",
      "label": "Browser",
      "sub": "GET /shop/items",
      "icon": "🧑",
      "x": 120,
      "y": 260
    },
    {
      "id": "conn",
      "label": "Connector",
      "sub": ":8080",
      "icon": "🔌",
      "x": 340,
      "y": 260
    },
    {
      "id": "host",
      "label": "Host",
      "sub": "localhost",
      "icon": "🏠",
      "x": 560,
      "y": 260
    },
    {
      "id": "ctx",
      "label": "Context /shop",
      "sub": "shop.war",
      "icon": "📦",
      "x": 780,
      "y": 260
    },
    {
      "id": "servlet",
      "label": "Servlet",
      "sub": "your code",
      "icon": "☕",
      "x": 780,
      "y": 440
    },
    {
      "id": "mgr",
      "label": "Manager",
      "sub": "/manager",
      "icon": "🧑‍💼",
      "x": 560,
      "y": 80
    }
  ],
  "scenarios": [
    {
      "name": "Serve a page",
      "steps": [
        {
          "from": "user",
          "to": "conn",
          "label": "HTTP request",
          "note": "The connector accepts the TCP connection on port 8080 and parses HTTP.",
          "vars": {
            "Request": "GET /shop/items (Ravi)"
          }
        },
        {
          "from": "conn",
          "to": "host",
          "label": "pick host",
          "note": "The engine matches the Host header to a virtual host.",
          "vars": {
            "Host": "shop.example"
          }
        },
        {
          "from": "host",
          "to": "ctx",
          "label": "/shop",
          "note": "The first part of the path picks the deployed app.",
          "vars": {
            "App": "/shop"
          }
        },
        {
          "from": "ctx",
          "to": "servlet",
          "label": "dispatch",
          "note": "The context finds the servlet mapped to /items and calls it.",
          "kind": "ok",
          "vars": {
            "Servlet": "ItemsServlet",
            "Status": "200"
          }
        },
        {
          "from": "mgr",
          "to": "ctx",
          "label": "deploy / reload",
          "note": "The manager app can replace this context without restarting Tomcat.",
          "code": "ls /opt/tomcat/webapps\ncurl -I http://localhost:8080/shop/",
          "lang": "bash",
          "vars": {
            "Redeploy": "no restart"
          }
        }
      ]
    }
  ]
};
