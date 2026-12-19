FLOWS["tomcat/users-manager"] = {
  "title": "Reaching /manager from outside",
  "nodes": [
    {
      "id": "you",
      "label": "You / Jenkins",
      "sub": "203.0.113.10",
      "icon": "🧑‍💻",
      "x": 120,
      "y": 260
    },
    {
      "id": "valve",
      "label": "RemoteAddrValve",
      "sub": "IP allow list",
      "icon": "🛂",
      "x": 360,
      "y": 260
    },
    {
      "id": "auth",
      "label": "Basic auth",
      "sub": "tomcat-users.xml",
      "icon": "🔑",
      "x": 600,
      "y": 260
    },
    {
      "id": "mgr",
      "label": "Manager app",
      "sub": "/manager/text",
      "icon": "🧑‍💼",
      "x": 840,
      "y": 260
    },
    {
      "id": "blocked",
      "label": "403",
      "sub": "not allowed",
      "icon": "⛔",
      "x": 360,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Deploy request",
      "steps": [
        {
          "from": "you",
          "to": "valve",
          "label": "GET /manager/text/list",
          "note": "The request first hits the IP filter."
        },
        {
          "from": "valve",
          "to": "blocked",
          "label": "default: localhost only",
          "note": "On a fresh install your IP is not in the list.",
          "kind": "err",
          "vars": {
            "Result": "403 (not localhost)"
          }
        },
        {
          "from": "valve",
          "to": "auth",
          "label": "IP added",
          "note": "After you edit context.xml, your IP passes.",
          "vars": {
            "Jenkins_IP": "allowed"
          }
        },
        {
          "from": "auth",
          "to": "mgr",
          "label": "manager-script role",
          "note": "The user and password match a user with the script role.",
          "kind": "ok",
          "code": "curl -u deployer:secret http://server:8080/manager/text/list",
          "lang": "bash",
          "vars": {
            "Role": "manager-script",
            "Result": "list ok"
          }
        }
      ]
    }
  ]
};
