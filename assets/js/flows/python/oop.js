FLOWS["python/oop"] = {
  "title": "Objects from a class",
  "nodes": [
    {
      "id": "cls",
      "label": "class Server",
      "sub": "template",
      "icon": "📐",
      "x": 140,
      "y": 260
    },
    {
      "id": "web",
      "label": "web",
      "sub": "Server",
      "icon": "🖥️",
      "x": 420,
      "y": 120
    },
    {
      "id": "db",
      "label": "db",
      "sub": "DbServer",
      "icon": "🗄️",
      "x": 420,
      "y": 400
    },
    {
      "id": "url1",
      "label": "http://..:80",
      "sub": "url()",
      "icon": "🔗",
      "x": 720,
      "y": 120
    },
    {
      "id": "url2",
      "label": "mysql://..:3306",
      "sub": "override",
      "icon": "🔗",
      "x": 720,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Polymorphism",
      "steps": [
        {
          "from": "cls",
          "to": "web",
          "label": "Server(...)",
          "note": "__init__ sets name and ip on a new object.",
          "vars": {
            "web": "10.0.0.5"
          }
        },
        {
          "from": "cls",
          "to": "db",
          "label": "DbServer(...)",
          "note": "The subclass reuses the constructor.",
          "vars": {
            "db": "10.0.0.9"
          }
        },
        {
          "from": "web",
          "to": "url1",
          "label": "url()",
          "note": "The base method builds an http URL.",
          "kind": "ok",
          "vars": {
            "URL": "http://10.0.0.5:80"
          }
        },
        {
          "from": "db",
          "to": "url2",
          "label": "url()",
          "note": "The override builds a mysql URL.",
          "kind": "ok",
          "code": "class DbServer(Server):\n    def url(self, port=3306):\n        return f\"mysql://{self.ip}:{port}\"",
          "lang": "python",
          "vars": {
            "URL": "mysql://10.0.0.9:3306"
          }
        }
      ]
    }
  ]
};
