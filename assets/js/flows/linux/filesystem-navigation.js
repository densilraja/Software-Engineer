FLOWS["linux/filesystem-navigation"] = {
  "title": "Where things live on the order-service server",
  "nodes": [
    {
      "id": "r",
      "label": "/ (root)",
      "sub": "single tree",
      "icon": "📁",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "etc",
      "label": "/etc",
      "sub": "configs",
      "icon": "⚙️",
      "w": 152,
      "h": 62,
      "x": 120,
      "y": 355
    },
    {
      "id": "var",
      "label": "/var/log",
      "sub": "logs",
      "icon": "📄",
      "w": 152,
      "h": 62,
      "x": 370,
      "y": 355
    },
    {
      "id": "opt",
      "label": "/opt",
      "sub": "apps",
      "icon": "📦",
      "w": 152,
      "h": 62,
      "x": 620,
      "y": 355
    },
    {
      "id": "proc",
      "label": "/proc",
      "sub": "live kernel",
      "icon": "🧠",
      "w": 152,
      "h": 62,
      "x": 870,
      "y": 355
    }
  ],
  "scenarios": [
    {
      "name": "Explore the folders",
      "steps": [
        {
          "from": "r",
          "to": "etc",
          "label": "/etc",
          "note": "nginx config, SSH settings and the systemd unit for order-service.",
          "vars": {
            "Looking_for": "config"
          }
        },
        {
          "from": "r",
          "to": "var",
          "label": "/var",
          "note": "Logs (/var/log/nginx, journal) and MySQL data (/var/lib/mysql).",
          "vars": {
            "Looking_for": "logs and data"
          }
        },
        {
          "from": "r",
          "to": [
            "opt",
            "proc"
          ],
          "label": "/opt and /proc",
          "note": "The app jar lives in /opt/order-service; /proc shows live processes, like the Java PID's memory.",
          "kind": "ok"
        }
      ]
    }
  ]
};
